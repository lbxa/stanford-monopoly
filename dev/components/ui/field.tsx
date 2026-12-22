import type {ComponentProps} from 'react';
import {Label, RadioGroup as RadioGroupPrimitive} from 'radix-ui';
import {Icon} from '../../../app/icons';

export function FieldSet(props: ComponentProps<'fieldset'>) {
  return <fieldset data-slot="field-set" {...props} />;
}
export function FieldLegend(props: ComponentProps<'legend'>) {
  return <legend data-slot="field-legend" {...props} />;
}
export function FieldGroup(props: ComponentProps<'div'>) {
  return <div data-slot="field-group" {...props} />;
}
export function Field({orientation='vertical',...props}: ComponentProps<'div'> & {orientation?:'vertical'|'horizontal'}) {
  return <div role="group" data-slot="field" data-orientation={orientation} {...props} />;
}
export function FieldLabel(props: ComponentProps<typeof Label.Root>) {
  return <Label.Root data-slot="field-label" {...props} />;
}
export function FieldDescription(props: ComponentProps<'p'>) {
  return <p data-slot="field-description" {...props} />;
}
export function FieldError(props: ComponentProps<'p'>) {
  return <p role="alert" data-slot="field-error" {...props} />;
}
export function Input(props: ComponentProps<'input'>) {
  return <input data-slot="input" {...props} />;
}

export function RadioGroup(props: ComponentProps<typeof RadioGroupPrimitive.Root>) {
  return <RadioGroupPrimitive.Root data-slot="radio-group" {...props} />;
}
export function RadioGroupItem(props: ComponentProps<typeof RadioGroupPrimitive.Item>) {
  return <RadioGroupPrimitive.Item data-slot="radio-group-item" {...props}>
    <RadioGroupPrimitive.Indicator data-slot="radio-group-indicator"><Icon name="circle" /></RadioGroupPrimitive.Indicator>
  </RadioGroupPrimitive.Item>;
}
