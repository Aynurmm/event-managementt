import { HttpClient } from '@angular/common/http';
import { Component, inject, signal, computed } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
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
  ownerId: number;
  createdAt: string;
}

interface ParticipantDto {
  id: number;
  fullName: string;
  email: string;
}

const CATEGORY_MAP: Record<string, string> = {
  MUSIC: '🎵 Müzik', SPORT: '⚽ Spor', TECHNOLOGY: '💻 Teknoloji',
  ART: '🎨 Sanat', EDUCATION: '📚 Eğitim', FOOD: '🍕 Yemek',
  BUSINESS: '💼 İş', OTHER: '📌 Diğer'
};

@Component({
  selector: 'app-event-detail',
  standalone: true,
  imports: [RouterModule, DatePipe, CommonModule],
  templateUrl: './event-detail.html',
  styleUrls: ['./event-detail.css']
})
export class EventDetail {
  private http = inject(HttpClient);
  private route = inject(ActivatedRoute);

  event = signal<EventResponseDto | null>(null);
  loading = signal(true);
  error = signal('');
  joined = signal(false);
  participants = signal<ParticipantDto[]>([]);
  showParticipants = signal(false);
  joinLoading = signal(false);

  isOwner = computed(() => {
    const e = this.event();
    if (!e) return false;
    return String(e.ownerId) === localStorage.getItem('id');
  });

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    this.http.get<EventResponseDto>(`http://localhost:8081/event/${id}`, { withCredentials: true }).subscribe({
      next: (res) => {
        this.event.set(res);
        this.loading.set(false);
        if (this.isOwner()) {
          this.loadParticipants(res.id);
        } else {
          this.http.get<any>(`http://localhost:8081/${id}/is-joined`, { withCredentials: true })
            .subscribe({ next: (r) => this.joined.set(r.joined) });
        }
      },
      error: () => {
        this.error.set('Etkinlik bulunamadı.');
        this.loading.set(false);
      }
    });
  }

  loadParticipants(eventId: number) {
    this.http.get<any>(`http://localhost:8081/${eventId}/participants?page=0&size=50`, { withCredentials: true })
      .subscribe({ next: (res) => this.participants.set(res.content ?? []) });
  }

  getCategoryLabel(cat: string): string {
    return CATEGORY_MAP[cat] ?? cat;
  }

  join() {
    const id = this.event()?.id;
    if (!id) return;
    this.joinLoading.set(true);
    this.http.post(`http://localhost:8081/${id}/join`, {}, { withCredentials: true }).subscribe({
      next: () => {
        this.joined.set(true);
        this.joinLoading.set(false);
        this.event.update(e => e ? { ...e, participantCount: e.participantCount + 1 } : e);
      },
      error: (err) => {
        this.joinLoading.set(false);
        alert(err.error?.message || 'Katılım başarısız.');
      }
    });
  }

  leave() {
    const id = this.event()?.id;
    if (!id) return;
    this.joinLoading.set(true);
    this.http.delete(`http://localhost:8081/${id}/leave`, { withCredentials: true }).subscribe({
      next: () => {
        this.joined.set(false);
        this.joinLoading.set(false);
        this.event.update(e => e ? { ...e, participantCount: Math.max(0, e.participantCount - 1) } : e);
      },
      error: (err) => {
        this.joinLoading.set(false);
        alert(err.error?.message || 'İşlem başarısız.');
      }
    });
  }

  toggleParticipants() {
    this.showParticipants.update(v => !v);
  }
}
