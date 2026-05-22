import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { RouterModule } from '@angular/router';
import { DatePipe } from '@angular/common';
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
  selector: 'app-profile',
  standalone: true,
  imports: [RouterModule, DatePipe, MatDialogModule],
  templateUrl: './profile.html',
  styleUrls: ['./profile.css']
})
export class Profile {
  private http = inject(HttpClient);
  private dialog = inject(MatDialog);

  activeTab = signal<string>('paused');
  events = signal<EventResponseDto[]>([]);
  pages = signal<number[]>([]);
  activePage = signal<number>(0);
  loading = signal(false);
  userName = signal('');
  userEmail = signal('');

  ngOnInit() {
    this.userName.set(localStorage.getItem('fullName') || 'Kullanıcı');
    this.userEmail.set(localStorage.getItem('email') || '');
    this.switchTab('paused');
  }

  switchTab(tab: string) {
    this.activeTab.set(tab);
    this.loadEvents(0);
  }

  loadEvents(page: number = 0) {
    this.activePage.set(page);
    this.loading.set(true);

    let url = '';
    if (this.activeTab() === 'archived') {
      url = `http://localhost:8081/event/archived-events?page=${page}&size=9`;
    } else {
      url = `http://localhost:8081/event/paused-events?page=${page}&size=9`;
    }

    this.http.get<PageResponse>(url, { withCredentials: true }).subscribe({
      next: (res) => {
        this.events.set(res.content);
        this.pages.set(Array.from({ length: res.totalPages }, (_, i) => i));
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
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

  getUserInitials(): string {
    return this.userName()
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  }

  unarchive(id: number) {
    const ref = this.dialog.open(ConfirmDialog, {
      width: '400px',
      data: {
        title: 'Arşivden çıkar',
        message: 'Bu etkinliği arşivden çıkarmak istediğinize emin misiniz?',
        confirmText: 'Evet, çıkar',
        cancelText: 'İptal'
      }
    });

    ref.afterClosed().subscribe(result => {
      if (result) {
        this.http.patch(`http://localhost:8081/event/${id}/publish`, {}, { withCredentials: true }).subscribe({
          next: () => this.loadEvents(this.activePage()),
          error: (err: any) => {
            this.dialog.open(ConfirmDialog, {
              width: '400px',
              data: { title: 'Hata', message: err.error?.message || 'Tarihi geçmiş etkinlik yayımlanamaz.', confirmText: 'Tamam', hideCancel: true }
            });
          }
        });
      }
    });
  }

  archive(id: number) {
    const ref = this.dialog.open(ConfirmDialog, {
      width: '400px',
      data: { title: 'Arşivle', message: 'Bu etkinliği arşivlemek istiyor musunuz?', confirmText: 'Evet, arşivle', cancelText: 'İptal' }
    });
    ref.afterClosed().subscribe(result => {
      if (result) {
        this.http.patch(`http://localhost:8081/event/${id}/archive`, {}, { withCredentials: true })
          .subscribe({ next: () => this.loadEvents(this.activePage()) });
      }
    });
  }

  publish(id: number) {
    const ref = this.dialog.open(ConfirmDialog, {
      width: '400px',
      data: {
        title: 'Yeniden yayımla',
        message: 'Bu etkinliği yeniden yayımlamak istediğinize emin misiniz?',
        confirmText: 'Evet, yayımla',
        cancelText: 'İptal'
      }
    });

    ref.afterClosed().subscribe(result => {
      if (result) {
        this.http.patch(`http://localhost:8081/event/${id}/publish`, {}, { withCredentials: true }).subscribe({
          next: () => this.loadEvents(this.activePage()),
          error: (err: any) => {
            this.dialog.open(ConfirmDialog, {
              width: '400px',
              data: { title: 'Hata', message: err.error?.message || 'İşlem başarısız.', confirmText: 'Tamam', hideCancel: true }
            });
          }
        });
      }
    });
  }
}