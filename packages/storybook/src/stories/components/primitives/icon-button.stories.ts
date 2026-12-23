import { html } from "lit"
import type { Meta, StoryObj } from "@storybook/web-components-vite"
import { fn } from "storybook/test"

type XavierIconButtonArgs = {
  ariaLabel: string
  variant: "standard" | "filled" | "tonal" | "outlined"
  disabled: boolean
  ripple: boolean
  onButtonClick: () => void
}

const closeIcon = () => html`
  <svg
    slot="icon"
    viewBox="0 0 24 24"
    aria-hidden="true"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
  >
    <path d="M6 6l12 12M18 6L6 18"></path>
  </svg>
`

const meta = {
  title: "Primitives/Icon Button",
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["standard", "filled", "tonal", "outlined"],
    },
  },
  args: {
    ariaLabel: "Close dialog",
    variant: "standard",
    disabled: false,
    ripple: true,
    onButtonClick: fn(),
  },
} satisfies Meta<XavierIconButtonArgs>

export default meta
type Story = StoryObj<XavierIconButtonArgs>

export const Default: Story = {
  render: (args) => html`
    <xa-icon-button
      aria-label=${args.ariaLabel}
      variant=${args.variant}
      ?disabled=${args.disabled}
      ?ripple=${args.ripple}
      @buttonClick=${args.onButtonClick}
    >
      ${closeIcon()}
    </xa-icon-button>
  `,
}

export const Variants: Story = {
  render: () => html`
    <div style="display:flex; align-items:center; gap:8px;">
      <xa-icon-button aria-label="Standard close"
        >${closeIcon()}</xa-icon-button
      >
      <xa-icon-button aria-label="Filled close" variant="filled"
        >${closeIcon()}</xa-icon-button
      >
      <xa-icon-button aria-label="Tonal close" variant="tonal"
        >${closeIcon()}</xa-icon-button
      >
      <xa-icon-button aria-label="Outlined close" variant="outlined"
        >${closeIcon()}</xa-icon-button
      >
    </div>
  `,
}

export const States: Story = {
  render: () => html`
    <div style="display:flex; align-items:center; gap:8px;">
      <xa-icon-button aria-label="Close dialog">${closeIcon()}</xa-icon-button>
      <xa-icon-button aria-label="Close dialog" disabled
        >${closeIcon()}</xa-icon-button
      >
    </div>
  `,
}
