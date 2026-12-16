import { Component, input, output } from '@angular/core';

/** Diálogo de confirmación simple, sin depender del JavaScript de Bootstrap. */
@Component({
  selector: 'app-confirm-dialog',
  templateUrl: './confirm-dialog.component.html',
})
export class ConfirmDialogComponent {
  readonly title = input.required<string>();
  readonly message = input<string>('');
  readonly error = input<string | null>(null);
  readonly busy = input<boolean>(false);
  readonly confirmLabel = input<string>('Eliminar');
  readonly confirmed = output<void>();
  readonly cancelled = output<void>();
}
