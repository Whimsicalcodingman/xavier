import { Component, Prop, h, Host } from '@stencil/core';

export type XavierChipVariant = 'filled' | 'outlined';

@Component({
  tag: 'xa-chip',
  styleUrl: 'chip.scss',
  shadow: true,
})
export class XavierChip {
  @Prop({ reflect: true }) variant: XavierChipVariant = 'filled';

  render() {
    return (
      <Host>
        <span class="chip">
          <slot />
        </span>
      </Host>
    );
  }
}
