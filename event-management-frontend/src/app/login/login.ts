import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, CommonModule, RouterModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  private http = inject(HttpClient);
  loginForm: FormGroup;
  showPw = false;
  loading = false;
  errorMsg = '';
  private returnUrl = '/events';

  constructor(private fb: FormBuilder, private router: Router, private route: ActivatedRoute) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
    this.returnUrl = this.route.snapshot.queryParamMap.get('returnUrl') || '/events';
  }

  onSubmit() {
    if (this.loginForm.invalid) return;
    this.loading = true;
    this.errorMsg = '';
    this.http.post('http://localhost:8081/users/login', this.loginForm.value, { withCredentials: true })
      .subscribe({
        next: (res: any) => {
          localStorage.setItem('id', res.id);
          localStorage.setItem('fullName', res.fullName);
          localStorage.setItem('email', res.email);
          window.location.href = this.returnUrl;
        },
        error: (err) => {
          this.loading = false;
          this.errorMsg = err.error?.message || 'Giriş başarısız.';
        }
      });
  }
}
