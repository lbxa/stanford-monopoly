import {forwardRef} from 'react';
import {cva} from 'class-variance-authority';
import {Slot} from 'radix-ui';
import {buttonStyles, type ButtonProps} from '../../../app/Controls';
import {Tooltip, TooltipContent, TooltipTrigger} from './tooltip';
import {cn} from '@/lib/utils';

const buttonVariants = cva('ui-button', {
  variants:buttonStyles,
  defaultVariants:{variant:'default',size:'default'},
});

// React 18 needs a forwarded ref when a Radix trigger uses asChild.
export const Button = forwardRef<HTMLButtonElement, ButtonProps & {asChild?:boolean}>(
  function Button({className,variant='default',size='default',asChild=false,title,...props},ref) {
    const Comp = asChild ? Slot.Root : 'button';
    const button = <Comp ref={ref} type="button" data-slot="button" data-variant={variant} data-size={size}
      className={cn(buttonVariants({variant,size}),className)} {...props} />;
    const hint = title ?? (size !== 'default' && props['aria-label']);
    // Keep the trigger mounted when a run disables Settings so focus can move to Cancel.
    if (!hint) return button;
    return <Tooltip>
      <TooltipTrigger asChild>{button}</TooltipTrigger>
      {!props.disabled && <TooltipContent>{hint}</TooltipContent>}
    </Tooltip>;
  }
);
