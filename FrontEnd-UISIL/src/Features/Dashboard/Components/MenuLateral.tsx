import { NavLink } from 'react-router';
import type { Usuario } from '../../../Shared/Types/Usuario';
import { Avatar } from '../../../Shared/Components/Avatar';
import { Icono } from '../../../Shared/Components/Icono';
import { Marca } from '../../../Shared/Components/Marca';

interface Props {
  usuario: Usuario;
  cerrarSesion: () => void;
  cerrando: boolean;
}

export function MenuLateral({ usuario, cerrarSesion, cerrando }: Props) {
  return (
    <aside className="menu-lateral">
      <NavLink className="marca-enlace" to="/dashboard">
        <Marca />
      </NavLink>
      <p className="menu-etiqueta">MI ESPACIO</p>
      <nav aria-label="Navegación principal">
        {usuario.rol === 'Administrador' && (
          <>
            <NavLink to="/dashboard" end>
              <Icono nombre="inicio" />
              Inicio
            </NavLink>
            <NavLink to="/dashboard/usuarios">
              <Icono nombre="usuarios" />
              Usuarios
            </NavLink>
          </>
        )}
        <NavLink to="/dashboard/perfil">
          <Icono nombre="perfil" />
          Mi perfil
        </NavLink>
      </nav>
      <div className="menu-nota">
        <Icono nombre="libro" />
        <p>
          Una comunidad,
          <br />
          un mismo propósito.
        </p>
        <small>La educación nos conecta.</small>
      </div>
      <div className="menu-pie">
        <div className="menu-usuario">
          <Avatar usuario={usuario} />
          <div>
            <strong>
              {usuario.nombre} {usuario.apellido1}
            </strong>
            <small>{usuario.rol}</small>
          </div>
        </div>
        <button onClick={cerrarSesion} disabled={cerrando}>
          <Icono nombre="salir" />
          <span>{cerrando ? 'Cerrando…' : 'Cerrar sesión'}</span>
        </button>
      </div>
    </aside>
  );
}
