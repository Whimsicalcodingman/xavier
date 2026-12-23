import { html } from "lit"
import type { Meta, StoryObj } from "@storybook/web-components-vite"
import { fn } from "storybook/test"

type XavierDialogArgs = {
  dismissible: boolean
  variant: "standard" | "fullscreen"
  onDialogClose: () => void
}

type DialogElement = HTMLElement & {
  open: boolean
}

const showDialog = (event: Event) => {
  const trigger = event.currentTarget as HTMLElement
  const dialog = trigger.nextElementSibling as DialogElement | null
  if (dialog) dialog.open = true
}

const closeDialog = (event: Event) => {
  const button = event.currentTarget as HTMLElement
  const dialog = button.closest("xa-dialog") as DialogElement | null
  if (dialog) dialog.open = false
}

const handleDialogClose = (event: Event, onDialogClose: () => void) => {
  const dialog = event.currentTarget as DialogElement
  dialog.open = false
  onDialogClose()
}

const meta = {
  title: "Components/Dialog",
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  argTypes: {
    dismissible: {
      control: "boolean",
      description:
        "Whether Escape and clicking the scrim can dismiss the dialog.",
    },
    variant: {
      control: "select",
      options: ["standard", "fullscreen"],
    },
  },
  args: {
    dismissible: true,
    variant: "standard",
    onDialogClose: fn(),
  },
} satisfies Meta<XavierDialogArgs>

export default meta
type Story = StoryObj<XavierDialogArgs>

export const Default: Story = {
  render: (args) => html`
    <div>
      <xa-button variant="outlined" @buttonClick=${showDialog}>
        Open dialog
      </xa-button>
      <xa-dialog
        variant=${args.variant}
        ?dismissible=${args.dismissible}
        @dialogClose=${(event: Event) => handleDialogClose(event, args.onDialogClose)}
      >
        <span slot="title">Discard changes?</span>
        <p>Your changes will be lost if you leave this page.</p>
        <xa-button
          slot="actions"
          variant="text"
          @buttonClick=${(event: Event) => closeDialog(event)}
        >
          Cancel
        </xa-button>
        <xa-button slot="actions" @buttonClick=${closeDialog}>
          Discard
        </xa-button>
      </xa-dialog>
    </div>
  `,
}

export const Fullscreen: Story = {
  args: {
    variant: "fullscreen",
  },
  render: (args) => html`
    <div>
      <xa-button variant="outlined" @buttonClick=${showDialog}>
        Open fullscreen dialog
      </xa-button>
      <xa-dialog
        variant=${args.variant}
        ?dismissible=${args.dismissible}
        @dialogClose=${(event: Event) => handleDialogClose(event, args.onDialogClose)}
      >
        <xa-icon-button
          slot="leading"
          aria-label="Close dialog"
          @buttonClick=${(event: Event) => closeDialog(event)}
        >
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
        </xa-icon-button>
        <span slot="title">Edit project</span>
        <xa-button slot="header-actions" @buttonClick=${closeDialog}>
          Save
        </xa-button>
        <div>
          <p>Update your project details.</p>
          <xa-label html-for="project-name">Project name</xa-label>
          <xa-input field-id="project-name" value="Xavier"></xa-input>
        </div>
      </xa-dialog>
    </div>
  `,
}
