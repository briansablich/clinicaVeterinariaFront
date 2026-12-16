import { Component, OnInit, inject, input, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { switchMap } from 'rxjs';
import { ApiError, toApiError } from '../../models/api-error';
import { ApiStatusService } from '../../services/api-status.service';
import { DuenioService } from '../../services/duenio.service';

@Component({
  selector: 'app-duenio-form',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './duenio-form.component.html',
})
export class DuenioFormComponent implements OnInit {
  private readonly api = inject(ApiStatusService);
  private readonly service = inject(DuenioService);
  private readonly router = inject(Router);

  /** Viene de la ruta /duenios/:id/editar (withComponentInputBinding). */
  readonly id = input<string>();

  readonly form = inject(FormBuilder).nonNullable.group({
    nombre: ['', [Validators.required, Validators.maxLength(50)]],
    apellido: ['', [Validators.required, Validators.maxLength(50)]],
    dni: ['', [Validators.required, Validators.pattern(/^\d{7,8}$/)]],
    celular: ['', [Validators.required, Validators.pattern(/^[0-9 +()-]{6,20}$/)]],
  });

  readonly guardando = signal(false);
  readonly cargando = signal(false);
  readonly apiError = signal<ApiError | null>(null);

  get editando(): boolean {
    return !!this.id();
  }

  ngOnInit(): void {
    if (this.editando) {
      this.cargando.set(true);
      this.api.whenOnline().pipe(switchMap(() => this.service.obtener(Number(this.id())))).subscribe({
        next: d => {
          this.form.patchValue(d);
          this.cargando.set(false);
        },
        error: e => {
          this.apiError.set(toApiError(e));
          this.cargando.set(false);
        },
      });
    }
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
    const datos = this.form.getRawValue();
    const req = this.editando ? this.service.actualizar(Number(this.id()), datos) : this.service.crear(datos);
    req.subscribe({
      next: () => this.router.navigate(['/duenios']),
      error: e => {
        this.apiError.set(toApiError(e));
        this.guardando.set(false);
      },
    });
  }
}
