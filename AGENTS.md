# Code style recommendations

Use these as defaults when they improve readability, rather than as mechanical requirements.

- Prefer placing module-level constants after imports.

```ts
// Bad
import { readFile } from 'node:fs/promises';
export function load() { /* ... */ }
const TIMEOUT = 1_000;

// Good
import { readFile } from 'node:fs/promises';
const TIMEOUT = 1_000;
export function load() { /* ... */ }
```

- Put high-level operations before implementation details. In classes, keep public methods before private helpers and group private helpers at the end.

```ts
// Bad
class Client {
  private connect() { /* ... */ }
  start() { this.connect(); }
}

// Good
class Client {
  start() { this.connect(); }
  private connect() { /* ... */ }
}
```

- Use early returns for guard conditions instead of nesting the main path in `if` blocks.

```ts
// Bad
function save(text: string) {
  if (text) {
    write(text);
  }
}

// Good
function save(text: string) {
  if (!text) {
    return;
  }
  write(text);
}
```

- Prefer `if` statements to the conditional (`?:`) operator.

```ts
// Bad
const timeout = slow ? 10_000 : 1_000;

// Good
let timeout = 1_000;
if (slow) {
  timeout = 10_000;
}
```

- Prefer multiline `if` blocks with braces, including early returns.

```ts
// Bad
if (!config) return;

// Good
if (!config) {
  return;
}
```

- Use blank lines sparingly to separate logical groups of statements within functions. Do not add blank lines immediately inside function braces.

```ts
// Bad
function readPort(value: string) {

  const port = Number(value);

  return port;

}

// Good
function readPort(value: string) {
  const port = Number(value);
  return port;
}
```

- If a type is both used locally and re-exported by a module, import it once with `import type` and re-export the local binding.

```ts
// Bad
import type { Config } from './types.js';
export type { Config } from './types.js';

// Good
import type { Config } from './types.js';
export type { Config };
```
