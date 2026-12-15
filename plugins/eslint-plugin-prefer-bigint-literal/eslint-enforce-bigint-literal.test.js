const { RuleTester } = require("eslint");
const enforceBigIntLiteralRule = require("./eslint-enforce-bigint-literal");

const ruleTester = new RuleTester({
  languageOptions: { ecmaVersion: 2020 }
});

ruleTester.run(
  "eslint-enforce-bigint-literal",
  enforceBigIntLiteralRule, 
  {
    valid: [
      { code: "const foo = 1n", },
      { code: "const foo = -1n" },
      { code: "const foo = 0n" },
      { code: "() => { const strOne = '1'; const bigintOne = BigInt(strOne); }" },
      { code: "const foo = 0x1n" },
    ],
    invalid: [
      { code: "const foo = BigInt(1)", output: "const foo = 1n", errors: 1 },
      { code: "const foo = BigInt(-1)", output: "const foo = -1n", errors: 1 },
      { code: "const foo = BigInt(0)", output: "const foo = 0n", errors: 1 },
      { code: "const foo = BigInt(0x1)", output: "const foo = 0x1n", errors: 1 },
      { code: "const foo = BigInt(0o17)", output: "const foo = 0o17n", errors: 1 },
      { code: "const foo = BigInt(0b101)", output: "const foo = 0b101n", errors: 1 },
      { code: "const foo = BigInt(1_000)", output: "const foo = 1_000n", languageOptions: { ecmaVersion: 2021 }, errors: 1 },
      // Raw text that is not valid with an "n" suffix: report, but do not autofix
      { code: "const foo = BigInt(1e3)", output: null, errors: 1 },
      { code: "const foo = BigInt(-1e3)", output: null, errors: 1 },
      { code: "const foo = BigInt(1.0)", output: null, errors: 1 },
      { code: "const foo = BigInt(010)", output: null, languageOptions: { sourceType: "script" }, errors: 1 },
      // Integers beyond Number.MAX_SAFE_INTEGER are rounded before BigInt() sees them, so the literal would change the value
      { code: "const foo = BigInt(9007199254740993)", output: null, errors: 1 },
      { code: "const foo = BigInt(1000000000000000000)", output: "const foo = 1000000000000000000n", errors: 1 },
      // Negative literals need parentheses where a bare unary minus is invalid or binds differently
      { code: "const foo = BigInt(-1) ** 2n", output: "const foo = (-1n) ** 2n", errors: 1 },
      { code: "const foo = -BigInt(-1)", output: "const foo = -(-1n)", errors: 1 },
      { code: "const foo = BigInt(-1).toString()", output: "const foo = (-1n).toString()", errors: 1 },
      { code: "const foo = BigInt(1) ** 2n", output: "const foo = 1n ** 2n", errors: 1 },
      { code: "const foo = 2n ** BigInt(-1)", output: "const foo = 2n ** -1n", errors: 1 },
      { code: "const foo = 1n-BigInt(-1)", output: "const foo = 1n-(-1n)", errors: 1 },
    ],
  }
);

console.log("All tests passed!");
