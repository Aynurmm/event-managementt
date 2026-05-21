import { Component } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-navbar',
  standalone: true,
 imports: [MatToolbarModule,
   MatButtonModule,
    MatMenuModule,
    MatIconModule, 
    RouterModule,
     FormsModule
    ],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css']
})
export class Navbar {
  constructor(private router: Router) {}
logout() {
  sessionStorage.removeItem('user');
  localStorage.removeItem('user');
  this.router.navigate(['/login']);
}
  searchQuery = '';

onSearch() {
  if (this.searchQuery.trim()) {
    this.router.navigate(['/search'], { queryParams: { q: this.searchQuery } });
  }
}
}
