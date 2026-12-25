import { defineMain } from '@storybook/react-vite/node'
import { iconUrls } from './iconUrls.ts'

export default defineMain({
  stories: ['../src/**/*.stories.tsx'],
  addons: [
    '@storybook/addon-vitest',
    '@storybook/addon-a11y',
    '@storybook/addon-docs',
    // Stops a dev server that is no longer needed.
    './lifetime.ts',
  ],
  framework: '@storybook/react-vite',
  core: { disableTelemetry: true },
  viteFinal: (config) => ({ ...config, plugins: [...(config.plugins ?? []), iconUrls()] }),
})
