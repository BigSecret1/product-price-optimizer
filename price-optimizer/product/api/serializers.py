from rest_framework import serializers
from product.models import Product, ProductSale, ProductAnalytics, Category

class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ["id", "name"]


class ProductSerializer(serializers.ModelSerializer):
    # read
    category = serializers.StringRelatedField(read_only=True)

    # write options (either one):
    category_id = serializers.PrimaryKeyRelatedField(
        source="category", queryset=Category.objects.all(), write_only=True, required=False
    )
    category_name = serializers.CharField(write_only=True, required=False, allow_blank=False)

    class Meta:
        model = Product
        fields = [
            "id", "name", "description", "cost_price", "selling_price",
            "category", "category_id", "category_name",
            "owner", "stock_available", "units_sold"
        ]
        read_only_fields = ["id", "owner"]

    def validate(self, attrs):
        """
        Ensure one of category_id/category_name is provided.
        If both provided, prefer category_id and ignore name, or raise error (pick one).
        """
        has_id = "category" in attrs          # populated by category_id
        has_name = "category_name" in self.initial_data and self.initial_data.get("category_name", "").strip() != ""

        if not has_id and not has_name:
            raise serializers.ValidationError({"category": "Provide either category_id or category_name."})

        # if both, we can ignore name or error out. Let's ignore name to be forgiving.
        return attrs

class ProductSaleSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProductSale
        fields = ["id", "product", "sale_date", "quantity", "buyer", "selling_price_at_sale"]
        read_only_fields = ["id", "buyer", "product"]

class ProductAnalyticsSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProductAnalytics
        fields = ["product", "forecasted_demand", "optimized_price", "updated_at"]
        read_only_fields = ["product", "forecasted_demand", "optimized_price", "updated_at"]
