import { render, describe, it, expect } from '@stencil/vitest';

function mockNativeDialog(dialog: HTMLDialogElement): () => boolean {
  let nativeOpen = false;

  Object.defineProperty(dialog, 'open', {
    configurable: true,
    get: () => nativeOpen,
  });
  Object.defineProperty(dialog, 'showModal', {
    configurable: true,
    value: () => {
      nativeOpen = true;
    },
  });
  Object.defineProperty(dialog, 'close', {
    configurable: true,
    value: () => {
      nativeOpen = false;
    },
  });

  return () => nativeOpen;
}

describe('xa-dialog', () => {
  it('renders a labelled dialog with title, content, and action slots', async () => {
    const { root } = await render(
      '<xa-dialog><button slot="leading">Close</button><span slot="title">Delete project?</span><button slot="header-actions">Save</button><p>Are you sure?</p><button slot="actions">Cancel</button></xa-dialog>',
    );
    const dialog = root.shadowRoot.querySelector('dialog');

    expect(dialog.getAttribute('aria-labelledby')).toBe('dialog-title');
    expect(dialog.querySelector('.leading slot[name="leading"]')).not.toBeNull();
    expect(dialog.querySelector('#dialog-title slot[name="title"]')).not.toBeNull();
    expect(dialog.querySelector('.header-actions slot[name="header-actions"]')).not.toBeNull();
    expect(dialog.querySelector('.content slot:not([name])')).not.toBeNull();
    expect(dialog.querySelector('.actions slot[name="actions"]')).not.toBeNull();
  });

  it('reflects the fullscreen presentation variant', async () => {
    const { root } = await render('<xa-dialog variant="fullscreen"></xa-dialog>');

    expect(root.getAttribute('variant')).toBe('fullscreen');
  });

  it('syncs native dialog state from the parent-owned open property', async () => {
    const { root, waitForChanges } = await render('<xa-dialog></xa-dialog>');
    const dialog = root.shadowRoot.querySelector('dialog');
    const isNativeOpen = mockNativeDialog(dialog);

    root.open = true;
    await waitForChanges();
    expect(isNativeOpen()).toBe(true);
    expect(root.open).toBe(true);

    root.open = false;
    await waitForChanges();
    expect(isNativeOpen()).toBe(false);
    expect(root.open).toBe(false);
  });

  it('emits a close request without mutating the parent-owned open property', async () => {
    const { root, waitForChanges } = await render('<xa-dialog></xa-dialog>');
    const dialog = root.shadowRoot.querySelector('dialog');
    mockNativeDialog(dialog);

    root.open = true;
    await waitForChanges();

    let closeRequests = 0;
    root.addEventListener('dialogClose', () => closeRequests++);
    const cancelEvent = new Event('cancel', { cancelable: true });
    dialog.dispatchEvent(cancelEvent);

    expect(cancelEvent.defaultPrevented).toBe(true);
    expect(closeRequests).toBe(1);
    expect(root.open).toBe(true);
  });

  it('prevents Escape from closing a non-dismissible dialog', async () => {
    const { root } = await render('<xa-dialog dismissible="false"></xa-dialog>');
    const dialog = root.shadowRoot.querySelector('dialog');
    const cancelEvent = new Event('cancel', { cancelable: true });
    let closeRequests = 0;
    root.addEventListener('dialogClose', () => closeRequests++);

    dialog.dispatchEvent(cancelEvent);

    expect(cancelEvent.defaultPrevented).toBe(true);
    expect(closeRequests).toBe(0);
  });

  it('emits a close request when the scrim is clicked', async () => {
    const { root, waitForChanges } = await render('<xa-dialog></xa-dialog>');
    const dialog = root.shadowRoot.querySelector('dialog');
    mockNativeDialog(dialog);
    root.open = true;
    await waitForChanges();

    let closeRequests = 0;
    root.addEventListener('dialogClose', () => closeRequests++);
    dialog.dispatchEvent(new MouseEvent('click', { bubbles: true }));

    expect(closeRequests).toBe(1);
    expect(root.open).toBe(true);
  });
});
