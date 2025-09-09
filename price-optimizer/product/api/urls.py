from django.urls import path
from .views import (
    ProductListCreateView, ProductDetailView,
    ProductSaleListCreateView, ProductAnalyticsView, RecalculateAnalyticsView
)

urlpatterns = [
    path("", ProductListCreateView.as_view(), name="product-list-create"),  # /api/products/
    path("<int:pk>/", ProductDetailView.as_view(), name="product-detail"),  # /api/products/1/
    path("<int:pk>/sales/", ProductSaleListCreateView.as_view(), name="product-sales"),  # /api/products/1/sales/
    path("<int:pk>/analytics/", ProductAnalyticsView.as_view(), name="product-analytics"),  # /api/products/1/analytics/
    path("<int:pk>/recalculate/", RecalculateAnalyticsView.as_view(), name="product-recalculate"),  # /api/products/1/recalculate/
]
