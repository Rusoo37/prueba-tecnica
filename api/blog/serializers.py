from rest_framework import serializers
from .models import BlogPost, Comment, Category


class BlogPostSerializer(serializers.ModelSerializer):
    class Meta:
        model = BlogPost
        fields = ['id', 'title', 'content', 'created_at', 'updated_at']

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


class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ['id', 'name']

