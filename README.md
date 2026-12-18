# JavaScript Katas Starter

- Write test files in the `tests` directory (e.g., `*.spec.js`).
- Write your kata solutions in the `app` directory.

## Suggested Katas

[A list of Made Tech Katas](https://learn.madetech.com/technology/katas/)

You can find TDD learning resources on our [Learn Tech site](https://learn.madetech.com/technology/core-skills/tdd/). 

## Prerequisites
- Install Node.js: https://nodejs.org/
- npm is included with Node.js

## Running tests (Node.js)

- Install dependencies
```sh
npm install
```

- Run all tests
```sh
npm test
```

- Watch mode (Node.js 18.11+)
```sh
node --test --watch tests/*.spec.js
```

- Run a single test file
```sh
node --test tests/subtract.spec.js
```

- Run tests with coverage
```sh
npm run test-coverage
```

## Notes
- This project uses ES Modules (`"type": "module"` in `package.json`).
- Tests use the built-in Node.js test runner (`node:test`).
