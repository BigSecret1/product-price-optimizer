# user/management/commands/setup_roles.py

from django.core.management.base import BaseCommand
from django.contrib.auth.models import Group, Permission
from django.contrib.contenttypes.models import ContentType
from product.models import Product, ProductSale, ProductAnalytics


class Command(BaseCommand):
    help = "Create Admin, Seller, Buyer groups and assign simple, fixed permissions."

    def handle(self, *args, **kwargs):
        # Create groups
        admin_group, _ = Group.objects.get_or_create(name="Admin")
        seller_group, _ = Group.objects.get_or_create(name="Seller")
        buyer_group, _ = Group.objects.get_or_create(name="Buyer")

        # ---- Admin: everything ----
        admin_group.permissions.set(Permission.objects.all())

        # ---- Helper to fetch perms for a model by verbs ----
        def perms_for(model, verbs):
            """
            verbs: iterable of 'add' | 'change' | 'delete' | 'view'
            """
            ct = ContentType.objects.get_for_model(model)
            codenames = [f"{verb}_{model._meta.model_name}" for verb in verbs]
            return list(Permission.objects.filter(content_type=ct, codename__in=codenames))

        # ---- Seller: manage products & analytics; view sales only ----
        seller_perms = []
        seller_perms += perms_for(Product,          ["add", "change", "view", "delete"])
        seller_perms += perms_for(ProductAnalytics, ["add", "change", "view"])
        seller_perms += perms_for(ProductSale,      ["view"])  # read-only sales
        seller_group.permissions.set(seller_perms)

        # ---- Buyer: view products; create/view own purchases (model-level) ----
        buyer_perms = []
        buyer_perms += perms_for(Product,     ["view"])
        buyer_perms += perms_for(ProductSale, ["add", "view"])
        buyer_group.permissions.set(buyer_perms)

        self.stdout.write(self.style.SUCCESS("Groups created and permissions assigned."))
