# xa-dialog

`xa-dialog` is a modal dialog with standard and fullscreen presentations. Provide text in the `title` slot or set `aria-label` to give the dialog an accessible name. The default slot is the body, `leading` and `header-actions` position controls around the title, and `actions` provides a footer for controls such as `xa-button`.

Control it declaratively with the `open` property or imperatively with `showModal()` and `close(returnValue)`. The `dialogClose` event carries the return value.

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

| Property      | Attribute     | Description                                                               | Type                         | Default      |
| ------------- | ------------- | ------------------------------------------------------------------------- | ---------------------------- | ------------ |
| `ariaLabel`   | `aria-label`  | Accessible name used when no title is provided.                           | `string`                     | `''`         |
| `dismissible` | `dismissible` | Whether Escape and clicking the scrim can dismiss the dialog.             | `boolean`                    | `true`       |
| `open`        | `open`        | Whether the modal dialog is open. Use the methods for imperative control. | `boolean`                    | `false`      |
| `variant`     | `variant`     | Dialog presentation.                                                      | `"fullscreen" \| "standard"` | `'standard'` |


## Events

| Event         | Description                                                    | Type                  |
| ------------- | -------------------------------------------------------------- | --------------------- |
| `dialogClose` | Emitted after the dialog closes, with its native return value. | `CustomEvent<string>` |


## Methods

### `close(returnValue?: string) => Promise<void>`

Closes the dialog and optionally sets its return value.

#### Parameters

| Name          | Type     | Description |
| ------------- | -------- | ----------- |
| `returnValue` | `string` |             |

#### Returns

Type: `Promise<void>`



### `showModal() => Promise<void>`

Opens the dialog modally and synchronizes the `open` property.

#### Returns

Type: `Promise<void>`




## Slots

| Slot               | Description                                                         |
| ------------------ | ------------------------------------------------------------------- |
|                    | Main dialog content.                                                |
| `"actions"`        | Dialog action controls, typically xa-button components.             |
| `"header-actions"` | Actions displayed at the end of the header.                         |
| `"leading"`        | Leading control, such as a close button.                            |
| `"title"`          | Dialog title; used as its accessible name unless aria-label is set. |


----------------------------------------------


