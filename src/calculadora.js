// Módulo principal del sistema de suscripciones
// (se completará en las siguientes etapas)
module.exports = {};

const PLANES = {
  basico: 60000,
  estandar: 85000,
  premium: 110000,
};

module.exports = { PLANES };

function validarDatos(plan, meses) {
  if (typeof plan !== 'string') {
    return { valido: false, error: 'El plan debe ser un texto' };
  }
  if (!Object.prototype.hasOwnProperty.call(PLANES, plan)) {
    return { valido: false, error: `Plan inexistente: ${plan}` };
  }
  if (typeof meses !== 'number' || !Number.isInteger(meses)) {
    return { valido: false, error: 'Los meses deben ser un número entero' };
  }
  if (meses <= 0) {
    return { valido: false, error: 'Los meses deben ser mayores que cero' };
  }
  return { valido: true };
}

module.exports = { PLANES, validarDatos };