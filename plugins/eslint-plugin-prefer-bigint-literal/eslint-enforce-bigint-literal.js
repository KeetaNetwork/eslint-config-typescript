
/*
 * Number literal forms that stay valid (and keep their value) with an "n" suffix:
 * decimal integers without a leading zero, exponent or fraction, and hex/octal/binary
 * integers (numeric separators are allowed in both)
 */
const BIGINT_COMPATIBLE_RAW = /^(?:0|[1-9][0-9_]*|0[xX][0-9a-fA-F_]+|0[oO][0-7_]+|0[bB][01_]+)$/;

/*
 * A negative literal must be parenthesized when it is the left operand of "**",
 * the right operand of a binary "-", the operand of another unary operator,
 * or the object of a member access
 */
function needsParens(node) {
	const parent = node.parent;
	if (!parent) {
		return(false);
	}
	if (parent.type === "BinaryExpression" && parent.operator === "**" && parent.left === node) {
		return(true);
	}
	if (parent.type === "BinaryExpression" && parent.operator === "-" && parent.right === node) {
		return(true);
	}
	if (parent.type === "UnaryExpression") {
		return(true);
	}
	if (parent.type === "MemberExpression" && parent.object === node) {
		return(true);
	}
	return(false);
}

module.exports = {
  meta: {
      type: "problem",
      docs: {
        description: "Prefer BigInt literals over BigInt() constructor",
      },
      fixable: "code",
      schema: []
  },
  create(context) {
    return {
			CallExpression(node) {
				if (
					node.callee.type === "Identifier" &&
					node.callee.name === "BigInt" &&
					node.arguments.length === 1
				) {
					let arg = node.arguments[0];
					let raw = null;
					let negative = false;
					if (arg.type === "Literal" && typeof arg.value === "number") {
						raw = arg.raw;
					} else if (
						arg.type === "UnaryExpression" &&
						arg.operator === "-" &&
						arg.argument.type === "Literal" &&
						typeof arg.argument.value === "number"
					) {
						negative = true;
						raw = arg.argument.raw;
						arg = arg.argument; // for accurate replacement
					} else {
						return; // unsupported
					}
					/*
					 * Only autofix when appending "n" to the raw text gives a valid
					 * BigInt literal with the same value; otherwise report only
					 */
					const canFix = BIGINT_COMPATIBLE_RAW.test(raw) && Number.isFinite(arg.value) && BigInt(arg.value) === BigInt(raw.replace(/_/g, ""));
					let replacement = `${negative ? '-' : ''}${raw}n`;
					if (negative && needsParens(node)) {
						replacement = `(${replacement})`;
					}
					/*
					 * When the raw text cannot be reused, suggest the literal for the
					 * value BigInt() actually receives; leave the example out when
					 * BigInt() would throw (fractions, Infinity)
					 */
					let example = `${negative ? '-' : ''}${raw}n`;
					if (!canFix) {
						example = Number.isInteger(arg.value) ? `${negative ? '-' : ''}${BigInt(arg.value)}n` : null;
					}
					const exampleText = example === null ? '' : ` (e.g. ${example})`;
          context.report({
            node,
            message: `Use BigInt literal syntax${exampleText} instead of BigInt(${negative ? '-' : ''}${raw}).`,
            fix(fixer) {
              if (!canFix) {
                return(null);
              }
              return(fixer.replaceText(node, replacement));
            }
          });
				}
			}
		};
  }
};
