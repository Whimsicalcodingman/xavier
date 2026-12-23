import { Component, Element, Event, EventEmitter, Prop, Watch, h } from '@stencil/core';

export type XavierDialogVariant = 'standard' | 'fullscreen';

/**
 * @slot title - Dialog title; used as its accessible name unless aria-label is set.
 * @slot leading - Leading control, such as a close button.
 * @slot header-actions - Actions displayed at the end of the header.
 * @slot - Main dialog content.
 * @slot actions - Dialog action controls, typically xa-button components.
 */
@Component({
  tag: 'xa-dialog',
  styleUrl: 'dialog.scss',
  shadow: true,
})
export class XavierDialog {
  @Element() host: HTMLElement;

  /** Dialog presentation. */
  @Prop({ reflect: true }) variant: XavierDialogVariant = 'standard';
  /** Controlled modal state, set by the owning application. */
  @Prop({ reflect: true }) open: boolean = false;
  /** Whether Escape and clicking the scrim can dismiss the dialog. */
  @Prop({ reflect: true }) dismissible: boolean = true;
  /** Accessible name used when no title is provided. */
  @Prop() ariaLabel: string = '';

  /** Emitted when the user requests dismissal; the owner should set open to false. */
  @Event({ bubbles: true, composed: true }) dialogClose: EventEmitter<void>;

  componentDidLoad(): void {
    this.syncOpenState();
  }

  @Watch('open')
  onOpenChange(): void {
    this.syncOpenState();
  }

  private getDialog(): HTMLDialogElement | null {
    return this.host.shadowRoot?.querySelector('dialog') ?? null;
  }

  private syncOpenState(): void {
    const dialog = this.getDialog();
    if (!dialog) return;

    if (this.open && !dialog.open) {
      dialog.showModal();
    } else if (!this.open && dialog.open) {
      dialog.close();
    }
  }

  private onCancel(event: Event): void {
    event.preventDefault();
    if (this.dismissible) this.dialogClose.emit();
  }

  private onDialogClick(event: MouseEvent): void {
    if (this.dismissible && event.target === this.getDialog()) {
      this.dialogClose.emit();
    }
  }

  render() {
    return (
      <dialog
        aria-label={this.ariaLabel || undefined}
        aria-labelledby={this.ariaLabel ? undefined : 'dialog-title'}
        aria-modal="true"
        onCancel={(event: Event) => this.onCancel(event)}
        onClick={(event: MouseEvent) => this.onDialogClick(event)}
      >
        <div class="surface">
          <div class="header">
            <div class="leading">
              <slot name="leading" />
            </div>
            <h2 id="dialog-title">
              <slot name="title" />
            </h2>
            <div class="header-actions">
              <slot name="header-actions" />
            </div>
          </div>
          <div class="content">
            <slot />
          </div>
          <div class="actions">
            <slot name="actions" />
          </div>
        </div>
      </dialog>
    );
  }
}
