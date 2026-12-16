import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Mascota, MascotaRequest } from '../models/Mascota';

@Injectable({ providedIn: 'root' })
export class MascotaService {
  private readonly http = inject(HttpClient);
  private readonly url = `${environment.apiUrl}/mascotas`;

  listar(raza?: string): Observable<Mascota[]> {
    const params = raza?.trim() ? new HttpParams().set('raza', raza.trim()) : undefined;
    return this.http.get<Mascota[]>(this.url, { params });
  }

  obtener(id: number): Observable<Mascota> {
    return this.http.get<Mascota>(`${this.url}/${id}`);
  }

  crear(mascota: MascotaRequest): Observable<Mascota> {
    return this.http.post<Mascota>(this.url, mascota);
  }

  actualizar(id: number, mascota: MascotaRequest): Observable<Mascota> {
    return this.http.put<Mascota>(`${this.url}/${id}`, mascota);
  }

  eliminar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
