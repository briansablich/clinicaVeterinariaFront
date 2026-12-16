# Clínica Veterinaria — Frontend

Frontend en Angular para la [API REST de Clínica Veterinaria](https://github.com/briansablich/clinicaveterinaria) (Java + Spring Boot). Permite registrar **dueños**, asociarles **mascotas**, editarlos y eliminarlos.

> Basado en un ejercicio práctico del curso **Desarrollo de APIs con Spring Boot** de [TodoCode Academy](https://todocodeacademy.com), extendido con un frontend completo y una demo pública.

**Demo:** [clinica-veterinaria-front.vercel.app](https://clinica-veterinaria-front.vercel.app) · **API (Swagger):** [clinicaveterinaria-api.onrender.com/swagger-ui.html](https://clinicaveterinaria-api.onrender.com/swagger-ui.html)

## Stack

- Angular 19: componentes standalone, **signals**, control flow (`@if`, `@for`), `input()` / `output()`
- Reactive Forms con validación en el cliente y errores devueltos por la API
- RxJS (`switchMap`, `debounceTime`, `forkJoin`)
- Bootstrap 5, diseño responsive
- Docker (build multi-stage: Node para compilar, Nginx para servir) · Vercel

## Pantallas

| Ruta | Pantalla |
|---|---|
| `/` | Inicio con totales y mascotas por especie |
| `/duenios` | Dueños con sus mascotas y buscador por nombre, DNI o mascota |
| `/duenios/nuevo` · `/duenios/:id/editar` | Alta y edición de dueño |
| `/mascotas` | Mascotas con filtro por raza (lo resuelve la API) |
| `/mascotas/:id` | Ficha de la mascota y datos del dueño |
| `/mascotas/nueva` · `/mascotas/:id/editar` | Alta y edición de mascota, con selector de dueño |

## Detalles

- **Errores de la API visibles:** el front lee las respuestas en formato ProblemDetail. Si la API rechaza algo (DNI repetido, dueño con mascotas, campo inválido), el mensaje aparece en el formulario o en el diálogo de confirmación.
- **Demo en plan gratuito:** la API en Render se "duerme" tras un rato sin uso. Al entrar, el front la despierta, muestra un aviso si tarda y espera a que responda antes de pedir datos.
- **URL de la API por entorno:** `environment.ts` (desarrollo), `environment.prod.ts` (demo) y `environment.docker.ts` (Docker Compose).

## Estructura

```
src/app/
├── components/   → header, footer, aviso de demo, diálogo de confirmación
├── pages/        → una carpeta por pantalla
├── services/     → DuenioService, MascotaService, ApiStatusService
└── models/       → interfaces de la API y manejo de errores
```

## Cómo correrlo

Necesitás la API corriendo en `http://localhost:8080` (ver el [repo del backend](https://github.com/briansablich/clinicaveterinaria)). Sin MySQL, lo más rápido es el modo demo:

```bash
docker run -p 8080:8080 -e SPRING_PROFILES_ACTIVE=demo <imagen-del-backend>
```

Después:

```bash
npm install
npx ng serve
```

Abrí http://localhost:4200. Para levantar todo junto (API + MySQL + frontend), usá el `docker-compose.yml` del backend.

## Autor

**Brian Sablich** — [Portfolio](https://briansablich.com.ar) · [LinkedIn](https://www.linkedin.com/in/brian-sablich/)
