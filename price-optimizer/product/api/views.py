from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django.shortcuts import get_object_or_404
from product.models import ProductAnalytics

from product.models import Product
from .serializers import (
    ProductSerializer, ProductSaleSerializer, ProductAnalyticsSerializer
)
from .actions import (
    list_products, create_product, get_product, update_product, delete_product,
    list_sales_for_product, create_sale, get_analytics, recalc_analytics
)


# Helper to check Django model perms
def require_perm(user, perm_codename):
    # perm_codename like "product.add_product"
    if not user.has_perm(perm_codename):
        return False
    return True


class ProductListCreateView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        if not require_perm(request.user, "product.view_product"):
            return Response({"detail": "Permission denied"}, status=403)
        products = list_products()
        return Response(ProductSerializer(products, many=True).data, status=200)

    def post(self, request):
        if not require_perm(request.user, "product.add_product"):
            return Response({"detail": "Permission denied"}, status=403)
        serializer = ProductSerializer(data=request.data)
        if not serializer.is_valid():
            return Response(serializer.errors, status=400)
        # category_id is handled by serializer (source="category")
        product = create_product(serializer.validated_data, owner=request.user)
        return Response(ProductSerializer(product).data, status=201)


class ProductDetailView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request, pk):
        if not require_perm(request.user, "product.view_product"):
            return Response({"detail": "Permission denied"}, status=403)
        product = get_object_or_404(Product, pk=pk)
        return Response(ProductSerializer(product).data, status=200)

    def put(self, request, pk):
        if not require_perm(request.user, "product.change_product"):
            return Response({"detail": "Permission denied"}, status=403)
        product = get_object_or_404(Product, pk=pk)
        # Optional: only owner can modify (tighten rule)
        if product.owner_id != request.user.id and not request.user.is_superuser:
            return Response({"detail": "Only owner can update this product"}, status=403)
        serializer = ProductSerializer(product, data=request.data, partial=False)
        if not serializer.is_valid():
            return Response(serializer.errors, status=400)
        updated = update_product(pk, serializer.validated_data)
        return Response(ProductSerializer(updated).data, status=200)

    def delete(self, request, pk):
        if not require_perm(request.user, "product.delete_product"):
            return Response({"detail": "Permission denied"}, status=403)
        product = get_object_or_404(Product, pk=pk)
        if product.owner_id != request.user.id and not request.user.is_superuser:
            return Response({"detail": "Only owner can delete this product"}, status=403)
        delete_product(pk)
        return Response(status=204)


class ProductSaleListCreateView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request, pk):
        product = get_object_or_404(Product, pk=pk)
        if not request.user.is_superuser and product.owner_id != request.user.id \
           and not request.user.has_perm("product.view_productsale"):
            # still allow user to see their own purchases on this product
            pass  # handled in actions
        sales = list_sales_for_product(product, request.user)
        return Response(ProductSaleSerializer(sales, many=True).data, status=200)

    def post(self, request, pk):
        # Buyer must have add_productsale to create a sale
        if not require_perm(request.user, "product.add_productsale"):
            return Response({"detail": "Permission denied"}, status=403)
        product = get_object_or_404(Product, pk=pk)
        ser = ProductSaleSerializer(data=request.data)
        if not ser.is_valid():
            return Response(ser.errors, status=400)
        qty = ser.validated_data["quantity"]
        price_at_sale = ser.validated_data["selling_price_at_sale"]
        if qty <= 0:
            return Response({"quantity": "Must be > 0"}, status=400)
        if product.stock_available < qty:
            return Response({"detail": "Insufficient stock"}, status=400)
        sale = create_sale(product, buyer=request.user, quantity=qty, selling_price_at_sale=price_at_sale)
        return Response(ProductSaleSerializer(sale).data, status=201)


class ProductAnalyticsView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request, pk):
        if not require_perm(request.user, "product.view_productanalytics"):
            return Response({"detail": "Permission denied"}, status=403)

        product = get_object_or_404(Product, pk=pk)

        # ensure we have a ProductAnalytics instance
        analytics, _ = ProductAnalytics.objects.get_or_create(product=product)

        # optional params from request body
        days = int(request.data.get("days", 30))
        alpha = float(request.data.get("alpha", 0.2))

        # 🔔 trigger the forecast
        forecast_value = analytics.update_forecast(days=days, alpha=alpha)

        # if update_forecast doesn't save internally, persist it here:
        analytics.forecasted_demand = forecast_value
        analytics.save(update_fields=["forecasted_demand", "updated_at"])
        print("forecasted value ", forecast_value)

        return Response(
            {
                "forecasted_demand": forecast_value,
                "analytics": ProductAnalyticsSerializer(analytics).data,
            },
            status=200,
        )


class RecalculateAnalyticsView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request, pk):
        # Let Sellers/Admins recalc
        if not (request.user.has_perm("product.change_productanalytics") or request.user.is_superuser):
            return Response({"detail": "Permission denied"}, status=403)
        product = get_object_or_404(Product, pk=pk)
        # Optional owner check
        if product.owner_id != request.user.id and not request.user.is_superuser:
            return Response({"detail": "Only owner can recalculate analytics"}, status=403)

        days = int(request.data.get("days", 30))
        alpha = float(request.data.get("alpha", 0.2))
        margin = float(request.data.get("margin_percent", 25))
        analytics = recalc_analytics(product, days=days, alpha=alpha, margin_percent=margin)
        return Response(ProductAnalyticsSerializer(analytics).data, status=200)
