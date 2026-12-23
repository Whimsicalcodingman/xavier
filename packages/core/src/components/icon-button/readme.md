# xa-icon-button

`xa-icon-button` is a compact button for icon-only actions. Supply the icon through the `icon` slot and a non-empty `aria-label` describing the action. Xavier does not bundle an icon set; pass an SVG or another icon element from your application.

```html
<xa-icon-button aria-label="Close dialog">
  <svg
    slot="icon"
    viewBox="0 0 24 24"
    aria-hidden="true"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
  >
    <path d="M6 6l12 12M18 6L6 18"></path>
  </svg>
</xa-icon-button>
```

<!-- Auto Generated Below -->


## Properties

| Property                 | Attribute    | Description | Type                                              | Default      |
| ------------------------ | ------------ | ----------- | ------------------------------------------------- | ------------ |
| `ariaLabel` _(required)_ | `aria-label` |             | `string`                                          | `undefined`  |
| `disabled`               | `disabled`   |             | `boolean`                                         | `false`      |
| `ripple`                 | `ripple`     |             | `boolean`                                         | `true`       |
| `type`                   | `type`       |             | `"button" \| "reset" \| "submit"`                 | `'button'`   |
| `variant`                | `variant`    |             | `"filled" \| "outlined" \| "standard" \| "tonal"` | `'standard'` |


## Events

| Event         | Description | Type                |
| ------------- | ----------- | ------------------- |
| `buttonClick` |             | `CustomEvent<void>` |


## Slots

| Slot     | Description                             |
| -------- | --------------------------------------- |
| `"icon"` | Icon content, such as a decorative SVG. |


## Dependencies

### Depends on

- [xa-ripple](../ripple)

### Graph
```mermaid
graph TD;
  xa-icon-button --> xa-ripple
  style xa-icon-button fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------


