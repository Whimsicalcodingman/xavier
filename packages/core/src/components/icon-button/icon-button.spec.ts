import { render, describe, it, expect } from '@stencil/vitest';

describe('xa-icon-button', () => {
  it('renders the slotted icon as decorative and labels the native button', async () => {
    const { root } = await render('<xa-icon-button aria-label="Close dialog"><svg slot="icon" viewBox="0 0 24 24"></svg></xa-icon-button>');
    const button = root.shadowRoot.querySelector('button');

    expect(button.getAttribute('aria-label')).toBe('Close dialog');
    expect(root.shadowRoot.querySelector('.icon').getAttribute('aria-hidden')).toBe('true');
    expect(root.querySelector('svg[slot="icon"]')).not.toBeNull();
  });

  it('does not emit a button click while disabled', async () => {
    const { root } = await render('<xa-icon-button aria-label="Close dialog" disabled></xa-icon-button>');
    const button = root.shadowRoot.querySelector('button');
    let clickCount = 0;

    root.addEventListener('buttonClick', () => clickCount++);
    button.click();

    expect(button.hasAttribute('disabled')).toBe(true);
    expect(clickCount).toBe(0);
  });

  it('emits a button click when enabled', async () => {
    const { root } = await render('<xa-icon-button aria-label="Close dialog"></xa-icon-button>');
    const button = root.shadowRoot.querySelector('button');
    let clickCount = 0;

    root.addEventListener('buttonClick', () => clickCount++);
    button.click();

    expect(clickCount).toBe(1);
  });
});
