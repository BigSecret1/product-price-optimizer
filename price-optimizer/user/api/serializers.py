from rest_framework import serializers
from django.contrib.auth import get_user_model

User = get_user_model()   # ✅ always use this

class RegisterSerializer(serializers.ModelSerializer):
    password2 = serializers.CharField(write_only=True)

    class Meta:
        model = User   # ✅ now points to your custom User
        fields = ["email", "password", "password2", "first_name", "last_name"]
        extra_kwargs = {"password": {"write_only": True}}

    def validate(self, attrs):
        if attrs["password"] != attrs["password2"]:
            raise serializers.ValidationError({"password": "Passwords must match"})
        return attrs

    def create(self, validated_data):
        validated_data.pop("password2")
        # set username = email automatically
        user = User.objects.create_user(
            username=validated_data["email"],
            **validated_data
        )
        return user


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ("id", "email", "first_name", "last_name", "is_email_verified")
