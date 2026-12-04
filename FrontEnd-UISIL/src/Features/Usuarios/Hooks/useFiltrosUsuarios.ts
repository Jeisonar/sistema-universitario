import { useMemo, useState } from 'react';
import { nombreCompleto } from '../../../Shared/formato';
import type { Usuario } from '../../../Shared/Types/Usuario';

const TAMANO_PAGINA = 6;
const normalizar = (texto: string) =>
  texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

export function useFiltrosUsuarios(usuarios: Usuario[]) {
  const [busqueda, setBusqueda] = useState('');
  const [rol, setRol] = useState('');
  const [estado, setEstado] = useState('');
  const [paginaSolicitada, setPagina] = useState(1);

  const filtrados = useMemo(
    () =>
      usuarios.filter((usuario) => {
        const texto = normalizar(`${nombreCompleto(usuario)} ${usuario.correo}`);
        return (
          texto.includes(normalizar(busqueda)) &&
          (!rol || usuario.rol === rol) &&
          (!estado || usuario.estado === estado)
        );
      }),
    [usuarios, busqueda, rol, estado],
  );

  const paginas = Math.max(1, Math.ceil(filtrados.length / TAMANO_PAGINA));
  const pagina = Math.min(paginaSolicitada, paginas);
  const inicio = (pagina - 1) * TAMANO_PAGINA;

  function cambiarFiltro(campo: 'busqueda' | 'rol' | 'estado', valor: string) {
    const cambiar = { busqueda: setBusqueda, rol: setRol, estado: setEstado };
    cambiar[campo](valor);
    setPagina(1);
  }

  return {
    busqueda,
    rol,
    estado,
    pagina,
    paginas,
    total: filtrados.length,
    desde: filtrados.length ? inicio + 1 : 0,
    hasta: Math.min(inicio + TAMANO_PAGINA, filtrados.length),
    visibles: filtrados.slice(inicio, inicio + TAMANO_PAGINA),
    cambiarFiltro,
    setPagina,
  };
}
