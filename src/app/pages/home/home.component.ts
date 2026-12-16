import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { forkJoin, switchMap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiStatusService } from '../../services/api-status.service';
import { DuenioService } from '../../services/duenio.service';
import { MascotaService } from '../../services/mascota.service';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.component.html',
})
export class HomeComponent implements OnInit {
  private readonly api = inject(ApiStatusService);
  private readonly duenioService = inject(DuenioService);
  private readonly mascotaService = inject(MascotaService);

  readonly env = environment;
  readonly swagger = environment.apiUrl.replace(/\/api$/, '') + '/swagger-ui.html';
  readonly totalDuenios = signal<number | null>(null);
  readonly totalMascotas = signal<number | null>(null);
  readonly especies = signal<{ especie: string; cantidad: number }[]>([]);

  ngOnInit(): void {
    this.api.whenOnline()
      .pipe(switchMap(() => forkJoin([this.duenioService.listar(), this.mascotaService.listar()])))
      .subscribe(([duenios, mascotas]) => {
        this.totalDuenios.set(duenios.length);
        this.totalMascotas.set(mascotas.length);
        const conteo = new Map<string, number>();
        mascotas.forEach(m => conteo.set(m.especie, (conteo.get(m.especie) ?? 0) + 1));
        this.especies.set([...conteo].map(([especie, cantidad]) => ({ especie, cantidad }))
          .sort((a, b) => b.cantidad - a.cantidad));
      });
  }
}
