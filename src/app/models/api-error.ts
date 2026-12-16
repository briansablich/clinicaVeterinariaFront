import { HttpErrorResponse } from '@angular/common/http';

/** Error de la API en formato ProblemDetail (RFC 9457). */
export interface ApiError {
  status: number;
  message: string;
  fieldErrors: Record<string, string>;
}

export function toApiError(err: unknown): ApiError {
  if (err instanceof HttpErrorResponse) {
    if (err.status === 0) {
      return { status: 0, message: 'No se pudo conectar con el servidor. Probá de nuevo en unos segundos.', fieldErrors: {} };
    }
    const body = err.error ?? {};
    return {
      status: err.status,
      message: body.detail ?? 'Ocurrió un error inesperado.',
      fieldErrors: body.errores ?? {},
    };
  }
  return { status: -1, message: 'Ocurrió un error inesperado.', fieldErrors: {} };
}

export const ESPECIE_EMOJI: Record<string, string> = {
  perro: '🐶', gato: '🐱', conejo: '🐰', ave: '🐦', hámster: '🐹', hamster: '🐹', tortuga: '🐢', pez: '🐟',
};

export function emojiEspecie(especie: string): string {
  return ESPECIE_EMOJI[especie?.toLowerCase()] ?? '🐾';
}
