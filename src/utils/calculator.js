const MAX_EXPRESSION_LENGTH = 500;
const MAX_TOKENS = 200;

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
      while (i < str.length && /[0-9.]/.test(str[i])) {
        if (str[i] === '.') {
          if (hasDot) {
            throw new Error('Invalid number: multiple decimal points');
          }
          hasDot = true;
        }
        num += str[i];
        i++;
      }
      tokens.push({ type: 'number', value: parseFloat(num) });
    } else if (ch === '+' || ch === '-') {
      const isUnary = tokens.length === 0 ||
        tokens[tokens.length - 1].type === 'operator' ||
        tokens[tokens.length - 1].type === 'lparen';
      if (isUnary) {
        let num = ch;
        let hasDot = false;
        i++;
        while (i < str.length && /[0-9.]/.test(str[i])) {
          if (str[i] === '.') {
            if (hasDot) {
              throw new Error('Invalid number: multiple decimal points');
            }
            hasDot = true;
          }
          num += str[i];
          i++;
        }
        if (num === '-' || num === '+') {
          throw new Error('Invalid expression: unary operator without operand');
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
    } else if (ch === '(') {
      tokens.push({ type: 'lparen', value: '(' });
      i++;
    } else if (ch === ')') {
      tokens.push({ type: 'rparen', value: ')' });
      i++;
    } else {
      throw new Error(`Invalid character: ${ch}`);
    }
  }

  return tokens;
}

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
    let base = parseUnary();
    if (peek() && peek().type === 'operator' && peek().value === '**') {
      consume();
      const exponent = parsePower();
      return { type: 'binary', operator: '**', left: base, right: exponent };
    }
    return base;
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

function evaluate(ast) {
  if (ast.type === 'number') {
    return ast.value;
  }

  if (ast.type === 'binary') {
    const left = evaluate(ast.left);
    const right = evaluate(ast.right);

    switch (ast.operator) {
      case '+':
        return left + right;
      case '-':
        return left - right;
      case '*':
        return left * right;
      case '/':
        if (right === 0) {
          throw new Error('Division by zero');
        }
        return left / right;
      case '**':
        if (left === 0 && right < 0) {
          throw new Error('Cannot raise zero to a negative power');
        }
        if (Math.abs(right) > 1000) {
          throw new Error('Exponent too large');
        }
        const result = Math.pow(left, right);
        if (!isFinite(result)) {
          throw new Error('Result overflow');
        }
        return result;
      default:
        throw new Error(`Unknown operator: ${ast.operator}`);
    }
  }

  throw new Error('Unknown AST node type');
}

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
