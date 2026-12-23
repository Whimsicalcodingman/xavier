import { html } from "lit"
import type { Meta, StoryObj } from "@storybook/web-components-vite"

type SsbBadgeArgs = {
  value: string
  max: number
  variant: "primary" | "secondary" | "error"
  dot: boolean
}

const meta = {
  title: "Primitives/Badge",
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "secondary", "error"],
    },
  },
  args: {
    value: "12",
    max: 99,
    variant: "error",
    dot: false,
  },
} satisfies Meta<SsbBadgeArgs>

export default meta
type Story = StoryObj<SsbBadgeArgs>

export const Default: Story = {
  render: (args) => html`
    <ssb-badge
      value=${args.value}
      max=${args.max}
      variant=${args.variant}
      ?dot=${args.dot}
      aria-label="${args.dot ? "Notification available" : `${args.value} notifications`}"
    ></ssb-badge>
  `,
}

export const Variants: Story = {
  render: () => html`
    <div style="display:flex; align-items:center; gap:16px;">
      <ssb-badge value="3" variant="primary"></ssb-badge>
      <ssb-badge value="12" variant="secondary"></ssb-badge>
      <ssb-badge value="120" max="99" variant="error"></ssb-badge>
      <ssb-badge dot variant="error" aria-label="New activity"></ssb-badge>
    </div>
  `,
}
