import { render, describe, it, expect } from '@stencil/vitest';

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

  it('reflects open state and emits the native dialog return value on close', async () => {
    const { root } = await render('<xa-dialog></xa-dialog>');
    const dialog = root.shadowRoot.querySelector('dialog');
    let nativeOpen = false;
    Object.defineProperty(dialog, 'open', { get: () => nativeOpen });
    const showModal = () => {
      nativeOpen = true;
    };
    const close = (returnValue?: string) => {
      if (returnValue !== undefined) dialog.returnValue = returnValue;
      nativeOpen = false;
      dialog.dispatchEvent(new Event('close'));
    };
    Object.defineProperty(dialog, 'showModal', { value: showModal });
    Object.defineProperty(dialog, 'close', { value: close });

    let closedValue: string;
    root.addEventListener('dialogClose', (event: CustomEvent<string>) => {
      closedValue = event.detail;
    });

    await root.showModal();
    expect(root.open).toBe(true);

    await root.close('confirmed');
    expect(root.open).toBe(false);
    expect(closedValue).toBe('confirmed');
  });

  it('prevents Escape from closing a non-dismissible dialog', async () => {
    const { root } = await render('<xa-dialog dismissible="false"></xa-dialog>');
    const dialog = root.shadowRoot.querySelector('dialog');
    const cancelEvent = new Event('cancel', { cancelable: true });

    dialog.dispatchEvent(cancelEvent);

    expect(cancelEvent.defaultPrevented).toBe(true);
  });

  it('closes when the scrim is clicked', async () => {
    const { root } = await render('<xa-dialog></xa-dialog>');
    const dialog = root.shadowRoot.querySelector('dialog');
    let nativeOpen = false;
    Object.defineProperty(dialog, 'open', { get: () => nativeOpen });
    Object.defineProperty(dialog, 'showModal', {
      value: () => {
        nativeOpen = true;
      },
    });
    Object.defineProperty(dialog, 'close', {
      value: () => {
        nativeOpen = false;
        dialog.dispatchEvent(new Event('close'));
      },
    });

    await root.showModal();
    dialog.dispatchEvent(new MouseEvent('click', { bubbles: true }));

    expect(root.open).toBe(false);
  });
});
