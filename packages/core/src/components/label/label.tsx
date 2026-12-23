import { Component, Prop, h, Host } from '@stencil/core';

@Component({
  tag: 'xa-label',
  styleUrl: 'label.scss',
  shadow: false,
})
export class XavierLabel {
  @Prop() htmlFor: string = '';
  @Prop({ reflect: true }) required: boolean = false;

  render() {
    return (
      <Host>
        <label htmlFor={this.htmlFor || undefined}>
          <slot />
          {this.required && <span aria-hidden="true" class="required">*</span>}
        </label>
      </Host>
    );
  }
}
