import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';

@Component({
  selector: 'app-confirm-dialog',
  standalone: true,
  imports: [MatDialogModule],
  template: `
    <div style="padding:32px;min-width:360px;max-width:440px;font-family:'Inter',sans-serif">
      <!-- Icon -->
      <div style="width:56px;height:56px;border-radius:16px;background:linear-gradient(135deg,rgba(70,72,212,0.12),rgba(96,99,238,0.08));display:flex;align-items:center;justify-content:center;margin-bottom:20px">
        <span class="material-symbols-outlined" style="font-size:28px;color:#4648d4">{{ data.hideCancel ? 'info' : 'help' }}</span>
      </div>

      <!-- Title -->
      <h2 style="font-family:'Plus Jakarta Sans',sans-serif;font-size:20px;font-weight:700;color:#131b2e;letter-spacing:-0.02em;margin:0 0 10px">
        {{ data.title }}
      </h2>

      <!-- Message -->
      <p style="font-size:15px;color:#464554;line-height:1.6;margin:0 0 28px">
        {{ data.message }}
      </p>

      <!-- Actions -->
      <div style="display:flex;justify-content:flex-end;gap:12px">
        @if (!data.hideCancel) {
          <button (click)="dialogRef.close(false)"
                  style="padding:10px 22px;border-radius:8px;border:1.5px solid #c7c4d7;background:#fff;font-family:'Hanken Grotesk',sans-serif;font-size:14px;font-weight:600;color:#464554;cursor:pointer;transition:all 0.2s"
                  (mouseenter)="$any($event.target).style.borderColor='#4648d4';$any($event.target).style.color='#4648d4'"
                  (mouseleave)="$any($event.target).style.borderColor='#c7c4d7';$any($event.target).style.color='#464554'">
            {{ data.cancelText || 'İptal' }}
          </button>
        }
        <button (click)="dialogRef.close(true)"
                style="padding:10px 22px;border-radius:8px;border:none;background:linear-gradient(135deg,#4648d4,#6063ee);color:#fff;font-family:'Hanken Grotesk',sans-serif;font-size:14px;font-weight:600;cursor:pointer;box-shadow:0 4px 14px rgba(70,72,212,0.35);transition:all 0.2s"
                (mouseenter)="$any($event.target).style.opacity='0.9'"
                (mouseleave)="$any($event.target).style.opacity='1'">
          {{ data.confirmText || 'Tamam' }}
        </button>
      </div>
    </div>
  `,
  styles: [`
    :host { display: block; }
  `]
})
export class ConfirmDialog {
  constructor(
    public dialogRef: MatDialogRef<ConfirmDialog>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}
}
