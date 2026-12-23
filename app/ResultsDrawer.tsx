import {useRef, type ComponentPropsWithoutRef, type ReactNode, type RefObject} from 'react';

export const drawerSnaps = ['collapsed', 'preview', 'expanded'] as const;
export type DrawerSnap = typeof drawerSnaps[number];
export type DrawerHeights = Record<DrawerSnap,number>;

export function drawerHeights(viewportHeight: number, viewingCard: boolean): DrawerHeights {
  const expanded = Math.round(viewportHeight*.8);
  const collapsed = Math.min(64,Math.round(expanded/3));
  const preview = Math.min(expanded-24,viewingCard ? Math.max(320,Math.round(viewportHeight*.43)) : Math.round(viewportHeight*.32));
  return {collapsed,preview:Math.max(collapsed+1,preview),expanded};
}

export type ResultsDrawerProps = {
  visible: boolean;
  snap: DrawerSnap;
  heights: DrawerHeights;
  onSnapChange: (snap: DrawerSnap) => void;
  header?: ReactNode;
  panel: RefObject<HTMLDivElement>;
  children: ReactNode;
};

export function DrawerGrip({snap,onSnapChange,...props}: Pick<ResultsDrawerProps,'snap'|'onSnapChange'> &
  Pick<ComponentPropsWithoutRef<'div'>,'onPointerDown'|'onPointerUp'|'onPointerCancel'>) {
  const index = drawerSnaps.indexOf(snap);
  return <div {...props} className="drawer-grip" role="slider" tabIndex={0} aria-label="Results drawer height"
    aria-orientation="vertical" aria-valuemin={0} aria-valuemax={drawerSnaps.length-1} aria-valuenow={index}
    aria-valuetext={['Collapsed','Preview','Expanded'][index]} onKeyDown={event => {
      let next = index;
      switch (event.key) {
        case 'ArrowUp': case 'ArrowRight': next = Math.min(index+1,drawerSnaps.length-1); break;
        case 'ArrowDown': case 'ArrowLeft': next = Math.max(index-1,0); break;
        case 'Home': next = 0; break;
        case 'End': next = drawerSnaps.length-1; break;
        default: return;
      }
      event.preventDefault();
      onSnapChange(drawerSnaps[next]);
    }}><span /></div>;
}

export function DrawerHeader({handle,children}: {handle:ReactNode; children?:ReactNode}) {
  return <header className="drawer-header" data-slot="drawer-header">
    {handle}
    {children && <div className="drawer-heading">{children}</div>}
  </header>;
}

// The course upload uses only React. The standalone site supplies shadcn's drawer.
export function NativeResultsDrawer({visible,snap,heights,onSnapChange,header,panel,children}: ResultsDrawerProps) {
  const start = useRef<number|null>(null);
  return <section className="results-drawer native-drawer" aria-label="Strategy and square cards" data-snap={snap}
    hidden={!visible} style={{height:heights[snap]}} onKeyDown={event => {
      if (event.key === 'Escape') onSnapChange(drawerSnaps[0]);
    }}>
    <DrawerHeader handle={
      <DrawerGrip snap={snap} onSnapChange={onSnapChange} onPointerDown={event => {
        start.current = event.clientY;
        event.currentTarget.setPointerCapture(event.pointerId);
      }} onPointerUp={event => {
        if (start.current === null) return;
        const delta = event.clientY - start.current;
        const index = drawerSnaps.indexOf(snap) + (delta < -24 ? 1 : delta > 24 ? -1 : 0);
        onSnapChange(drawerSnaps[Math.max(0,Math.min(drawerSnaps.length-1,index))]);
        start.current = null;
      }} onPointerCancel={() => {start.current = null;}} />
    }>{header}</DrawerHeader>
    <div className="result-pane" ref={panel} hidden={snap === drawerSnaps[0]}>{children}</div>
  </section>;
}
