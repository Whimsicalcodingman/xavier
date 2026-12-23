import { html } from "lit"
import type { Meta, StoryObj } from "@storybook/web-components-vite"

type XavierChipArgs = {
  label: string
  variant: "filled" | "outlined"
}

const meta = {
  title: "Primitives/Chip",
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["filled", "outlined"],
    },
  },
  args: {
    label: "Design systems",
    variant: "filled",
  },
} satisfies Meta<XavierChipArgs>

export default meta
type Story = StoryObj<XavierChipArgs>

export const Default: Story = {
  render: (args) =>
    html`<xa-chip variant=${args.variant}>${args.label}</xa-chip>`,
}

export const Variants: Story = {
  render: () => html`
    <div style="display:flex; align-items:center; gap:8px;">
      <xa-chip variant="filled">Filled</xa-chip>
      <xa-chip variant="outlined">Outlined</xa-chip>
    </div>
  `,
}
