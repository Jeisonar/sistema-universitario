import { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router';
import { MenuLateral } from '../Components/MenuLateral';
import { Avatar } from '../../../Shared/Components/Avatar';
import { mensajeError } from '../../../Shared/formato';
import type { Usuario } from '../../../Shared/Types/Usuario';
import type { ContextoDashboard } from '../Models/Dashboard';
import './Dashboard.css';

interface Props {
  usuario: Usuario;
  actualizarUsuario: (usuario: Usuario) => void;
  cerrarSesion: () => Promise<void>;
}

export function Dashboard({ usuario, actualizarUsuario, cerrarSesion }: Props) {
  const [cerrando, setCerrando] = useState(false);
  const [error, setError] = useState('');
  const ubicacion = useLocation();
  const titulo = ubicacion.pathname.endsWith('/usuarios')
    ? 'Usuarios'
    : ubicacion.pathname.endsWith('/perfil')
      ? 'Mi perfil'
      : 'Inicio';

  async function salir() {
    setCerrando(true);
    setError('');
    try {
      await cerrarSesion();
    } catch (fallo) {
      setError(mensajeError(fallo));
      setCerrando(false);
    }
  }

  const contexto: ContextoDashboard = { usuario, actualizarUsuario };

  return (
    <div className="dashboard">
      <MenuLateral
        usuario={usuario}
        cerrarSesion={() => void salir()}
        cerrando={cerrando}
      />
      <div className="dashboard-cuerpo">
        <header className="barra-superior">
          <p>
            Portal universitario <span>/</span> <strong>{titulo}</strong>
          </p>
          <div>
            <span className="sesion-activa">Sesión activa</span>
            <Link to="/dashboard/perfil" aria-label="Ver mi perfil">
              <Avatar usuario={usuario} />
            </Link>
          </div>
        </header>
        <main className="contenido">
          {error && (
            <p role="alert" className="mensaje error">
              {error}
            </p>
          )}
          <Outlet context={contexto} />
        </main>
        <footer className="pie-sitio">
          <span>Campus · Gestión universitaria</span>
          <span>Hecho para conectar.</span>
        </footer>
      </div>
    </div>
  );
}
