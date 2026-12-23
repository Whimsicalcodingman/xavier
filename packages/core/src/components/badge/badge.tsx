import { Component, Prop, h, Host } from '@stencil/core';

export type XavierBadgeVariant = 'primary' | 'secondary' | 'error';

@Component({
  tag: 'xa-badge',
  styleUrl: 'badge.scss',
  shadow: true,
})
export class XavierBadge {
  @Prop({ reflect: true }) variant: XavierBadgeVariant = 'error';
  @Prop({ reflect: true }) dot: boolean = false;
  @Prop() value: number | string = '';
  @Prop() max: number = 99;
  @Prop() ariaLabel: string = '';

  private getText(): string {
    if (this.dot) return '';
    const numericValue = typeof this.value === 'number' ? this.value : Number(this.value);
    if (this.value !== '' && Number.isFinite(numericValue) && numericValue > this.max) return `${this.max}+`;
    return String(this.value);
  }

  render() {
    const text = this.getText();
    return (
      <Host
        class={{
          'badge--dot': this.dot,
          'badge--empty': !this.dot && !text,
        }}
      >
        <span aria-label={this.ariaLabel || undefined} role="status">
          {text}
        </span>
      </Host>
    );
  }
}
