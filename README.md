# Gatekeeper System

Sistema de acceso a contenido restringido que valida solicitudes de usuarios mediante un flujo automatizado. El usuario ingresa su correo institucional y un folio de pago, el backend registra la solicitud y la envía a n8n para su validación, y el frontend muestra el resultado en tiempo real.

## Estructura del proyecto

```
EXAMEN_IAII_SAII/
├── backend/          # API REST (Node.js + Express + TypeScript)
└── frontend/         # Aplicación web (React + Vite)
```

## Tecnologías utilizadas

### Backend

- Node.js con TypeScript
- Express 5 (framework HTTP)
- Sequelize (ORM para PostgreSQL)
- PostgreSQL alojado en Neon
- express-validator (validación de datos)
- cors (peticiones cross-origin)
- dotenv (variables de entorno)
- nodemon + ts-node (desarrollo)

### Frontend

- React 19
- Vite (bundler)
- Tailwind CSS v4.2
- CSS personalizado (paleta minimalista)
- Fetch API (peticiones HTTP)

### Automatización

- n8n (flujo de trabajo automatizado)
- Docker (para ejecutar n8n localmente)

## Endpoints de la API

| Método | Ruta | Descripción |
|--------|------|-------------|
| POST | `/api/solicitar-acceso` | Crea una solicitud con estatus "Procesando" |
| GET | `/api/verificar-estatus/:email` | Consulta el estatus de la solicitud más reciente |
| PATCH | `/api/callback-estatus` | Actualiza el estatus (usado por n8n) |
| PUT | `/api/callback-estatus` | Igual que PATCH (método alternativo) |

## Requisitos previos

- Node.js (v18 o superior)
- npm
- Docker (para n8n)
- Cuenta en Neon (base de datos PostgreSQL)

## Cómo ejecutar

### Backend

```bash
cd backend
npm install
```

Crear un archivo `.env` en la raíz de `backend/` con las siguientes variables:

```
DB_URL=postgresql://usuario:contraseña@host/basededatos?sslmode=require
N8N_URL=http://localhost:5678/webhook/gatekeeper
```

Cargar los datos de prueba (solo la primera vez):

```bash
npm run seed
```

Iniciar el servidor de desarrollo:

```bash
npm run dev
```

El servidor se ejecuta en `http://localhost:4000`.

### Frontend

```bash
cd frontend/front_examen_saii
npm install
npm run dev
```

La aplicación se ejecuta en `http://localhost:5173`.

### n8n (automatización)

Iniciar n8n con Docker:

```bash
docker run -it --rm --name n8n -p 5678:5678 -v n8n_data:/home/node/.n8n docker.n8n.io/n8nio/n8n
```

Una vez iniciado, importar el flujo de trabajo desde el archivo JSON incluido en el proyecto y configurar las credenciales de PostgreSQL y Gmail desde la interfaz de n8n en `http://localhost:5678`.

## Base de datos

El proyecto utiliza dos tablas:

- **solicitudes**: registra cada solicitud de acceso (email, folio, estatus)
- **pagos_referencia**: contiene los folios de pago válidos precargados

Las tablas se crean automáticamente al iniciar el backend. El archivo `init.sql` contiene el script SQL equivalente.
