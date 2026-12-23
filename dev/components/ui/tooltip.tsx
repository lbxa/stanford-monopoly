import type {ComponentProps} from 'react';
import {Tooltip as TooltipPrimitive} from 'radix-ui';
import type {TooltipProps} from '../../../app/Controls';

export const TooltipProvider = TooltipPrimitive.Provider;
export const Tooltip = TooltipPrimitive.Root;
export const TooltipTrigger = TooltipPrimitive.Trigger;

export function TooltipContent({children,sideOffset=6,...props}: ComponentProps<typeof TooltipPrimitive.Content>) {
  return <TooltipPrimitive.Portal>
    <TooltipPrimitive.Content data-slot="tooltip-content" sideOffset={sideOffset} collisionPadding={12} {...props}>
      {children}
      <TooltipPrimitive.Arrow />
    </TooltipPrimitive.Content>
  </TooltipPrimitive.Portal>;
}

export function TextTooltip({text,children}: TooltipProps) {
  return <Tooltip>
    <TooltipTrigger asChild>{children}</TooltipTrigger>
    <TooltipContent onEscapeKeyDown={event => event.stopPropagation()}>{text}</TooltipContent>
  </Tooltip>;
}
