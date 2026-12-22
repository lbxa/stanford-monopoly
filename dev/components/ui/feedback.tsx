import type {ComponentProps} from 'react';
import {Icon} from '../../../app/icons';
import {Progress as ProgressPrimitive} from 'radix-ui';

export function Spinner(props: ComponentProps<'svg'>) {
  return <Icon {...props} name="loading-03" data-slot="spinner" />;
}

export function Progress({value,...props}: ComponentProps<typeof ProgressPrimitive.Root>) {
  return <ProgressPrimitive.Root data-slot="progress" aria-label="Simulation progress" value={value} {...props}>
    <ProgressPrimitive.Indicator data-slot="progress-indicator"
      style={{transform:'translateX(' + ((value ?? 0) - 100) + '%)'}} />
  </ProgressPrimitive.Root>;
}

export function Skeleton(props: ComponentProps<'div'>) {
  return <div data-slot="skeleton" {...props} />;
}

export function Badge(props: ComponentProps<'span'>) {
  return <span data-slot="badge" data-variant="secondary" {...props} />;
}
