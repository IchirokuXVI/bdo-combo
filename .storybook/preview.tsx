import addonA11y from '@storybook/addon-a11y'
import addonDocs from '@storybook/addon-docs'
import { definePreview } from '@storybook/react-vite'
// Fonts and base styles: the page colour is the background of every story.
import '../src/styles/global.ts'

export default definePreview({
  addons: [addonA11y(), addonDocs()],
  parameters: {
    // An accessibility problem fails the story's test.
    a11y: { test: 'error' },
    // The two widths the checks of the design standard use.
    // A page or the header sets `layout: 'fullscreen'`; parts keep the default.
    viewport: {
      options: {
        desktop: {
          name: 'Desktop, 1440 px',
          styles: { width: '1440px', height: '900px' },
          type: 'desktop',
        },
        phone: {
          name: 'Phone, 390 px',
          styles: { width: '390px', height: '844px' },
          type: 'mobile',
        },
      },
    },
  },
})
