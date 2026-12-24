/// <reference types="vitest/config" />
import path from 'node:path'
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin'
import react from '@vitejs/plugin-react'
import { playwright } from '@vitest/browser-playwright'
import { defineConfig, type Plugin } from 'vite'

/**
 * Keeps the dev servers from watching Storybook's build output. On Windows,
 * Node can send events for ever for a watched folder that was deleted, and
 * each `build-storybook` deletes this one: an idle server then used almost
 * two CPU threads until it was stopped. Fixed in libuv 1.53.0, which no Node
 * release had on 2026-12-19: https://github.com/nodejs/node/issues/65837
 *
 * A plugin, because Storybook replaces the `server` options of this file.
 */
const ignoreStorybookBuild: Plugin = {
  name: 'ignore-storybook-build',
  config: () => ({
    server: { watch: { ignored: ['**/storybook-static/**'] } },
  }),
}

export default defineConfig({
  // The site's path on GitHub Pages (https://ichirokuxvi.github.io/bdo-combo/).
  // It changes if the repository is renamed.
  base: '/bdo-combo/',
  plugins: [react(), ignoreStorybookBuild],
  test: {
    projects: [
      {
        // Plain functions with no screen, such as the miniature's zoom rule.
        extends: true,
        test: {
          name: 'unit',
          include: ['src/**/*.test.ts'],
          exclude: ['src/**/*.browser.test.ts'],
          environment: 'node',
        },
      },
      {
        // Code that needs a browser and no screen: the copy in the game's
        // folder, tested on the browser's private folder.
        extends: true,
        test: {
          name: 'browser',
          include: ['src/**/*.browser.test.ts'],
          browser: {
            enabled: true,
            headless: true,
            provider: playwright({}),
            instances: [{ browser: 'chromium' }],
          },
        },
      },
      {
        // Runs every story as a test in a real browser.
        extends: true,
        plugins: [
          storybookTest({
            configDir: path.join(import.meta.dirname, '.storybook'),
          }),
        ],
        test: {
          name: 'storybook',
          // A story of a class waits for its skill table, its tooltips and its
          // game-file data, each fetched when needed: up to 20 s each on the
          // runner of the checks, more together than the default 15 s.
          testTimeout: 60000,
          browser: {
            enabled: true,
            headless: true,
            provider: playwright({}),
            instances: [{ browser: 'chromium' }],
          },
        },
      },
    ],
  },
})
