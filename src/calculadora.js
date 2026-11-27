// Módulo principal del sistema de suscripciones
// (se completará en las siguientes etapas)
module.exports = {};

const PLANES = {
  basico: 60000,
  estandar: 85000,
  premium: 110000,
};

const N = 12;
const TASA_EQUIPO = (N % 5) + 5; 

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

function calcularSuscripcion(plan, meses) {
  const validacion = validarDatos(plan, meses);
  if (!validacion.valido) {
    throw new Error(validacion.error);
  }

  const subtotal = PLANES[plan] * meses;


  let porcentajeMeses = 0;
  if (meses >= 6) {
    porcentajeMeses = 10;
  } else if (meses >= 3) {
    porcentajeMeses = 5;
  }
  const descuentoMeses = subtotal * (porcentajeMeses / 100);

  
  let porcentajeTasa = 0;
  if (subtotal > 200000) {
    porcentajeTasa = TASA_EQUIPO;
  }
  const descuentoTasa = subtotal * (porcentajeTasa / 100);

  const total = subtotal - descuentoMeses - descuentoTasa;

  return {
    plan,
    meses,
    subtotal,
    porcentajeMeses,
    descuentoMeses,
    porcentajeTasa,
    descuentoTasa,
    total,
  };
}

module.exports = { PLANES, N, TASA_EQUIPO, validarDatos, calcularSuscripcion };