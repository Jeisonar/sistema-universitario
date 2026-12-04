# Campus · React, TypeScript y SQLite

Proyecto nuevo organizado por funcionalidades, siguiendo la distribución de carpetas de la captura: **Features → Components, Hooks, Pages, Services** y código compartido en **Shared**. Incluye el frontend, una API independiente y una base de datos SQL real. La implementación es original, inspirada en el flujo del repositorio Front.UISIL; no es un sitio oficial de UISIL.

## 1. Abrir y ejecutar en Visual Studio Code

Necesitas **Node.js 24 o superior**, con npm, y **Visual Studio Code**.

1. Descomprime el proyecto.
2. En VS Code usa **Archivo → Abrir carpeta** y abre la carpeta raíz `portal-universitario-react` (la que contiene este README).
3. Abre **Terminal → Nueva terminal**.
4. Instala las dependencias, una sola vez:

```sh
npm install
```

5. Inicia la web y la API con un solo comando:

```sh
npm run dev
```

6. Abre **http://localhost:5173**.

El frontend usa el puerto **5173** y la API el **3001**. Detén ambos con **Ctrl+C**. Después de instalar las dependencias también puedes pulsar **F5** en VS Code; se incluye `.vscode/launch.json`.

No uses Live Server ni abras `index.html` con doble clic: los archivos `.tsx` requieren Vite y la API debe estar en ejecución.

## 2. Acceso de demostración

| Cuenta        | Correo              | Contraseña |
| ------------- | ------------------- | ---------- |
| Administrador | admin@campus.local  | Admin123!  |
| Estudiante    | daniel@campus.local | Campus123! |
| Docente       | carlos@campus.local | Campus123! |

Los ocho usuarios iniciales son ficticios. El administrador gestiona usuarios y consulta estadísticas. Los estudiantes y docentes solo consultan su propio perfil. Una cuenta inactiva no puede ingresar. El servidor comprueba los permisos en cada solicitud.

## 3. Distribución del código

```text
portal-universitario-react/
├── FrontEnd-UISIL/
│   ├── public/
│   │   └── favicon.svg
│   ├── src/
│   │   ├── assets/
│   │   │   └── logo.svg
│   │   ├── Features/
│   │   │   ├── Auth/
│   │   │   │   ├── Components/
│   │   │   │   │   └── FormularioInicioSesion.tsx
│   │   │   │   ├── Hooks/
│   │   │   │   │   └── useInicioSesion.ts
│   │   │   │   ├── Pages/
│   │   │   │   │   ├── InicioSesion.tsx
│   │   │   │   │   └── InicioSesion.css
│   │   │   │   └── Services/
│   │   │   │       └── AuthAPI.ts
│   │   │   ├── Dashboard/
│   │   │   │   ├── Components/
│   │   │   │   │   ├── MenuLateral.tsx
│   │   │   │   │   ├── TarjetaEstadistica.tsx
│   │   │   │   │   ├── UsuariosRecientes.tsx
│   │   │   │   │   ├── DistribucionRoles.tsx
│   │   │   │   │   └── ActividadReciente.tsx
│   │   │   │   ├── Hooks/useDashboard.ts
│   │   │   │   ├── Models/Dashboard.ts
│   │   │   │   ├── Pages/
│   │   │   │   │   ├── Dashboard.tsx
│   │   │   │   │   ├── Dashboard.css
│   │   │   │   │   ├── Inicio.tsx
│   │   │   │   │   └── Perfil.tsx
│   │   │   │   └── Services/DashboardAPI.ts
│   │   │   └── Usuarios/
│   │   │       ├── Components/
│   │   │       │   ├── FormularioUsuario.tsx
│   │   │       │   ├── ConfirmarEliminarUsuario.tsx
│   │   │       │   ├── FiltrosUsuarios.tsx
│   │   │       │   ├── TablaUsuarios.tsx
│   │   │       │   └── PaginacionUsuarios.tsx
│   │   │       ├── Hooks/
│   │   │       │   ├── useUsuarios.ts
│   │   │       │   └── useFiltrosUsuarios.ts
│   │   │       ├── Pages/
│   │   │       │   ├── Usuarios.tsx
│   │   │       │   └── Usuarios.css
│   │   │       └── Services/UsuariosAPI.ts
│   │   ├── Shared/
│   │   │   ├── Components/
│   │   │   │   ├── Avatar.tsx
│   │   │   │   ├── EstadoVista.tsx
│   │   │   │   ├── Icono.tsx
│   │   │   │   ├── Marca.tsx
│   │   │   │   └── Modal.tsx
│   │   │   ├── Types/Usuario.ts
│   │   │   ├── formato.ts
│   │   │   └── http.ts
│   │   ├── App.tsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.tsx
│   ├── .env
│   ├── index.html
│   ├── package.json
│   ├── tsconfig.json
│   ├── tsconfig.app.json
│   ├── tsconfig.node.json
│   └── vite.config.ts
├── Backend-UISIL/
│   ├── database/esquema.sql
│   ├── data/campus.sqlite
│   ├── src/
│   │   ├── Database/
│   │   │   ├── conexion.js
│   │   │   └── semilla.js
│   │   ├── Features/
│   │   │   ├── Auth/
│   │   │   │   ├── auth.controller.js
│   │   │   │   └── auth.routes.js
│   │   │   ├── Dashboard/dashboard.routes.js
│   │   │   └── Usuarios/
│   │   │       ├── usuarios.controller.js
│   │   │       ├── usuarios.repository.js
│   │   │       ├── usuarios.routes.js
│   │   │       └── usuarios.validation.js
│   │   ├── Middleware/
│   │   │   ├── autenticacion.js
│   │   │   └── errores.js
│   │   ├── Shared/
│   │   │   ├── HttpError.js
│   │   │   └── seguridad.js
│   │   ├── app.js
│   │   └── server.js
│   ├── tests/api.test.js
│   └── package.json
├── scripts/desarrollo.mjs
├── .vscode/
├── .editorconfig
├── .prettierrc.json
├── .prettierignore
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

`node_modules` se genera con `npm install`, y `FrontEnd-UISIL/dist` se genera con `npm run build`. No se editan manualmente. El ZIP omite las dependencias para mantener la entrega pequeña. El único `package-lock.json` está en la raíz porque ambos proyectos usan npm workspaces.

## 4. Qué responsabilidad tiene cada carpeta

| Carpeta o archivo    | Responsabilidad                                        |
| -------------------- | ------------------------------------------------------ |
| Features             | Agrupa el código por función: acceso, panel y usuarios |
| Components           | Partes visuales pequeñas, con propiedades tipadas      |
| Hooks                | Estado, carga, filtros y operaciones de cada función   |
| Pages                | Compone los componentes para formar cada pantalla      |
| Services             | Hace las solicitudes HTTP de esa función               |
| Models / Types       | Define las interfaces de TypeScript                    |
| Shared               | Componentes y utilidades usados por varios módulos     |
| assets               | Imágenes y recursos importados desde React             |
| App.tsx              | Configura las rutas y verifica si existe una sesión    |
| main.tsx             | Monta la aplicación en el HTML                         |
| index.css            | Variables visuales y estilos globales                  |
| Backend / Repository | Ejecuta consultas SQL con parámetros                   |
| Backend / Controller | Coordina validación, operaciones y respuesta HTTP      |
| Backend / Middleware | Verifica acceso y maneja errores                       |

### Ejemplo: crear un usuario

1. `Usuarios.tsx` abre `FormularioUsuario.tsx`.
2. El formulario entrega los datos a `useUsuarios.ts`.
3. El hook llama a `UsuariosAPI.crear()`.
4. `Shared/http.ts` envía un POST a `/api/usuarios`.
5. El middleware verifica sesión y rol.
6. El controller valida los campos con `usuarios.validation.js`.
7. El repository inserta el registro en SQLite.
8. La API devuelve el usuario, el hook actualiza la lista y la página muestra la confirmación.

Los componentes no ejecutan SQL y los servicios HTTP no contienen JSX. Los archivos están formateados con dos espacios, nombres descriptivos y comentarios puntuales.

## 5. Base de datos incluida

**Archivo:** `Backend-UISIL/data/campus.sqlite`.

**Estructura SQL:** `Backend-UISIL/database/esquema.sql`.

El repositorio incluye una base de demostración en `Backend-UISIL/database/demo.sqlite`, con ocho registros ficticios y sin sesiones activas. El primer inicio crea automáticamente la base de trabajo `Backend-UISIL/data/campus.sqlite` a partir del esquema y la semilla. Esta versión usa tablas y campos en español.

| Tabla       | Contenido                                          |
| ----------- | -------------------------------------------------- |
| usuarios    | Datos personales, rol, estado y hash de contraseña |
| sesiones    | Hash del token, usuario y fecha de vencimiento     |
| actividades | Historial de altas, cambios y eliminaciones        |

Las contraseñas se guardan con sal y scrypt. Las consultas públicas no devuelven hashes. Las sesiones usan cookies HttpOnly y SameSite, con vigencia de ocho horas. No se utiliza localStorage para guardar los registros ni los tokens.

Puedes inspeccionar la base con DB Browser for SQLite o una extensión de SQLite para VS Code. Para respaldarla, detén el servidor y copia la carpeta `data` completa. Git la ignora para evitar subir datos personales.

## 6. Funciones disponibles

- Inicio y cierre de sesión, recuperación de la sesión al recargar.
- Panel con totales reales, distribución de roles y actividad reciente.
- Directorio de usuarios con creación, edición y eliminación confirmada.
- Búsqueda por nombre o correo, filtros por rol y estado y paginación.
- Perfil con datos personales.
- Validación de campos, correo único y protección de la propia cuenta administrativa.
- Diseño adaptable a teléfono y computadora; etiquetas de formulario y diálogos con foco controlado.

## 7. Compilar y comprobar

Desde la raíz:

```sh
npm run build
npm test
```

`build` comprueba TypeScript y genera `FrontEnd-UISIL/dist`. `test` utiliza una base temporal; comprueba autenticación, permisos, CRUD, validación, duplicados, desactivación, cierre de sesión y persistencia tras reconectar la base.

Para servir la versión compilada con la API en un solo puerto:

```sh
npm start
```

Después abre **http://localhost:3001**. Primero debes haber ejecutado `npm run build`.

Para aplicar el formato de código:

```sh
npm run format
```

## 8. API y configuración

| Método | Ruta                     | Acceso                              |
| ------ | ------------------------ | ----------------------------------- |
| POST   | /api/auth/iniciar-sesion | Público; recibe correo y contrasena |
| GET    | /api/auth/sesion         | Cuenta con sesión activa            |
| POST   | /api/auth/cerrar-sesion  | Cuenta con sesión activa            |
| GET    | /api/dashboard           | Administrador                       |
| GET    | /api/usuarios            | Administrador                       |
| POST   | /api/usuarios            | Administrador                       |
| PUT    | /api/usuarios/:id        | Administrador                       |
| DELETE | /api/usuarios/:id        | Administrador                       |

En creación y edición los campos son `nombre`, `apellido1`, `apellido2`, `correo`, `contrasena`, `telefono`, `fechaNac`, `genero`, `direccion`, `rol` y `estado`. En edición, la contraseña vacía conserva la anterior. Los errores devuelven `{ "mensaje": "..." }`.

`FrontEnd-UISIL/.env` contiene `VITE_API_URL=/api`. Vite reenvía `/api` al servidor local configurado en `vite.config.ts`, evitando configurar CORS en el cliente.

El backend acepta las variables `PORT`, `DATABASE_PATH` y `COOKIE_SECURE`. Si cambias el puerto de la API para desarrollo, actualiza también el proxy de Vite.

Proyecto destinado a ejecución local y presentación académica. Para publicarlo en Internet, sustituye las credenciales de demostración, usa HTTPS y configura `COOKIE_SECURE=true` con el alojamiento correspondiente.

## 9. Abrir en Visual Studio Community

Abre la carpeta principal mediante Archivo > Abrir > Carpeta. Selecciona **Iniciar frontend y API** y pulsa **F5**. El navegador se abre automáticamente. Usa **Shift+F5** para detener la aplicación. Necesitas instalar Node.js 24 o superior con npm y reiniciar Visual Studio después de instalarlo para que encuentre node.exe en PATH.

La configuración incluida usa node desde PATH; no contiene rutas específicas del equipo del autor.
