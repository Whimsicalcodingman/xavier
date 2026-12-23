import { html } from "lit"
import type { Meta, StoryObj } from "@storybook/web-components-vite"

type XavierLabelArgs = {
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
} satisfies Meta<XavierLabelArgs>

export default meta
type Story = StoryObj<XavierLabelArgs>

export const Default: Story = {
  render: (args) => html`
    <xa-label html-for=${args.htmlFor} ?required=${args.required}>
      ${args.text}
    </xa-label>
  `,
}

export const Required: Story = {
  render: () => html`<xa-label html-for="email" required>Email address</xa-label>`,
}
