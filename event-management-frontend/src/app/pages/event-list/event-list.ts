import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

interface EventResponseDto {
  id: number;
  title: string;
  description: string;
  location: string;
  eventDate: string;
  eventCategory: string;
  participantCount: number;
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
  imports: [RouterModule, DatePipe, FormsModule],
  templateUrl: './event-list.html',
  styleUrls: ['./event-list.css']
})
export class EventList {
  private http = inject(HttpClient);
  private router = inject(Router);

  upcomingEvents = signal<EventResponseDto[]>([]);
  events = signal<EventResponseDto[]>([]);
  pages = signal<number[]>([]);
  activePage = signal<number>(0);
  loading = signal<boolean>(false);
  searchInput = '';

  howItWorks = [
    { icon: 'search', title: 'Etkinlik Ara', desc: 'İlgi alanlarınıza veya konumunuza göre en uygun etkinlikleri saniyeler içinde bulun.' },
    { icon: 'confirmation_number', title: 'Biletini Al', desc: 'Güvenli ödeme altyapısı ile biletinizi anında ayırtın.' },
    { icon: 'celebration', title: 'Anı Yaşa', desc: 'Etkinlik gününde sadece eğlenmeye odaklanın.' }
  ];

  ngOnInit() {
    this.getUpcomingEvents();
    this.getAllPublished(0);
  }

  getAllPublished(page: number = 0) {
    this.activePage.set(page);
    this.loading.set(true);
    this.http.get<PageResponse>(`http://localhost:8081/event?page=${page}&size=9`).subscribe({
      next: (res) => {
        this.events.set(res.content);
        this.pages.set(Array.from({ length: res.totalPages }, (_, i) => i));
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }

  getUpcomingEvents() {
    this.http.get<EventResponseDto[]>(`http://localhost:8081/event/upcoming?days=7`).subscribe({
      next: (res) => this.upcomingEvents.set(res),
      error: () => {}
    });
  }

  onHeroSearch() {
    if (this.searchInput.trim()) {
      this.router.navigate(['/search'], { queryParams: { q: this.searchInput } });
      this.searchInput = '';
    }
  }

  getCategoryLabel(category: string): string {
    const map: Record<string, string> = {
      MUSIC: 'Müzik', SPORT: 'Spor', TECHNOLOGY: 'Teknoloji',
      ART: 'Sanat', EDUCATION: 'Eğitim', FOOD: 'Yemek',
      BUSINESS: 'İş', OTHER: 'Diğer'
    };
    return map[category] ?? category;
  }

  getCategoryIcon(category: string): string {
    const map: Record<string, string> = {
      MUSIC: 'music_note', SPORT: 'sports_soccer', TECHNOLOGY: 'computer',
      ART: 'brush', EDUCATION: 'school', FOOD: 'restaurant',
      BUSINESS: 'business_center', OTHER: 'event'
    };
    return map[category] ?? 'event';
  }

  getCategoryBg(category: string): string {
    const map: Record<string, string> = {
      MUSIC: 'rgba(70,72,212,0.12)', SPORT: 'rgba(0,107,95,0.12)', TECHNOLOGY: 'rgba(164,59,47,0.12)',
      ART: 'rgba(0,134,120,0.12)', EDUCATION: 'rgba(70,72,212,0.12)', FOOD: 'rgba(164,59,47,0.12)',
      BUSINESS: 'rgba(0,107,95,0.12)', OTHER: 'rgba(118,117,134,0.12)'
    };
    return map[category] ?? 'rgba(118,117,134,0.12)';
  }

  getCategoryColor(category: string): string {
    const map: Record<string, string> = {
      MUSIC: '#4648d4', SPORT: '#006b5f', TECHNOLOGY: '#a43b2f',
      ART: '#008678', EDUCATION: '#4648d4', FOOD: '#a43b2f',
      BUSINESS: '#006b5f', OTHER: '#767586'
    };
    return map[category] ?? '#767586';
  }
}
