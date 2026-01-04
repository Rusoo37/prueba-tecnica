from rest_framework import serializers
from .models import BlogPost, Comment, Category

class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ['id', 'name']

class BlogPostSerializer(serializers.ModelSerializer):
    """ Agregamos el campo categories para manejar multiples categorias por posteo """
    categories = serializers.PrimaryKeyRelatedField(
        queryset=Category.objects.all(), 
        many=True, 
        required=False
    )
    """ También agregamos un campo adicional para devolver los detalles de las categorías """
    category_details = CategorySerializer(source='categories', many=True, read_only=True)
    class Meta:
        model = BlogPost
        fields = ['id', 'title', 'content', 'categories', 'category_details', 'created_at', 'updated_at']

""" 
    Se agrego el read_only_fields = ['post'] para que solo
    sea de lectura el campo post y no se intente setearr
    manualmente al crear un comentario.
"""

class CommentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Comment
        fields = ['id', 'content', 'created_at', 'post']
        read_only_fields = ['post']


