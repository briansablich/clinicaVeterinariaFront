export interface DuenioResumen {
  id: number;
  nombre: string;
  apellido: string;
  celular: string;
}

export interface Mascota {
  id: number;
  nombre: string;
  especie: string;
  raza: string;
  color: string;
  duenio: DuenioResumen;
}

export interface MascotaRequest {
  nombre: string;
  especie: string;
  raza: string;
  color: string;
  idDuenio: number;
}
