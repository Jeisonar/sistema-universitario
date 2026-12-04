export function manejarErrores(error, req, res, next) {
  if (res.headersSent) return next(error);

  if (error.code?.startsWith('ERR_SQLITE') && error.message.includes('UNIQUE')) {
    return res.status(409).json({ mensaje: 'Ya existe un usuario con ese correo.' });
  }
  if (error.type === 'entity.parse.failed') {
    return res.status(400).json({ mensaje: 'El JSON enviado no es válido.' });
  }
  if (error.type === 'entity.too.large') {
    return res.status(413).json({ mensaje: 'La solicitud es demasiado grande.' });
  }

  const estado = error.estado || 500;
  if (estado === 500) console.error(error);
  return res.status(estado).json({
    mensaje: estado === 500 ? 'Ocurrió un error en el servidor.' : error.message,
  });
}
