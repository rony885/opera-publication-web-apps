
from rest_framework import serializers
from .models import OperaSection, OperaStatistic, WritterChirkut, OperaClient

class OperaSerializer(serializers.ModelSerializer):
    status = serializers.BooleanField(default=True)

    class Meta:
        model = OperaSection
        fields = "__all__"


class UnpaginateOperaSerializer(serializers.ModelSerializer):
    status = serializers.BooleanField(default=True)

    class Meta:
        model = OperaSection
        fields = "__all__"
    
  
class OperaStatisticSerializer(serializers.ModelSerializer):
    status = serializers.BooleanField(default=True)
    
    class Meta:
        model = OperaStatistic
        fields = "__all__"


class UnpaginateOperaStatisticSerializer(serializers.ModelSerializer):
    status = serializers.BooleanField(default=True)
     
    class Meta:
        model = OperaStatistic
        fields = "__all__"
        
class WritterChirkutSerializer(serializers.ModelSerializer):
    status = serializers.BooleanField(default=True)

    class Meta:
        model = WritterChirkut
        fields = "__all__"


class UnpaginateWritterChirkutSerializer(serializers.ModelSerializer):
    status = serializers.BooleanField(default=True)

    class Meta:
        model = WritterChirkut
        fields = "__all__"
        
        
class OperaClientSerializer(serializers.ModelSerializer):
    status = serializers.BooleanField(default=True)
    
    # operaClientLink = serializers.URLField(
    operaClientLink = serializers.CharField(
        required=False,
        allow_blank=True,
        allow_null=True,
        # max_length=2000
    )

    class Meta:
        model = OperaClient
        fields = "__all__"


class UnpaginateOperaClientSerializer(serializers.ModelSerializer):
    status = serializers.BooleanField(default=True)
    
    operaClientLink = serializers.CharField(
        required=False,
        allow_blank=True,
        allow_null=True,
        # max_length=2000
    )

    class Meta:
        model = OperaClient
        fields = "__all__"