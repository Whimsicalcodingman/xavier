import { Component, Event, EventEmitter, Prop, h, Host } from '@stencil/core';

export type SsbButtonVariant = 'filled' | 'tonal' | 'outlined' | 'text';

@Component({
  tag: 'ssb-button',
  styleUrl: 'button.scss',
  shadow: true,
})
export class SsbButton {
  @Prop({ reflect: true }) variant: SsbButtonVariant = 'filled';
  @Prop({ reflect: true }) disabled: boolean = false;
  @Prop({ reflect: true }) toggle: boolean = false;
  @Prop({ reflect: true, mutable: true }) selected: boolean = false;
  @Prop() type: 'button' | 'submit' | 'reset' = 'button';
  @Prop() name: string = '';
  @Prop() value: string = '';
  @Prop() ariaLabel: string = '';
  @Prop() ripple: boolean = true;

  @Event({ bubbles: false }) buttonClick: EventEmitter<string>;
  @Event({ bubbles: false }) toggleChange: EventEmitter<boolean>;

  private onClick(): void {
    if (this.disabled) return;

    if (this.toggle) {
      this.selected = !this.selected;
      this.toggleChange.emit(this.selected);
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
        aria-pressed={this.toggle ? this.selected ? 'true' : 'false' : undefined}
        onClick={() => this.onClick()}
      >
        <span class="label">
          <slot />
        </span>
      </button>
    );

    return (
      <Host>
        {this.ripple ? <ssb-ripple disabled={this.disabled}>{button}</ssb-ripple> : button}
      </Host>
    );
  }
}
