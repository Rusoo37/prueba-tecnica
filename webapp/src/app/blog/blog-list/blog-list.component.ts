import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { BlogService, BlogPost, BlogComment, Category } from '../blog.service';

@Component({
  selector: 'app-blog-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './blog-list.component.html',
  styleUrls: ['./blog-list.component.css']
})
export class BlogListComponent implements OnInit {
  posts: BlogPost[] = [];
  filteredPosts: BlogPost[] = [];
  searchTerm: string = '';
  editingPostId: number | null = null;
  editingPost: Partial<BlogPost> = {};
  expandedPostIds: Set<number> = new Set();

  commentsMap: Map<number, BlogComment[]> = new Map();        // Un mapa para almacenar comentarios por ID de posteo
  newComment: { [key: number]: { content: string } } = {};    // Comentario nuevo por ID de posteo
  availableCategories: Category[] = [];                       // Categorías disponibles 

  constructor(private blogService: BlogService) {}

  ngOnInit(): void {
    this.loadPosts();
    this.loadCategories();                                    // Al iniciar tambien cargamos las categorías    
  }

  /* loadPosts(): void {
    this.blogService.getPosts().subscribe({
      next: (posts) => {
        this.posts = posts;
        this.filterPosts();
      },
      error: (error) => {
        console.error('Error loading posts:', error);
        alert('Error loading posts. Please try again.');
      }
    });
  } */

  /* Cambio el loadPosts para poder filtrar si es que hay algun termino de busqueda en el backend */

  loadPosts(search: string = ""): void {
    this.blogService.getPosts(search).subscribe({
    next: (posts) => {
      this.filteredPosts = posts; 
      // Saque la linea this.posts = post ya que el filtrado lo hace en el back
    },
    error: (error) => {
      console.error("Error loading posts:", error);
    }
  });
}

  /* Cargamos las categorías disponibles */

  loadCategories(): void {
    this.blogService.getCategories().subscribe({
      next: (cats) => this.availableCategories = cats,
      error: (err) => console.error("Error loading categories", err)
    });
  }

  /* Manejador de cambio en la selección de categorías durante edición */
  
  onCategoryEditChange(categoryId: number, event: Event): void {
    const checkbox = event.target as HTMLInputElement;
    if (!this.editingPost.categories) {
      this.editingPost.categories = [];
    }

    if (checkbox.checked) {
      this.editingPost.categories.push(categoryId);
    } else {
      this.editingPost.categories = this.editingPost.categories.filter(id => id !== categoryId);
    }
  }

  toggleExpand(id: number): void {
    if (this.expandedPostIds.has(id)) {
      this.expandedPostIds.delete(id);
    } else {
      this.expandedPostIds.add(id);
      this.loadComments(id);
      if (!this.newComment[id]) {
        this.newComment[id] = { content: "" }; // Inicializamos el contenido del comentario en vacio
      }
    }
  }

  // Funcion para cargar comentarios
  loadComments(postId: number): void {
    this.blogService.getComments(postId).subscribe({
      next: (comments) => this.commentsMap.set(postId, comments),
      error: (err) => console.error('Error loading comments', err)
    });
  }

  // Funcion para enviar un nuevo comentario
  submitComment(postId: number): void {
    const commentData = this.newComment[postId];
    if (!commentData.content) return;

    this.blogService.addComment(postId, { content: commentData.content }).subscribe({
      next: () => {
        this.newComment[postId] = { content: "" };
        this.loadComments(postId);
      },
      error: (err) => alert("Error saving comment")
    });
  }

  isExpanded(id: number): boolean {
    return this.expandedPostIds.has(id);
  }

  startEdit(post: BlogPost): void {
    this.editingPostId = post.id;
    this.editingPost = { ...post };
  }

  saveEdit(): void {
    if (this.editingPostId && this.editingPost.id) {
      this.blogService.updatePost(this.editingPostId, this.editingPost).subscribe({
        next: () => {
          alert('Post updated successfully');
          this.cancelEdit();
          this.loadPosts();
        },
        error: (error) => {
          console.error('Error updating post:', error);
          alert('Error updating post. Please try again.');
        }
      });
    }
  }

  cancelEdit(): void {
    this.editingPostId = null;
    this.editingPost = {};
  }

  collapseAll(): void {
    this.expandedPostIds.clear();
  }

  deletePost(id: number): void {
    if (confirm('Are you sure you want to delete this post?')) {
      this.blogService.deletePost(id).subscribe({
        next: () => {
          alert('Post deleted successfully');
          this.loadPosts();
        },
        error: (error) => {
          console.error('Error deleting post:', error);
          alert('Error deleting post. Please try again.');
        }
      });
    }
  }

  /* filterPosts(): void {
    this.cancelEdit();
    this.collapseAll();
    if (!this.searchTerm.trim()) {
      this.filteredPosts = [...this.posts];
    } else {
      const term = this.searchTerm.toLowerCase();
      this.filteredPosts = this.posts.filter(post => 
        post.title.toLowerCase().includes(term) || 
        post.content.toLowerCase().includes(term)
      );
    }
  } */
  
  /* Cambio el filterPosts para usar el searchTerm en la llamada al backend */
  
  filterPosts(): void {
    this.cancelEdit();
    this.collapseAll();
    // Llamo al server con el termino actual de busqueda
    this.loadPosts(this.searchTerm);
  }
}

