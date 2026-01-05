import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface BlogPost {
  id: number;
  title: string;
  content: string;
  categories: number[];             // Id de categorías asociadas
  category_details?: Category[];    // Categorías detalladas
  created_at: string;
  updated_at: string;
}

/* Creo la interfaz para los comentarios */
export interface BlogComment {
  id: number;
  post_id: number;
  author: string;
  content: string;
  created_at: string;
}

/* Creo la interfaz para las categorías */
export interface Category {
  id: number;
  name: string;
}

@Injectable({
  providedIn: 'root'
})
export class BlogService {
  private apiUrl = 'http://localhost:8000/api';

  constructor(private http: HttpClient) {}

  /* getPosts(): Observable<BlogPost[]> {
    return this.http.get<BlogPost[]>(`${this.apiUrl}/posts/`);
  } */

  /* Cambio el getPosts para poder filtrar si es que hay algun termino de busqueda */

  getPosts(searchTerm?: string): Observable<BlogPost[]> {
    let params = new HttpParams();
    if (searchTerm) {
      params = params.set("search", searchTerm);               // El nombre "search" debe coincidir con el de views.py
    }
    return this.http.get<BlogPost[]>(`${this.apiUrl}/posts/`, { params });
  }

  getPost(id: number): Observable<BlogPost> {
    return this.http.get<BlogPost>(`${this.apiUrl}/posts/${id}/`);
  }

  createPost(post: Partial<BlogPost>): Observable<BlogPost> {
    return this.http.post<BlogPost>(`${this.apiUrl}/posts/`, post);
  }

  updatePost(id: number, post: Partial<BlogPost>): Observable<BlogPost> {
    return this.http.put<BlogPost>(`${this.apiUrl}/posts/${id}/`, post);
  }

  deletePost(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/posts/${id}/`);
  }

  /* Funciones para traer comentarios y añadir comentarios */
  
  getComments(postId: number) {
    return this.http.get<BlogComment[]>(`${this.apiUrl}/posts/${postId}/comments/`); 
  }

  addComment(postId: number, comment: Partial<BlogComment>) {
    return this.http.post<BlogComment>(`${this.apiUrl}/posts/${postId}/comments/`, comment);
  }
  /* Funciones para traer categorías */
  getCategories(): Observable<Category[]> {
    return this.http.get<Category[]>(`${this.apiUrl}/categories/`);
  }
}