import {cloneElement, createContext, useEffect, useId, useRef, useState, type ComponentPropsWithoutRef, type ReactElement, type ReactNode} from 'react';
import {Icon} from './icons';
import {MAX_PLAYERS, type Rules} from './simulation';
import {number} from './analysis';
import {NativeResultsDrawer} from './ResultsDrawer';

// The uploaded app only has React. The local preview supplies the shadcn controls.
export const buttonStyles = {
  variant: {default:'primary', outline:'outline', ghost:'plain', secondary:'surface', plot:'plot'},
  size: {default:'', icon:'icon-button', 'icon-sm':'icon-button compact'},
};
export type ButtonProps = ComponentPropsWithoutRef<'button'> & {
  variant?: keyof typeof buttonStyles.variant;
  size?: keyof typeof buttonStyles.size;
};
function Button({variant='default',size='default',className,...props}: ButtonProps): ReactNode {
  return <button type="button" {...props}
    className={[buttonStyles.variant[variant],buttonStyles.size[size],className].filter(Boolean).join(' ')} />;
}

export type ToggleProps = {pressed:boolean; onPressedChange:(on:boolean)=>void; title:string; children:ReactNode};
function Toggle({pressed,onPressedChange,title,children}: ToggleProps) {
  return <Button variant="secondary" aria-pressed={pressed} title={title}
    onClick={() => onPressedChange(!pressed)}>{children}</Button>;
}

export type Choices<T> = {
  label: string; options: {value:T; label:string; icon?:ReactNode}[]; value: T; onChange: (v:T) => void;
};

// A native radio group gives each segmented control one tab stop and arrow navigation.
function ToggleGroup<T extends string>({label, options, value, onChange}: Choices<T>) {
  return <div className="toggle-group" role="radiogroup" aria-label={label}>
    {options.map(option => <label key={option.value}>
      <input type="radio" name={label} checked={option.value === value} onChange={() => onChange(option.value)} />
      {option.icon}{option.label}
    </label>)}
  </div>;
}

export const countOptions = {
  games: [100,1000,10000,100000,1000000,2000000].map(count => ({
    value:String(count), label:(count >= 1000000 ? count/1000000 + 'M' : count === 100000 ? '100K' : number(count)) + ' games',
  })),
  players: Array.from({length:MAX_PLAYERS}, (_,i) => ({
    value:String(i+1), label:i === 0 ? '1 player' : `${i+1} players`,
  })),
};
export type CountProps = {kind:keyof typeof countOptions; value:number; disabled:boolean; onChange:(count:number)=>void};
function CountSelect({kind,value,disabled,onChange}: CountProps) {
  return <label className="game-count" data-count={kind}>
    <select aria-label={`Number of ${kind}`} disabled={disabled} value={value}
      onChange={event => onChange(Number(event.target.value))}>
      {countOptions[kind].map(({value,label}) => <option key={value} value={value}>{label}</option>)}
    </select>
    <Icon name="arrow-down-01" />
  </label>;
}

export type DialogProps = {
  title: string; onClose: () => void; children: ReactNode;
  drawer?: boolean;
  confirm?: {label:string; action:()=>void};
};
function Dialog({title, onClose, children, confirm, drawer}: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const titleId = useId();
  const dragStart = useRef<number|null>(null);
  const closeTimer = useRef<number>();
  const [closing,setClosing] = useState(false);
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    if (!confirm) heading.current?.focus({preventScroll:true});
    const parent = drawer ? dialog.closest<HTMLElement>('.native-drawer') : null;
    const measure = () => {
      if (parent) parent.style.setProperty('--drawer-stack-offset',`${parent.offsetHeight-dialog.offsetHeight}px`);
    };
    const observer = parent ? new ResizeObserver(measure) : null;
    if (parent) {
      measure();
      observer?.observe(parent);
      observer?.observe(dialog);
    }
    return () => {
      window.clearTimeout(closeTimer.current);
      observer?.disconnect();
      dialog.close();
      parent?.style.removeProperty('--drawer-stack-offset');
      parent?.style.removeProperty('--drawer-stack-progress');
    };
  }, [drawer]);
  function dismiss() {
    if (closeTimer.current !== undefined) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return onClose();
    setClosing(true);
    closeTimer.current = window.setTimeout(onClose,drawer ? 360 : 200);
  }
  function endDrag(dismissed: boolean) {
    const dialog = ref.current!;
    dragStart.current = null;
    delete dialog.dataset.dragging;
    if (!dismissed) dialog.style.removeProperty('--drawer-drag-y');
    dialog.closest<HTMLElement>('.native-drawer')?.style.removeProperty('--drawer-stack-progress');
    if (dismissed) dismiss();
  }
  const header = <header className="dialog-header"><h2 id={titleId} ref={heading} tabIndex={-1}>{title}</h2>
    {!confirm && <Button variant="ghost" size="icon" aria-label="Close" onClick={dismiss}><Icon name="cancel-01" /></Button>}
  </header>;
  return <dialog aria-labelledby={titleId} role={confirm ? 'alertdialog' : 'dialog'} ref={ref}
    onCancel={event => {event.preventDefault(); dismiss();}} data-closing={closing || undefined}
    className={drawer ? 'nested-detail-drawer' : undefined}
    onKeyDown={drawer ? event => {if (event.key === 'Escape') event.stopPropagation();} : undefined}
    onClick={event => {
      if (confirm || event.target !== ref.current) return;
      const bounds = event.currentTarget.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dismiss();
    }}>
    {drawer && <div className="nested-detail-header">
      <div className="drawer-grip" aria-hidden="true" onPointerDown={event => {
        if (closing || event.button !== 0) return;
        dragStart.current = event.clientY;
        event.currentTarget.setPointerCapture(event.pointerId);
        ref.current!.dataset.dragging = '';
      }} onPointerMove={event => {
        if (dragStart.current === null) return;
        const dialog = ref.current!;
        const distance = Math.max(0,event.clientY-dragStart.current);
        dialog.style.setProperty('--drawer-drag-y',`${distance}px`);
        dialog.closest<HTMLElement>('.native-drawer')?.style.setProperty('--drawer-stack-progress',String(Math.max(0,1-distance/dialog.offsetHeight)));
      }} onPointerUp={event => {
        if (dragStart.current !== null) endDrag(event.clientY-dragStart.current > 64);
      }} onPointerCancel={() => endDrag(false)}><span /></div>
      {header}
    </div>}
    {!drawer && header}
    <div className={drawer ? 'dialog-scroll nested-detail-body' : 'dialog-scroll'}><div className="dialog-body">{children}</div></div>
    {confirm && <div className="dialog-footer">
      <Button variant="outline" onClick={dismiss}>Cancel</Button>
      <Button onClick={confirm.action}>{confirm.label}</Button>
    </div>}
  </dialog>;
}

export const ruleNames = {campus:'Classic movement', quick:'Quick release', dice:'Dice only'};
export const ruleOptions = [
  {key:'campus', detail:'Cards, doubles and up to three rolls in Study Hall.'},
  {key:'quick', detail:'Leave Study Hall on the next roll.'},
  {key:'dice', detail:'Ignore cards, doubles streaks and detours.'},
] as const;
export const seedHelp = 'Reuse a seed to repeat a run. The main Run button uses a new seed each time.';
export type SettingsProps = {rules:Rules; seed:number; onRuleChange:()=>void};
function SettingsFields({rules,seed,onRuleChange}: SettingsProps) {
  return <>
    <fieldset>
      <legend>Movement rules</legend>
      {ruleOptions.map(({key,detail}) => <label key={key}>
        <input type="radio" name="rules" value={key} defaultChecked={key === rules} onChange={onRuleChange} />
        <span><b>{ruleNames[key]}</b><small>{detail}</small></span>
      </label>)}
    </fieldset>
    <label className="seed">Random seed
      <input type="number" name="seed" min="0" max="99999999" required defaultValue={seed} />
    </label>
    <p>{seedHelp}</p>
  </>;
}

export type MoreProps = {open:boolean; onChange:(open:boolean)=>void; label:string; children:ReactNode};
function More({open,onChange,label,children}: MoreProps) {
  return <>
    {open && children}
    <Button variant="ghost" className="more" onClick={() => onChange(!open)} aria-expanded={open}>
      {label}<Icon name={open ? 'arrow-up-01' : 'arrow-down-01'} data-icon="inline-end" />
    </Button>
  </>;
}

function Progress({value}: {value:number}) {
  return <progress value={value} max={100} aria-label="Simulation progress" />;
}
function Badge({children}: {children:ReactNode}) {
  return <span data-slot="badge">{children}</span>;
}

export type TooltipProps = {text:string; children:ReactElement<{title?:string}>};
function NativeTooltip({text,children}: TooltipProps) {
  return cloneElement(children,{title:text});
}

export const Controls = createContext({
  Button, Toggle, ToggleGroup, Dialog, SettingsFields, CountSelect, More, Progress, Badge, Tooltip:NativeTooltip,
  ResultsDrawer:NativeResultsDrawer,
  runningIcon:<Icon name="cancel-01" data-icon="inline-start" />,
});

