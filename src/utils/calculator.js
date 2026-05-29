/**
 * @typedef {Object} NumberToken
 * @property {'number'} type
 * @property {number} value
 */

/**
 * @typedef {Object} OperatorToken
 * @property {'operator'} type
 * @property {'+' | '-' | '*' | '/' | '**'} value
 */

/**
 * @typedef {Object} FactorialToken
 * @property {'factorial'} type
 * @property {'!'} value
 */

/**
 * @typedef {Object} LParenToken
 * @property {'lparen'} type
 * @property {'('} value
 */

/**
 * @typedef {Object} RParenToken
 * @property {'rparen'} type
 * @property {')'} value
 */

/**
 * @typedef {NumberToken | OperatorToken | FactorialToken | LParenToken | RParenToken} Token
 */

/**
 * @typedef {Object} NumberNode
 * @property {'number'} type
 * @property {number} value
 */

/**
 * @typedef {Object} BinaryNode
 * @property {'binary'} type
 * @property {'+' | '-' | '*' | '/' | '**'} operator
 * @property {ASTNode} left
 * @property {ASTNode} right
 */

/**
 * @typedef {Object} UnaryNode
 * @property {'unary'} type
 * @property {'!'} operator
 * @property {ASTNode} operand
 */

/**
 * @typedef {NumberNode | BinaryNode | UnaryNode} ASTNode
 */

const MAX_EXPRESSION_LENGTH = 500;
const MAX_TOKENS = 200;

/**
 * Разбирает строку выражения на токены
 * @param {string} expression - Математическое выражение
 * @returns {Token[]} Массив токенов
 * @throws {Error} Если выражение слишком длинное, сложное или содержит недопустимые символы
 */
function tokenize(expression) {
  if (expression.length > MAX_EXPRESSION_LENGTH) {
    throw new Error('Expression too long');
  }

  const tokens = [];
  let i = 0;
  const str = expression.replace(/\s+/g, '');

  while (i < str.length) {
    if (tokens.length >= MAX_TOKENS) {
      throw new Error('Expression too complex');
    }

    const ch = str[i];

    if (/[0-9.]/.test(ch)) {
      let num = '';
      let hasDot = false;
      let hasDigit = false;
      while (i < str.length && /[0-9.]/.test(str[i])) {
        if (str[i] === '.') {
          if (hasDot) {
            throw new Error('Invalid number: multiple decimal points');
          }
          hasDot = true;
        } else {
          hasDigit = true;
        }
        num += str[i];
        i++;
      }
      if (!hasDigit) {
        throw new Error('Invalid number: no digits');
      }
      tokens.push({ type: 'number', value: parseFloat(num) });
    } else if (ch === '+' || ch === '-') {
      const isUnary = tokens.length === 0 ||
        tokens[tokens.length - 1].type === 'operator' ||
        tokens[tokens.length - 1].type === 'lparen';
      if (isUnary) {
        let num = ch;
        let hasDot = false;
        let hasDigit = false;
        i++;
        while (i < str.length && /[0-9.]/.test(str[i])) {
          if (str[i] === '.') {
            if (hasDot) {
              throw new Error('Invalid number: multiple decimal points');
            }
            hasDot = true;
          } else {
            hasDigit = true;
          }
          num += str[i];
          i++;
        }
        if (num === '-' || num === '+') {
          throw new Error('Invalid expression: unary operator without operand');
        }
        if (!hasDigit) {
          throw new Error('Invalid number: no digits');
        }
        tokens.push({ type: 'number', value: parseFloat(num) });
      } else {
        tokens.push({ type: 'operator', value: ch });
        i++;
      }
    } else if (ch === '*' || ch === '/') {
      if (ch === '*' && str[i + 1] === '*') {
        tokens.push({ type: 'operator', value: '**' });
        i += 2;
      } else {
        tokens.push({ type: 'operator', value: ch });
        i++;
      }
    } else if (ch === '!') {
      tokens.push({ type: 'factorial', value: '!' });
      i++;
    } else if (ch === '(') {
      tokens.push({ type: 'lparen', value: '(' });
      i++;
    } else if (ch === ')') {
      tokens.push({ type: 'rparen', value: ')' });
      i++;
    } else {
      throw new Error('Invalid character in expression');
    }
  }

  return tokens;
}

/**
 * Строит AST из токенов с учётом приоритетов операций
 * @param {Token[]} tokens - Массив токенов
 * @returns {ASTNode} Абстрактное синтаксическое дерево
 * @throws {Error} Если токены некорректны
 */
function parse(tokens) {
  let pos = 0;

  function peek() {
    return tokens[pos] || null;
  }

  function consume() {
    return tokens[pos++];
  }

  function parseExpression() {
    let left = parseTerm();
    while (peek() && peek().type === 'operator' && (peek().value === '+' || peek().value === '-')) {
      const op = consume().value;
      const right = parseTerm();
      left = { type: 'binary', operator: op, left, right };
    }
    return left;
  }

  function parseTerm() {
    let left = parsePower();
    while (peek() && peek().type === 'operator' && (peek().value === '*' || peek().value === '/')) {
      const op = consume().value;
      const right = parsePower();
      left = { type: 'binary', operator: op, left, right };
    }
    return left;
  }

  function parsePower() {
    let base = parsePostfix();
    if (peek() && peek().type === 'operator' && peek().value === '**') {
      consume();
      const exponent = parsePower();
      return { type: 'binary', operator: '**', left: base, right: exponent };
    }
    return base;
  }

  function parsePostfix() {
    let node = parseUnary();
    while (peek() && peek().type === 'factorial') {
      consume();
      node = { type: 'unary', operator: '!', operand: node };
    }
    return node;
  }

  function parseUnary() {
    if (peek() && peek().type === 'lparen') {
      consume();
      const expr = parseExpression();
      if (!peek() || peek().type !== 'rparen') {
        throw new Error('Missing closing parenthesis');
      }
      consume();
      return expr;
    }
    if (peek() && peek().type === 'number') {
      return consume();
    }
    throw new Error('Unexpected token');
  }

  const ast = parseExpression();
  if (pos < tokens.length) {
    throw new Error('Unexpected tokens after expression');
  }
  return ast;
}

/**
 * Вычисляет факториал числа
 * @param {number} n - Неотрицательное целое число
 * @returns {number} Факториал n
 * @throws {Error} Если n отрицательное, не целое или больше 170
 */
function factorial(n) {
  if (n < 0) {
    throw new Error('Factorial of negative number');
  }
  if (!Number.isInteger(n)) {
    throw new Error('Factorial of non-integer');
  }
  if (n > 170) {
    throw new Error('Factorial argument too large');
  }
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}

/**
 * Проверяет результат на переполнение, NaN и -0
 * @param {number} value - Числовое значение
 * @returns {number} Безопасное значение (0 вместо -0)
 * @throws {Error} Если значение не является конечным числом
 */
function safeResult(value) {
  if (typeof value !== 'number' || !isFinite(value)) {
    throw new Error('Result overflow');
  }
  if (Object.is(value, -0)) {
    return 0;
  }
  return value;
}

/**
 * Вычисляет результат по AST
 * @param {ASTNode} ast - Абстрактное синтаксическое дерево
 * @returns {number} Результат вычисления
 * @throws {Error} При делении на ноль, переполнении или неизвестном операторе
 */
function evaluate(ast) {
  if (ast.type === 'number') {
    return ast.value;
  }

  if (ast.type === 'unary') {
    const operand = evaluate(ast.operand);
    if (ast.operator === '!') {
      return factorial(operand);
    }
    throw new Error('Unknown unary operator');
  }

  if (ast.type === 'binary') {
    const left = evaluate(ast.left);
    const right = evaluate(ast.right);

    switch (ast.operator) {
      case '+':
        return safeResult(left + right);
      case '-':
        return safeResult(left - right);
      case '*':
        return safeResult(left * right);
      case '/':
        if (right === 0) {
          throw new Error('Division by zero');
        }
        return safeResult(left / right);
      case '**':
        if (left === 0 && right < 0) {
          throw new Error('Cannot raise zero to a negative power');
        }
        if (Math.abs(right) > 1000) {
          throw new Error('Exponent too large');
        }
        return safeResult(Math.pow(left, right));
      default:
        throw new Error('Unknown operator');
    }
  }

  throw new Error('Unknown AST node type');
}

/**
 * Главная функция — объединяет tokenize → parse → evaluate
 * @param {string} expression - Математическое выражение
 * @returns {number} Результат вычисления
 * @throws {Error} При пустом выражении, недопустимых символах, делении на ноль и т.д.
 */
function calculate(expression) {
  if (!expression || expression.trim() === '') {
    throw new Error('Empty expression');
  }

  const tokens = tokenize(expression);
  if (tokens.length === 0) {
    throw new Error('Empty expression');
  }

  const ast = parse(tokens);
  const result = evaluate(ast);

  if (typeof result !== 'number' || !isFinite(result)) {
    throw new Error('Invalid result');
  }

  return result;
}

export { calculate, tokenize, parse, evaluate };
