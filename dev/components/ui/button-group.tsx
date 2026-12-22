import type {ComponentProps} from 'react';
import {Separator as SeparatorPrimitive} from 'radix-ui';

export function ButtonGroup(props: ComponentProps<'div'>) {
  return <div role="group" data-slot="button-group" {...props} />;
}

export function ButtonGroupSeparator() {
  return <SeparatorPrimitive.Root data-slot="button-group-separator" orientation="vertical" decorative />;
}
