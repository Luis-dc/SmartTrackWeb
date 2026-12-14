# SmartTrack Frontend

Aplicación web de SmartTrack hecha con React y Vite. Consume la API del repositorio `piloto-backend` para iniciar sesión y acceder al chatbot, la analítica EPIN, las importaciones y las demás funciones habilitadas para cada rol.

## Requisitos

- Node.js compatible con el Vite fijado en [`package-lock.json`](package-lock.json). Se verificó el entorno con Node.js 22.14.0 y npm 10.9.2.
- La API de SmartTrack en ejecución y un usuario activo para probar el inicio de sesión. El README del repositorio `piloto-backend` explica cómo preparar MySQL y arrancar la API.

## 1. Instalar las dependencias

Abre una terminal en `frontend/smarttrack-web`, junto a [`package.json`](package.json), e instala las versiones fijadas en el repositorio.

```powershell
npm ci
```

## 2. Conectar el frontend al backend

Crea un archivo `.env` junto al `package.json` del frontend. Este ejemplo apunta a la API en su puerto local predeterminado.

```dotenv
VITE_API_URL=http://localhost:3000
VITE_GESTIONES_ENABLED=false
VITE_PREDICTION_ENABLED=false
```

- `VITE_API_URL` es la URL base del backend. Escribe la URL sin la barra final ni el sufijo `/api`. El frontend ya añade rutas como `/auth/login` y `/api/bot/message`.
- `VITE_GESTIONES_ENABLED=true` muestra Gestiones a los roles que tienen acceso.
- `VITE_PREDICTION_ENABLED=true` muestra Predicción a los roles que tienen acceso. El backend también debe tener habilitada y operativa esa función.

En el `.env` del **backend**, configura `FRONTEND_URL` con el origen exacto desde el que abrirás la web. Por ejemplo, `FRONTEND_URL=http://localhost:5173`. Si cambias esa variable, reinicia el backend. Si cambias el `.env` del frontend, reinicia Vite.

Las variables `VITE_*` son visibles en el navegador. Usa solo valores públicos, como la URL de la API y los indicadores de funciones.

## 3. Arrancar en desarrollo

Con el backend en ejecución, usa:

```powershell
npm run dev
```

Abre la URL que imprime Vite, normalmente `http://localhost:5173`. Si Vite usa otro puerto, actualiza `FRONTEND_URL` en el backend para que coincida con el origen mostrado. Para probar la conexión, inicia sesión con un usuario activo.

## 4. Generar el build

Define la URL de la API del entorno de destino en `VITE_API_URL` antes de compilar. Para una configuración local exclusiva del build puedes usar `.env.production.local` junto a `package.json`.

```powershell
npm run build
```

El build genera los archivos estáticos en `dist/`. Vite incorpora las variables `VITE_*` al compilar. Si cambia la URL de la API, genera el build de nuevo con el valor del entorno correspondiente.

Para revisar el build en local, ejecuta:

```powershell
npm run preview
```

Abre el origen que indique la terminal. Para probar el inicio de sesión en esa vista previa, `FRONTEND_URL` debe coincidir con ese origen.
