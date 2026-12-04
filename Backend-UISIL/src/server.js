import { crearApp } from './app.js';
import { conectarBaseDatos } from './Database/conexion.js';

const db = conectarBaseDatos(process.env.DATABASE_PATH);
const app = crearApp(db);
const puerto = Number(process.env.PORT || 3001);

const servidor = app.listen(puerto, '127.0.0.1', () => {
  console.log(`API y sitio compilado: http://localhost:${servidor.address().port}`);
});

function detener() {
  servidor.close(() => {
    db.close();
    process.exit(0);
  });
}

process.on('SIGINT', detener);
process.on('SIGTERM', detener);
