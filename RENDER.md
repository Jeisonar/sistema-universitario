# Publicación en Render

El repositorio incluye `render.yaml` para un servicio web de demostración gratuito. El servidor respeta el puerto asignado por Render, escucha en `0.0.0.0` y sirve la interfaz React compilada y la API desde el mismo origen HTTPS.

## Desplegar

1. Inicia sesión en https://dashboard.render.com.
2. Conecta el repositorio privado `Jeisonar/sistema-universitario` autorizando únicamente el acceso que necesites.
3. Usa **New → Blueprint** para importar `render.yaml`, o **New → Web Service** con la configuración siguiente.

| Opción | Valor |
| --- | --- |
| Repositorio | Jeisonar/sistema-universitario |
| Rama | codex/sistema-universitario |
| Lenguaje | Node |
| Directorio raíz | Vacío; usar la raíz del repositorio |
| Build Command | npm ci --include=dev && npm run build |
| Start Command | npm start |
| Plan para demostración | Free |
| NODE_VERSION | 24 |
| HOST | 0.0.0.0 |
| COOKIE_SECURE | true |

Render asigna `PORT` automáticamente. Cuando termine el despliegue, usa la URL `onrender.com` que Render muestre. El primer inicio crea los ocho usuarios ficticios; el acceso administrativo es `admin@campus.local` / `Admin123!`.

## Conservar los datos

El sistema de archivos de los servicios gratuitos es efímero: los cambios del archivo SQLite se pierden al reiniciar, volver a desplegar o suspenderse el servicio por inactividad. El plan gratuito es solo una demostración y no debe usarse para guardar información que deba conservarse.

Para mantener SQLite, Render requiere un servicio de pago y un disco persistente. Solo si decides contratarlo, configura un disco con punto de montaje `/var/data` y la variable `DATABASE_PATH=/var/data/campus.sqlite`. No hay un plan de pago ni un disco configurados en este repositorio.

Fuentes: https://render.com/docs/free y https://render.com/docs/disks.
