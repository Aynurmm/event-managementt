import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-confirm-dialog',
  standalone: true,
  imports: [MatDialogModule, MatButtonModule],
  template: `
    <div class="confirm-dialog">
      <h2>{{ data.title }}</h2>
      <p>{{ data.message }}</p>
      <div class="dialog-actions">
        @if (!data.hideCancel) {
          <button mat-stroked-button (click)="dialogRef.close(false)">{{ data.cancelText }}</button>
        }
        <button mat-flat-button color="primary" (click)="dialogRef.close(true)">{{ data.confirmText }}</button>
      </div>
    </div>
  `,
  styles: [`
    .confirm-dialog {
      padding: 8px;
    }
    h2 {
      font-size: 18px;
      font-weight: 500;
      margin: 0 0 12px;
      color: #111;
    }
    p {
      font-size: 14px;
      color: #555;
      margin: 0 0 24px;
      line-height: 1.5;
    }
    .dialog-actions {
      display: flex;
      justify-content: flex-end;
      gap: 10px;
    }
  `]
})
export class ConfirmDialog {
  constructor(
    public dialogRef: MatDialogRef<ConfirmDialog>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}
}