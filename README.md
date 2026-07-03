## Setup

Requires Node.js 18+ and npm.

bash

```bash
npminstall
```

## Run the code

Compile TypeScript to JavaScript:

bash

```bash
npm run build
```

Compiled output goes to `dist/`. You can then use it in Node:

js

```js
const { merge } = require("./dist/merge");
console.log(merge([1, 3, 5], [2, 4, 6], [9, 7, 0]));
// [0, 1, 2, 3, 4, 5, 6, 7, 9]
```

## Run unit tests

bash

```bash
npmtest
```

With coverage report:

bash

```bash
npm run test:coverage
```

Watch mode (re-runs on file save):

bash

```bash
npm run test:watch
```
