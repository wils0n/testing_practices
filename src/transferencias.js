function calcularComision(monto, tipoCuenta) {
  if (tipoCuenta === 'premium') return 0;
  if (tipoCuenta === 'estandar') return monto * 0.005;
  return monto * 0.01;
}

function validarTransferencia(monto, saldo, limiteDiario) {
  if (monto <= 0) return { valido: false, error: 'El monto debe ser mayor a cero' };
  if (monto > saldo) return { valido: false, error: 'Saldo insuficiente' };
  if (monto > limiteDiario) return { valido: false, error: 'Excede límite diario' };
  return { valido: true, error: null };
}

module.exports = { calcularComision, validarTransferencia };
