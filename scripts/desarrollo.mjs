import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const raiz = fileURLToPath(new URL('../', import.meta.url));
const procesos = [];
let cerrando = false;

function detener(codigo = 0) {
  if (cerrando) return;
  cerrando = true;
  for (const proceso of procesos) proceso.kill();
  process.exitCode = codigo;
}

function ejecutar(argumentos) {
  const proceso = spawn(process.execPath, argumentos, {
    cwd: raiz,
    stdio: 'inherit',
  });

  procesos.push(proceso);
  proceso.on('error', (error) => {
    console.error(error.message);
    detener(1);
  });
  proceso.on('exit', (codigo) => detener(codigo || 0));
}

ejecutar(['--watch', 'Backend-UISIL/src/server.js']);
ejecutar(['node_modules/vite/bin/vite.js', '--config', 'FrontEnd-UISIL/vite.config.ts']);

process.on('SIGINT', () => detener());
process.on('SIGTERM', () => detener());
