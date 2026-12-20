ESLINT_TEST_OPTIONS = --parser-options '{"project":["tsconfig.json"]}'

all:
	@echo 'Nothing to do'

help:
	@echo "Usage: make [target]"
	@echo ""
	@echo "Targets:"
	@echo "  all           - Default target (does nothing)"
	@echo "  test          - Runs the test suite"
	@echo "  do-npm-pack   - Creates the package tarball"
	@echo "  clean         - Removes build artifacts"
	@echo "  distclean     - Removes all build artifacts and dependencies"

node_modules/.done: package.json package-lock.json
	rm -rf node_modules
	npm clean-install
	touch node_modules/.done

node_modules: node_modules/.done
	@:

test: node_modules
	@# Lint the whole repository (the config itself and both bundled plugins); tests/ is linted below with its own expectations
	npm run eslint -- --ignore-pattern 'tests/**' .
	npm run eslint -- $(ESLINT_TEST_OPTIONS) tests/good
	@retval='0' && for file in tests/bad/*.ts; do \
		npm run eslint -- $(ESLINT_TEST_OPTIONS) "$$file" || continue; \
		echo "File $$file should have failed, but did not -- this is a test failure"; \
		retval='1'; \
	done; \
	exit "$$retval"
	@retval='0' && for file in tests/bad/*.fix.ts; do \
		rm -rf "tests/fix/" && \
		mkdir -p "tests/fix/" && \
		cp "$$file" "tests/fix/" && \
		npm run eslint -- --fix $(ESLINT_TEST_OPTIONS) 'tests/fix' || :; \
		npm run eslint -- $(ESLINT_TEST_OPTIONS) 'tests/fix' && continue; \
		echo "File $$file should have been fixed, but still failed -- this is a test failure"; \
		retval='1'; \
	done; \
	exit "$$retval"
	rm -rf tests/fix
	cd plugins/eslint-plugin-return-parens && npm run test
	cd plugins/eslint-plugin-prefer-bigint-literal && npm run test

do-npm-pack:
	npm pack

clean:
	rm -rf node_modules plugins/eslint-plugin-return-parens/node_modules
	rm -rf tests/fix
	rm -f keetanetwork-eslint-config-typescript-*.tgz

distclean: clean
	@:

.PHONY: all help test do-npm-pack clean distclean
