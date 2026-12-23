# xa-button



<!-- Auto Generated Below -->


## Properties

| Property    | Attribute    | Description                                                 | Type                                          | Default    |
| ----------- | ------------ | ----------------------------------------------------------- | --------------------------------------------- | ---------- |
| `ariaLabel` | `aria-label` |                                                             | `string`                                      | `''`       |
| `disabled`  | `disabled`   |                                                             | `boolean`                                     | `false`    |
| `name`      | `name`       |                                                             | `string`                                      | `''`       |
| `ripple`    | `ripple`     |                                                             | `boolean`                                     | `true`     |
| `selected`  | `selected`   | Current toggle state, controlled by the owning application. | `boolean`                                     | `false`    |
| `toggle`    | `toggle`     |                                                             | `boolean`                                     | `false`    |
| `type`      | `type`       |                                                             | `"button" \| "reset" \| "submit"`             | `'button'` |
| `value`     | `value`      |                                                             | `string`                                      | `''`       |
| `variant`   | `variant`    |                                                             | `"filled" \| "outlined" \| "text" \| "tonal"` | `'filled'` |


## Events

| Event          | Description                                            | Type                   |
| -------------- | ------------------------------------------------------ | ---------------------- |
| `buttonClick`  |                                                        | `CustomEvent<string>`  |
| `toggleChange` | Emitted with the selected state requested by the user. | `CustomEvent<boolean>` |


## Slots

| Slot | Description      |
| ---- | ---------------- |
|      | The default slot |


## Dependencies

### Depends on

- [xa-ripple](../ripple)

### Graph
```mermaid
graph TD;
  xa-button --> xa-ripple
  style xa-button fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------


