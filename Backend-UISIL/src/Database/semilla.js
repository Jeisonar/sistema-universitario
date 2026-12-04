import { crearHashContrasena } from '../Shared/seguridad.js';

// Estos datos son ficticios y se insertan únicamente en una base vacía.
export function insertarDatosIniciales(db) {
  const existente = db.prepare('SELECT idUsuario FROM usuarios LIMIT 1').get();
  if (existente) return;

  const insertar = db.prepare(`
    INSERT INTO usuarios (
      nombre, apellido1, apellido2, correo, contrasenaHash,
      telefono, fechaNac, genero, direccion, rol
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const ejemplos = [
    ['Ana', 'Rodríguez', 'Mora', 'admin@campus.local', 'Administrador'],
    ['Daniel', 'Vargas', 'Soto', 'daniel@campus.local', 'Estudiante'],
    ['Valeria', 'Jiménez', 'Rojas', 'valeria@campus.local', 'Estudiante'],
    ['Carlos', 'Solís', 'Vega', 'carlos@campus.local', 'Docente'],
    ['María', 'Fernández', 'León', 'maria@campus.local', 'Estudiante'],
    ['Andrés', 'Castro', 'Díaz', 'andres@campus.local', 'Docente'],
    ['Lucía', 'Morales', 'Ruiz', 'lucia@campus.local', 'Estudiante'],
    ['Gabriel', 'Pérez', 'Campos', 'gabriel@campus.local', 'Estudiante'],
  ];

  db.exec('BEGIN');
  try {
    for (const [nombre, apellido1, apellido2, correo, rol] of ejemplos) {
      const contrasena = rol === 'Administrador' ? 'Admin123!' : 'Campus123!';
      insertar.run(
        nombre,
        apellido1,
        apellido2,
        correo,
        crearHashContrasena(contrasena),
        '8888-0000',
        '2000-01-15',
        'Prefiero no indicar',
        'San José, Costa Rica',
        rol,
      );
    }
    db.prepare('INSERT INTO actividades (descripcion) VALUES (?)').run(
      'El portal comenzó con 8 personas en su comunidad.',
    );
    db.exec('COMMIT');
  } catch (error) {
    db.exec('ROLLBACK');
    throw error;
  }
}
