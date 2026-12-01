// Lints the assembled main script (build/app.js). The app is one shared-globals script, so it is linted whole:
// a misspelled function or variable in any part shows up as no-undef.
import js from '@eslint/js';
import globals from 'globals';

export default [
  { ignores: ['node_modules/**', 'gsap/**', 'lib/**', 'test-results/**', 'playwright-report/**'] },
  {
    files: ['build/app.js'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'script',
      globals: {
        ...globals.browser,
        gsap: 'readonly', ScrollTrigger: 'readonly', SplitText: 'readonly', DrawSVGPlugin: 'readonly',
        CustomEase: 'readonly', CustomBounce: 'readonly', QRCode: 'readonly', qrcode: 'readonly', catalyst: 'readonly', Sentry: 'readonly'
      }
    },
    linterOptions: { reportUnusedDisableDirectives: 'off' },
    rules: {
      ...js.configs.recommended.rules,
      // the app layers features by reassigning its own functions (wrappers), and uses empty catches on purpose
      'no-func-assign': 'off',
      'no-empty': 'off',
      'no-unused-vars': 'off',
      'no-cond-assign': 'off',
      'no-useless-escape': 'off',
      'no-control-regex': 'off',
      'no-misleading-character-class': 'off',
      'no-irregular-whitespace': 'off',
      // the ones that catch real breakage
      'no-undef': 'error',
      'no-dupe-keys': 'error',
      // dead code left after an early return, and features switched off with `false&&`: worth seeing, not blocking
      'no-unreachable': 'warn',
      'no-constant-condition': 'warn',
      'no-constant-binary-expression': 'warn',
      'no-const-assign': 'error',
      'no-redeclare': 'error',
      'no-self-assign': 'error'
    }
  }
];
