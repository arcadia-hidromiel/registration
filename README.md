# Registration (Angular 22)

Maquetación del flujo de registro de usuario en **Angular 22** (Standalone + Zoneless + Signals, sin conexión a servicios backend).

## Requisitos
- Node.js 22+
- Angular CLI 22

## Estructura
- `src/app/core/services/registration-state.service.ts`: Estado local en memoria con `signal` para compartir datos entre pantallas.
- `src/app/features/`: Pantallas/componentes en inglés del flujo de registro.
- `src/app/shared/`: Componentes reutilizables (header, stepper, modales, etc.).

## Cómo ejecutar
```bash
cd C:\Develop\registration
npm install
npm start
```
Luego abre `http://localhost:4200`.
