import { Component, Element, Listen, Prop, h, Host } from '@stencil/core';

@Component({
  tag: 'xa-ripple',
  styleUrl: 'ripple.scss',
  shadow: true,
})
export class XavierRipple {
  @Element() el: HTMLElement;
  @Prop({ reflect: true }) disabled: boolean = false;

  @Listen('pointerdown')
  onPointerDown(event: PointerEvent): void {
    if (this.disabled) return;

    const container = this.el.shadowRoot.querySelector('.ripple-container') as HTMLElement;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 2;
    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    ripple.style.width = `${size}px`;
    ripple.style.height = `${size}px`;
    ripple.style.left = `${event.clientX - rect.left - size / 2}px`;
    ripple.style.top = `${event.clientY - rect.top - size / 2}px`;
    ripple.addEventListener('animationend', () => ripple.remove(), { once: true });
    container.appendChild(ripple);
  }

  render() {
    return (
      <Host>
        <span class="ripple-container" aria-hidden="true" />
        <slot />
      </Host>
    );
  }
}
