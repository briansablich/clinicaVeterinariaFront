import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { toObservable } from '@angular/core/rxjs-interop';
import { Observable, filter, map, take } from 'rxjs';
import { environment } from '../../environments/environment';

export type ApiStatus = 'checking' | 'waking' | 'online' | 'offline';

/**
 * La API de la demo corre en el plan gratuito de Render, que se "duerme" tras un rato sin uso.
 * Este servicio la despierta al entrar y avisa si está tardando.
 */
@Injectable({ providedIn: 'root' })
export class ApiStatusService {
  private readonly http = inject(HttpClient);
  readonly status = signal<ApiStatus>('checking');
  private readonly status$ = toObservable(this.status);

  /** Emite una vez cuando la API está disponible. Las pantallas la usan antes de pedir datos. */
  whenOnline(): Observable<void> {
    return this.status$.pipe(filter(s => s === 'online'), take(1), map(() => undefined));
  }

  wake(): void {
    const slow = setTimeout(() => {
      if (this.status() === 'checking') this.status.set('waking');
    }, 2500);
    this.ping(slow, 0);
  }

  private ping(slowTimer: ReturnType<typeof setTimeout>, attempt: number): void {
    this.http.get(`${environment.apiUrl}/health`).subscribe({
      next: () => {
        clearTimeout(slowTimer);
        this.status.set('online');
      },
      error: () => {
        if (attempt < 12) {
          setTimeout(() => this.ping(slowTimer, attempt + 1), 5000);
        } else {
          clearTimeout(slowTimer);
          this.status.set('offline');
        }
      },
    });
  }
}
