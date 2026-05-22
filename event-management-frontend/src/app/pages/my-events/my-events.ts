import { HttpClient } from '@angular/common/http';
import { Component, inject, signal, computed } from '@angular/core';
import { RouterModule } from '@angular/router';
import { DatePipe, CommonModule } from '@angular/common';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { ConfirmDialog } from '../confirm-dialog/confirm-dialog';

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
  selector: 'app-my-events',
  standalone: true,
  imports: [RouterModule, DatePipe, CommonModule, MatDialogModule],
  templateUrl: './my-events.html',
  styleUrls: ['./my-events.css']
})
export class MyEvents {
  private dialog = inject(MatDialog);
  private http = inject(HttpClient);

  activeTab = signal<'published' | 'paused' | 'archived'>('published');
  allEvents = signal<EventResponseDto[]>([]);
  pages = signal<number[]>([]);
  activePage = signal<number>(0);
  loading = signal<boolean>(false);

  publishedEvents = computed(() => this.allEvents().filter(e => e.eventStatus === 'PUBLISHED'));
  pausedEvents    = computed(() => this.allEvents().filter(e => e.eventStatus === 'PAUSED'));
  archivedEvents  = computed(() => this.allEvents().filter(e => e.eventStatus === 'ARCHIVED'));
  totalParticipants = computed(() => this.allEvents().reduce((s, e) => s + e.participantCount, 0));

  tabEvents = computed(() => {
    const t = this.activeTab();
    if (t === 'published') return this.publishedEvents();
    if (t === 'paused')    return this.pausedEvents();
    return this.archivedEvents();
  });

  ngOnInit() { this.getMyEvents(0); }

  switchTab(tab: 'published' | 'paused' | 'archived') {
    this.activeTab.set(tab);
  }

  getMyEvents(page: number = 0) {
    this.activePage.set(page);
    this.loading.set(true);
    this.http.get<PageResponse>(
      `http://localhost:8081/event/my-events?page=${page}&size=50`,
      { withCredentials: true }
    ).subscribe({
      next: (res) => {
        this.allEvents.set(res.content);
        this.pages.set(Array.from({ length: res.totalPages }, (_, i) => i));
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }

  pause(id: number) {
    const ref = this.dialog.open(ConfirmDialog, {
      width: '460px',
      data: { title: 'Etkinliği Duraklat', message: 'Bu etkinliği duraklatmak istiyor musunuz? Katılımcılar etkinliği göremeyecek.', confirmText: 'Evet, Duraklat', cancelText: 'İptal' }
    });
    ref.afterClosed().subscribe(result => {
      if (result) {
        this.http.patch(`http://localhost:8081/event/${id}/pause`, {}, { withCredentials: true })
          .subscribe({ next: () => this.getMyEvents(this.activePage()) });
      }
    });
  }

  publish(id: number) {
    const ref = this.dialog.open(ConfirmDialog, {
      width: '460px',
      data: { title: 'Etkinliği Yayımla', message: 'Bu etkinliği yeniden yayımlamak istiyor musunuz?', confirmText: 'Evet, Yayımla', cancelText: 'İptal' }
    });
    ref.afterClosed().subscribe(result => {
      if (result) {
        this.http.patch(`http://localhost:8081/event/${id}/publish`, {}, { withCredentials: true })
          .subscribe({
            next: () => this.getMyEvents(this.activePage()),
            error: (err: any) => {
              this.dialog.open(ConfirmDialog, {
                width: '460px',
                data: { title: 'Hata', message: err.error?.message || 'Tarihi geçmiş etkinlik yayımlanamaz.', confirmText: 'Tamam', hideCancel: true }
              });
            }
          });
      }
    });
  }

  archive(id: number) {
    const ref = this.dialog.open(ConfirmDialog, {
      width: '460px',
      data: { title: 'Etkinliği Arşivle', message: 'Bu etkinliği arşivlemek istiyor musunuz?', confirmText: 'Evet, Arşivle', cancelText: 'İptal' }
    });
    ref.afterClosed().subscribe(result => {
      if (result) {
        this.http.patch(`http://localhost:8081/event/${id}/archive`, {}, { withCredentials: true })
          .subscribe({ next: () => this.getMyEvents(this.activePage()) });
      }
    });
  }

  deleteEvent(id: number) {
    const ref = this.dialog.open(ConfirmDialog, {
      width: '460px',
      data: { title: 'Etkinliği Sil', message: 'Bu etkinliği silmek istediğinize emin misiniz? Bu işlem geri alınamaz.', confirmText: 'Evet, Sil', cancelText: 'İptal' }
    });
    ref.afterClosed().subscribe(result => {
      if (result) {
        this.http.delete(`http://localhost:8081/event/${id}`, { withCredentials: true })
          .subscribe({ next: () => this.getMyEvents(this.activePage()) });
      }
    });
  }

  getCategoryEmoji(category: string): string {
    const map: Record<string, string> = {
      MUSIC: '🎵', SPORT: '⚽', TECHNOLOGY: '💻',
      ART: '🎨', EDUCATION: '📚', FOOD: '🍕',
      BUSINESS: '💼', OTHER: '📌'
    };
    return map[category] ?? '📌';
  }
}
