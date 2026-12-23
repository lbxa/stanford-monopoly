import type {ComponentProps} from 'react';
import {AlertDialog as AlertDialogPrimitive} from 'radix-ui';
import {Button} from './button';

export const AlertDialog = AlertDialogPrimitive.Root;
export const AlertDialogTitle = AlertDialogPrimitive.Title;
export const AlertDialogDescription = AlertDialogPrimitive.Description;

export function AlertDialogContent({children,...props}: ComponentProps<typeof AlertDialogPrimitive.Content>) {
  return <AlertDialogPrimitive.Portal>
    <AlertDialogPrimitive.Overlay data-slot="dialog-overlay" />
    <AlertDialogPrimitive.Content data-slot="alert-dialog-content" className="campus-app ui-dialog" {...props}>
      {children}
    </AlertDialogPrimitive.Content>
  </AlertDialogPrimitive.Portal>;
}
export function AlertDialogHeader(props: ComponentProps<'div'>) {
  return <div data-slot="alert-dialog-header" className="dialog-header" {...props} />;
}
export function AlertDialogFooter(props: ComponentProps<'div'>) {
  return <div data-slot="alert-dialog-footer" className="dialog-footer" {...props} />;
}
export function AlertDialogAction(props: ComponentProps<typeof AlertDialogPrimitive.Action>) {
  return <Button asChild><AlertDialogPrimitive.Action data-slot="alert-dialog-action" {...props} /></Button>;
}
export function AlertDialogCancel(props: ComponentProps<typeof AlertDialogPrimitive.Cancel>) {
  return <Button variant="outline" asChild>
    <AlertDialogPrimitive.Cancel data-slot="alert-dialog-cancel" {...props} />
  </Button>;
}
