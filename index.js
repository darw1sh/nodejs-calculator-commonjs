
const chalk = require('chalk');
const { calculate, formatOperation } = require('./lib/calculator');

const args = process.argv.slice(2); // to get the arguments passed to the script, excluding 'node' and 'index.js'

if (args.length < 3) {
    console.log(chalk.green('Usage: node index.js <num1> <operator> <num2>'));
    console.log(chalk.green('Example: node index.js 2 + 3'));
    process.exit(1); // to stop the execution with an error code
}

const [aRaw, opRaw, bRaw] = args;
const a = Number(aRaw);
const b = Number(bRaw);

if (Number.isNaN(a) || Number.isNaN(b)) {
    console.error(chalk.red('Both operands must be valid numbers.'));
    console.log(chalk.green('Usage: node index.js <num1> <operator> <num2>'));
    console.log(chalk.green('Example: node index.js 2 + 3'));
    process.exit(1); // to stop the execution with an error code
}

try {
    const { result, opSymbol } = calculate(a, b, opRaw);
    console.log(formatOperation(a, b, opSymbol, result));
} catch (err) {
    console.error(chalk.red(err.message));
    process.exit(1); // to stop the execution with an error code
}
