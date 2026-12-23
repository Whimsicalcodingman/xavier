import { Component, Element, Event, EventEmitter, Method, Prop, Watch, h } from '@stencil/core';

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
  /** Whether the modal dialog is open. Use the methods for imperative control. */
  @Prop({ mutable: true, reflect: true }) open: boolean = false;
  /** Whether Escape and clicking the scrim can dismiss the dialog. */
  @Prop({ reflect: true }) dismissible: boolean = true;
  /** Accessible name used when no title is provided. */
  @Prop() ariaLabel: string = '';

  /** Emitted after the dialog closes, with its native return value. */
  @Event({ bubbles: true, composed: true }) dialogClose: EventEmitter<string>;

  componentDidLoad(): void {
    this.syncOpenState();
  }

  @Watch('open')
  onOpenChange(): void {
    this.syncOpenState();
  }

  /**
   * Opens the dialog modally and synchronizes the `open` property.
   */
  @Method()
  async showModal(): Promise<void> {
    this.open = true;
    this.syncOpenState();
  }

  /**
   * Closes the dialog and optionally sets its return value.
   */
  @Method()
  async close(returnValue?: string): Promise<void> {
    const dialog = this.getDialog();

    if (dialog?.open) {
      dialog.close(returnValue);
    }
    this.open = false;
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
    if (!this.dismissible) event.preventDefault();
  }

  private onDialogClick(event: MouseEvent): void {
    if (this.dismissible && event.target === this.getDialog()) {
      void this.close();
    }
  }

  private onClose(): void {
    const dialog = this.getDialog();
    this.open = false;
    this.dialogClose.emit(dialog?.returnValue ?? '');
  }

  render() {
    return (
      <dialog
        aria-label={this.ariaLabel || undefined}
        aria-labelledby={this.ariaLabel ? undefined : 'dialog-title'}
        aria-modal="true"
        onCancel={(event: Event) => this.onCancel(event)}
        onClick={(event: MouseEvent) => this.onDialogClick(event)}
        onClose={() => this.onClose()}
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
