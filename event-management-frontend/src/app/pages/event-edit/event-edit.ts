import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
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
  selector: 'app-event-edit',
  standalone: true,
  imports: [RouterModule, FormsModule],
  templateUrl: './event-edit.html',
  styleUrls: ['./event-edit.css']
})
export class EventEdit {
  private http = inject(HttpClient);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  categories = CATEGORIES;
  loading = signal(false);
  error = signal('');
  eventId!: number;

  form: EventRequestDto = {
    title: '',
    description: '',
    eventCategory: '',
    location: '',
    eventDate: '',
    eventTime: '',
  };

  ngOnInit() {
    this.eventId = +this.route.snapshot.paramMap.get('id')!;
    this.loadEvent();
  }

  loadEvent() {
    this.loading.set(true);
    this.http.get<any>(`http://localhost:8081/event/${this.eventId}`, { withCredentials: true }).subscribe({
      next: (event) => {
        this.form.title = event.title;
        this.form.description = event.description;
        this.form.eventCategory = event.eventCategory;
        this.form.location = event.location;
        this.form.eventDate = event.eventDate;
        this.form.eventTime = event.eventTime;
        this.loading.set(false);
      },
      error: (err) => {
        console.error(err);
        this.loading.set(false);
      }
    });
  }

  selectCategory(value: string) {
    this.form.eventCategory = value;
  }

  update() {
    if (!this.form.title || !this.form.eventCategory || !this.form.location || !this.form.eventDate || !this.form.eventTime) {
      this.error.set('Lütfen zorunlu alanları doldurun.');
      return;
    }

    this.loading.set(true);
    this.error.set('');

    this.http.put(`http://localhost:8081/event/${this.eventId}`, this.form, { withCredentials: true }).subscribe({
      next: () => {
        this.loading.set(false);
        this.router.navigate(['/my-events']);
      },
      error: (err) => {
        this.loading.set(false);
        this.error.set('Güncelleme başarısız.');
        console.error(err);
      }
    });
  }
}