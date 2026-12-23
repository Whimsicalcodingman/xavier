import { html } from "lit"
import type { Meta, StoryObj } from "@storybook/web-components-vite"

type XavierBadgeArgs = {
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
} satisfies Meta<XavierBadgeArgs>

export default meta
type Story = StoryObj<XavierBadgeArgs>

export const Default: Story = {
  render: (args) => html`
    <xa-badge
      value=${args.value}
      max=${args.max}
      variant=${args.variant}
      ?dot=${args.dot}
      aria-label="${args.dot ? "Notification available" : `${args.value} notifications`}"
    ></xa-badge>
  `,
}

export const Variants: Story = {
  render: () => html`
    <div style="display:flex; align-items:center; gap:16px;">
      <xa-badge value="3" variant="primary"></xa-badge>
      <xa-badge value="12" variant="secondary"></xa-badge>
      <xa-badge value="120" max="99" variant="error"></xa-badge>
      <xa-badge dot variant="error" aria-label="New activity"></xa-badge>
    </div>
  `,
}
