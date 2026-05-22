import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterModule, FormsModule],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css']
})
export class Navbar {
  searchQuery = '';
  menuOpen = false;

  constructor(private router: Router, private http: HttpClient) {}

  getUserInitials(): string {
    const name = localStorage.getItem('fullName') || '';
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || 'U';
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
  console.log('LOGOUT CLICKED');

  const confirmLogout = confirm('Çıkış yapmak istediğinize emin misiniz?');

  if (!confirmLogout) return;

  this.menuOpen = false;

  this.http.post('http://localhost:8081/users/logout', {}, { withCredentials: true }).subscribe({
    complete: () => this.clearAndRedirect(),
    error: () => this.clearAndRedirect()
  });
}
  private clearAndRedirect() {
    localStorage.clear();
    this.router.navigate(['/login']);
  }
}
