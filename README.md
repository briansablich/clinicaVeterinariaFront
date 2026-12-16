# Clínica Veterinaria — Frontend

Frontend en Angular para la [API REST de Clínica Veterinaria](https://github.com/briansablich/clinicaveterinaria) (Java + Spring Boot). Permite ver, crear y eliminar **dueños** y **mascotas**.

> Forma parte de un ejercicio práctico del curso **Desarrollo de APIs con Spring Boot** de [TodoCode Academy](https://todocodeacademy.com).

## Stack

- Angular 19 (componentes standalone, nuevo control flow `@for`)
- Reactive Forms
- HttpClient para consumir la API
- Bootstrap 5
- Docker (build multi-stage: Node para compilar, Nginx para servir)

## Pantallas

| Ruta | Pantalla |
|---|---|
| `/duenios` | Listado de dueños con sus mascotas, y eliminación con confirmación |
| `/mascotas` | Listado de mascotas, con edición y eliminación con confirmación |
| `/mascotas/:id` | Detalle de mascota + dueño (usa el DTO de la API) |
| `/crearduenio` | Alta de dueño |
| `/crearmascota` | Alta y edición de mascota |

## Estructura

```
src/app/
├── components/header   → barra de navegación
├── pages/              → una carpeta por pantalla
├── services/           → DuenioService, MascotaService (llamadas HTTP)
└── models/             → Duenio, Mascota, MascoDuenioDTO
```

## Cómo correrlo

Necesitás la API corriendo en `http://localhost:8080` (ver el [repo del backend](https://github.com/briansablich/clinicaveterinaria)).

```bash
npm install
npx ng serve
```

Abrí http://localhost:4200.

Con Docker, la forma más simple es levantar todo junto con el `docker-compose.yml` del backend.

## Estado

Proyecto de práctica, **en desarrollo**. Pendiente:

- Página de inicio
- Selector de dueño al crear una mascota
- Edición de dueños
- Acceso al detalle de mascota desde el listado
- URL de la API configurable por entorno (hoy está fija en `localhost:8080`)

## Autor

**Brian Sablich** — [Portfolio](https://briansablich.com.ar) · [LinkedIn](https://www.linkedin.com/in/brian-sablich/)
