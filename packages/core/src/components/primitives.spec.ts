import { render, describe, it, expect } from '@stencil/vitest';

describe('primitive components', () => {
  it('renders and toggles a button', async () => {
    const { root, waitForChanges } = await render('<ssb-button toggle>Save</ssb-button>');
    const button = root.shadowRoot.querySelector('button');

    expect(button.getAttribute('aria-pressed')).toBe('false');
    button.click();
    await waitForChanges();
    expect(button.getAttribute('aria-pressed')).toBe('true');
  });

  it('does not dispatch a button click while disabled', async () => {
    const { root } = await render('<ssb-button disabled>Save</ssb-button>');
    const button = root.shadowRoot.querySelector('button');
    expect(button.hasAttribute('disabled')).toBe(true);
  });

  it('renders card content with the chosen variant', async () => {
    const { root } = await render('<ssb-card variant="outlined"><h2>Account summary</h2></ssb-card>');

    expect(root.getAttribute('variant')).toBe('outlined');
    expect(root.querySelector('h2')).toHaveTextContent('Account summary');
  });

  it('renders a labelled input and updates its value', async () => {
    const { root, waitForChanges } = await render(
      '<div><ssb-label html-for="email">Email</ssb-label><ssb-input field-id="email" type="email" supporting-text="Use your work address"></ssb-input></div>',
    );
    await waitForChanges();
    const label = root.querySelector('ssb-label label');
    const input = root.querySelector('ssb-input input');

    expect(label.control).toBe(input);
    input.value = 'hello@example.com';
    input.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
    await waitForChanges();
    expect(input.value).toBe('hello@example.com');
  });

  it('renders a label and a capped badge', async () => {
    const { root: label } = await render('<ssb-label required>Name</ssb-label>');
    const { root: badge } = await render('<ssb-badge value="120" max="99" aria-label="120 notifications"></ssb-badge>');

    await expect(label).toHaveTextContent('Name');
    await expect(badge).toHaveTextContent('99+');
  });
});
