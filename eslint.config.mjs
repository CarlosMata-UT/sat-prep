import stylistic from '@stylistic/eslint-plugin';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import { defineConfig, globalIgnores } from 'eslint/config';

// brace-style does not look at TypeScript interfaces and enums, so this does.
const typeBraceStyle =
{
  meta: { type: 'layout', fixable: 'whitespace', schema: [] },
  create(context)
  {
    function check(node)
    {
      const brace = context.sourceCode.getFirstToken(node);
      const previous = context.sourceCode.getTokenBefore(brace);
      if (previous.loc.end.line === brace.loc.start.line)
      {
        context.report({
          node,
          message: 'Opening brace should be on its own line.',
          fix: (fixer) => fixer.replaceTextRange([previous.range[1], brace.range[0]], '\n'),
        });
      }
    }
    return { TSInterfaceBody: check, TSEnumBody: check };
  },
};

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    plugins: { '@stylistic': stylistic, local: { rules: { 'type-brace-style': typeBraceStyle } } },
    rules: {
      // Always use braced blocks, with the opening brace on its own line.
      curly: ['error', 'all'],
      '@stylistic/brace-style': ['error', 'allman', { allowSingleLine: false }],
      'local/type-brace-style': 'error',
      // Catch a value left on the line after `return` (semicolon insertion).
      'no-unreachable': 'error',
      'no-unexpected-multiline': 'error',
      'no-unused-expressions': 'off',
      '@typescript-eslint/no-unused-expressions': 'error',
      '@stylistic/semi': ['error', 'always'],
      '@stylistic/quotes': ['error', 'single', { avoidEscape: true, allowTemplateLiterals: 'always' }],
      '@stylistic/no-trailing-spaces': 'error',
    },
  },
  globalIgnores(['.next/**', 'next-env.d.ts', 'lib/supabase/database.types.ts']),
]);
