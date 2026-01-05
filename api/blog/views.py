from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import BlogPost, Comment, Category
from .serializers import BlogPostSerializer, CommentSerializer, CategorySerializer
from django.db.models import Q  # Con esta libreria podemos hacer consultas como "or"

""" 
    Se agrego el método comments para manejar
    la ruta dinámica /api/posts/<id>/comments/
"""
class BlogPostViewSet(viewsets.ModelViewSet):
    queryset = BlogPost.objects.all()
    serializer_class = BlogPostSerializer
    """ Escribimos el método get_queryset para filtrar posts por título o contenido """

    def get_queryset(self):
        queryset = BlogPost.objects.all()
        # desde la URL capturo el parametro "search"
        search_term = self.request.query_params.get("search", None)
        
        if search_term:
            # Filtramos titulo o contenido
            queryset = queryset.filter(
                Q(title__icontains=search_term) | 
                Q(content__icontains=search_term)
            ).distinct()
            
        return queryset

    # Usamos un decorator que crea la ruta: /api/posts/<id>/comments/ para poder manejar comentarios relacionados a un posteo específico
    @action(detail=True, methods=["get", "post"])
    def comments(self, request, pk=None):
        post = self.get_object() # Obtenemos el posteo actual por su primary key

        # Si el metodo es GET, devolvemos los comentarios relacionados a este post
        if request.method == "GET":
            # Buscamos los comentarios que pertenecen a este post
            comments = Comment.objects.filter(post=post)
            serializer = CommentSerializer(comments, many=True)
            return Response(serializer.data)

        # Si el metodo es POST, creamos un nuevo comentario para este post
        if request.method == "POST":
            serializer = CommentSerializer(data=request.data)
            if serializer.is_valid():
                # Guardamos el comentario vinculandolo manualmente al post
                serializer.save(post=post)
                return Response(serializer.data, status=status.HTTP_201_CREATED)
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

""" Vista para manejar las categorías """
class CategoryViewSet(viewsets.ModelViewSet):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer