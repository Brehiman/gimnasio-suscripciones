// ARCHIVO: src/calculadora.test.js

const {
  calcularSuscripcion,
  validarDatos,
  TASA_EQUIPO,
} = require('../src/calculadora'); // OJO: Aquí va './calculadora', no '../src/calculadora'

describe('calcularSuscripcion - casos normales', () => {
  test('plan basico, 1 mes: sin descuentos', () => {
    const plan = 'basico';
    const meses = 1;
    const resultado = calcularSuscripcion(plan, meses);
    
    expect(resultado.subtotal).toBe(60000);
    expect(resultado.descuentoMeses).toBe(0);
    expect(resultado.descuentoTasa).toBe(0);
    expect(resultado.total).toBe(60000);
  });

  test('plan estandar, 3 meses: descuento 5% por meses', () => {
    const plan = 'estandar';
    const meses = 3;
    const resultado = calcularSuscripcion(plan, meses);
    
    expect(resultado.subtotal).toBe(255000); 
    expect(resultado.porcentajeMeses).toBe(5);
    expect(resultado.descuentoMeses).toBe(12750); 
    expect(resultado.porcentajeTasa).toBe(TASA_EQUIPO);
    expect(resultado.descuentoTasa).toBe(255000 * (TASA_EQUIPO / 100));
    const esperado = 255000 - 12750 - 255000 * (TASA_EQUIPO / 100);
    expect(resultado.total).toBeCloseTo(esperado, 5);
  });

  test('plan premium, 6 meses: descuento 10% por meses + tasa', () => {
    const plan = 'premium';
    const meses = 6;
    const resultado = calcularSuscripcion(plan, meses);
     
    expect(resultado.subtotal).toBe(660000);
    expect(resultado.porcentajeMeses).toBe(10);
    expect(resultado.descuentoMeses).toBe(66000);
    expect(resultado.porcentajeTasa).toBe(TASA_EQUIPO);
    expect(resultado.descuentoTasa).toBe(660000 * (TASA_EQUIPO / 100));
    const esperado = 660000 - 66000 - 660000 * (TASA_EQUIPO / 100);
    expect(resultado.total).toBeCloseTo(esperado, 5);
  });
});

describe('calcularSuscripcion - casos borde', () => {
  test('meses = 0 lanza error', () => {
    const plan = 'basico';
    const meses = 0;
    expect(() => calcularSuscripcion(plan, meses)).toThrow(
      'Los meses deben ser mayores que cero'
    );
  });

  test('plan inexistente lanza error', () => {
    const plan = 'oro';
    const meses = 2;
    expect(() => calcularSuscripcion(plan, meses)).toThrow(
      'Plan inexistente: oro'
    );
  });

  test('meses con tipo incorrecto (string) lanza error', () => {
    const plan = 'basico';
    const meses = '3';
    expect(() => calcularSuscripcion(plan, meses)).toThrow(
      'Los meses deben ser un número entero'
    );
  });

  test('subtotal examente 200000 NO aplica tasa del equipo', () => {
    const plan = 'basico';
    const meses = 3;
    const resultado = calcularSuscripcion(plan, meses);
     
    expect(resultado.subtotal).toBe(180000);
    expect(resultado.porcentajeTasa).toBe(0);
    expect(resultado.descuentoTasa).toBe(0);
  });
});

describe('tasa del equipo - pruebas específicas', () => {
  test('la tasa se aplica examente cuando subtotal > 200000', () => {
    const plan = 'estandar';
    const meses = 3; 
    const resultado = calcularSuscripcion(plan, meses);
     
    expect(resultado.subtotal).toBeGreaterThan(200000);
    expect(resultado.porcentajeTasa).toBe(TASA_EQUIPO);
    expect(resultado.descuentoTasa).toBeCloseTo(
      255000 * (TASA_EQUIPO / 100),
      5
    );
  });

  test('la tasa NO se aplica cuando subtotal <= 200000', () => {
    const plan = 'basico';
    const meses = 3;
    const resultado = calcularSuscripcion(plan, meses);
     
    expect(resultado.subtotal).toBeLessThanOrEqual(200000);
    expect(resultado.porcentajeTasa).toBe(0);
    expect(resultado.descuentoTasa).toBe(0);
  });
});

describe('validarDatos', () => {
  test('datos correctos devuelve valido true', () => {
    const plan = 'premium';
    const meses = 4;
    const res = validarDatos(plan, meses);
    expect(res).toEqual({ valido: true });
  });

  test('plan con tipo incorrecto devuelve valido false', () => {
    const plan = 123;
    const meses = 2;
    const res = validarDatos(plan, meses);
    expect(res.valido).toBe(false);
    expect(res.error).toBe('El plan debe ser un texto');
  });
});