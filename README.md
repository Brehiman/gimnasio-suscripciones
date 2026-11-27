# Sistema de Suscripciones — Gimnasio

**Integrantes:** Brehiman Alejandro Melchor Pescador - Juliana Lugo Marín

---

## ¿Qué hace este proyecto?

Es un pequeño sistema que calcula cuánto debe pagar un cliente del gimnasio
según el plan que elija y cuántos meses contrate. Aplica los descuentos que
correspondan y muestra el total a pagar.

Está hecho con **Node.js** y las pruebas se ejecutan con **Jest**.

---

## Planes disponibles

| Plan     | Precio mensual |
|----------|----------------|
| Básico   | $60.000        |
| Estándar | $85.000        |
| Premium  | $110.000       |

---

## ¿Cómo se calcula el precio?

1. Se multiplica el precio del plan por la cantidad de meses contratados.
   Ese valor es el **subtotal**.
2. Si el cliente contrata **3 meses o más**, se le aplica un **5% de descuento**
   sobre el subtotal.
3. Si contrata **6 meses o más**, se le aplica un **10% de descuento**
   sobre el subtotal (en lugar del 5%).
4. Si el subtotal **supera los $200.000**, se aplica además un descuento extra
   llamado **"tasa del equipo"** (ver más abajo).
5. El **total** es el subtotal menos todos los descuentos.

> Los descuentos siempre se calculan sobre el **subtotal original**, no uno
> sobre otro.

---

## ¿Qué es la "tasa del equipo"?

Es un descuento adicional que el profesor pidió calcular a partir del
**número de lista (N)** del primer integrante del equipo, tomando la lista
del curso ordenada alfabéticamente por apellido.

La fórmula es:

tasaEquipo = (N % 5) + 5

Se aplica **solo cuando el subtotal supera los $200.000**.

En nuestro caso, al ordenar por apellido queda primero **Juliana Lugo**
(Lugo antes que Melchor), y su número de lista es **N = 13**, así que:

tasaEquipo = (13 % 5) + 5 = 8%


> Si el N cambia, solo se edita la constante `N` en `src/calculadora.js`.
> Las pruebas se ajustan solas porque usan la constante `TASA_EQUIPO`.

---

## ¿Cómo ejecutar las pruebas?

Solo necesitas tener **Node.js** instalado. Luego, en la carpeta del proyecto:

```bash
npm install
npm test