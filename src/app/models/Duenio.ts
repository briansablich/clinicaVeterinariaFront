export interface MascotaResumen {
  id: number;
  nombre: string;
  especie: string;
  raza: string;
  color: string;
}

export interface Duenio {
  id: number;
  dni: string;
  nombre: string;
  apellido: string;
  celular: string;
  mascotas: MascotaResumen[];
}

export interface DuenioRequest {
  dni: string;
  nombre: string;
  apellido: string;
  celular: string;
}
