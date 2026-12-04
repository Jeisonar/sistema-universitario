import { iniciales } from '../formato';
import type { Usuario } from '../Types/Usuario';

interface Props {
  usuario: Usuario;
  grande?: boolean;
}

export function Avatar({ usuario, grande = false }: Props) {
  return (
    <span
      className={`avatar tono-${usuario.idUsuario % 4} ${grande ? 'avatar-grande' : ''}`}
      aria-hidden="true"
    >
      {iniciales(usuario)}
    </span>
  );
}
