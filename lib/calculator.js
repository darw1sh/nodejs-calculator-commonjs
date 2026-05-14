const chalk = require('chalk');

function add(a, b) { return a + b; }
function sub(a, b) { return a - b; }
function mul(a, b) { return a * b; }
function div(a, b) {
  if (b === 0) throw new Error('Division by zero');
  return a / b;
}
function mod(a, b) {
  if (b === 0) throw new Error('Division by zero');
  return a % b;
}
function pow(a, b) { return Math.pow(a, b); }

function normalizeOp(op) {
  return String(op).toLowerCase();
}

function calculate(a, b, op) {
  const o = normalizeOp(op);
  switch (o) {
    case '+': case 'add': case 'plus':
      return { result: add(a, b), opSymbol: '+' };
    case '-': case 'sub': case 'minus':
      return { result: sub(a, b), opSymbol: '-' };
    case '*': case 'x': case 'mul': case 'times':
      return { result: mul(a, b), opSymbol: '*' };
    case '/': case 'div': case 'divide':
      return { result: div(a, b), opSymbol: '/' };
    case '%': case 'mod': case 'remainder':
      return { result: mod(a, b), opSymbol: '%' };
    case '^': case 'pow': case 'power':
      return { result: pow(a, b), opSymbol: '^' };
    default:
      throw new Error('Unsupported operator: ' + op);
  }
}

function formatOperation(a, b, opSymbol, result) {
  let fn = chalk.white;
  switch (opSymbol) {
    case '+': fn = chalk.green; break;
    case '-': fn = chalk.yellow; break;
    case '*': fn = chalk.magenta; break;
    case '/': fn = chalk.cyan; break;
    case '%': fn = chalk.blue; break;
    case '^': fn = chalk.red; break;
    default: fn = chalk.white;
  }
  return fn(`${a} ${opSymbol} ${b} = ${result}`);
}

module.exports = { calculate, formatOperation, add, sub, mul, div, mod, pow };
