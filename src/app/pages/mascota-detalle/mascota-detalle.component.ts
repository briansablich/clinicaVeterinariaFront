import { Component, OnInit, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { switchMap } from 'rxjs';
import { Mascota } from '../../models/Mascota';
import { emojiEspecie, toApiError } from '../../models/api-error';
import { ApiStatusService } from '../../services/api-status.service';
import { MascotaService } from '../../services/mascota.service';

@Component({
  selector: 'app-mascota-detalle',
  imports: [RouterLink],
  templateUrl: './mascota-detalle.component.html',
})
export class MascotaDetalleComponent implements OnInit {
  private readonly api = inject(ApiStatusService);
  private readonly service = inject(MascotaService);

  readonly id = input.required<string>();
  readonly emoji = emojiEspecie;
  readonly mascota = signal<Mascota | null>(null);
  readonly error = signal<string | null>(null);

  ngOnInit(): void {
    this.api.whenOnline().pipe(switchMap(() => this.service.obtener(Number(this.id())))).subscribe({
      next: m => this.mascota.set(m),
      error: e => this.error.set(toApiError(e).message),
    });
  }
}
