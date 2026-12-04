PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS usuarios (
  idUsuario INTEGER PRIMARY KEY AUTOINCREMENT,
  nombre TEXT NOT NULL,
  apellido1 TEXT NOT NULL,
  apellido2 TEXT NOT NULL DEFAULT '',
  correo TEXT NOT NULL UNIQUE COLLATE NOCASE,
  contrasenaHash TEXT NOT NULL,
  telefono TEXT NOT NULL DEFAULT '',
  fechaNac TEXT NOT NULL DEFAULT '',
  genero TEXT NOT NULL DEFAULT '',
  direccion TEXT NOT NULL DEFAULT '',
  rol TEXT NOT NULL CHECK (rol IN ('Administrador', 'Docente', 'Estudiante')),
  estado TEXT NOT NULL DEFAULT 'Activo' CHECK (estado IN ('Activo', 'Inactivo')),
  fechaRegistro TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

CREATE TABLE IF NOT EXISTS sesiones (
  tokenHash TEXT PRIMARY KEY,
  idUsuario INTEGER NOT NULL REFERENCES usuarios(idUsuario) ON DELETE CASCADE,
  vence INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS actividades (
  idActividad INTEGER PRIMARY KEY AUTOINCREMENT,
  descripcion TEXT NOT NULL,
  fecha TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);
