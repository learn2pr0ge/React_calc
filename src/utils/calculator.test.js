import { calculate } from '../utils/calculator';

describe('Calculator - Basic Operations', () => {
  test('addition: 2 + 3 = 5', () => {
    expect(calculate('2+3')).toBe(5);
  });

  test('subtraction: 10 - 4 = 6', () => {
    expect(calculate('10-4')).toBe(6);
  });

  test('multiplication: 3 * 4 = 12', () => {
    expect(calculate('3*4')).toBe(12);
  });

  test('division: 15 / 3 = 5', () => {
    expect(calculate('15/3')).toBe(5);
  });
});

describe('Calculator - Exponentiation', () => {
  test('2^3 = 8', () => {
    expect(calculate('2**3')).toBe(8);
  });

  test('5^2 = 25', () => {
    expect(calculate('5**2')).toBe(25);
  });

  test('10^0 = 1', () => {
    expect(calculate('10**0')).toBe(1);
  });

  test('2^10 = 1024', () => {
    expect(calculate('2**10')).toBe(1024);
  });

  test('0^5 = 0', () => {
    expect(calculate('0**5')).toBe(0);
  });

  test('negative exponent: 2^-1 = 0.5', () => {
    expect(calculate('2**-1')).toBe(0.5);
  });

  test('fractional exponent: 4**0.5 = 2', () => {
    expect(calculate('4**0.5')).toBe(2);
  });

  test('chained exponent: 2**2**3 = 256', () => {
    expect(calculate('2**2**3')).toBe(256);
  });
});

describe('Calculator - Edge Cases', () => {
  test('division by zero throws error', () => {
    expect(() => calculate('5/0')).toThrow('Division by zero');
  });

  test('zero to negative power throws error', () => {
    expect(() => calculate('0**-1')).toThrow('Cannot raise zero to a negative power');
  });

  test('exponent too large throws error', () => {
    expect(() => calculate('2**1001')).toThrow('Exponent too large');
  });

  test('empty expression throws error', () => {
    expect(() => calculate('')).toThrow('Empty expression');
  });

  test('invalid character throws error', () => {
    expect(() => calculate('2a+3')).toThrow('Invalid character');
  });
});

describe('Calculator - Complex Expressions', () => {
  test('mixed operations: 2 + 3 * 4 = 14', () => {
    expect(calculate('2+3*4')).toBe(14);
  });

  test('with parentheses: (2 + 3) * 4 = 20', () => {
    expect(calculate('(2+3)*4')).toBe(20);
  });

  test('exponent with addition: 2 + 3**2 = 11', () => {
    expect(calculate('2+3**2')).toBe(11);
  });

  test('exponent with multiplication: 2 * 3**2 = 18', () => {
    expect(calculate('2*3**2')).toBe(18);
  });

  test('nested parentheses: ((2 + 3) * 4) = 20', () => {
    expect(calculate('((2+3)*4)')).toBe(20);
  });

  test('long chain: 1 + 2 + 3 + 4 + 5 = 15', () => {
    expect(calculate('1+2+3+4+5')).toBe(15);
  });
});

describe('Calculator - Order of Operations', () => {
  test('exponent before multiplication: 2 * 3**2 = 18', () => {
    expect(calculate('2*3**2')).toBe(18);
  });

  test('exponent before division: 8 / 2**2 = 2', () => {
    expect(calculate('8/2**2')).toBe(2);
  });

  test('multiplication before addition: 3 + 4 * 5 = 23', () => {
    expect(calculate('3+4*5')).toBe(23);
  });

  test('parentheses override: (3 + 4) * 5 = 35', () => {
    expect(calculate('(3+4)*5')).toBe(35);
  });
});

describe('Calculator - Security', () => {
  test('multiple decimal points throws error', () => {
    expect(() => calculate('1.2.3+4')).toThrow('multiple decimal points');
  });

  test('expression too long throws error', () => {
    const longExpr = '1+'.repeat(300) + '1';
    expect(() => calculate(longExpr)).toThrow('Expression too long');
  });

  test('expression too complex throws error', () => {
    const complexExpr = Array(100).fill('1+').join('') + '1';
    expect(() => calculate(complexExpr)).toThrow('Expression too complex');
  });

  test('code injection is blocked', () => {
    expect(() => calculate('1;alert(1)')).toThrow('Invalid character');
  });

  test('backtick injection is blocked', () => {
    expect(() => calculate('`test`')).toThrow('Invalid character');
  });
});
