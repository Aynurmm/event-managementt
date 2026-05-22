import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { RouterModule } from '@angular/router';
import { DatePipe, CommonModule } from '@angular/common';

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
}

interface PageResponse {
  content: EventResponseDto[];
  totalPages: number;
  totalElements: number;
}

@Component({
  selector: 'app-joined-events',
  standalone: true,
  imports: [RouterModule, DatePipe, CommonModule],
  templateUrl: './joined-events.html',
  styleUrls: ['./joined-events.css']
})
export class JoinedEvents {
  private http = inject(HttpClient);
  events = signal<EventResponseDto[]>([]);
  pages = signal<number[]>([]);
  activePage = signal<number>(0);
  loading = signal<boolean>(false);

  ngOnInit() {
    this.getJoinedEvents(0);
  }

  getCategoryLabel(category: string): string {
    const map: Record<string, string> = {
      MUSIC: '🎵 Müzik', SPORT: '⚽ Spor', TECHNOLOGY: '💻 Teknoloji',
      ART: '🎨 Sanat', EDUCATION: '📚 Eğitim', FOOD: '🍕 Yemek',
      BUSINESS: '💼 İş', OTHER: '📌 Diğer'
    };
    return map[category] ?? category;
  }

  getJoinedEvents(page: number = 0) {
    this.activePage.set(page);
    this.loading.set(true);
    this.http.get<PageResponse>(`http://localhost:8081/joined-events?page=${page}&size=9`, { withCredentials: true }).subscribe({
      next: (res) => {
        this.events.set(res.content);
        this.pages.set(Array.from({ length: res.totalPages }, (_, i) => i));
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Error:', err);
        this.loading.set(false);
      }
    });
  }

  leave(id: number) {
    this.http.delete(`http://localhost:8081/${id}/leave`, { withCredentials: true }).subscribe({
      next: () => this.getJoinedEvents(this.activePage()),
      error: (err) => console.error(err)
    });
  }
}
