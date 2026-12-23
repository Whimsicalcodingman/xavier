# xa-dialog

`xa-dialog` is a modal dialog with standard and fullscreen presentations. Provide text in the `title` slot or set `aria-label` to give the dialog an accessible name. The default slot is the body, `leading` and `header-actions` position controls around the title, and `actions` provides a footer for controls such as `xa-button`.

The `open` property is controlled by the owning application. Set it to `true` to open the dialog; when the user requests dismissal with Escape or the scrim, `dialogClose` is emitted and the application should set `open` to `false`.

```html
<xa-dialog>
  <span slot="title">Delete project?</span>
  <p>This action cannot be undone.</p>
  <xa-button slot="actions">Cancel</xa-button>
</xa-dialog>
```

Use `variant="fullscreen"` for a full-viewport dialog with a top app bar. The `leading` slot is suitable for a close button, and `header-actions` can hold actions such as Save.

<!-- Auto Generated Below -->


## Properties

| Property      | Attribute     | Description                                                   | Type                         | Default      |
| ------------- | ------------- | ------------------------------------------------------------- | ---------------------------- | ------------ |
| `ariaLabel`   | `aria-label`  | Accessible name used when no title is provided.               | `string`                     | `''`         |
| `dismissible` | `dismissible` | Whether Escape and clicking the scrim can dismiss the dialog. | `boolean`                    | `true`       |
| `open`        | `open`        | Controlled modal state, set by the owning application.        | `boolean`                    | `false`      |
| `variant`     | `variant`     | Dialog presentation.                                          | `"fullscreen" \| "standard"` | `'standard'` |


## Events

| Event         | Description                                                                   | Type                |
| ------------- | ----------------------------------------------------------------------------- | ------------------- |
| `dialogClose` | Emitted when the user requests dismissal; the owner should set open to false. | `CustomEvent<void>` |


## Slots

| Slot               | Description                                                         |
| ------------------ | ------------------------------------------------------------------- |
|                    | Main dialog content.                                                |
| `"actions"`        | Dialog action controls, typically xa-button components.             |
| `"header-actions"` | Actions displayed at the end of the header.                         |
| `"leading"`        | Leading control, such as a close button.                            |
| `"title"`          | Dialog title; used as its accessible name unless aria-label is set. |


----------------------------------------------


