import {useRef, type ComponentProps} from 'react';
import {Dialog as DialogPrimitive} from 'radix-ui';
import {Icon} from '../../../app/icons';
import {Button} from './button';

export const Dialog = DialogPrimitive.Root;
export const DialogTitle = DialogPrimitive.Title;

export function DialogContent({title,children,...props}: ComponentProps<typeof DialogPrimitive.Content> & {title:string}) {
  const content = useRef<HTMLDivElement>(null);
  return <DialogPrimitive.Portal>
    <DialogPrimitive.Overlay data-slot="dialog-overlay" />
    <DialogPrimitive.Content data-slot="dialog-content" ref={content} className="campus-app ui-dialog"
      onOpenAutoFocus={event => {
        event.preventDefault();
        content.current?.querySelector('h2')?.focus({preventScroll:true});
      }} {...props}>
      <DialogHeader>
        <DialogTitle tabIndex={-1}>{title}</DialogTitle>
        <DialogPrimitive.Close asChild>
          <Button variant="ghost" size="icon" aria-label="Close">
            <Icon name="cancel-01" data-icon="inline-start" />
          </Button>
        </DialogPrimitive.Close>
      </DialogHeader>
      <div className="dialog-scroll"><div className="dialog-body">
        {children}
      </div></div>
    </DialogPrimitive.Content>
  </DialogPrimitive.Portal>;
}

export function DialogHeader(props: ComponentProps<'header'>) {
  return <header data-slot="dialog-header" className="dialog-header" {...props} />;
}
