const {validarEmail} = require('./validarEmail'); 


describe('toContainMatcher', () => {
  test('Happy path: devuelve true para un email válido', () => {
    const response= validarEmail('fran.n.d'); 
    expect(response).toBe(true);
  });

  test('Happy path: devuelve false para un email inválido', () => {
    const response= validarEmail('fran.n.d'); 
    expect(response).toBe(true);
  });

  test('Sad path: TypeError si el parámetro no es string', 
    () => {
        const response = validarEmail(3455);
        expect(response).toThrow('email debe ser string');
    });
  });

  