/*
 * Check the tokens around the value, not the characters, so that whitespace and
 * comments between the parens and the value are allowed
 */
function hasParens(sourceCode, argument) {
	const before = sourceCode.getTokenBefore(argument);
	const after = sourceCode.getTokenAfter(argument);

	return(before?.value === '(' && after?.value === ')');
}

/*
 * Only replace the text from the keyword to the end of the value, so that
 * comments are kept
 */
function addParens(fixer, sourceCode, node) {
	const keyword = sourceCode.getFirstToken(node);
	const start = keyword.range[1];
	const end = node.argument.range[1];
	const semicolon = sourceCode.getLastToken(node).value === ';' ? '' : ';';

	return(fixer.replaceTextRange([start, end], `(${sourceCode.text.slice(start, end).trimStart()})${semicolon}`));
}

module.exports = {
	meta: {
		type: "problem",
		docs: {
			description: "Enforce return/throw statements to have parens"
		},
		fixable: "code",
		schema: []
	},
	create(context) {
		return{
			ThrowStatement(node) {
          
				if (!context.sourceCode) return;
				if (node.argument === null) return;
          
				if (hasParens(context.sourceCode, node.argument)) return;

				context.report({
					node,
					message: 'Throw statements must have parens',
					data: {
						name: node.name
					},
					fix(fixer) {
						return(addParens(fixer, context.sourceCode, node));
					}
				})
			},
			ReturnStatement(node) {
          
				if (!context.sourceCode) return;
				if (node.argument === null) return;
          
				if (hasParens(context.sourceCode, node.argument)) return;

				context.report({
					node,
					message: 'Return statements must have parens',
					data: {
						name: node.name
					},
					fix(fixer) {
						return(addParens(fixer, context.sourceCode, node));
					}
				})
			}
		};
	}
};
