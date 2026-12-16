import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { switchMap } from 'rxjs';
import { ConfirmDialogComponent } from '../../components/confirm-dialog/confirm-dialog.component';
import { Duenio } from '../../models/Duenio';
import { emojiEspecie, toApiError } from '../../models/api-error';
import { ApiStatusService } from '../../services/api-status.service';
import { DuenioService } from '../../services/duenio.service';

@Component({
  selector: 'app-duenios',
  imports: [RouterLink, ConfirmDialogComponent],
  templateUrl: './duenios.component.html',
})
export class DueniosComponent implements OnInit {
  private readonly api = inject(ApiStatusService);
  private readonly service = inject(DuenioService);

  readonly emoji = emojiEspecie;
  readonly duenios = signal<Duenio[] | null>(null);
  readonly busqueda = signal('');
  readonly error = signal<string | null>(null);

  readonly filtrados = computed(() => {
    const q = this.busqueda().trim().toLowerCase();
    const lista = this.duenios() ?? [];
    if (!q) return lista;
    return lista.filter(d =>
      `${d.nombre} ${d.apellido} ${d.dni}`.toLowerCase().includes(q) ||
      d.mascotas.some(m => m.nombre.toLowerCase().includes(q)));
  });

  readonly aEliminar = signal<Duenio | null>(null);
  readonly eliminando = signal(false);
  readonly errorEliminar = signal<string | null>(null);

  ngOnInit(): void {
    this.api.whenOnline().pipe(switchMap(() => this.service.listar())).subscribe({
      next: d => this.duenios.set(d),
      error: e => this.error.set(toApiError(e).message),
    });
  }

  pedirEliminar(d: Duenio): void {
    this.errorEliminar.set(null);
    this.aEliminar.set(d);
  }

  confirmarEliminar(): void {
    const d = this.aEliminar();
    if (!d) return;
    this.eliminando.set(true);
    this.service.eliminar(d.id).subscribe({
      next: () => {
        this.duenios.update(lista => (lista ?? []).filter(x => x.id !== d.id));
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
