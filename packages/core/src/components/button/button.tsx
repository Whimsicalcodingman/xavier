import { Component, Event, EventEmitter, Prop, h, Host } from '@stencil/core';

export type XavierButtonVariant = 'filled' | 'tonal' | 'outlined' | 'text';

@Component({
  tag: 'xa-button',
  styleUrl: 'button.scss',
  shadow: true,
})
export class XavierButton {
  @Prop({ reflect: true }) variant: XavierButtonVariant = 'filled';
  @Prop({ reflect: true }) disabled: boolean = false;
  @Prop({ reflect: true }) toggle: boolean = false;
  /** Current toggle state, controlled by the owning application. */
  @Prop({ reflect: true }) selected: boolean = false;
  @Prop() type: 'button' | 'submit' | 'reset' = 'button';
  @Prop() name: string = '';
  @Prop() value: string = '';
  @Prop() ariaLabel: string = '';
  @Prop() ripple: boolean = true;

  @Event({ bubbles: false }) buttonClick: EventEmitter<string>;
  /** Emitted with the selected state requested by the user. */
  @Event({ bubbles: false }) toggleChange: EventEmitter<boolean>;

  private onClick(): void {
    if (this.disabled) return;

    if (this.toggle) {
      this.toggleChange.emit(!this.selected);
    }

    this.buttonClick.emit(this.value);
  }

  render() {
    const button = (
      <button
        type={this.type}
        name={this.name || undefined}
        value={this.value}
        disabled={this.disabled}
        aria-label={this.ariaLabel || undefined}
        aria-pressed={this.toggle ? (this.selected ? 'true' : 'false') : undefined}
        onClick={() => this.onClick()}
      >
        <span class="label">
          <slot />
        </span>
      </button>
    );

    return <Host>{this.ripple ? <xa-ripple disabled={this.disabled}>{button}</xa-ripple> : button}</Host>;
  }
}
