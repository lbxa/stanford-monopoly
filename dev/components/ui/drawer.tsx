import {useEffect, useMemo, useRef, useState, type CSSProperties} from 'react';
import {Drawer as DrawerPrimitive} from '@base-ui/react/drawer';
import {DrawerGrip, DrawerHeader, drawerSnaps, type ResultsDrawerProps} from '../../../app/ResultsDrawer';
import type {DialogProps} from '../../../app/Controls';
import {Icon} from '../../../app/icons';
import {Button} from './button';

// shadcn/ui's Base UI drawer supports a persistent, non-modal surface.
export function ResultsDrawer({visible,snap,heights,onSnapChange,header,panel,children}: ResultsDrawerProps) {
  const snapPoints = useMemo(() => drawerSnaps.map(stop => heights[stop]),[heights]);
  return <DrawerPrimitive.Root open={visible} modal={false} swipeDirection="down" disablePointerDismissal snapToSequentialPoints
    onOpenChange={(open,event) => {
      if (!open) {
        event.cancel();
        onSnapChange(drawerSnaps[0]);
      }
    }} snapPoints={snapPoints} snapPoint={heights[snap]} onSnapPointChange={(point,event) => {
      if (point === null) {
        event.cancel();
        onSnapChange(drawerSnaps[0]);
        return;
      }
      const next = drawerSnaps.find(stop => heights[stop] === point);
      if (next !== undefined) onSnapChange(next);
    }}>
    <DrawerPrimitive.Portal keepMounted>
      <DrawerPrimitive.Viewport className="drawer-viewport" data-slot="drawer-viewport">
        <DrawerPrimitive.Popup className="campus-app results-drawer ui-results-drawer" data-slot="drawer-content"
          initialFocus={false} finalFocus={false} data-snap={snap}
          style={{height:heights.expanded,'--drawer-popup-height':`${heights.expanded}px`,'--drawer-preview-height':`${heights.preview}px`} as CSSProperties}>
          <DrawerPrimitive.Title className="sr-only">Strategy and square cards</DrawerPrimitive.Title>
          <div className="drawer-visible" style={{height:heights[snap]}}>
            <DrawerHeader handle={<DrawerGrip snap={snap} onSnapChange={onSnapChange} />}>{header}</DrawerHeader>
            <DrawerPrimitive.Content render={<div className="result-pane" ref={panel}
              hidden={snap === drawerSnaps[0]} data-base-ui-swipe-ignore>{children}</div>} />
          </div>
        </DrawerPrimitive.Popup>
      </DrawerPrimitive.Viewport>
    </DrawerPrimitive.Portal>
  </DrawerPrimitive.Root>;
}

export function NestedDetailsDrawer({title,children,onClose}: Pick<DialogProps,'title'|'children'|'onClose'>) {
  const [open,setOpen] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  // Let the primitive enter from its closed state, including on first mount.
  useEffect(() => setOpen(true),[]);
  return <DrawerPrimitive.Root open={open} swipeDirection="down" onOpenChange={setOpen} onOpenChangeComplete={next => {
    if (!next) onClose();
  }}>
    <DrawerPrimitive.Portal>
      <DrawerPrimitive.Backdrop forceRender className="nested-detail-backdrop" />
      <DrawerPrimitive.Viewport className="drawer-viewport">
        <DrawerPrimitive.Popup className="campus-app nested-detail-drawer" initialFocus={heading} finalFocus={false}>
          <div className="nested-detail-header">
            <div className="drawer-grip" aria-hidden="true"><span /></div>
            <header>
              <DrawerPrimitive.Title ref={heading} tabIndex={-1}>{title}</DrawerPrimitive.Title>
              <DrawerPrimitive.Close render={<Button variant="ghost" size="icon" aria-label="Close" />}>
                <Icon name="cancel-01" />
              </DrawerPrimitive.Close>
            </header>
          </div>
          <DrawerPrimitive.Content className="dialog-scroll nested-detail-body" data-base-ui-swipe-ignore>
            <div className="dialog-body">{children}</div>
          </DrawerPrimitive.Content>
        </DrawerPrimitive.Popup>
      </DrawerPrimitive.Viewport>
    </DrawerPrimitive.Portal>
  </DrawerPrimitive.Root>;
}
