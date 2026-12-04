import { createHash, randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';

export function crearHashContrasena(contrasena) {
  const sal = randomBytes(16).toString('hex');
  const hash = scryptSync(contrasena, sal, 64).toString('hex');
  return `${sal}:${hash}`;
}

export function verificarContrasena(contrasena, hashGuardado) {
  const [sal, hash] = hashGuardado.split(':');
  const hashIngresado = scryptSync(contrasena, sal, 64);
  return timingSafeEqual(Buffer.from(hash, 'hex'), hashIngresado);
}

export function crearToken() {
  return randomBytes(32).toString('hex');
}

export function hashToken(token) {
  return createHash('sha256').update(token).digest('hex');
}
