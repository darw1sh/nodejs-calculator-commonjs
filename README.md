# Lab1 — Calculator

Simple modular Node.js CLI calculator.

Usage

Install dependencies:

```bash
npm install
```

Run:

```bash
node index.js <num1> <operator> <num2>
```

Examples:

```bash
node index.js 2 + 3
node index.js 10 / 4
node index.js 2 pow 8
```

Supported operators: `+`, `-`, `*`, `/`, `%`, `^` and word equivalents like `add`, `sub`, `mul`, `div`, `mod`, `pow`.

The output colors vary per operation using the `chalk` package.
