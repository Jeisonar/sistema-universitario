import { HashRouter, Navigate, Route, Routes } from 'react-router';
import { useInicioSesion } from './Features/Auth/Hooks/useInicioSesion';
import { InicioSesion } from './Features/Auth/Pages/InicioSesion';
import { Dashboard } from './Features/Dashboard/Pages/Dashboard';
import { Inicio } from './Features/Dashboard/Pages/Inicio';
import { Perfil } from './Features/Dashboard/Pages/Perfil';
import { Usuarios } from './Features/Usuarios/Pages/Usuarios';
import './App.css';

export default function App() {
  const sesion = useInicioSesion();

  if (sesion.verificando)
    return (
      <p className="estado-vista" role="status">
        Verificando tu sesión…
      </p>
    );
  if (!sesion.usuario) return <InicioSesion sesion={sesion} />;

  return (
    <HashRouter>
      <Routes>
        <Route
          path="/dashboard"
          element={
            <Dashboard
              usuario={sesion.usuario}
              actualizarUsuario={sesion.actualizarUsuario}
              cerrarSesion={sesion.cerrar}
            />
          }
        >
          <Route index element={<Inicio />} />
          <Route path="perfil" element={<Perfil />} />
          <Route path="usuarios" element={<Usuarios />} />
        </Route>
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </HashRouter>
  );
}
