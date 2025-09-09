# product/signals.py
from django.db.models.signals import pre_save
from django.dispatch import receiver
from django.utils import timezone
from .models import Product, ProductSale

@receiver(pre_save, sender=Product)
def create_sale_on_units_sold_increase(sender, instance: Product, **kwargs):
    # Only for updates (existing rows)
    if not instance.pk:
        return

    try:
        old = Product.objects.get(pk=instance.pk)
    except Product.DoesNotExist:
        return

    old_units = old.units_sold or 0
    new_units = instance.units_sold or 0
    delta = new_units - old_units

    # Only record increases; decide your policy for decreases separately
    if delta > 0:
        ProductSale.objects.create(
            product=instance,
            buyer=None,  # or a system user, if you require one
            quantity=delta,
            # choose whether to use old or new price; this uses the *new* price about to be saved
            selling_price_at_sale=instance.selling_price,
            sale_date=timezone.now(),
        )
