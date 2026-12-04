import { useState } from 'react';
import { Navigate, useOutletContext } from 'react-router';
import { useUsuarios } from '../Hooks/useUsuarios';
import { useFiltrosUsuarios } from '../Hooks/useFiltrosUsuarios';
import { TablaUsuarios } from '../Components/TablaUsuarios';
import { FiltrosUsuarios } from '../Components/FiltrosUsuarios';
import { PaginacionUsuarios } from '../Components/PaginacionUsuarios';
import { FormularioUsuario } from '../Components/FormularioUsuario';
import { ConfirmarEliminarUsuario } from '../Components/ConfirmarEliminarUsuario';
import { EstadoVista } from '../../../Shared/Components/EstadoVista';
import { Icono } from '../../../Shared/Components/Icono';
import type { Usuario, DatosUsuario } from '../../../Shared/Types/Usuario';
import type { ContextoDashboard } from '../../Dashboard/Models/Dashboard';
import './Usuarios.css';

export function Usuarios() {
  const contexto = useOutletContext<ContextoDashboard>();
  if (contexto.usuario.rol !== 'Administrador')
    return <Navigate to="/dashboard/perfil" replace />;
  return <MantenimientoUsuarios {...contexto} />;
}

function MantenimientoUsuarios({
  usuario: actual,
  actualizarUsuario,
}: ContextoDashboard) {
  const mantenimiento = useUsuarios();
  const filtros = useFiltrosUsuarios(mantenimiento.usuarios);
  const [formularioAbierto, setFormularioAbierto] = useState(false);
  const [usuarioEditar, setUsuarioEditar] = useState<Usuario | null>(null);
  const [usuarioEliminar, setUsuarioEliminar] = useState<Usuario | null>(null);

  function abrirFormulario(usuario: Usuario | null = null) {
    mantenimiento.limpiarMensajes();
    setUsuarioEditar(usuario);
    setFormularioAbierto(true);
  }

  async function guardar(datos: DatosUsuario) {
    const guardado = await mantenimiento.guardar(datos, usuarioEditar?.idUsuario);
    if (!guardado) return;
    if (guardado.idUsuario === actual.idUsuario) actualizarUsuario(guardado);
    setFormularioAbierto(false);
  }

  async function eliminar() {
    if (usuarioEliminar && (await mantenimiento.eliminar(usuarioEliminar.idUsuario))) {
      setUsuarioEliminar(null);
    }
  }

  return (
    <>
      <header className="encabezado-pagina">
        <div>
          <p className="sobretitulo">COMUNIDAD UNIVERSITARIA</p>
          <h1>Usuarios</h1>
          <p className="texto-secundario">Las personas que dan vida a tu universidad.</p>
        </div>
        <button className="boton primario" onClick={() => abrirFormulario()}>
          <Icono nombre="agregar" />
          Nuevo usuario
        </button>
      </header>
      {mantenimiento.mensaje && (
        <p className="mensaje exito" role="status">
          {mantenimiento.mensaje}
        </p>
      )}
      {mantenimiento.cargando || mantenimiento.errorLista ? (
        <EstadoVista
          cargando={mantenimiento.cargando}
          error={mantenimiento.errorLista}
          reintentar={() => void mantenimiento.recargar()}
        />
      ) : (
        <section className="tarjeta">
          <header className="tarjeta-cabecera">
            <div>
              <h2>Directorio de usuarios</h2>
              <p>{mantenimiento.usuarios.length} personas registradas en tu comunidad</p>
            </div>
          </header>
          <FiltrosUsuarios
            busqueda={filtros.busqueda}
            rol={filtros.rol}
            estado={filtros.estado}
            cambiar={filtros.cambiarFiltro}
          />
          <TablaUsuarios
            usuarios={filtros.visibles}
            idActual={actual.idUsuario}
            editar={abrirFormulario}
            eliminar={(usuario) => {
              mantenimiento.limpiarMensajes();
              setUsuarioEliminar(usuario);
            }}
          />
          <PaginacionUsuarios
            pagina={filtros.pagina}
            paginas={filtros.paginas}
            desde={filtros.desde}
            hasta={filtros.hasta}
            total={filtros.total}
            cambiar={filtros.setPagina}
          />
        </section>
      )}
      <p className="nota-directorio">
        <Icono nombre="escudo" />
        Los cambios se guardan en la base de datos del portal.
      </p>
      {formularioAbierto && (
        <FormularioUsuario
          usuario={usuarioEditar}
          guardando={mantenimiento.guardando}
          error={mantenimiento.errorOperacion}
          guardar={guardar}
          cancelar={() => setFormularioAbierto(false)}
        />
      )}
      {usuarioEliminar && (
        <ConfirmarEliminarUsuario
          usuario={usuarioEliminar}
          eliminando={mantenimiento.guardando}
          error={mantenimiento.errorOperacion}
          confirmar={eliminar}
          cancelar={() => setUsuarioEliminar(null)}
        />
      )}
    </>
  );
}
