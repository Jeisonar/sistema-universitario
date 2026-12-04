import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import { Icono } from './Icono';

interface Props {
  titulo: string;
  descripcion: string;
  cerrar: () => void;
  ocupado?: boolean;
  children: ReactNode;
}

// El dialog nativo mantiene el foco dentro y permite cerrar con Escape.
export function Modal({ titulo, descripcion, cerrar, ocupado = false, children }: Props) {
  const referencia = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const anterior = document.activeElement;
    const dialogo = referencia.current;
    dialogo?.showModal();
    return () => {
      dialogo?.close();
      if (anterior instanceof HTMLElement && anterior.isConnected) anterior.focus();
    };
  }, []);

  return (
    <dialog
      ref={referencia}
      className="modal"
      aria-labelledby="titulo-modal"
      onCancel={(evento) => {
        evento.preventDefault();
        if (!ocupado) cerrar();
      }}
    >
      <header className="modal-cabecera">
        <div>
          <h2 id="titulo-modal">{titulo}</h2>
          <p>{descripcion}</p>
        </div>
        <button
          className="boton-icono"
          aria-label="Cerrar"
          onClick={cerrar}
          disabled={ocupado}
        >
          <Icono nombre="cerrar" />
        </button>
      </header>
      {children}
    </dialog>
  );
}
