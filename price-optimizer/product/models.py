from django.db import models
from django.conf import settings
from django.utils import timezone
from decimal import Decimal


class Category(models.Model):
    name = models.CharField(max_length=100, unique=True)

    class Meta:
        db_table = 'po_product_category'

    def __str__(self):
        return self.name


class Product(models.Model):
    name = models.CharField(max_length=200)
    description = models.TextField(blank=True)
    cost_price = models.DecimalField(max_digits=10, decimal_places=2)
    selling_price = models.DecimalField(max_digits=10, decimal_places=2)
    category = models.ForeignKey(Category, on_delete=models.PROTECT, related_name="products")
    owner = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="owned_products"
    )
    stock_available = models.PositiveIntegerField()
    units_sold = models.PositiveIntegerField(default=0)

    class Meta:
        db_table = 'po_product'

    def __str__(self):
        return self.name


class ProductSale(models.Model):
    """Time-series: every sale event"""
    product = models.ForeignKey(Product, on_delete=models.CASCADE, related_name="sales")
    sale_date = models.DateField(default=timezone.now)
    quantity = models.PositiveIntegerField()

    buyer = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="purchases"
    )
    selling_price_at_sale = models.DecimalField(max_digits=10, decimal_places=2)

    class Meta:
        db_table = 'po_product_sale'

    def __str__(self):
        return f"{self.product.name} - {self.quantity} units on {self.sale_date}"


class ProductAnalytics(models.Model):
    """Separate table to store demand forecasts & optimized price"""
    product = models.OneToOneField(Product, on_delete=models.CASCADE, related_name="analytics")
    forecasted_demand = models.FloatField(default=0.0)
    optimized_price = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'po_product_analytics'

    def update_forecast(self, days=30, alpha=0.2):
        """
        Exponential smoothing demand forecast.
        days: time window
        alpha: smoothing factor
        """
        since = timezone.now().date() - timezone.timedelta(days=days)
        sales = self.product.sales.filter(sale_date__gte=since)
        recent_sales = sales.aggregate(total=models.Sum("quantity"))["total"] or 0
        last_forecast = self.forecasted_demand or recent_sales
        forecast = alpha * recent_sales + (1 - alpha) * last_forecast
        self.forecasted_demand = forecast
        self.save(update_fields=["forecasted_demand"])
        print(self.forecasted_demand)
        return forecast

    def update_optimized_price(self, target_margin_percent=25):
        """
        Simple cost-plus pricing optimization.
        """
        self.optimized_price = self.product.cost_price * (
                Decimal(1) + Decimal(target_margin_percent) / Decimal(100)
        )
        self.save(update_fields=["optimized_price"])
        return self.optimized_price

    def __str__(self):
        return f"Analytics for {self.product.name}"
