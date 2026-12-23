import { Component, Prop, h, Host } from '@stencil/core';

export type SsbCardVariant = 'elevated' | 'filled' | 'outlined';

@Component({
  tag: 'ssb-card',
  styleUrl: 'card.scss',
  shadow: true,
})
export class SsbCard {
  @Prop({ reflect: true }) variant: SsbCardVariant = 'elevated';

  render() {
    return (
      <Host>
        <slot />
      </Host>
    );
  }
}
