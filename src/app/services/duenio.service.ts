import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Duenio, DuenioRequest } from '../models/Duenio';

@Injectable({ providedIn: 'root' })
export class DuenioService {
  private readonly http = inject(HttpClient);
  private readonly url = `${environment.apiUrl}/duenios`;

  listar(): Observable<Duenio[]> {
    return this.http.get<Duenio[]>(this.url);
  }

  obtener(id: number): Observable<Duenio> {
    return this.http.get<Duenio>(`${this.url}/${id}`);
  }

  crear(duenio: DuenioRequest): Observable<Duenio> {
    return this.http.post<Duenio>(this.url, duenio);
  }

  actualizar(id: number, duenio: DuenioRequest): Observable<Duenio> {
    return this.http.put<Duenio>(`${this.url}/${id}`, duenio);
  }

  eliminar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
