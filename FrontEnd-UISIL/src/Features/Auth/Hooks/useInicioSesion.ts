import { useEffect, useState } from 'react';
import { AuthAPI } from '../Services/AuthAPI';
import type { Credenciales } from '../Services/AuthAPI';
import type { Usuario } from '../../../Shared/Types/Usuario';
import { ErrorHttp } from '../../../Shared/http';
import { mensajeError } from '../../../Shared/formato';

export function useInicioSesion() {
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [verificando, setVerificando] = useState(true);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let activo = true;
    AuthAPI.consultarSesion()
      .then((cuenta) => {
        if (activo) setUsuario(cuenta);
      })
      .catch((fallo: unknown) => {
        if (activo && !(fallo instanceof ErrorHttp && fallo.estado === 401)) {
          setError(
            'No se pudo conectar con el servidor. Comprueba que la API esté iniciada.',
          );
        }
      })
      .finally(() => {
        if (activo) setVerificando(false);
      });

    const expirar = () => {
      setUsuario(null);
      setError('Tu sesión terminó. Ingresa de nuevo.');
    };
    window.addEventListener('sesion-expirada', expirar);
    return () => {
      activo = false;
      window.removeEventListener('sesion-expirada', expirar);
    };
  }, []);

  async function iniciar(credenciales: Credenciales) {
    setCargando(true);
    setError('');
    try {
      const cuenta = await AuthAPI.iniciarSesion(credenciales);
      setUsuario(cuenta);
    } catch (fallo) {
      setError(mensajeError(fallo));
    } finally {
      setCargando(false);
    }
  }

  async function cerrar() {
    try {
      await AuthAPI.cerrarSesion();
    } catch (fallo) {
      if (!(fallo instanceof ErrorHttp && fallo.estado === 401)) throw fallo;
    }
    setUsuario(null);
    setError('');
  }

  return {
    usuario,
    actualizarUsuario: setUsuario,
    verificando,
    cargando,
    error,
    iniciar,
    cerrar,
  };
}
