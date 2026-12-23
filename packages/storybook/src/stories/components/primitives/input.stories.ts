import { html } from "lit"
import type { Meta, StoryObj } from "@storybook/web-components-vite"
import { fn } from "storybook/test"

type XavierInputArgs = {
  label: string
  placeholder: string
  supportingText: string
  value: string
  disabled: boolean
  readonly: boolean
  required: boolean
  invalid: boolean
  onValueChange: (event: CustomEvent<string>) => void
}

type InputElement = HTMLElement & {
  value: string
}

const handleValueChange = (
  event: CustomEvent<string>,
  onValueChange: XavierInputArgs["onValueChange"],
) => {
  const input = event.currentTarget as InputElement
  input.value = event.detail
  onValueChange(event)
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
} satisfies Meta<XavierInputArgs>

export default meta
type Story = StoryObj<XavierInputArgs>

export const Default: Story = {
  render: (args) => html`
    <div style="display:grid; width:280px; gap:6px;">
      <xa-label html-for="email" ?required=${args.required}
        >${args.label}</xa-label
      >
      <xa-input
        field-id="email"
        placeholder=${args.placeholder}
        supporting-text=${args.supportingText}
        value=${args.value}
        type="email"
        ?disabled=${args.disabled}
        ?readonly=${args.readonly}
        ?required=${args.required}
        ?invalid=${args.invalid}
        @valueChange=${(event: CustomEvent<string>) =>
          handleValueChange(event, args.onValueChange)}
      ></xa-input>
    </div>
  `,
}

export const States: Story = {
  render: () => html`
    <div style="display:grid; width:280px; gap:20px;">
      <div style="display:grid; gap:6px;">
        <xa-label html-for="normal">Normal</xa-label>
        <xa-input field-id="normal" placeholder="Enter text"></xa-input>
      </div>
      <div style="display:grid; gap:6px;">
        <xa-label html-for="required" required>Required</xa-label>
        <xa-input
          field-id="required"
          required
          placeholder="Required"
        ></xa-input>
      </div>
      <div style="display:grid; gap:6px;">
        <xa-label html-for="invalid">Invalid</xa-label>
        <xa-input
          field-id="invalid"
          invalid
          supporting-text="This value is not valid"
          value="invalid"
        ></xa-input>
      </div>
      <div style="display:grid; gap:6px;">
        <xa-label html-for="disabled">Disabled</xa-label>
        <xa-input field-id="disabled" disabled value="Disabled"></xa-input>
      </div>
    </div>
  `,
}
