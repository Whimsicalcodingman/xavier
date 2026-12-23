import { html } from "lit"
import type { Meta, StoryObj } from "@storybook/web-components-vite"
import { fn } from "storybook/test"

type XavierButtonArgs = {
  label: string
  variant: "filled" | "tonal" | "outlined" | "text"
  disabled: boolean
  toggle: boolean
  selected: boolean
  ripple: boolean
  onButtonClick: () => void
  onToggleChange: (event: CustomEvent<boolean>) => void
}

type ButtonElement = HTMLElement & {
  selected: boolean
}

const handleToggleChange = (
  event: CustomEvent<boolean>,
  onToggleChange: XavierButtonArgs["onToggleChange"],
) => {
  const button = event.currentTarget as ButtonElement
  button.selected = event.detail
  onToggleChange(event)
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
} satisfies Meta<XavierButtonArgs>

export default meta
type Story = StoryObj<XavierButtonArgs>

export const Default: Story = {
  render: (args) => html`
    <xa-button
      variant=${args.variant}
      ?disabled=${args.disabled}
      ?toggle=${args.toggle}
      ?selected=${args.selected}
      ?ripple=${args.ripple}
      @buttonClick=${args.onButtonClick}
      @toggleChange=${(event: CustomEvent<boolean>) =>
        handleToggleChange(event, args.onToggleChange)}
    >
      ${args.label}
    </xa-button>
  `,
}

export const Variants: Story = {
  render: () => html`
    <div style="display:flex; flex-wrap:wrap; gap:12px;">
      <xa-button variant="filled">Filled</xa-button>
      <xa-button variant="tonal">Tonal</xa-button>
      <xa-button variant="outlined">Outlined</xa-button>
      <xa-button variant="text">Text</xa-button>
    </div>
  `,
}

export const States: Story = {
  render: () => html`
    <div style="display:flex; flex-wrap:wrap; gap:12px;">
      <xa-button>Enabled</xa-button>
      <xa-button disabled>Disabled</xa-button>
      <xa-button
        toggle
        selected
        @toggleChange=${(event: CustomEvent<boolean>) =>
          handleToggleChange(event, () => {})}
      >
        Selected
      </xa-button>
      <xa-button
        toggle
        @toggleChange=${(event: CustomEvent<boolean>) =>
          handleToggleChange(event, () => {})}
      >
        Toggle
      </xa-button>
    </div>
  `,
}
