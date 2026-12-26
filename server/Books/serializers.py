
from django.db import models
from rest_framework import serializers
# from .models import Category, Author, Book
from .models import Category, UnitType, Book
from Author.models import Author


class CategorySerializer(serializers.ModelSerializer):

    class Meta:
        model = Category
        fields = "__all__"


class UnpaginateCategorySerializer(serializers.ModelSerializer):

    class Meta:
        model = Category
        fields = "__all__"

class UnitTypeSerializer(serializers.ModelSerializer):

    class Meta:
        model = UnitType
        fields = "__all__"


class UnpaginateUnitTypeSerializer(serializers.ModelSerializer):

    class Meta:
        model = UnitType
        fields = "__all__"


      
class AuthorSerializer(serializers.ModelSerializer):

    class Meta:
        model = Author
        # fields = "__all__"
        fields = (
            "id",
            "name",
            "image",
        )


class UnpaginateAuthorSerializer(serializers.ModelSerializer):

    class Meta:
        model = Author
        fields = "__all__"



# class BookSerializer(serializers.ModelSerializer):

#     status = serializers.BooleanField(default=True)
#     # category = CategorySerializer()
#     # unit_type = UnitTypeSerializer()
#     # author = AuthorSerializer()
#     category = models.ForeignKey(
#         Category, on_delete=models.DO_NOTHING, blank=True, null=True)
#     author = models.ForeignKey(
#         Author, on_delete=models.DO_NOTHING, blank=True, null=True)
#     unit_type = models.ForeignKey(
#         UnitType, on_delete=models.DO_NOTHING, blank=True, null=True)
  
#     isNewBook = serializers.BooleanField(default=False)
#     isUpcomingBook = serializers.BooleanField(default=False)
#     isBestSellingBook = serializers.BooleanField(default=False)
    
#     class Meta:
#         model = Book
#         fields = "__all__"


# class UnpaginateBookSerializer(serializers.ModelSerializer):

#     status = serializers.BooleanField(default=True)
#     # category = CategorySerializer()
#     # unit_type = UnitTypeSerializer()
#     # author = AuthorSerializer()
#     category = models.ForeignKey(
#         Category, on_delete=models.DO_NOTHING, blank=True, null=True)
#     author = models.ForeignKey(
#         Author, on_delete=models.DO_NOTHING, blank=True, null=True)
#     unit_type = models.ForeignKey(
#         UnitType, on_delete=models.DO_NOTHING, blank=True, null=True)
    
#     isNewBook = serializers.BooleanField(default=False)
#     isUpcomingBook = serializers.BooleanField(default=False)
#     isBestSellingBook = serializers.BooleanField(default=False)
    
#     class Meta:
#         model = Book
#         fields = "__all__"

   
   
class BookSerializer(serializers.ModelSerializer):

    status = serializers.BooleanField(default=True)

    category = CategorySerializer(read_only=True)
    category_id = serializers.PrimaryKeyRelatedField(
        queryset=Category.objects.all(),
        source="category",
        write_only=True
    )

    author = AuthorSerializer(read_only=True)
    author_id = serializers.PrimaryKeyRelatedField(
        queryset=Author.objects.all(),
        source="author",
        write_only=True
    )

    unit_type = UnitTypeSerializer(read_only=True)
    unit_type_id = serializers.PrimaryKeyRelatedField(
        queryset=UnitType.objects.all(),
        source="unit_type",
        write_only=True
    )

    isNewBook = serializers.BooleanField(default=False)
    isUpcomingBook = serializers.BooleanField(default=False)
    isBestSellingBook = serializers.BooleanField(default=False)

    class Meta:
        model = Book
        fields = "__all__"


class UnpaginateBookSerializer(BookSerializer):
    # pass
    
    status = serializers.BooleanField(default=True)
    
    category = CategorySerializer(read_only=True)
    category_id = serializers.PrimaryKeyRelatedField(
        queryset=Category.objects.all(),
        source="category",
        write_only=True
    )

    author = AuthorSerializer(read_only=True)
    author_id = serializers.PrimaryKeyRelatedField(
        queryset=Author.objects.all(),
        source="author",
        write_only=True
    )

    unit_type = UnitTypeSerializer(read_only=True)
    unit_type_id = serializers.PrimaryKeyRelatedField(
        queryset=UnitType.objects.all(),
        source="unit_type",
        write_only=True
    )

    isNewBook = serializers.BooleanField(default=False)
    isUpcomingBook = serializers.BooleanField(default=False)
    isBestSellingBook = serializers.BooleanField(default=False)

    class Meta:
        model = Book
        fields = "__all__"
