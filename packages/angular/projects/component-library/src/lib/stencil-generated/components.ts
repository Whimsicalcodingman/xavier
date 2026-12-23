/* tslint:disable */
/* auto-generated angular directive proxies */
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, ElementRef, EventEmitter, Output, NgZone } from '@angular/core';

import { ProxyCmp } from './angular-component-lib/utils';

import { Components } from '@stencil-storybook-boilerplate/core';


@ProxyCmp({
  inputs: ['ariaLabel', 'dot', 'max', 'value', 'variant']
})
@Component({
  selector: 'ssb-badge',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['ariaLabel', 'dot', 'max', 'value', 'variant'],
  standalone: false
})
export class SsbBadge {
  protected el: HTMLSsbBadgeElement;
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


export declare interface SsbBadge extends Components.SsbBadge {}


@ProxyCmp({
  inputs: ['ariaLabel', 'disabled', 'name', 'ripple', 'selected', 'toggle', 'type', 'value', 'variant']
})
@Component({
  selector: 'ssb-button',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['ariaLabel', 'disabled', 'name', 'ripple', 'selected', 'toggle', 'type', 'value', 'variant'],
  outputs: ['buttonClick', 'toggleChange'],
  standalone: false
})
export class SsbButton {
  protected el: HTMLSsbButtonElement;
  @Output() buttonClick = new EventEmitter<SsbButtonCustomEvent<string>>();
  @Output() toggleChange = new EventEmitter<SsbButtonCustomEvent<boolean>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { SsbButtonCustomEvent } from '@stencil-storybook-boilerplate/core';

export declare interface SsbButton extends Components.SsbButton {

  buttonClick: EventEmitter<SsbButtonCustomEvent<string>>;

  toggleChange: EventEmitter<SsbButtonCustomEvent<boolean>>;
}


@ProxyCmp({
  inputs: ['variant']
})
@Component({
  selector: 'ssb-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['variant'],
  standalone: false
})
export class SsbCard {
  protected el: HTMLSsbCardElement;
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


export declare interface SsbCard extends Components.SsbCard {}


@ProxyCmp({
  inputs: ['disabled', 'fieldId', 'invalid', 'name', 'placeholder', 'readonly', 'required', 'supportingText', 'type', 'value'],
  methods: ['getValue', 'setValue']
})
@Component({
  selector: 'ssb-input',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['disabled', 'fieldId', 'invalid', 'name', 'placeholder', 'readonly', 'required', 'supportingText', 'type', 'value'],
  outputs: ['valueChange'],
  standalone: false
})
export class SsbInput {
  protected el: HTMLSsbInputElement;
  @Output() valueChange = new EventEmitter<SsbInputCustomEvent<string>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { SsbInputCustomEvent } from '@stencil-storybook-boilerplate/core';

export declare interface SsbInput extends Components.SsbInput {

  valueChange: EventEmitter<SsbInputCustomEvent<string>>;
}


@ProxyCmp({
  inputs: ['htmlFor', 'required']
})
@Component({
  selector: 'ssb-label',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['htmlFor', 'required'],
  standalone: false
})
export class SsbLabel {
  protected el: HTMLSsbLabelElement;
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


export declare interface SsbLabel extends Components.SsbLabel {}


@ProxyCmp({
  inputs: ['disabled']
})
@Component({
  selector: 'ssb-ripple',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['disabled'],
  standalone: false
})
export class SsbRipple {
  protected el: HTMLSsbRippleElement;
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


export declare interface SsbRipple extends Components.SsbRipple {}


