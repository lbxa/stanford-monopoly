import type {ComponentProps} from 'react';
import {Select as SelectPrimitive} from 'radix-ui';
import {Icon} from '../../../app/icons';

export const Select = SelectPrimitive.Root;
export const SelectGroup = SelectPrimitive.Group;
export const SelectValue = SelectPrimitive.Value;

export function SelectTrigger({children,...props}: ComponentProps<typeof SelectPrimitive.Trigger>) {
  return <SelectPrimitive.Trigger data-slot="select-trigger" {...props}>
    {children}
    <SelectPrimitive.Icon data-slot="select-icon">
      <Icon name="arrow-down-01" />
      <Icon name="arrow-up-01" />
    </SelectPrimitive.Icon>
  </SelectPrimitive.Trigger>;
}

export function SelectContent({children,position='popper',align='start',...props}: ComponentProps<typeof SelectPrimitive.Content>) {
  return <SelectPrimitive.Portal>
    <SelectPrimitive.Content data-slot="select-content" position={position} align={align} {...props}>
      <SelectPrimitive.ScrollUpButton data-slot="select-scroll"><Icon name="arrow-up-01" /></SelectPrimitive.ScrollUpButton>
      <SelectPrimitive.Viewport data-position={position}>{children}</SelectPrimitive.Viewport>
      <SelectPrimitive.ScrollDownButton data-slot="select-scroll"><Icon name="arrow-down-01" /></SelectPrimitive.ScrollDownButton>
    </SelectPrimitive.Content>
  </SelectPrimitive.Portal>;
}

export function SelectItem({children,...props}: ComponentProps<typeof SelectPrimitive.Item>) {
  return <SelectPrimitive.Item data-slot="select-item" {...props}>
    <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
    <SelectPrimitive.ItemIndicator><Icon name="tick-02" /></SelectPrimitive.ItemIndicator>
  </SelectPrimitive.Item>;
}
