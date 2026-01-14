import { Component, computed, input } from '@angular/core';
import { FieldState } from '@angular/forms/signals';

@Component({
  selector: 'app-form-errors',
  imports: [],
  template: `
    @if(shouldShowError()){
      @for(error of control().errors() ; track error.kind){
        <small class="text-sm text-red-600 mt-1 block">
          {{error.message}}
        </small>
      }
    }
  `,
  styles: ``,
})
export class FormErrors {
  readonly control = input.required<FieldState<unknown>>();

  protected readonly shouldShowError = computed(() => {
    const field = this.control();
    return !field.valid() && field.touched()
  })
}
