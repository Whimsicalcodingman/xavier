import { Component, Event, EventEmitter, Prop, h, Host } from '@stencil/core';

export type XavierIconButtonVariant = 'standard' | 'filled' | 'tonal' | 'outlined';

/**
 * @slot icon - Icon content, such as a decorative SVG.
 */
@Component({
  tag: 'xa-icon-button',
  styleUrl: 'icon-button.scss',
  shadow: true,
})
export class XavierIconButton {
  @Prop({ reflect: true }) variant: XavierIconButtonVariant = 'standard';
  @Prop({ reflect: true }) disabled: boolean = false;
  @Prop() type: 'button' | 'submit' | 'reset' = 'button';
  @Prop({ attribute: 'aria-label' }) ariaLabel!: string;
  @Prop() ripple: boolean = true;

  @Event({ bubbles: false }) buttonClick: EventEmitter<void>;

  componentWillLoad(): void {
    if (!this.ariaLabel?.trim()) {
      throw new Error('<xa-icon-button> requires a non-empty aria-label.');
    }
  }

  private onClick(): void {
    if (!this.disabled) this.buttonClick.emit();
  }

  render() {
    const button = (
      <button type={this.type} disabled={this.disabled} aria-label={this.ariaLabel} onClick={() => this.onClick()}>
        <span class="icon" aria-hidden="true">
          <slot name="icon" />
        </span>
      </button>
    );

    return <Host>{this.ripple ? <xa-ripple disabled={this.disabled}>{button}</xa-ripple> : button}</Host>;
  }
}
