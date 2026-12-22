import type {ComponentProps} from 'react';
import {Toggle as TogglePrimitive, ToggleGroup as ToggleGroupPrimitive} from 'radix-ui';
import {cn} from '@/lib/utils';
import {Tooltip, TooltipContent, TooltipTrigger} from './tooltip';

export function Toggle({title,className,...props}: ComponentProps<typeof TogglePrimitive.Root>) {
  return <Tooltip>
    <TooltipTrigger asChild>
      <TogglePrimitive.Root data-slot="toggle" className={cn('surface',className)} {...props} />
    </TooltipTrigger>
    <TooltipContent>{title}</TooltipContent>
  </Tooltip>;
}

export function ToggleGroup({className,...props}: ComponentProps<typeof ToggleGroupPrimitive.Root>) {
  return <ToggleGroupPrimitive.Root data-slot="toggle-group" className={cn('toggle-group',className)} {...props} />;
}

export function ToggleGroupItem(props: ComponentProps<typeof ToggleGroupPrimitive.Item>) {
  return <ToggleGroupPrimitive.Item data-slot="toggle-group-item" {...props} />;
}
