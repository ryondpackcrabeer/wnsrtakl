# wnsrtakl

A Node.js/TypeScript utility library providing common helper functions for strings, arrays, math, dates, objects, and validation.

## Installation

```bash
npm install
```

## Usage

```typescript
import { stringUtils, arrayUtils, mathUtils } from "wnsrtakl";

stringUtils.capitalize("hello"); // "Hello"
arrayUtils.chunk([1, 2, 3, 4], 2); // [[1, 2], [3, 4]]
mathUtils.clamp(15, 0, 10); // 10
```

## Development

```bash
npm run build       # Compile TypeScript
npm run test        # Run tests
npm run test:cov    # Run tests with coverage
npm run lint        # Lint the codebase
npm run typecheck   # Type-check without emitting
```

## Modules

| Module       | Description                          |
|------------- |--------------------------------------|
| `string`     | String manipulation utilities        |
| `array`      | Array manipulation utilities         |
| `math`       | Mathematical functions               |
| `date`       | Date manipulation and formatting     |
| `object`     | Object manipulation utilities        |
| `validation` | Input validation functions           |
