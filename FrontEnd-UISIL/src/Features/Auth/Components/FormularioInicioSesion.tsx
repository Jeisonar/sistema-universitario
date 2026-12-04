import { useState } from 'react';
import type { FormEvent } from 'react';
import { Icono } from '../../../Shared/Components/Icono';
import type { Credenciales } from '../Services/AuthAPI';

interface Props {
  cargando: boolean;
  error: string;
  iniciar: (credenciales: Credenciales) => Promise<void>;
}

export function FormularioInicioSesion({ cargando, error, iniciar }: Props) {
  const [correo, setCorreo] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [visible, setVisible] = useState(false);

  function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (!cargando) void iniciar({ correo: correo.trim(), contrasena });
  }

  return (
    <>
      <form onSubmit={enviar} className="formulario-login">
        <fieldset disabled={cargando}>
          <label htmlFor="correo">Correo electrónico</label>
          <input
            id="correo"
            type="email"
            autoComplete="username"
            placeholder="nombre@campus.local"
            required
            value={correo}
            onChange={(evento) => setCorreo(evento.target.value)}
          />
          <label htmlFor="contrasena">Contraseña</label>
          <div className="campo-contrasena">
            <input
              id="contrasena"
              type={visible ? 'text' : 'password'}
              autoComplete="current-password"
              placeholder="Ingresa tu contraseña"
              required
              value={contrasena}
              onChange={(evento) => setContrasena(evento.target.value)}
            />
            <button
              type="button"
              className="boton-icono"
              aria-label={visible ? 'Ocultar contraseña' : 'Mostrar contraseña'}
              onClick={() => setVisible(!visible)}
            >
              <Icono nombre="ojo" />
            </button>
          </div>
          {error && (
            <p className="mensaje error" role="alert">
              {error}
            </p>
          )}
          <button type="submit" className="boton primario ancho">
            {cargando ? 'Ingresando…' : 'Iniciar sesión'}
          </button>
        </fieldset>
      </form>
      <div className="cuenta-demo">
        <Icono nombre="escudo" />
        <div>
          <strong>Explora el portal</strong>
          <p>
            admin@campus.local
            <br />
            Contraseña: Admin123!
          </p>
          <button
            className="enlace-boton"
            disabled={cargando}
            onClick={() => {
              setCorreo('admin@campus.local');
              setContrasena('Admin123!');
            }}
          >
            Usar cuenta de demostración
          </button>
        </div>
      </div>
    </>
  );
}
