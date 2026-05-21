  import { Component, inject } from '@angular/core';
  import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
  import { CommonModule } from '@angular/common';
  import { RouterModule } from '@angular/router';
  import { HttpClient } from '@angular/common/http';
  import { Router } from '@angular/router';

  @Component({
    selector: 'app-login',
    imports: [ReactiveFormsModule, CommonModule, RouterModule],
    templateUrl: './login.html',
    styleUrl: './login.css'
  })
  export class Login {
    private http = inject(HttpClient);
    loginForm: FormGroup;

    constructor(private fb: FormBuilder, private router: Router) {
  this.loginForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });
}

  onSubmit() {
  if (this.loginForm.valid) {
    this.http.post('http://localhost:8081/users/login', this.loginForm.value, { withCredentials: true })
      .subscribe({
        next: (response: any) => {
          const { id, fullName, email } = response;
          localStorage.setItem('id', id);
          localStorage.setItem('fullName', fullName);
          localStorage.setItem('email', email);
          window.location.href = '/events'; // hocanın yaptığı gibi
        },
        error: (error) => {
          alert('Login failed: ' + error.error.message);
        }
      });
  }
}

  }