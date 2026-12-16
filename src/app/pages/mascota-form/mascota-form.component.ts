import { Component, OnInit, inject, input, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { forkJoin, of, switchMap } from 'rxjs';
import { Duenio } from '../../models/Duenio';
import { ApiError, toApiError } from '../../models/api-error';
import { ApiStatusService } from '../../services/api-status.service';
import { DuenioService } from '../../services/duenio.service';
import { MascotaService } from '../../services/mascota.service';

@Component({
  selector: 'app-mascota-form',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './mascota-form.component.html',
})
export class MascotaFormComponent implements OnInit {
  private readonly api = inject(ApiStatusService);
  private readonly service = inject(MascotaService);
  private readonly duenioService = inject(DuenioService);
  private readonly router = inject(Router);

  /** /mascotas/:id/editar */
  readonly id = input<string>();
  /** /mascotas/nueva?duenio=5 preselecciona el dueño */
  readonly duenio = input<string>();

  readonly especies = ['Perro', 'Gato', 'Conejo', 'Ave', 'Hámster', 'Tortuga', 'Pez'];

  readonly form = inject(FormBuilder).group({
    nombre: ['', [Validators.required, Validators.maxLength(40)]],
    especie: ['', [Validators.required, Validators.maxLength(30)]],
    raza: ['', [Validators.required, Validators.maxLength(40)]],
    color: ['', [Validators.required, Validators.maxLength(30)]],
    idDuenio: [null as number | null, Validators.required],
  });

  readonly duenios = signal<Duenio[]>([]);
  readonly cargando = signal(true);
  readonly guardando = signal(false);
  readonly apiError = signal<ApiError | null>(null);

  get editando(): boolean {
    return !!this.id();
  }

  ngOnInit(): void {
    this.api.whenOnline()
      .pipe(switchMap(() => forkJoin([
        this.duenioService.listar(),
        this.editando ? this.service.obtener(Number(this.id())) : of(null),
      ])))
      .subscribe({
        next: ([duenios, mascota]) => {
          this.duenios.set(duenios);
          if (mascota) {
            this.form.patchValue({ ...mascota, idDuenio: mascota.duenio.id });
          } else if (this.duenio()) {
            this.form.patchValue({ idDuenio: Number(this.duenio()) });
          }
          this.cargando.set(false);
        },
        error: e => {
          this.apiError.set(toApiError(e));
          this.cargando.set(false);
        },
      });
  }

  invalido(campo: string): boolean {
    const c = this.form.get(campo);
    return !!c && c.invalid && (c.dirty || c.touched);
  }

  guardar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.guardando.set(true);
    this.apiError.set(null);
    const v = this.form.getRawValue();
    const datos = { nombre: v.nombre!, especie: v.especie!, raza: v.raza!, color: v.color!, idDuenio: Number(v.idDuenio) };
    const req = this.editando ? this.service.actualizar(Number(this.id()), datos) : this.service.crear(datos);
    req.subscribe({
      next: m => this.router.navigate(['/mascotas', m.id]),
      error: e => {
        this.apiError.set(toApiError(e));
        this.guardando.set(false);
      },
    });
  }
}
