import { Component, Prop, h, Host } from '@stencil/core';

export type XavierCardVariant = 'elevated' | 'filled' | 'outlined';

@Component({
  tag: 'xa-card',
  styleUrl: 'card.scss',
  shadow: true,
})
export class XavierCard {
  @Prop({ reflect: true }) variant: XavierCardVariant = 'elevated';

  render() {
    return (
      <Host>
        <slot />
      </Host>
    );
  }
}
