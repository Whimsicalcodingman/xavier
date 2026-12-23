import { html } from "lit"
import type { Meta, StoryObj } from "@storybook/web-components-vite"

type SsbRippleArgs = {
  disabled: boolean
}

const meta = {
  title: "Primitives/Ripple",
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: {
    disabled: false,
  },
} satisfies Meta<SsbRippleArgs>

export default meta
type Story = StoryObj<SsbRippleArgs>

export const Default: Story = {
  render: (args) => html`
    <ssb-ripple ?disabled=${args.disabled}>
      <button
        type="button"
        style="
          border: 0;
          border-radius: 9999px;
          min-height: 40px;
          padding: 10px 24px;
          background: var(--ssb-m3-primary);
          color: var(--ssb-m3-on-primary);
          font: 500 0.875rem/1.25rem Roboto, sans-serif;
          cursor: pointer;
        "
      >
        Press me
      </button>
    </ssb-ripple>
  `,
}
