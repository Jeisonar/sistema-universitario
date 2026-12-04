import { useCallback, useEffect, useState } from 'react';
import { UsuariosAPI } from '../Services/UsuariosAPI';
import type { Usuario, DatosUsuario } from '../../../Shared/Types/Usuario';
import { mensajeError } from '../../../Shared/formato';

export function useUsuarios() {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [errorLista, setErrorLista] = useState('');
  const [errorOperacion, setErrorOperacion] = useState('');
  const [mensaje, setMensaje] = useState('');

  const recargar = useCallback(async () => {
    setCargando(true);
    setErrorLista('');
    try {
      setUsuarios(await UsuariosAPI.listar());
    } catch (error) {
      setErrorLista(mensajeError(error));
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    void recargar();
  }, [recargar]);

  function limpiarMensajes() {
    setErrorOperacion('');
    setMensaje('');
  }

  async function guardar(datos: DatosUsuario, id?: number) {
    setGuardando(true);
    setErrorOperacion('');
    try {
      const guardado = id
        ? await UsuariosAPI.actualizar(id, datos)
        : await UsuariosAPI.crear(datos);
      setUsuarios((actuales) =>
        id
          ? actuales.map((usuario) => (usuario.idUsuario === id ? guardado : usuario))
          : [guardado, ...actuales],
      );
      setMensaje(
        id ? 'Los cambios se guardaron correctamente.' : 'Usuario creado correctamente.',
      );
      return guardado;
    } catch (error) {
      setErrorOperacion(mensajeError(error));
      return null;
    } finally {
      setGuardando(false);
    }
  }

  async function eliminar(id: number) {
    setGuardando(true);
    setErrorOperacion('');
    try {
      await UsuariosAPI.eliminar(id);
      setUsuarios((actuales) => actuales.filter((usuario) => usuario.idUsuario !== id));
      setMensaje('Usuario eliminado correctamente.');
      return true;
    } catch (error) {
      setErrorOperacion(mensajeError(error));
      return false;
    } finally {
      setGuardando(false);
    }
  }

  return {
    usuarios,
    cargando,
    guardando,
    errorLista,
    errorOperacion,
    mensaje,
    recargar,
    limpiarMensajes,
    guardar,
    eliminar,
  };
}
