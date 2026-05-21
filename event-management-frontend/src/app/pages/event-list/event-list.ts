import { HttpClient } from '@angular/common/http';
import { Component, inject, signal, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { NgClass, DatePipe, SlicePipe } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { register } from 'swiper/element/bundle';
register();

interface EventResponseDto {
  id: number;
  title: string;
  description: string;
  location: string;
  eventDate: string;      // date → eventDate
  eventCategory: string;  // category → eventCategory
  participantCount: number; // capacity → participantCount
  eventStatus: string;
  eventTime: string;
  ownerFullName: string;
}
interface PageResponse {
  content: EventResponseDto[];
  totalPages: number;
  totalElements: number;
}


@Component({
  selector: 'app-event-list',
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  imports: [MatCardModule,
  MatButtonModule,
  MatIconModule,RouterModule, DatePipe, SlicePipe,NgClass],
  templateUrl: './event-list.html',
  styleUrls: ['./event-list.css']
})
export class EventList {

  upcomingEvents = signal<EventResponseDto[]>([]);
  private http = inject(HttpClient);
  events = signal<EventResponseDto[]>([]);
  pages = signal<number[]>([]);
  activePage = signal<number>(0);
  loading = signal<boolean>(false);

ngOnInit() {
  this.getUpcomingEvents();
  this.getAllPublished(0);
}
  getCategoryEmoji(category: string): string {
  const map: Record<string, string> = {
    MUSIC:      '🎵',
    SPORT:      '⚽',
    TECHNOLOGY: '💻',
    ART:        '🎨',
    EDUCATION:  '📚',
    FOOD:       '🍕',
    BUSINESS:   '💼',
    OTHER:      '📌'
  };
  return map[category] ?? '📌';
}



  getAllPublished(page: number = 0) {
    this.activePage.set(page);
    this.loading.set(true);
    this.http.get<PageResponse>(`http://localhost:8081/event?page=${page}&size=9`, { withCredentials: true }).subscribe({
      next: (res) => {
         console.log(res.content[0]);
        this.events.set(res.content);
        this.pages.set(Array.from({ length: res.totalPages }, (_, i) => i));
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Error fetching events:', err);
        this.loading.set(false);
      }
    });
  }

  getBadgeClass(category: string): string {
  const map: Record<string, string> = {
    MUSIC: 'badge-music',
    SPORT: 'badge-sport',
    TECHNOLOGY: 'badge-tech',
    ART: 'badge-art',
    EDUCATION: 'badge-education',
    FOOD: 'badge-food',
    BUSINESS: 'badge-business',
    OTHER: 'badge-other'
  };
  return 'event-badge ' + (map[category] ?? 'badge-other');
}

getCategoryLabel(category: string): string {
  const map: Record<string, string> = {
    MUSIC: '🎵 Müzik',
    SPORT: '⚽ Spor',
    TECHNOLOGY: '💻 Teknoloji',
    ART: '🎨 Sanat',
    EDUCATION: '📚 Eğitim',
    FOOD: '🍕 Yemek',
    BUSINESS: '💼 İş',
    OTHER: '📌 Diğer'
  };
  return map[category] ?? category;
}



//slider ucun


getUpcomingEvents() {
  this.http.get<EventResponseDto[]>(`http://localhost:8081/event/upcoming?days=7`, { withCredentials: true })
    .subscribe({
      next: (res) => this.upcomingEvents.set(res),
      error: (err) => console.error('Error fetching upcoming events:', err)
    });
}
}