# SkillPathAI

Plataforma de orientación vocacional y rutas de aprendizaje personalizadas.

## Stack

- **Frontend:** React 18 + TypeScript + Vite 6 + Tailwind CSS 4 + shadcn/ui
- **Backend:** NestJS 10 + TypeScript + Prisma ORM
- **Base de datos:** PostgreSQL (Supabase)

## Requisitos

- Node.js >= 20
- npm >= 10

## Instalación

```bash
# Clonar el repositorio
git clone <repo-url>
cd SkillPathAI

# Instalar dependencias del frontend
npm i

# Instalar dependencias del backend
cd backend
npm i
cd ..
```

## Base de datos

El proyecto usa Supabase (PostgreSQL). La conexión ya está configurada en `backend/.env`.

Para aplicar migraciones y sembrar datos:

```bash
cd backend
npx prisma migrate dev
npx prisma db seed
cd ..
```

## Ejecutar en desarrollo

```bash
# Terminal 1 — Backend (NestJS en puerto 3001)
cd backend
npm run dev

# Terminal 2 — Frontend (Vite en puerto 5173)
npm run dev
```

El frontend se abre en `http://localhost:5173`.

## Usuarios de prueba

| Usuario      | Email                | Contraseña   |
|--------------|----------------------|--------------|
| Usuario 1    | usuario1@test.com    | Test12345    |
| Usuario 2    | usuario2@test.com    | Test12345    |
| Usuario 3    | usuario3@test.com    | Test12345    |

Puedes crear más usuarios desde `POST /api/auth/signup`.

## API

Documentación Swagger disponible en `http://localhost:3001/api/docs`.

### Endpoints principales

| Método | Ruta | Descripción |
|--------|------|-------------|
| POST | `/api/auth/signup` | Registro de usuario |
| POST | `/api/auth/login` | Inicio de sesión (devuelve JWT) |
| GET | `/api/auth/me` | Perfil del usuario autenticado |
| POST | `/api/onboarding/submit` | Completar perfil de onboarding |
| POST | `/api/onboarding/upload-cv` | Subir CV |
| GET | `/api/careers/categories` | Listar categorías de carreras |
| GET | `/api/careers/:careerId/specializations` | Especializaciones por carrera |
| GET | `/api/careers/:categoryId/questions` | Preguntas de evaluación |
| GET | `/api/careers/content/:categoryId/modules` | Módulos de aprendizaje |
| GET | `/api/careers/content/:categoryId/roles` | Roles profesionales |
| GET | `/api/careers/content/:categoryId/skills` | Habilidades del mercado |
| GET | `/api/careers/content/:categoryId/flashcards` | Flashcards de estudio |
| GET | `/api/careers/content/:categoryId/lessons` | Contenido de lecciones |
| GET | `/api/careers/content/:categoryId/analysis` | Análisis de mercado |
| GET | `/api/careers/content/:categoryId/tasks` | Tareas diarias |
| GET | `/api/careers/content/:categoryId/modules/:moduleId` | Contenido de un módulo |
| GET | `/api/careers/content/:categoryId/modules/:moduleId/questions` | Preguntas de evaluación del módulo |
| POST | `/api/onboarding/modules/:categoryId/:moduleId/assess` | Enviar respuestas del módulo y desbloquear siguiente |

## Scripts útiles

```bash
# Backend
cd backend
npm run build           # Compilar TypeScript
npm run db:migrate:dev  # Crear migración
npm run db:seed         # Sembrar datos
npm run db:studio       # Abrir Prisma Studio
npm run start:migrate:dev  # Migrar + iniciar servidor
```
  