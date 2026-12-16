import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { DueniosComponent } from './pages/duenios/duenios.component';
import { DuenioFormComponent } from './pages/duenio-form/duenio-form.component';
import { MascotasComponent } from './pages/mascotas/mascotas.component';
import { MascotaFormComponent } from './pages/mascota-form/mascota-form.component';
import { MascotaDetalleComponent } from './pages/mascota-detalle/mascota-detalle.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Clínica Veterinaria' },
  { path: 'duenios', component: DueniosComponent, title: 'Dueños · Clínica Veterinaria' },
  { path: 'duenios/nuevo', component: DuenioFormComponent, title: 'Nuevo dueño · Clínica Veterinaria' },
  { path: 'duenios/:id/editar', component: DuenioFormComponent, title: 'Editar dueño · Clínica Veterinaria' },
  { path: 'mascotas', component: MascotasComponent, title: 'Mascotas · Clínica Veterinaria' },
  { path: 'mascotas/nueva', component: MascotaFormComponent, title: 'Nueva mascota · Clínica Veterinaria' },
  { path: 'mascotas/:id', component: MascotaDetalleComponent, title: 'Mascota · Clínica Veterinaria' },
  { path: 'mascotas/:id/editar', component: MascotaFormComponent, title: 'Editar mascota · Clínica Veterinaria' },
  { path: '**', redirectTo: '' },
];
