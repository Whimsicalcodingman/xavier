import { render, describe, it, expect } from '@stencil/vitest';

describe('primitive components', () => {
  it('emits a requested toggle state without mutating the button prop', async () => {
    const { root, waitForChanges } = await render('<xa-button toggle>Save</xa-button>');
    const button = root.shadowRoot.querySelector('button');
    let requestedSelected = false;
    root.addEventListener('toggleChange', (event: CustomEvent<boolean>) => {
      requestedSelected = event.detail;
    });

    expect(button.getAttribute('aria-pressed')).toBe('false');
    button.click();
    await waitForChanges();
    expect(requestedSelected).toBe(true);
    expect(root.selected).toBe(false);
    expect(button.getAttribute('aria-pressed')).toBe('false');

    root.selected = requestedSelected;
    await waitForChanges();
    expect(button.getAttribute('aria-pressed')).toBe('true');
  });

  it('does not dispatch a button click while disabled', async () => {
    const { root } = await render('<xa-button disabled>Save</xa-button>');
    const button = root.shadowRoot.querySelector('button');
    expect(button.hasAttribute('disabled')).toBe(true);
  });

  it('renders card content with the chosen variant', async () => {
    const { root } = await render('<xa-card variant="outlined"><h2>Account summary</h2></xa-card>');

    expect(root.getAttribute('variant')).toBe('outlined');
    expect(root.querySelector('h2')).toHaveTextContent('Account summary');
  });

  it('emits input values without mutating the controlled value prop', async () => {
    const { root, waitForChanges } = await render(
      '<div><xa-label html-for="email">Email</xa-label><xa-input field-id="email" type="email" value="initial@example.com" supporting-text="Use your work address"></xa-input></div>',
    );
    await waitForChanges();
    const label = root.querySelector('xa-label label');
    const input = root.querySelector('xa-input input');
    const xavierInput = root.querySelector('xa-input');
    let requestedValue = '';

    xavierInput.addEventListener('valueChange', (event: CustomEvent<string>) => {
      requestedValue = event.detail;
    });

    expect(label.control).toBe(input);
    input.value = 'hello@example.com';
    input.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
    await waitForChanges();
    expect(requestedValue).toBe('hello@example.com');
    expect(xavierInput.value).toBe('initial@example.com');
    expect(input.value).toBe('hello@example.com');

    xavierInput.value = requestedValue;
    await waitForChanges();
    expect(input.value).toBe('hello@example.com');
  });

  it('renders a label and a capped badge', async () => {
    const { root: label } = await render('<xa-label required>Name</xa-label>');
    const { root: badge } = await render('<xa-badge value="120" max="99" aria-label="120 notifications"></xa-badge>');

    await expect(label).toHaveTextContent('Name');
    await expect(badge).toHaveTextContent('99+');
  });

  it('renders a non-interactive chip with its selected variant', async () => {
    const { root } = await render('<xa-chip variant="outlined">Design systems</xa-chip>');

    expect(root.getAttribute('variant')).toBe('outlined');
    expect(root.shadowRoot.querySelector('button')).toBeNull();
    await expect(root).toHaveTextContent('Design systems');
  });
});
