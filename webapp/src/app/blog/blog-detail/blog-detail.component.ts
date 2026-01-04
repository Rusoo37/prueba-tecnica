import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { BlogService, BlogPost, Category } from '../blog.service';

@Component({
  selector: 'app-blog-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './blog-detail.component.html',
  styleUrls: ['./blog-detail.component.css']
})
export class BlogDetailComponent implements OnInit {
  post: Partial<BlogPost> = { title: '', content: '', categories: [] };

  availableCategories: Category[] = [];       // Aca se guardan las categorias 

  constructor(
    private router: Router,
    private blogService: BlogService
  ) {}

  ngOnInit(): void {
    this.loadCategories();                     // Al iniciar cargamos las categorías disponibles
  }

  /* Cargamos las categorías disponibles */
  loadCategories(): void {
    this.blogService.getCategories().subscribe({
      next: (cats) => {
        this.availableCategories = cats;
      },
      error: (error) => {
        console.error('Error loading categories:', error);
      }
    });
  }

  /* Manejador de cambio en la selección de categorías */
  onCategoryChange(categoryId: number, event: Event): void {
    const checkbox = event.target as HTMLInputElement;
    
    // Nos aseguramos de que categories exista
    if (!this.post.categories) {
      this.post.categories = [];
    }

    if (checkbox.checked) {
      // Si el usuario marca la casilla, agregamos el id al array
      this.post.categories.push(categoryId);
    } else {
      // Si el usuario la desmarca, quitamos el id usando filter
      this.post.categories = this.post.categories.filter(id => id !== categoryId);
    }
  }

  savePost(): void {
    this.blogService.createPost(this.post).subscribe({
      next: (newPost) => {
        alert('Post created successfully');
        this.router.navigate(['/posts']);
      },
      error: (error) => {
        console.error('Error creating post:', error);
        alert('Error creating post. Please try again.');
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/posts']);
  }
}

