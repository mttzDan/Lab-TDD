const calculator = require('./calculator');

test('adds 1 + 2 to equal 3', () => {
  expect(calculator.add(1, 2)).toBe(3);
});

test('adds -4 + 8 to equal 4', () => {
  expect(calculator.add(-4, 8)).toBe(4);
});

test('subtract 5 - 4 to equal 1', () => {
  expect(calculator.subtract(5, 4)).toBe(1);
});

test('subtract -5 - -10 to equal 5', () => {
  expect(calculator.subtract(-5, -10)).toBe(5);
});


//Pruebas unitarias para la función divide

test('Divide 10 / 2 Será igual a 5 ', () => {
  expect(calculator.divide(10, 2)).toBe(5);
});

test('Divide 9 / 3 será igual a 3', () => {
  expect(calculator.divide(9, 3)).toBe(3);
});


//Pruebas unitarias para la función multiply

test('Multiplica 4 * 5 será 20', () => {
  expect(calculator.multiply(4, 5)).toBe(20);
});

test('Multiplica 3 * 6 será 18', () => {
  expect(calculator.multiply(3, 6)).toBe(18);
});


//Pruebas cuando la división es entre 0

test('Dividir entre 0 debe dar error', () => {
  expect(() => calculator.divide(10, 0)).toThrow('No se puede dividir por cero');
});
