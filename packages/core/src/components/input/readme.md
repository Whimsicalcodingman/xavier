# ssb-input



<!-- Auto Generated Below -->


## Properties

| Property         | Attribute         | Description | Type                                                            | Default  |
| ---------------- | ----------------- | ----------- | --------------------------------------------------------------- | -------- |
| `disabled`       | `disabled`        |             | `boolean`                                                       | `false`  |
| `fieldId`        | `field-id`        |             | `string`                                                        | `''`     |
| `invalid`        | `invalid`         |             | `boolean`                                                       | `false`  |
| `name`           | `name`            |             | `string`                                                        | `''`     |
| `placeholder`    | `placeholder`     |             | `string`                                                        | `''`     |
| `readonly`       | `readonly`        |             | `boolean`                                                       | `false`  |
| `required`       | `required`        |             | `boolean`                                                       | `false`  |
| `supportingText` | `supporting-text` |             | `string`                                                        | `''`     |
| `type`           | `type`            |             | `"email" \| "password" \| "search" \| "tel" \| "text" \| "url"` | `'text'` |
| `value`          | `value`           |             | `string`                                                        | `''`     |


## Events

| Event         | Description | Type                  |
| ------------- | ----------- | --------------------- |
| `valueChange` |             | `CustomEvent<string>` |


## Methods

### `getValue() => Promise<string>`



#### Returns

Type: `Promise<string>`



### `setValue(value: string) => Promise<void>`



#### Parameters

| Name    | Type     | Description |
| ------- | -------- | ----------- |
| `value` | `string` |             |

#### Returns

Type: `Promise<void>`




## Slots

| Slot       | Description |
| ---------- | ----------- |
| `"prefix"` |             |
| `"suffix"` |             |


----------------------------------------------


