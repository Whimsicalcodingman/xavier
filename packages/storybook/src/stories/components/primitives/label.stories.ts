import { html } from "lit"
import type { Meta, StoryObj } from "@storybook/web-components-vite"

type SsbLabelArgs = {
  text: string
  required: boolean
  htmlFor: string
}

const meta = {
  title: "Primitives/Label",
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: {
    text: "Display name",
    required: false,
    htmlFor: "display-name",
  },
} satisfies Meta<SsbLabelArgs>

export default meta
type Story = StoryObj<SsbLabelArgs>

export const Default: Story = {
  render: (args) => html`
    <ssb-label html-for=${args.htmlFor} ?required=${args.required}>
      ${args.text}
    </ssb-label>
  `,
}

export const Required: Story = {
  render: () => html`<ssb-label html-for="email" required>Email address</ssb-label>`,
}
