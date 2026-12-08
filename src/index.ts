import { join } from 'node:path';

import {
  type ViteUserConfig, defineConfig, mergeConfig,
} from 'vitest/config';

interface VitestConfigOptions {
  /** Vitest options to merge with the preset defaults; defaults to an empty object. */
  overrides?: ViteUserConfig;
  /** Absolute project directory containing `src`; defaults to the current working directory. */
  projectRoot?: string;
}

/**
 * Creates a Vitest configuration with shared test and coverage defaults.
 *
 * @param options - Configuration options; see {@link VitestConfigOptions}
 * @returns A configuration that resolves `@` to the project's `src` directory
 * and sets the test environment, discovery patterns, mock handling, and
 * coverage thresholds.
 */
export function createVitestConfig({
  overrides = {},
  projectRoot = process.cwd(),
}: VitestConfigOptions = {}): ViteUserConfig {
  const defaultConfig = defineConfig({
    resolve: {
      alias: {
        '@': join(projectRoot, './src'),
      },
    },
    test: {
      clearMocks: true,

      coverage: {
        reporter: [
          'json-summary',
          'json',
          'lcov',
        ],
        reportOnFailure: true,
        exclude: ['**/constants/**'],
        thresholds: {
          branches: 90,
          functions: 95,
          lines: 95,
        },
      },

      environment: 'node',

      include: ['**/*.spec.ts'],
      exclude: ['dist', 'node_modules'],

      globals: true,

      pool: 'threads',
    },
  });

  return mergeConfig(defaultConfig, overrides);
}
