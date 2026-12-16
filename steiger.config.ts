import fsd from '@feature-sliced/steiger-plugin'
import { defineConfig } from 'steiger'

export default defineConfig([
  ...fsd.configs.recommended,
  {
    // The site is a single page, so every block has exactly one place where it is used.
    rules: { 'fsd/insignificant-slice': 'off' },
  },
])
