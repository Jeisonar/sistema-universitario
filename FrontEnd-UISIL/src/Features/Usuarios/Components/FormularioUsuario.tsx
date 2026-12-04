import type { FormEvent } from 'react';
import { Modal } from '../../../Shared/Components/Modal';
import type { DatosUsuario, Usuario } from '../../../Shared/Types/Usuario';
import { ESTADOS, ROLES } from '../../../Shared/Types/Usuario';

interface Props {
  usuario: Usuario | null;
  guardando: boolean;
  error: string;
  guardar: (datos: DatosUsuario) => Promise<void>;
  cancelar: () => void;
}

export function FormularioUsuario({
  usuario,
  guardando,
  error,
  guardar,
  cancelar,
}: Props) {
  function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (guardando) return;

    // Todos los campos usan los mismos nombres que la API y la base de datos.
    const formulario = new FormData(evento.currentTarget);
    const datos = Object.fromEntries(formulario) as DatosUsuario;
    void guardar(datos);
  }

  return (
    <Modal
      titulo={usuario ? 'Editar usuario' : 'Una nueva conexión'}
      descripcion={
        usuario
          ? 'Actualiza los datos de esta cuenta.'
          : 'Agrega una persona a tu comunidad universitaria.'
      }
      cerrar={cancelar}
      ocupado={guardando}
    >
      <form onSubmit={enviar}>
        <fieldset disabled={guardando}>
          <div className="formulario-usuario">
            <label>
              Nombre *
              <input
                name="nombre"
                required
                maxLength={50}
                defaultValue={usuario?.nombre}
              />
            </label>
            <label>
              Primer apellido *
              <input
                name="apellido1"
                required
                maxLength={50}
                defaultValue={usuario?.apellido1}
              />
            </label>
            <label>
              Segundo apellido
              <input name="apellido2" maxLength={50} defaultValue={usuario?.apellido2} />
            </label>
            <label>
              Correo electrónico *
              <input
                name="correo"
                type="email"
                required
                maxLength={100}
                defaultValue={usuario?.correo}
              />
            </label>
            <label>
              Teléfono
              <input
                name="telefono"
                type="tel"
                maxLength={20}
                defaultValue={usuario?.telefono}
              />
            </label>
            <label>
              Fecha de nacimiento
              <input
                name="fechaNac"
                type="date"
                max={new Date().toISOString().slice(0, 10)}
                defaultValue={usuario?.fechaNac}
              />
            </label>
            <label>
              Género
              <select
                name="genero"
                defaultValue={usuario?.genero || 'Prefiero no indicar'}
              >
                <option>Prefiero no indicar</option>
                <option>Femenino</option>
                <option>Masculino</option>
                <option>Otro</option>
              </select>
            </label>
            <label>
              Rol *
              <select name="rol" defaultValue={usuario?.rol || 'Estudiante'}>
                {ROLES.map((rol) => (
                  <option key={rol}>{rol}</option>
                ))}
              </select>
            </label>
            <label>
              Estado
              <select name="estado" defaultValue={usuario?.estado || 'Activo'}>
                {ESTADOS.map((estado) => (
                  <option key={estado}>{estado}</option>
                ))}
              </select>
            </label>
            <label>
              Contraseña {usuario ? '' : '*'}
              <input
                name="contrasena"
                type="password"
                autoComplete="new-password"
                minLength={8}
                maxLength={128}
                required={!usuario}
                placeholder={usuario ? 'Vacía para conservar' : 'Mínimo 8 caracteres'}
              />
            </label>
            <label className="campo-completo">
              Dirección
              <textarea
                name="direccion"
                rows={2}
                maxLength={500}
                defaultValue={usuario?.direccion}
              />
            </label>
          </div>
          <p className="ayuda-formulario">Los campos con * son obligatorios.</p>
          {error && (
            <p className="mensaje error" role="alert">
              {error}
            </p>
          )}
          <div className="modal-pie">
            <button type="button" className="boton secundario" onClick={cancelar}>
              Cancelar
            </button>
            <button className="boton primario" type="submit">
              {guardando ? 'Guardando…' : usuario ? 'Guardar cambios' : 'Crear usuario'}
            </button>
          </div>
        </fieldset>
      </form>
    </Modal>
  );
}
