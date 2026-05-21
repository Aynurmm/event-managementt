import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

interface EventRequestDto {
  title: string;
  description: string;
  eventCategory: string;
  location: string;
  eventDate: string;
  eventTime: string;
}

const CATEGORIES = [
  { value: 'MUSIC',      label: 'Müzik',     emoji: '🎵' },
  { value: 'SPORT',      label: 'Spor',      emoji: '⚽' },
  { value: 'TECHNOLOGY', label: 'Teknoloji', emoji: '💻' },
  { value: 'ART',        label: 'Sanat',     emoji: '🎨' },
  { value: 'EDUCATION',  label: 'Eğitim',    emoji: '📚' },
  { value: 'FOOD',       label: 'Yemek',     emoji: '🍕' },
  { value: 'BUSINESS',   label: 'İş',        emoji: '💼' },
  { value: 'OTHER',      label: 'Diğer',     emoji: '📌' },
];

@Component({
  selector: 'app-event-create',
  standalone: true,
  imports: [RouterModule, FormsModule],
  templateUrl: './event-create.html',
  styleUrls: ['./event-create.css']
})
export class EventCreate {
  private http = inject(HttpClient);
  private router = inject(Router);

  categories = CATEGORIES;
  loading = signal(false);
  error = signal('');

  form: EventRequestDto = {
    title: '',
    description: '',
    eventCategory: '',
    location: '',
    eventDate: '',
    eventTime: '',
  };

  selectCategory(value: string) {
    this.form.eventCategory = value;
  }

  submit() {
    if (!this.form.title || !this.form.eventCategory || !this.form.location || !this.form.eventDate || !this.form.eventTime) {
      this.error.set('Lütfen zorunlu alanları doldurun.');
      return;
    }

    this.loading.set(true);
    this.error.set('');

    this.http.post('http://localhost:8081/event/create', this.form, { withCredentials: true }).subscribe({
      next: () => {
        this.loading.set(false);
        this.router.navigate(['/events']);
      },
      error: (err) => {
        this.loading.set(false);
        this.error.set('Etkinlik oluşturulamadı. Tekrar deneyin.');
        console.error(err);
      }
    });
  }
}