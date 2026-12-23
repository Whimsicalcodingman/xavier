import { html } from "lit"
import type { Meta, StoryObj } from "@storybook/web-components-vite"
import { fn } from "storybook/test"

type SsbInputArgs = {
  label: string
  placeholder: string
  supportingText: string
  value: string
  disabled: boolean
  readonly: boolean
  required: boolean
  invalid: boolean
  onValueChange: () => void
}

const meta = {
  title: "Primitives/Input",
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: {
    label: "Email",
    placeholder: "name@example.com",
    supportingText: "Use your work address",
    value: "",
    disabled: false,
    readonly: false,
    required: false,
    invalid: false,
    onValueChange: fn(),
  },
  argTypes: {
    value: { control: "text" },
  },
} satisfies Meta<SsbInputArgs>

export default meta
type Story = StoryObj<SsbInputArgs>

export const Default: Story = {
  render: (args) => html`
    <div style="display:grid; width:280px; gap:6px;">
      <ssb-label html-for="email" ?required=${args.required}>${args.label}</ssb-label>
      <ssb-input
        field-id="email"
        placeholder=${args.placeholder}
        supporting-text=${args.supportingText}
        value=${args.value}
        type="email"
        ?disabled=${args.disabled}
        ?readonly=${args.readonly}
        ?required=${args.required}
        ?invalid=${args.invalid}
        @valueChange=${args.onValueChange}
      ></ssb-input>
    </div>
  `,
}

export const States: Story = {
  render: () => html`
    <div style="display:grid; width:280px; gap:20px;">
      <div style="display:grid; gap:6px;">
        <ssb-label html-for="normal">Normal</ssb-label>
        <ssb-input field-id="normal" placeholder="Enter text"></ssb-input>
      </div>
      <div style="display:grid; gap:6px;">
        <ssb-label html-for="required" required>Required</ssb-label>
        <ssb-input field-id="required" required placeholder="Required"></ssb-input>
      </div>
      <div style="display:grid; gap:6px;">
        <ssb-label html-for="invalid">Invalid</ssb-label>
        <ssb-input field-id="invalid" invalid supporting-text="This value is not valid" value="invalid"></ssb-input>
      </div>
      <div style="display:grid; gap:6px;">
        <ssb-label html-for="disabled">Disabled</ssb-label>
        <ssb-input field-id="disabled" disabled value="Disabled"></ssb-input>
      </div>
    </div>
  `,
}
