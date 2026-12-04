import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { once } from 'node:events';
import { crearApp } from '../src/app.js';
import { conectarBaseDatos } from '../src/Database/conexion.js';

test('API: autenticación, permisos, CRUD y persistencia', async (t) => {
  const temporal = await mkdtemp(join(tmpdir(), 'campus-react-'));
  const ruta = join(temporal, 'prueba.sqlite');
  let db;
  let servidor;
  let base;

  async function iniciar() {
    db = conectarBaseDatos(ruta);
    servidor = crearApp(db).listen(0, '127.0.0.1');
    await once(servidor, 'listening');
    base = `http://127.0.0.1:${servidor.address().port}`;
  }

  async function detener() {
    if (servidor?.listening) await new Promise((resolver) => servidor.close(resolver));
    db?.close();
    db = null;
  }

  t.after(async () => {
    await detener();
    await rm(temporal, { recursive: true, force: true });
  });

  async function peticion(rutaApi, metodo = 'GET', cuerpo, cookie) {
    const respuesta = await fetch(`${base}/api${rutaApi}`, {
      method: metodo,
      headers: {
        'Content-Type': 'application/json',
        ...(cookie ? { Cookie: cookie } : {}),
      },
      ...(cuerpo ? { body: JSON.stringify(cuerpo) } : {}),
    });
    return {
      estado: respuesta.status,
      datos: await respuesta.json(),
      cookie: respuesta.headers.get('set-cookie')?.split(';')[0],
    };
  }

  await iniciar();
  assert.equal((await peticion('/usuarios')).estado, 401);
  assert.equal((await peticion('/auth/iniciar-sesion', 'POST')).estado, 400);
  assert.equal(
    (
      await peticion('/auth/iniciar-sesion', 'POST', {
        correo: 'admin@campus.local',
        contrasena: 'incorrecta',
      })
    ).estado,
    401,
  );

  const administrador = await peticion('/auth/iniciar-sesion', 'POST', {
    correo: 'admin@campus.local',
    contrasena: 'Admin123!',
  });
  const cookie = administrador.cookie;
  assert.equal(administrador.estado, 200);
  assert.equal(administrador.datos.contrasenaHash, undefined);
  assert.ok(cookie);
  assert.equal((await peticion('/usuarios', 'GET', null, cookie)).datos.length, 8);

  const estudiante = await peticion('/auth/iniciar-sesion', 'POST', {
    correo: 'daniel@campus.local',
    contrasena: 'Campus123!',
  });
  assert.equal(
    (await peticion('/auth/sesion', 'GET', null, estudiante.cookie)).estado,
    200,
  );
  assert.equal((await peticion('/usuarios', 'GET', null, estudiante.cookie)).estado, 403);
  assert.equal(
    (await peticion('/dashboard', 'GET', null, estudiante.cookie)).estado,
    403,
  );

  const datos = {
    nombre: 'Prueba',
    apellido1: 'Persistencia',
    apellido2: '',
    correo: 'prueba@example.com',
    contrasena: 'Segura123!',
    telefono: '8888-1234',
    fechaNac: '2001-06-12',
    genero: 'Otro',
    direccion: 'Heredia',
    rol: 'Estudiante',
    estado: 'Activo',
  };
  assert.equal(
    (await peticion('/usuarios', 'POST', { ...datos, nombre: ' ' }, cookie)).estado,
    400,
  );
  assert.equal(
    (await peticion('/usuarios', 'POST', { ...datos, fechaNac: '2001-02-31' }, cookie))
      .estado,
    400,
  );
  assert.equal(
    (await peticion('/usuarios', 'POST', { ...datos, rol: 'Inexistente' }, cookie))
      .estado,
    400,
  );
  assert.equal((await peticion('/usuarios', 'POST', [], cookie)).estado, 400);

  const creado = await peticion('/usuarios', 'POST', datos, cookie);
  assert.equal(creado.estado, 201);
  const id = creado.datos.idUsuario;
  assert.equal(creado.datos.contrasenaHash, undefined);
  assert.equal((await peticion('/usuarios', 'POST', datos, cookie)).estado, 409);

  const actualizado = await peticion(
    `/usuarios/${id}`,
    'PUT',
    {
      ...datos,
      contrasena: '',
      nombre: 'Modificado',
      rol: 'Docente',
    },
    cookie,
  );
  assert.equal(actualizado.estado, 200);
  assert.equal(actualizado.datos.nombre, 'Modificado');
  const hash = db
    .prepare('SELECT contrasenaHash FROM usuarios WHERE idUsuario = ?')
    .get(id);
  assert.notEqual(hash.contrasenaHash, datos.contrasena);

  const propiaCuenta = administrador.datos.idUsuario;
  assert.equal(
    (await peticion(`/usuarios/${propiaCuenta}`, 'DELETE', null, cookie)).estado,
    400,
  );
  assert.equal(
    (
      await peticion(
        `/usuarios/${propiaCuenta}`,
        'PUT',
        {
          ...administrador.datos,
          contrasena: '',
          estado: 'Inactivo',
        },
        cookie,
      )
    ).estado,
    400,
  );

  const origenAjeno = await fetch(`${base}/api/usuarios`, {
    method: 'POST',
    headers: {
      Origin: 'https://ajeno.example',
      Cookie: cookie,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(datos),
  });
  assert.equal(origenAjeno.status, 403);

  await detener();
  await iniciar();
  const conservados = await peticion('/usuarios', 'GET', null, cookie);
  assert.equal(conservados.estado, 200);
  assert.equal(conservados.datos.find((u) => u.idUsuario === id).nombre, 'Modificado');
  assert.equal((await peticion('/dashboard', 'GET', null, cookie)).datos.total, 9);

  const nuevaSesion = await peticion('/auth/iniciar-sesion', 'POST', {
    correo: datos.correo,
    contrasena: datos.contrasena,
  });
  assert.equal(nuevaSesion.estado, 200);
  await peticion(
    `/usuarios/${id}`,
    'PUT',
    { ...datos, contrasena: '', estado: 'Inactivo' },
    cookie,
  );
  assert.equal(
    (await peticion('/auth/sesion', 'GET', null, nuevaSesion.cookie)).estado,
    401,
  );
  assert.equal((await peticion(`/usuarios/${id}`, 'DELETE', null, cookie)).estado, 200);
  assert.equal((await peticion(`/usuarios/${id}`, 'DELETE', null, cookie)).estado, 404);
  assert.equal((await peticion('/dashboard', 'GET', null, cookie)).datos.total, 8);
  assert.equal((await peticion('/auth/cerrar-sesion', 'POST', null, cookie)).estado, 200);
  assert.equal((await peticion('/auth/sesion', 'GET', null, cookie)).estado, 401);
  assert.equal(db.prepare('PRAGMA integrity_check').get().integrity_check, 'ok');
});
