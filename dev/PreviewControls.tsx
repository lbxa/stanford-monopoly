import {useState, type ReactNode} from 'react';
import {Icon} from '../app/icons';
import {
  Controls, countOptions, ruleNames, ruleOptions, seedHelp, type Choices, type DialogProps,
  type CountProps, type MoreProps, type SettingsProps,
} from '../app/Controls';
import {Button} from '@/components/ui/button';
import {TooltipProvider, TextTooltip} from '@/components/ui/tooltip';
import {Toggle, ToggleGroup, ToggleGroupItem} from '@/components/ui/toggle';
import {Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue} from '@/components/ui/select';
import {Dialog, DialogContent} from '@/components/ui/dialog';
import {NestedDetailsDrawer, ResultsDrawer} from '@/components/ui/drawer';
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription,
  AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import {
  Field, FieldDescription, FieldError, FieldGroup, FieldLabel, FieldLegend, FieldSet, Input, RadioGroup, RadioGroupItem,
} from '@/components/ui/field';
import {Collapsible, CollapsibleContent, CollapsibleTrigger} from '@/components/ui/collapsible';
import {Badge, Progress, Spinner} from '@/components/ui/feedback';
import './ui.css';

function CountSelect({kind,value,disabled,onChange}: CountProps) {
  return <Select value={String(value)} disabled={disabled} onValueChange={value => onChange(Number(value))}>
    <SelectTrigger aria-label={`Number of ${kind}`} className="game-count" data-count={kind}>
      <SelectValue />
    </SelectTrigger>
    <SelectContent side="top" sideOffset={12} collisionPadding={10}>
      <SelectGroup>
        {countOptions[kind].map(({value,label}) => <SelectItem key={value} value={value}>{label}</SelectItem>)}
      </SelectGroup>
    </SelectContent>
  </Select>;
}

function Segments<T extends string>({label,value,options,onChange}: Choices<T>) {
  return <ToggleGroup type="single" aria-label={label} value={value} onValueChange={key => {
    // A view and a ranking must always be selected.
    const option = options.find(item => item.value === key);
    if (option) onChange(option.value);
  }}>
    {options.map(option => <ToggleGroupItem key={option.value} value={option.value}
      onFocus={event => {
        // Radix moves focus with arrows. Match the course radios by selecting as focus moves.
        if (option.value !== value && event.currentTarget.matches(':focus-visible')) onChange(option.value);
      }}>
      {option.icon}{option.label}
    </ToggleGroupItem>)}
  </ToggleGroup>;
}

function Modal({title,children,onClose,confirm,drawer}: DialogProps) {
  const [open,setOpen] = useState(true);
  function finishClose(event:Event) {
    event.preventDefault();
    if (!open) onClose();
  }
  if (drawer) return <NestedDetailsDrawer title={title} onClose={onClose}>{children}</NestedDetailsDrawer>;
  if (confirm) return <AlertDialog open={open} onOpenChange={setOpen}>
    <AlertDialogContent onCloseAutoFocus={finishClose}>
      <AlertDialogHeader>
        <AlertDialogTitle>{title}</AlertDialogTitle>
      </AlertDialogHeader>
      <div className="dialog-scroll"><AlertDialogDescription asChild><div className="dialog-body">{children}</div></AlertDialogDescription></div>
      <AlertDialogFooter>
        <AlertDialogCancel>Cancel</AlertDialogCancel>
        <AlertDialogAction onClick={event => {
          // Starting the run already dismisses the dialog. Skip the second close cue.
          event.preventDefault();
          confirm.action();
        }}>{confirm.label}</AlertDialogAction>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>;
  return <Dialog open={open} onOpenChange={setOpen}>
    <DialogContent title={title} aria-describedby={undefined} onCloseAutoFocus={finishClose}>
      {children}
    </DialogContent>
  </Dialog>;
}

function SettingsFields({rules,seed,onRuleChange}: SettingsProps) {
  const [invalid,setInvalid] = useState(false);
  return <FieldGroup>
    <FieldSet>
      <FieldLegend id="movement-label">Movement rules</FieldLegend>
      <RadioGroup name="rules" defaultValue={rules} onValueChange={onRuleChange} aria-labelledby="movement-label" required>
        {ruleOptions.map(({key,detail}) => <Field key={key} orientation="horizontal">
          <RadioGroupItem id={key} value={key} aria-labelledby={key+'-label'} aria-describedby={key+'-description'} />
          <FieldLabel htmlFor={key}>
            <b id={key+'-label'}>{ruleNames[key]}</b>
            <span id={key+'-description'}>{detail}</span>
          </FieldLabel>
        </Field>)}
      </RadioGroup>
    </FieldSet>
    <Field data-invalid={invalid}>
      <FieldLabel htmlFor="seed">Random seed</FieldLabel>
      <Input name="seed" id="seed" type="number" inputMode="numeric" defaultValue={seed}
        min={0} max={99999999} required aria-invalid={invalid} aria-describedby={invalid ? 'seed-error' : 'seed-help'}
        onInput={event => setInvalid(!event.currentTarget.validity.valid)}
        onInvalid={event => {
          event.preventDefault();
          setInvalid(true);
          event.currentTarget.focus();
        }} />
      {invalid ? <FieldError id="seed-error">Enter a whole number from 0 to 99,999,999.</FieldError>
        : <FieldDescription id="seed-help">{seedHelp}</FieldDescription>}
    </Field>
  </FieldGroup>;
}

function More({open,onChange,label,children}: MoreProps) {
  return <Collapsible open={open} onOpenChange={onChange}>
    <CollapsibleContent>{children}</CollapsibleContent>
    <CollapsibleTrigger asChild>
        <Button variant="ghost" className="more">{label}<Icon name={open ? 'arrow-up-01' : 'arrow-down-01'} data-icon="inline-end" /></Button>
    </CollapsibleTrigger>
  </Collapsible>;
}

const controls = {
  Button, Toggle, ToggleGroup:Segments, CountSelect, Dialog:Modal, SettingsFields, More, Progress, Badge,
  ResultsDrawer, Tooltip:TextTooltip,
  runningIcon:<Spinner aria-hidden="true" data-icon="inline-start" />,
};

export function PreviewControls({children}: {children:ReactNode}) {
  return <TooltipProvider delayDuration={400}>
    <Controls.Provider value={controls}>{children}</Controls.Provider>
  </TooltipProvider>;
}
