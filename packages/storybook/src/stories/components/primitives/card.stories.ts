import { html } from "lit"
import type { Meta, StoryObj } from "@storybook/web-components-vite"

type SsbCardArgs = {
  variant: "elevated" | "filled" | "outlined"
}

const meta = {
  title: "Primitives/Card",
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["elevated", "filled", "outlined"],
    },
  },
  args: {
    variant: "elevated",
  },
} satisfies Meta<SsbCardArgs>

export default meta
type Story = StoryObj<SsbCardArgs>

export const Default: Story = {
  render: (args) => html`
    <ssb-card variant=${args.variant} style="width:320px;">
      <h2 style="margin:0 0 8px; font-size:1.25rem;">Account summary</h2>
      <p style="margin:0;">Review your account details and recent activity.</p>
    </ssb-card>
  `,
}

export const Variants: Story = {
  render: () => html`
    <div style="display:grid; width:320px; gap:16px;">
      <ssb-card variant="elevated">
        <h2 style="margin:0 0 8px; font-size:1.25rem;">Elevated</h2>
        <p style="margin:0;">A subtle shadow separates this surface from the page.</p>
      </ssb-card>
      <ssb-card variant="filled">
        <h2 style="margin:0 0 8px; font-size:1.25rem;">Filled</h2>
        <p style="margin:0;">A higher surface-container tone provides distinction.</p>
      </ssb-card>
      <ssb-card variant="outlined">
        <h2 style="margin:0 0 8px; font-size:1.25rem;">Outlined</h2>
        <p style="margin:0;">An outline defines the card without elevation.</p>
      </ssb-card>
    </div>
  `,
}
