import "@xavier/core/dist/xavier/themes/light.css"
import "@xavier/core/dist/xavier/themes/dark.css"
import "./globals.css"

import { withThemeByClassName } from "@storybook/addon-themes"
import type { Preview } from "@storybook/web-components-vite"

const preview: Preview = {
  decorators: [
    withThemeByClassName({
      themes: {
        Light: "xa-theme--light",
        Dark: "xa-theme--dark",
      },
      defaultTheme: "Light",
      parentSelector: "html",
    }),
  ],
  parameters: {
    viewMode: "docs",
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    docs: {
      autodocs: "tag",
      toc: {
        title: "On this page",
        headingSelector: "h2, h3",
      },
    },
  },
}

export default preview
