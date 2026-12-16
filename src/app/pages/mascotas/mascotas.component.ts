import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Subject, debounceTime, distinctUntilChanged, startWith, switchMap } from 'rxjs';
import { ConfirmDialogComponent } from '../../components/confirm-dialog/confirm-dialog.component';
import { Mascota } from '../../models/Mascota';
import { emojiEspecie, toApiError } from '../../models/api-error';
import { ApiStatusService } from '../../services/api-status.service';
import { MascotaService } from '../../services/mascota.service';

@Component({
  selector: 'app-mascotas',
  imports: [RouterLink, ConfirmDialogComponent],
  templateUrl: './mascotas.component.html',
})
export class MascotasComponent implements OnInit {
  private readonly api = inject(ApiStatusService);
  private readonly service = inject(MascotaService);
  private readonly raza$ = new Subject<string>();

  readonly emoji = emojiEspecie;
  readonly mascotas = signal<Mascota[] | null>(null);
  readonly raza = signal('');
  readonly error = signal<string | null>(null);

  readonly aEliminar = signal<Mascota | null>(null);
  readonly eliminando = signal(false);
  readonly errorEliminar = signal<string | null>(null);

  ngOnInit(): void {
    // El filtro por raza lo resuelve la API (GET /api/mascotas?raza=...).
    this.api.whenOnline()
      .pipe(
        switchMap(() => this.raza$.pipe(startWith(''), debounceTime(300), distinctUntilChanged())),
        switchMap(raza => this.service.listar(raza)),
      )
      .subscribe({
        next: m => this.mascotas.set(m),
        error: e => this.error.set(toApiError(e).message),
      });
  }

  filtrar(valor: string): void {
    this.raza.set(valor);
    this.raza$.next(valor);
  }

  pedirEliminar(m: Mascota): void {
    this.errorEliminar.set(null);
    this.aEliminar.set(m);
  }

  confirmarEliminar(): void {
    const m = this.aEliminar();
    if (!m) return;
    this.eliminando.set(true);
    this.service.eliminar(m.id).subscribe({
      next: () => {
        this.mascotas.update(lista => (lista ?? []).filter(x => x.id !== m.id));
        this.eliminando.set(false);
        this.aEliminar.set(null);
      },
      error: e => {
        this.eliminando.set(false);
        this.errorEliminar.set(toApiError(e).message);
      },
    });
  }
}
