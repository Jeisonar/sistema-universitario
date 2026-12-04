const trazos = {
  campus: 'm3 9 9-5 9 5-9 5-9-5m4 3v5q5 5 10 0v-5M21 9v7',
  inicio: 'M3 10 12 3l9 7M5 9v12h5v-7h4v7h5V9',
  usuarios:
    'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M16 3a4 4 0 0 1 0 8M22 21v-2a4 4 0 0 0-3-3.87M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
  perfil: 'M20 21a8 8 0 0 0-16 0M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
  salir: 'M9 21H4V3h5m5 4 5 5-5 5m-6-5h13',
  agregar: 'M12 5v14M5 12h14',
  buscar: 'm21 21-5-5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0',
  libro: 'M12 5q-5-4-10-1v15q5-3 10 1 5-4 10-1V4q-5-3-10 1v15',
  editar: 'm15 4 5 5M4 20l5-1L21 7l-6-6L3 13z',
  eliminar: 'M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7',
  escudo: 'm12 2 9 4v6q-1 7-9 10-8-3-9-10V6z',
  cerrar: 'm6 6 12 12M6 18 18 6',
  ojo: 'M2 12q10-16 20 0-10 16-20 0M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
  calendario: 'M4 5h16v16H4zM8 2v6m8-6v6M4 10h16',
  listo: 'm5 12 4 4L19 6',
} as const;

export type NombreIcono = keyof typeof trazos;

export function Icono({ nombre }: { nombre: NombreIcono }) {
  return (
    <svg
      className="icono"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={trazos[nombre]} />
    </svg>
  );
}
