/*
Según el criterio CORRECT, aplicamos principalmente
el criterio de rango, comprobando los valores límite
de ventas y del factor (0, 50 y 100).

También comprobamos los seis posibles tipos de vendedor
para verificar las diferentes salidas de la función.
*/

const CalculaTipo = require('./index');

// Vendedor de tipo 5
test('Vendedor de tipo 5', () => {
    expect(CalculaTipo(500, 0)).toBe(5);
});

// Vendedor de tipo 4
test('Vendedor de tipo 4', () => {
    expect(CalculaTipo(500, 100)).toBe(4);
});

// Vendedor de tipo 3
test('Vendedor de tipo 3', () => {
    expect(CalculaTipo(100, 20)).toBe(3);
});

// Vendedor de tipo 2
test('Vendedor de tipo 2', () => {
    expect(CalculaTipo(100, 50)).toBe(2);
});

// Vendedor de tipo 1
test('Vendedor de tipo 1', () => {
    expect(CalculaTipo(500, 250)).toBe(1);
});

// Vendedor de tipo 0
test('Vendedor de tipo 0', () => {
    expect(CalculaTipo(500, 500)).toBe(0);
});

// Comprobación del valor límite de ventas
test('Vendedor con 499 ventas', () => {
    expect(CalculaTipo(499, 0)).toBe(3);
});