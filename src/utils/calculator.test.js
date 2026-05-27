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

describe('Calculator - Factorial', () => {
  test('5! = 120', () => {
    expect(calculate('5!')).toBe(120);
  });

  test('0! = 1', () => {
    expect(calculate('0!')).toBe(1);
  });

  test('1! = 1', () => {
    expect(calculate('1!')).toBe(1);
  });

  test('10! = 3628800', () => {
    expect(calculate('10!')).toBe(3628800);
  });

  test('factorial of negative number throws error', () => {
    expect(() => calculate('(-3)!')).toThrow('Factorial of negative number');
  });

  test('factorial of non-integer throws error', () => {
    expect(() => calculate('2.5!')).toThrow('Factorial of non-integer');
  });

  test('factorial argument too large throws error', () => {
    expect(() => calculate('171!')).toThrow('Factorial argument too large');
  });

  test('factorial has higher priority than multiplication: 2*3! = 12', () => {
    expect(calculate('2*3!')).toBe(12);
  });

  test('factorial has higher priority than addition: 3!+2 = 8', () => {
    expect(calculate('3!+2')).toBe(8);
  });

  test('factorial with parentheses: (2+3)! = 120', () => {
    expect(calculate('(2+3)!')).toBe(120);
  });

  test('double factorial: 3!! = 720 (i.e. (3!)! = 6! = 720)', () => {
    expect(calculate('3!!')).toBe(720);
  });

  test('170! computes without overflow', () => {
    expect(calculate('170!')).toBeGreaterThan(0);
    expect(isFinite(calculate('170!'))).toBe(true);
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

describe('Calculator - Security Regression (negative zero)', () => {
  test('0 * -1 returns positive 0, not -0', () => {
    const result = calculate('0*-1');
    expect(result).toBe(0);
    expect(Object.is(result, -0)).toBe(false);
  });

  test('-1 * 0 returns positive 0, not -0', () => {
    const result = calculate('-1*0');
    expect(result).toBe(0);
    expect(Object.is(result, -0)).toBe(false);
  });

  test('-0 / 1 returns positive 0, not -0', () => {
    const result = calculate('-0/1');
    expect(result).toBe(0);
    expect(Object.is(result, -0)).toBe(false);
  });

  test('0 - 0 returns positive 0', () => {
    const result = calculate('0-0');
    expect(result).toBe(0);
    expect(Object.is(result, -0)).toBe(false);
  });
});

describe('Calculator - Security Regression (intermediate overflow)', () => {
  test('multiplication overflow throws Result overflow', () => {
    const huge = '9'.repeat(309);
    expect(() => calculate(huge + '*2')).toThrow('Result overflow');
  });

  test('addition overflow throws Result overflow', () => {
    const huge = '9'.repeat(309);
    expect(() => calculate(huge + '+' + huge)).toThrow();
  });

  test('exponent overflow throws Result overflow', () => {
    expect(() => calculate('999**999')).toThrow('Result overflow');
  });

  test('(-1)**0.5 produces NaN and throws Result overflow', () => {
    expect(() => calculate('(-1)**0.5')).toThrow('Result overflow');
  });
});

describe('Calculator - Security Regression (lone dot rejection)', () => {
  test('lone dot throws error', () => {
    expect(() => calculate('.')).toThrow('no digits');
  });

  test('dot-only in addition throws error', () => {
    expect(() => calculate('.+1')).toThrow('no digits');
  });

  test('valid decimal .5 still works', () => {
    expect(calculate('.5+.5')).toBe(1);
  });

  test('trailing dot 5. still works', () => {
    expect(calculate('5.')).toBe(5);
  });
});

describe('Calculator - Security Regression (error message sanitization)', () => {
  test('error for script tag does not reflect user input', () => {
    try {
      calculate('<script>');
      fail('Should have thrown');
    } catch (e) {
      expect(e.message).toBe('Invalid character in expression');
      expect(e.message).not.toContain('<');
      expect(e.message).not.toContain('script');
    }
  });

  test('error for special chars does not reflect user input', () => {
    try {
      calculate('${alert(1)}');
      fail('Should have thrown');
    } catch (e) {
      expect(e.message).toBe('Invalid character in expression');
      expect(e.message).not.toContain('$');
      expect(e.message).not.toContain('{');
      expect(e.message).not.toContain('}');
    }
  });

  test('error message is a fixed string, not dynamic', () => {
    const inputs = ['@', '#', '&', '|', '\\', '"', "'", '`', '~'];
    for (const input of inputs) {
      try {
        calculate(input);
        fail('Should have thrown for: ' + input);
      } catch (e) {
        expect(e.message).toBe('Invalid character in expression');
      }
    }
  });
});
