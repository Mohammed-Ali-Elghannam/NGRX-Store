import { Component, computed, input } from '@angular/core';
import { readonly } from '@angular/forms/signals';


type ButtonVairant = 'primary' | 'destructive' | 'secondary' | 'ghost' | 'link' | 'icon' ;
type ButtonSize = 'sm' | 'md' | 'lg';

const variantClasses : Record<ButtonVairant , string> = { 
  primary: 'bg-indigo-900 text-white hover:bg-indigo-700 focus:ring-indigo-500',
  //primary: 'bg-slate-900 text-white hover:bg-slate-700 focus:ring-slate-900',
  destructive: 'bg-red-600 text-white hover:bg-red-900 focus:ring-red-600',
  secondary : 'bg-slate-100 text-slate-900 hover:bg-slate-200 focus:ring-slate-500',
  ghost: 'bg-transparent text-slate-900 hover:bg-slate-100 focus:ring-slate-500',
  link: 'bg-transparent text-slate-900 underline-offset-3 hover:underline focus:ring-slate-500',
  icon: 'bg-transparent text-slate-900 hover:bg-slate-100 focus:ring-slate-500'
}; 

const sizeClasses: Record<ButtonSize,string> = {
  sm: 'h-8 px-3 !text-sm',
  md: 'h-10 px-4 !text-base',
  lg: 'h-12 px-6 !text-lg'
};

const iconSizeClasses: Record<ButtonSize,string> = {
  sm: '!size-8',
  md: '!size-10',
  lg: '!size-12'
};


@Component({
  selector: 'button[appButton] , a[appButton]',
  imports: [],
  template: `
    <ng-content/>
  `,
  host:{
    '[class]': 'hostClasses()',
    '[attr.disabled]':'disabled() || null ',
    '[attr.aria-disabled]':'disabled() || null '
  },
  styles: ``,
})
export class Button {

  readonly variant = input<ButtonVairant>('primary');
  readonly size = input<ButtonSize>('md');
  readonly disabled = input<boolean | undefined>(false);

  protected readonly hostClasses = computed( () => {
    const baseClasses = 'inline-flex cursor-pointer items-center justify-center rounded-md text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-white dark:ring-offset-slate-900';
    const variantClass = variantClasses[this.variant()];
    const sizeClass = this.variant() === 'icon' ? iconSizeClasses[this.size()] : sizeClasses[this.size()];
    return `${baseClasses} ${variantClass} ${sizeClass}`;
  })
}

 