/* tslint:disable */
/* auto-generated angular directive proxies */
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, ElementRef, EventEmitter, Output, NgZone } from '@angular/core';

import { ProxyCmp } from './angular-component-lib/utils';

import { Components } from '@xavier/core';


@ProxyCmp({
  inputs: ['ariaLabel', 'dot', 'max', 'value', 'variant']
})
@Component({
  selector: 'xa-badge',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['ariaLabel', 'dot', 'max', 'value', 'variant'],
  standalone: false
})
export class XaBadge {
  protected el: HTMLXaBadgeElement;
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


export declare interface XaBadge extends Components.XaBadge {}


@ProxyCmp({
  inputs: ['ariaLabel', 'disabled', 'name', 'ripple', 'selected', 'toggle', 'type', 'value', 'variant']
})
@Component({
  selector: 'xa-button',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['ariaLabel', 'disabled', 'name', 'ripple', 'selected', 'toggle', 'type', 'value', 'variant'],
  outputs: ['buttonClick', 'toggleChange'],
  standalone: false
})
export class XaButton {
  protected el: HTMLXaButtonElement;
  @Output() buttonClick = new EventEmitter<XaButtonCustomEvent<string>>();
  @Output() toggleChange = new EventEmitter<XaButtonCustomEvent<boolean>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { XaButtonCustomEvent } from '@xavier/core';

export declare interface XaButton extends Components.XaButton {

  buttonClick: EventEmitter<XaButtonCustomEvent<string>>;
  /**
   * Emitted with the selected state requested by the user.
   */
  toggleChange: EventEmitter<XaButtonCustomEvent<boolean>>;
}


@ProxyCmp({
  inputs: ['variant']
})
@Component({
  selector: 'xa-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['variant'],
  standalone: false
})
export class XaCard {
  protected el: HTMLXaCardElement;
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


export declare interface XaCard extends Components.XaCard {}


@ProxyCmp({
  inputs: ['variant']
})
@Component({
  selector: 'xa-chip',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['variant'],
  standalone: false
})
export class XaChip {
  protected el: HTMLXaChipElement;
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


export declare interface XaChip extends Components.XaChip {}


@ProxyCmp({
  inputs: ['ariaLabel', 'dismissible', 'open', 'variant']
})
@Component({
  selector: 'xa-dialog',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['ariaLabel', 'dismissible', 'open', 'variant'],
  outputs: ['dialogClose'],
  standalone: false
})
export class XaDialog {
  protected el: HTMLXaDialogElement;
  @Output() dialogClose = new EventEmitter<XaDialogCustomEvent<void>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { XaDialogCustomEvent } from '@xavier/core';

export declare interface XaDialog extends Components.XaDialog {
  /**
   * Emitted when the user requests dismissal; the owner should set open to false.
   */
  dialogClose: EventEmitter<XaDialogCustomEvent<void>>;
}


@ProxyCmp({
  inputs: ['ariaLabel', 'disabled', 'ripple', 'type', 'variant']
})
@Component({
  selector: 'xa-icon-button',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: [{ name: 'ariaLabel', required: true }, 'disabled', 'ripple', 'type', 'variant'],
  outputs: ['buttonClick'],
  standalone: false
})
export class XaIconButton {
  protected el: HTMLXaIconButtonElement;
  @Output() buttonClick = new EventEmitter<XaIconButtonCustomEvent<void>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { XaIconButtonCustomEvent } from '@xavier/core';

export declare interface XaIconButton extends Components.XaIconButton {

  buttonClick: EventEmitter<XaIconButtonCustomEvent<void>>;
}


@ProxyCmp({
  inputs: ['disabled', 'fieldId', 'invalid', 'name', 'placeholder', 'readonly', 'required', 'supportingText', 'type', 'value'],
  methods: ['getValue']
})
@Component({
  selector: 'xa-input',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['disabled', 'fieldId', 'invalid', 'name', 'placeholder', 'readonly', 'required', 'supportingText', 'type', 'value'],
  outputs: ['valueChange'],
  standalone: false
})
export class XaInput {
  protected el: HTMLXaInputElement;
  @Output() valueChange = new EventEmitter<XaInputCustomEvent<string>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { XaInputCustomEvent } from '@xavier/core';

export declare interface XaInput extends Components.XaInput {
  /**
   * Emitted with the value requested by user input.
   */
  valueChange: EventEmitter<XaInputCustomEvent<string>>;
}


@ProxyCmp({
  inputs: ['htmlFor', 'required']
})
@Component({
  selector: 'xa-label',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['htmlFor', 'required'],
  standalone: false
})
export class XaLabel {
  protected el: HTMLXaLabelElement;
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


export declare interface XaLabel extends Components.XaLabel {}


@ProxyCmp({
  inputs: ['disabled']
})
@Component({
  selector: 'xa-ripple',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['disabled'],
  standalone: false
})
export class XaRipple {
  protected el: HTMLXaRippleElement;
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


export declare interface XaRipple extends Components.XaRipple {}


