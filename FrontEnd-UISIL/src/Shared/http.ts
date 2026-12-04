const URL_API = import.meta.env.VITE_API_URL || '/api';

export class ErrorHttp extends Error {
  constructor(
    public estado: number,
    mensaje: string,
  ) {
    super(mensaje);
  }
}

// Las cookies viajan automáticamente; ningún token se guarda en localStorage.
export async function http<T>(ruta: string, opciones: RequestInit = {}): Promise<T> {
  const respuesta = await fetch(`${URL_API}${ruta}`, {
    ...opciones,
    credentials: 'same-origin',
    headers: {
      'Content-Type': 'application/json',
      ...opciones.headers,
    },
    signal: opciones.signal || AbortSignal.timeout(15000),
  });

  const contenido = await respuesta.json();
  if (!respuesta.ok) {
    if (respuesta.status === 401 && !ruta.startsWith('/auth/')) {
      window.dispatchEvent(new Event('sesion-expirada'));
    }
    throw new ErrorHttp(
      respuesta.status,
      contenido.mensaje || 'No se pudo completar la solicitud.',
    );
  }

  return contenido as T;
}
