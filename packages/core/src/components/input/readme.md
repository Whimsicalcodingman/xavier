# xa-input



<!-- Auto Generated Below -->


## Properties

| Property         | Attribute         | Description                                          | Type                                                            | Default  |
| ---------------- | ----------------- | ---------------------------------------------------- | --------------------------------------------------------------- | -------- |
| `disabled`       | `disabled`        |                                                      | `boolean`                                                       | `false`  |
| `fieldId`        | `field-id`        |                                                      | `string`                                                        | `''`     |
| `invalid`        | `invalid`         |                                                      | `boolean`                                                       | `false`  |
| `name`           | `name`            |                                                      | `string`                                                        | `''`     |
| `placeholder`    | `placeholder`     |                                                      | `string`                                                        | `''`     |
| `readonly`       | `readonly`        |                                                      | `boolean`                                                       | `false`  |
| `required`       | `required`        |                                                      | `boolean`                                                       | `false`  |
| `supportingText` | `supporting-text` |                                                      | `string`                                                        | `''`     |
| `type`           | `type`            |                                                      | `"email" \| "password" \| "search" \| "tel" \| "text" \| "url"` | `'text'` |
| `value`          | `value`           | Current value, controlled by the owning application. | `string`                                                        | `''`     |


## Events

| Event         | Description                                     | Type                  |
| ------------- | ----------------------------------------------- | --------------------- |
| `valueChange` | Emitted with the value requested by user input. | `CustomEvent<string>` |


## Methods

### `getValue() => Promise<string>`



#### Returns

Type: `Promise<string>`




## Slots

| Slot       | Description |
| ---------- | ----------- |
| `"prefix"` |             |
| `"suffix"` |             |


----------------------------------------------


