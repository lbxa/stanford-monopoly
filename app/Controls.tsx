import {createContext, useEffect, useRef, type ComponentPropsWithoutRef, type ReactNode} from 'react';
import {Icon} from './icons';
import {MAX_PLAYERS, type Rules} from './simulation';
import {number} from './analysis';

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
  confirm?: {label:string; action:()=>void};
};
function Dialog({title, onClose, children, confirm}: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return <dialog aria-labelledby="dialog-title" role={confirm ? 'alertdialog' : 'dialog'} ref={ref} onCancel={onClose}
    onClick={event => { if (event.target === ref.current) onClose(); }}>
    <div className="dialog-body">
      <header><h2 id="dialog-title">{title}</h2>
        <Button variant="ghost" size="icon" aria-label="Close" onClick={onClose}><Icon name="cancel-01" /></Button>
      </header>
      {children}
      {confirm && <>
        <Button variant="outline" onClick={onClose}>Cancel</Button>
        <Button onClick={confirm.action}>{confirm.label}</Button>
      </>}
    </div>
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

export const Controls = createContext({
  Button, Toggle, ToggleGroup, Dialog, SettingsFields, CountSelect, More, Progress, Badge,
  runningIcon:<Icon name="cancel-01" data-icon="inline-start" />,
});

