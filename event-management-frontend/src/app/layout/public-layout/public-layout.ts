import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-public-layout',
  standalone: true,
  imports: [RouterModule, FormsModule],
  templateUrl: './public-layout.html',
})
export class PublicLayout {
  searchQuery = '';
  menuOpen = false;

  constructor(private router: Router, private http: HttpClient) {}

  get isLoggedIn(): boolean {
    return !!localStorage.getItem('id');
  }

  getUserInitials(): string {
    const name = localStorage.getItem('fullName') || '';
    return name.split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2) || 'U';
  }

  getFullName(): string {
    return localStorage.getItem('fullName') || 'Kullanıcı';
  }

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

  onSearch() {
    if (this.searchQuery.trim()) {
      this.router.navigate(['/search'], { queryParams: { q: this.searchQuery } });
      this.searchQuery = '';
    }
  }

  logout() {
    this.menuOpen = false;
    this.http.post('http://localhost:8081/users/logout', {}, { withCredentials: true }).subscribe({
      complete: () => this.clearAndRedirect(),
      error: () => this.clearAndRedirect()
    });
  }

  private clearAndRedirect() {
    localStorage.clear();
    this.router.navigate(['/events']);
  }
}
