import { Component, Event, EventEmitter, Method, Prop, h, Host } from '@stencil/core';

@Component({
  tag: 'xa-input',
  styleUrl: 'input.scss',
  shadow: false,
})
export class XavierInput {
  @Prop({ reflect: true }) fieldId: string = '';
  @Prop() name: string = '';
  @Prop({ mutable: true, reflect: true }) value: string = '';
  @Prop() type: 'text' | 'email' | 'password' | 'search' | 'tel' | 'url' = 'text';
  @Prop() placeholder: string = '';
  @Prop() supportingText: string = '';
  @Prop({ reflect: true }) disabled: boolean = false;
  @Prop({ reflect: true }) readonly: boolean = false;
  @Prop({ reflect: true }) required: boolean = false;
  @Prop({ reflect: true }) invalid: boolean = false;

  @Event({ bubbles: false }) valueChange: EventEmitter<string>;

  @Method()
  async getValue(): Promise<string> {
    return this.value;
  }

  @Method()
  async setValue(value: string): Promise<void> {
    this.value = value;
  }

  private onInput(event: InputEvent): void {
    const value = (event.target as HTMLInputElement).value;
    this.value = value;
    this.valueChange.emit(value);
  }

  render() {
    const supportingId = this.fieldId ? `${this.fieldId}-supporting` : undefined;

    return (
      <Host>
        <div class="field">
          <div class={{ 'control': true, 'control--invalid': this.invalid }}>
            <slot name="prefix" />
            <input
              id={this.fieldId || undefined}
              name={this.name || undefined}
              type={this.type}
              value={this.value}
              placeholder={this.placeholder || undefined}
              disabled={this.disabled}
              readonly={this.readonly}
              required={this.required}
              aria-invalid={this.invalid ? 'true' : 'false'}
              aria-describedby={supportingId}
              onInput={(event: InputEvent) => this.onInput(event)}
            />
            <slot name="suffix" />
          </div>
          {this.supportingText && (
            <span id={supportingId} class={{ 'supporting': true, 'supporting--invalid': this.invalid }}>
              {this.supportingText}
            </span>
          )}
        </div>
      </Host>
    );
  }
}
