import { html } from "lit"
import type { Meta, StoryObj } from "@storybook/web-components-vite"
import { fn } from "storybook/test"

type SsbButtonArgs = {
  label: string
  variant: "filled" | "tonal" | "outlined" | "text"
  disabled: boolean
  toggle: boolean
  selected: boolean
  ripple: boolean
  onButtonClick: () => void
  onToggleChange: () => void
}

const meta = {
  title: "Primitives/Button",
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["filled", "tonal", "outlined", "text"],
    },
  },
  args: {
    label: "Continue",
    variant: "filled",
    disabled: false,
    toggle: false,
    selected: false,
    ripple: true,
    onButtonClick: fn(),
    onToggleChange: fn(),
  },
} satisfies Meta<SsbButtonArgs>

export default meta
type Story = StoryObj<SsbButtonArgs>

export const Default: Story = {
  render: (args) => html`
    <ssb-button
      variant=${args.variant}
      ?disabled=${args.disabled}
      ?toggle=${args.toggle}
      ?selected=${args.selected}
      ?ripple=${args.ripple}
      @buttonClick=${args.onButtonClick}
      @toggleChange=${args.onToggleChange}
    >
      ${args.label}
    </ssb-button>
  `,
}

export const Variants: Story = {
  render: () => html`
    <div style="display:flex; flex-wrap:wrap; gap:12px;">
      <ssb-button variant="filled">Filled</ssb-button>
      <ssb-button variant="tonal">Tonal</ssb-button>
      <ssb-button variant="outlined">Outlined</ssb-button>
      <ssb-button variant="text">Text</ssb-button>
    </div>
  `,
}

export const States: Story = {
  render: () => html`
    <div style="display:flex; flex-wrap:wrap; gap:12px;">
      <ssb-button>Enabled</ssb-button>
      <ssb-button disabled>Disabled</ssb-button>
      <ssb-button toggle selected>Selected</ssb-button>
      <ssb-button toggle>Toggle</ssb-button>
    </div>
  `,
}
