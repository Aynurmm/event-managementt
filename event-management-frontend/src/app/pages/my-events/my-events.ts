import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { RouterModule } from '@angular/router';
import { DatePipe, SlicePipe } from '@angular/common';
import { MatMenuModule } from '@angular/material/menu';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { ConfirmDialog } from '../confirm-dialog/confirm-dialog';
import { CommonModule } from '@angular/common';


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
  imports: [RouterModule, DatePipe, SlicePipe,CommonModule, MatMenuModule, MatIconModule, MatButtonModule,MatButtonModule, MatDialogModule],
  templateUrl: './my-events.html',
  styleUrls: ['./my-events.css']
})
export class MyEvents {
  private dialog = inject(MatDialog);

  private http = inject(HttpClient);
  events = signal<EventResponseDto[]>([]);
  pages = signal<number[]>([]);
  activePage = signal<number>(0);
  loading = signal<boolean>(false);

  ngOnInit() {
    this.getMyEvents(0);
  }

  getCategoryEmoji(category: string): string {
    const map: Record<string, string> = {
      MUSIC: '🎵', SPORT: '⚽', TECHNOLOGY: '💻',
      ART: '🎨', EDUCATION: '📚', FOOD: '🍕',
      BUSINESS: '💼', OTHER: '📌'
    };
    return map[category] ?? '📌';
  }
getBadgeClass(category: string): string {
  switch (category) {
    case 'Müzik': return 'badge-music';
    case 'Teknoloji': return 'badge-tech';
    case 'Sanat': return 'badge-art';
    case 'Spor': return 'badge-sport';
    case 'Eğitim': return 'badge-education';
    case 'Yemek': return 'badge-food';
    case 'İş': return 'badge-business';
    default: return 'badge-other';
  }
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


  getMyEvents(page: number = 0) {
    this.activePage.set(page);
    this.loading.set(true);
    this.http.get<PageResponse>(`http://localhost:8081/event/my-events?page=${page}&size=9`, { withCredentials: true }).subscribe({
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

  publish(id: number) {
    this.http.patch(`http://localhost:8081/event/${id}/publish`, {}, { withCredentials: true }).subscribe({
      next: () => this.getMyEvents(this.activePage()),
      error: (err) => console.error(err)
    });
  }

  deleteEvent(id: number) {
  const ref = this.dialog.open(ConfirmDialog, {
    width: '400px',
    data: {
      title: 'Etkinliği sil',
      message: 'Bu etkinliği silmek istediğinize emin misiniz? Bu işlem geri alınamaz.',
      confirmText: 'Evet, sil',
      cancelText: 'İptal'
    }
  });

  ref.afterClosed().subscribe(result => {
    if (result) {
      this.http.delete(`http://localhost:8081/event/${id}`, { withCredentials: true }).subscribe({
        next: () => this.getMyEvents(this.activePage()),
        error: (err) => console.error(err)
      });
    }
  });
}

archive(id: number) {
  const ref = this.dialog.open(ConfirmDialog, {
    width: '400px',
    data: {
      title: 'Etkinliği arşivle',
      message: 'Bu etkinliği arşivlemek istediğinize emin misiniz?',
      confirmText: 'Evet, arşivle',
      cancelText: 'İptal'
    }
  });

  ref.afterClosed().subscribe(result => {
    if (result) {
      this.http.patch(`http://localhost:8081/event/${id}/archive`, {}, { withCredentials: true }).subscribe({
        next: () => this.getMyEvents(this.activePage()),
        error: (err) => console.error(err)
      });
    }
  });
}

pause(id: number) {
  const ref = this.dialog.open(ConfirmDialog, {
    width: '400px',
    data: {
      title: 'Etkinliği duraklat',
      message: 'Bu etkinliği duraklatmak istediğinize emin misiniz?',
      confirmText: 'Evet, duraklat',
      cancelText: 'İptal'
    }
  });

  ref.afterClosed().subscribe(result => {
    if (result) {
      this.http.patch(`http://localhost:8081/event/${id}/pause`, {}, { withCredentials: true }).subscribe({
        next: () => this.getMyEvents(this.activePage()),
        error: (err) => console.error(err)
      });
    }
  });
}
}