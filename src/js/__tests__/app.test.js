import validateCoordinates from '../app';

describe('Тестирование валидации координат (Timeline)', () => {
  test('Ситуация 1: есть пробел после запятой', () => {
    const input = '51.50851, -0.12572';
    const result = validateCoordinates(input);
    expect(result).toEqual({ latitude: 51.50851, longitude: -0.12572 });
  });

  test('Ситуация 2: нет пробела после запятой', () => {
    const input = '51.50851,-0.12572';
    const result = validateCoordinates(input);
    expect(result).toEqual({ latitude: 51.50851, longitude: -0.12572 });
  });

  test('Ситуация 3: есть квадратные скобки и пробел', () => {
    const input = '[51.50851, -0.12572]';
    const result = validateCoordinates(input);
    expect(result).toEqual({ latitude: 51.50851, longitude: -0.12572 });
  });

  test('Должна генерировать исключение при некорректном формате', () => {
    expect(() => validateCoordinates('51.50851')).toThrow();
    expect(() => validateCoordinates('text, text')).toThrow();
  });
});

// test('test stub - don\'t do stuff like that - only for demo', () => {

// });
