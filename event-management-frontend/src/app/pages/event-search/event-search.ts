import { HttpClient } from '@angular/common/http';
import { Component, signal } from '@angular/core';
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
}

interface PageResponse {
  content: EventResponseDto[];
  totalPages: number;
  totalElements: number;
}

@Component({
  selector: 'app-event-search',
  standalone: true,
  imports: [RouterModule, DatePipe],
  templateUrl: './event-search.html',
  styleUrls: ['./event-search.css']
})
export class EventSearch {
  searchQuery = signal('');
  events = signal<EventResponseDto[]>([]);
  pages = signal<number[]>([]);
  activePage = signal<number>(0);
  loading = signal<boolean>(false);
  totalElements = signal<number>(0);

  constructor(private route: ActivatedRoute, private http: HttpClient) {
    this.route.queryParams.subscribe(params => {
      const keyword = params['q'];
      this.searchQuery.set(keyword);
      this.search(0);
    });
  }

  getCategoryLabel(category: string): string {
    const map: Record<string, string> = {
      MUSIC: '🎵 Müzik', SPORT: '⚽ Spor', TECHNOLOGY: '💻 Teknoloji',
      ART: '🎨 Sanat', EDUCATION: '📚 Eğitim', FOOD: '🍕 Yemek',
      BUSINESS: '💼 İş', OTHER: '📌 Diğer'
    };
    return map[category] ?? category;
  }

  search(page: number = 0) {
    const keyword = this.searchQuery();
    this.activePage.set(page);
    this.loading.set(true);

    const url = `http://localhost:8081/event/search?keyword=${keyword}&page=${page}&size=9`;

    this.http.get<PageResponse>(url).subscribe({
      next: (res) => {
        this.events.set(res.content);
        this.pages.set(Array.from({ length: res.totalPages }, (_, i) => i));
        this.totalElements.set(res.totalElements);
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }
}