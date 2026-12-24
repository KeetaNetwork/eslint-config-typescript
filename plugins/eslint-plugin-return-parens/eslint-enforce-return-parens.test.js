const { RuleTester } = require("eslint");
const enforceReturnParensRule = require("./eslint-enforce-return-parens");

const ruleTester = new RuleTester();

ruleTester.run(
	"eslint-enforce-return-parens",
	enforceReturnParensRule, 
	{
		valid: [
			{ code: "function a (b) { return (b); }" },
			{ code: "function a (b) { return ({ test: '123' }); }" },
			{ code: "function a (b) { return({ test: '123' }); }" },
			{ code: "function a (b) { return (function() { return (b); }); }" },
			{ code: "(something) => something;" },
			{ code: "() => true;" },
			{ code: "(something) => { something + 1; return (true); }" },
			{ code: "(something) => { return (1); }" },
			{ code: "(something) => { return; }" },
			{ code: "() => { return; }" },
			{ code: "() => { return (undefined); }" },
			// Whitespace and comments between the parens and the value are fine
			{ code: "() => {\n\treturn(\n\t\ta && b\n\t);\n}" },
			{ code: "() => {\n\treturn(\n\t\t// comment\n\t\ta\n\t);\n}" },
			{ code: "() => { return(a /* comment */); }" },
			{ code: "() => {\n\tthrow(\n\t\t// comment\n\t\tnew Error('a')\n\t);\n}" }
		],
		invalid: [
			{ code: "function a (b) { return b; }", output: "function a (b) { return(b); }", errors: 1 },
			{ code: "function a (b) { return { test: '123' }; }", output: "function a (b) { return({ test: '123' }); }", errors: 1 },
			{ code: "function a (b) { return function() { return b; }; }", output: "function a (b) { return(function() { return b; }); }", errors: 2 },
			{ code: "function a (b) { return (function() { return b; }); }", output: "function a (b) { return (function() { return(b); }); }", errors: 1 },
			{ code: "(something) => { return { something: something }; }", output: "(something) => { return({ something: something }); }", errors: 1 },
			{ code: "(something) => { return { something }; }", output: "(something) => { return({ something }); }", errors: 1 },
			{ code: "() => { return true; }", output: "() => { return(true); }", errors: 1 },
			{ code: "(something) => { something + 1; return true; }", output: "(something) => { something + 1; return(true); }", errors: 1 },
			{ code: "(something) => { return 1; }", output: "(something) => { return(1); }", errors: 1 },
			{ code: "() => { return undefined; }", output: "() => { return(undefined); }", errors: 1 },
			{ code: "() => { return a }", output: "() => { return(a); }", errors: 1 },
			{ code: "() => { throw new Error('a'); }", output: "() => { throw(new Error('a')); }", errors: 1 },
			// Parens around only a part of the value
			{ code: "() => { return (a) + (b); }", output: "() => { return((a) + (b)); }", errors: 1 },
			// The autofix keeps comments
			{ code: "() => { return /* comment */ a; }", output: "() => { return(/* comment */ a); }", errors: 1 },
			{ code: "() => { return a /* comment */; }", output: "() => { return(a) /* comment */; }", errors: 1 },
			{ code: "() => { throw /* comment */ a; }", output: "() => { throw(/* comment */ a); }", errors: 1 }
		]
	}
);

console.log("All tests passed!");
