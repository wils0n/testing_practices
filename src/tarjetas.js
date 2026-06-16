function bloquearTarjeta(numeroTarjeta, motivo) {
  const motivosValidos = ['robo', 'perdida', 'fraude', 'usuario'];
  if (!motivosValidos.includes(motivo)) {
    return { exito: false, mensaje: `Motivo inválido: ${motivo}` };
  }
  if (!numeroTarjeta || numeroTarjeta.length !== 16) {
    return { exito: false, mensaje: 'Número de tarjeta inválido' };
  }
  return {
    exito: true,
    tarjeta: numeroTarjeta.slice(-4),
    estado: 'bloqueada',
    motivo,
  };
}

module.exports = { bloquearTarjeta };
