#! /usr/bin/env ts-node

async function foo() {
	return(42);
}

void foo();

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const bigint0 = 0n;
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const bigint1 = 1n;
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const bigintNeg = -1n;
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const bigintHex = 0x1n;

const bigintStr = '1';
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const bigintFromStr = BigInt(bigintStr);

// Defaulting with an if statement is allowed in place of "??="
function withDefault(input?: number) {
	let value = input;
	if (value === undefined) {
		value = 1;
	}
	return(value);
}

withDefault();
