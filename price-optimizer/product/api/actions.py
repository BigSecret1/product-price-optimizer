from django.db import transaction
from django.core.exceptions import PermissionDenied
from product.models import Product, ProductSale, ProductAnalytics, Category


def list_products():
    return Product.objects.select_related("category", "owner").all()


@transaction.atomic
def create_product(validated_data, owner):
    """
    validated_data may include:
      - category (resolved PKRelatedField) OR
      - category_name (string) to create/get
    """
    # pull out potential category_name sent by client
    category_name = None
    if "category_name" in validated_data:
        category_name = validated_data.pop("category_name", None)

    # if category not resolved via category_id, use category_name
    category = validated_data.get("category")
    if not category and category_name:
        # case-insensitive get or create to avoid duplicates like 'Electronics' vs 'electronics'
        category, _ = Category.objects.get_or_create(name__iexact=category_name, defaults={"name": category_name})
        validated_data["category"] = category

    product = Product.objects.create(owner=owner, **validated_data)
    ProductAnalytics.objects.get_or_create(product=product)
    return product


def get_product(product_id):
    return Product.objects.select_related("category", "owner").get(id=product_id)

@transaction.atomic
def update_product(product_id, data):
    product = Product.objects.get(id=product_id)
    for k, v in data.items():
        setattr(product, k, v)
    product.save()
    return product

@transaction.atomic
def delete_product(product_id):
    Product.objects.filter(id=product_id).delete()


def list_sales_for_product(product, user):
    """
    - If user has global 'view_productsale' or is product owner -> see all sales of this product.
    - Else -> only their own purchases on this product.
    """
    qs = product.sales.select_related("buyer")
    if user.has_perm("product.view_productsale") or product.owner_id == user.id:
        return qs
    return qs.filter(buyer=user)

@transaction.atomic
def create_sale(product, buyer, quantity, selling_price_at_sale):
    sale = ProductSale.objects.create(
        product=product,
        buyer=buyer,
        quantity=quantity,
        selling_price_at_sale=selling_price_at_sale,
    )
    # update product counters
    product.units_sold = (product.units_sold or 0) + quantity
    product.stock_available = max(0, product.stock_available - quantity)
    product.save(update_fields=["units_sold", "stock_available"])
    return sale


def get_analytics(product):
    analytics, _ = ProductAnalytics.objects.get_or_create(product=product)
    return analytics

@transaction.atomic
def recalc_analytics(product, days=30, alpha=0.2, margin_percent=25):
    analytics = get_analytics(product)
    analytics.update_forecast(days=days, alpha=alpha)
    analytics.update_optimized_price(target_margin_percent=margin_percent)
    return analytics
