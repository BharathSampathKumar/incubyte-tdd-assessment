# Incubyte TDD Assessment

A Node.js project with TypeScript and Jest for Test-Driven Development.

## Project Structure

```
incubyte-tdd-assessment/
├── src/                    # Source TypeScript files
│   ├── calculator.ts      # Calculator implementation
│   └── index.ts           # Main entry point
├── tests/                 # Test files
│   └── calculator.test.ts # Calculator tests
├── dist/                  # Compiled JavaScript (generated)
├── coverage/              # Test coverage reports (generated)
├── package.json           # Project dependencies and scripts
├── tsconfig.json          # TypeScript configuration
├── jest.config.js         # Jest testing configuration
└── README.md              # This file
```

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm

### Installation
```bash
npm install
```

### Available Scripts

- `npm run build` - Compile TypeScript to JavaScript
- `npm start` - Run the compiled JavaScript
- `npm run dev` - Run in development mode with auto-reload
- `npm test` - Run all tests
- `npm run test:watch` - Run tests in watch mode
- `npm run test:coverage` - Run tests with coverage report
- `npm run clean` - Remove compiled files

### Development Workflow

1. Write a failing test first (Red)
2. Write minimal code to make the test pass (Green)
3. Refactor the code while keeping tests passing (Refactor)
4. Repeat

### Running Tests

```bash
# Run all tests once
npm test

# Run tests in watch mode (recommended for TDD)
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

### Building and Running

```bash
# Build the project
npm run build

# Run the compiled code
npm start

# Run in development mode
npm run dev
```

## TDD Example

The project includes a simple Calculator class with basic arithmetic operations and their corresponding tests. This serves as an example of how to structure your TDD implementation.

## Contributing

Follow the TDD cycle:
1. Red: Write a failing test
2. Green: Write minimal code to pass
3. Refactor: Improve code while keeping tests green
