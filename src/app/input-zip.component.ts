import { Component, forwardRef, model } from '@angular/core';
import { ControlValueAccessor, FormsModule, NG_VALUE_ACCESSOR } from '@angular/forms';
import { NgxMaskDirective } from 'ngx-mask';

@Component({
    selector: 'input-zip',
    template: `value: {{value()}}
        <input type="text" mask="00000"
               [(ngModel)]="value" (ngModelChange)="onChange($event)">`,
    providers: [{
        provide: NG_VALUE_ACCESSOR,
        multi: true,
        useExisting: forwardRef(() => InputZipComponent),
    }],
    imports: [FormsModule, NgxMaskDirective],
})
export class InputZipComponent implements ControlValueAccessor {
    value = model<string>();

    writeValue(obj: string): void {
        this.value.set(obj);
    }

    onChange: any;
    onTouched: any;
    disabled = false;
    registerOnChange(fn: any): void {
        this.onChange = fn;
    }

    registerOnTouched(fn: any): void {
        this.onTouched = fn;
    }

    setDisabledState(isDisabled: boolean): void {
        this.disabled = isDisabled;
    }
}
