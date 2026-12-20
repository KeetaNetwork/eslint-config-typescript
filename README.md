# @keetanetwork/eslint-config-typescript

[![npm version](https://img.shields.io/npm/v/@keetanetwork/eslint-config-typescript.svg)](https://www.npmjs.com/package/@keetanetwork/eslint-config-typescript)

The shared ESLint flat config for TypeScript projects at Keeta Network. It
combines `typescript-eslint`'s strict, type-checked rules with
`@stylistic` formatting rules, two small custom rules, and checks on
`package.json` dependencies. Keeta Network's TypeScript repositories,
such as the [Anchor SDK](https://www.npmjs.com/package/@keetanetwork/anchor),
lint with it.

## What it enforces

- **Type-checked TypeScript**: `typescript-eslint` `strictTypeChecked` and
  `stylisticTypeChecked`, plus `consistent-type-imports`,
  `switch-exhaustiveness-check`, `return-await` (`always`) and no type
  assertions (`consistent-type-assertions`: `never`).
  `prefer-nullish-coalescing` still accepts an `if` statement that sets a
  default (`if (x === undefined) { x = y; }`).
- **Formatting** with `@stylistic`: tab indentation, no trailing commas,
  no space before function parentheses, `return(value)` and `throw(error)`
  without a space.
- **`return-parens`**: a returned value is wrapped in parentheses,
  `return(value)`.
- **`prefer-bigint-literal`**: write `10n`, not `BigInt(10)`.
- **`package.json`**: dependencies are pinned to exact versions (peer
  dependencies to a minor range) and sorted alphabetically.

## Installation

```bash
npm install --save-dev @keetanetwork/eslint-config-typescript eslint@9.39.5 typescript@5.9.3
```

`eslint` (`^9.39.0`) and `typescript` (`^5.6.3`) are peer dependencies.

## Usage

Spread the config into your `eslint.config.mjs` and point the parser at
your `tsconfig.json` files:

```js
// eslint.config.mjs
import keetanetworkConfig from '@keetanetwork/eslint-config-typescript';

export default [
	...keetanetworkConfig,
	{
		languageOptions: {
			parserOptions: {
				project: ['tsconfig.json', 'deployment/tsconfig.json']
			}
		}
	}
];
```

Then run:

```bash
npx eslint src
```

## Development

```bash
make test        # run the rule tests
make do-npm-pack # build the package tarball
```

The custom rules live in `plugins/` and are included in the published package.

## License

ISC
