import { Modal } from '../../../Shared/Components/Modal';
import { nombreCompleto } from '../../../Shared/formato';
import type { Usuario } from '../../../Shared/Types/Usuario';

interface Props {
  usuario: Usuario;
  eliminando: boolean;
  error: string;
  confirmar: () => Promise<void>;
  cancelar: () => void;
}

export function ConfirmarEliminarUsuario({
  usuario,
  eliminando,
  error,
  confirmar,
  cancelar,
}: Props) {
  return (
    <Modal
      titulo="¿Eliminar esta cuenta?"
      descripcion="Revisa los datos antes de continuar."
      cerrar={cancelar}
      ocupado={eliminando}
    >
      <div className="aviso-eliminar">
        <p>
          Vas a eliminar a <strong>{nombreCompleto(usuario)}</strong>.
        </p>
        <p>Esta acción no se puede deshacer.</p>
      </div>
      {error && (
        <p className="mensaje error" role="alert">
          {error}
        </p>
      )}
      <div className="modal-pie">
        <button className="boton secundario" onClick={cancelar} disabled={eliminando}>
          Conservar usuario
        </button>
        <button
          className="boton destructivo"
          onClick={() => void confirmar()}
          disabled={eliminando}
        >
          {eliminando ? 'Eliminando…' : 'Eliminar usuario'}
        </button>
      </div>
    </Modal>
  );
}
