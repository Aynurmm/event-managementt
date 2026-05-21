import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { DatePipe } from '@angular/common';

interface EventResponseDto {
  id: number;
  title: string;
  description: string;
  location: string;
  eventDate: string;
  eventTime: string;
  eventCategory: string;
  eventStatus: string;
  participantCount: number;
  ownerFullName: string;
  createdAt: string;
}

const CATEGORY_EMOJI: Record<string, string> = {
  MUSIC: '🎵', SPORT: '⚽', TECHNOLOGY: '💻',
  ART: '🎨', EDUCATION: '📚', FOOD: '🍕',
  BUSINESS: '💼', OTHER: '📌'
};

@Component({
  selector: 'app-event-detail',
  standalone: true,
  imports: [RouterModule, DatePipe],
  templateUrl: './event-detail.html',
  styleUrls: ['./event-detail.css']
})
export class EventDetail {
  private http = inject(HttpClient);
  private route = inject(ActivatedRoute);

  event = signal<EventResponseDto | null>(null);
  loading = signal(true);
  error = signal('');

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    this.http.get<EventResponseDto>(`http://localhost:8081/event/${id}`, { withCredentials: true }).subscribe({
      next: (res) => {
        this.event.set(res);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set('Etkinlik bulunamadı.');
        this.loading.set(false);
        console.error(err);
      }
    });
  }

  getEmoji(category: string): string {
    return CATEGORY_EMOJI[category] ?? '📌';
  }
}