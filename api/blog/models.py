from django.db import models

""" 
    Se agrego la linea categories = models.ManyToManyField('Category', related_name='posts', blank=True)
    para permitir asignar multiples categorias a un posteo.
"""
class BlogPost(models.Model):
    title = models.CharField(max_length=200)
    content = models.TextField()
    categories = models.ManyToManyField('Category', related_name='posts', blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return self.title

""" 
    Se agrego la linea post = models.ForeignKey(BlogPost, related_name='comments', on_delete=models.CASCADE)
    para vincular cada comentario a un posteo específico.
"""
class Comment(models.Model):
    post = models.ForeignKey(BlogPost, related_name='comments', on_delete=models.CASCADE)
    content = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['created_at']

    def __str__(self):
        return f"Comment: {self.content[:50]}"


class Category(models.Model):
    name = models.CharField(max_length=100, unique=True)

    class Meta:
        verbose_name_plural = "categories"
        ordering = ['name']

    def __str__(self):
        return self.name
