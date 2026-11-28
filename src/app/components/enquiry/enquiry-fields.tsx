import type { ChangeEvent, ReactNode } from 'react';
import type { RadixIcon } from '@/app/components/icons/radix-icons';
import { Checkbox } from '@/app/components/ui/checkbox';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { RadioGroupItem } from '@/app/components/ui/radio-group';
import { Textarea } from '@/app/components/ui/textarea';
import { cn } from '@/lib/utils';

// Presentational pieces of the enquiry form, built from the shadcn files in components/ui.
// They hold no state of their own.

type TextFieldProps = {
  id: string;
  name: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: 'text' | 'email' | 'tel';
  inputMode?: 'text' | 'email' | 'tel' | 'url';
  autoComplete?: string;
  placeholder: string;
  maxLength: number;
  required?: boolean;
  fullWidth?: boolean;
};

export function TextField({
  id,
  name,
  label,
  value,
  onChange,
  error,
  type = 'text',
  inputMode,
  autoComplete,
  placeholder,
  maxLength,
  required,
  fullWidth,
}: TextFieldProps) {
  return (
    <div className={cn('grid gap-2', fullWidth && 'col-span-full')}>
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        name={name}
        type={type}
        inputMode={inputMode}
        autoComplete={autoComplete}
        placeholder={placeholder}
        maxLength={maxLength}
        required={required}
        value={value}
        onChange={(event: ChangeEvent<HTMLInputElement>) => onChange(event.target.value)}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
      />
      <FieldError id={`${id}-error`} message={error} />
    </div>
  );
}

type TextAreaFieldProps = Omit<TextFieldProps, 'type' | 'inputMode' | 'autoComplete'>;

export function TextAreaField({
  id,
  name,
  label,
  value,
  onChange,
  error,
  placeholder,
  maxLength,
  required,
  fullWidth,
}: TextAreaFieldProps) {
  return (
    <div className={cn('grid gap-2', fullWidth && 'col-span-full')}>
      <Label htmlFor={id}>{label}</Label>
      <Textarea
        id={id}
        name={name}
        rows={3}
        placeholder={placeholder}
        maxLength={maxLength}
        required={required}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className="min-h-28 resize-y"
      />
      <FieldError id={`${id}-error`} message={error} />
    </div>
  );
}

export function FieldError({ id, message }: { id: string; message?: string }) {
  return message ? (
    <p id={id} className="text-body-sm text-destructive">
      {message}
    </p>
  ) : null;
}

// A choice is a pill that wraps the real control and its label: it takes the ink border and the
// cream fill when the control inside it is checked.
const PILL =
  'flex min-h-11 cursor-pointer items-center gap-2.5 rounded-full border border-input bg-background px-4 text-nav-link transition-colors hover:bg-secondary has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-secondary';

type CheckboxPillProps = {
  name: string;
  value: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  describedBy?: string;
  children: ReactNode;
};

/** A pill with a checkbox in it. */
export function CheckboxPill({
  name,
  value,
  checked,
  onChange,
  describedBy,
  children,
}: CheckboxPillProps) {
  return (
    <Label className={PILL}>
      <Checkbox
        name={name}
        value={value}
        checked={checked}
        onCheckedChange={(state) => onChange(state === true)}
        aria-describedby={describedBy}
      />
      {children}
    </Label>
  );
}

// A goal is a tile: an icon in a circle, the label, and the real checkbox. The picked one takes the coral border
// (the system's selected state) and the cream fill.
const TILE =
  'flex min-h-14 cursor-pointer items-center gap-3 rounded-lg border border-input bg-background px-3 py-2 text-nav-link transition-colors hover:border-primary/60 has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-secondary';

type GoalTileProps = {
  name: string;
  value: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  describedBy?: string;
  icon: RadixIcon;
  /** Spans both columns (the last, odd tile). */
  wide?: boolean;
  children: ReactNode;
};

/** A tile with an icon and a checkbox in it: what the visitor wants help with. */
export function GoalTile({
  name,
  value,
  checked,
  onChange,
  describedBy,
  icon: Icon,
  wide,
  children,
}: GoalTileProps) {
  return (
    <Label className={cn(TILE, wide && 'sm:col-span-2')}>
      <span
        aria-hidden="true"
        className="grid size-9 shrink-0 place-items-center rounded-full bg-secondary text-foreground"
      >
        <Icon className="size-4" />
      </span>
      <span className="min-w-0 flex-1">{children}</span>
      <Checkbox
        name={name}
        value={value}
        checked={checked}
        onCheckedChange={(state) => onChange(state === true)}
        aria-describedby={describedBy}
      />
    </Label>
  );
}

type RadioPillProps = { value: string; children: ReactNode };

/** A pill with a radio button in it. Put it inside a `RadioGroup`. */
export function RadioPill({ value, children }: RadioPillProps) {
  return (
    <Label className={PILL}>
      <RadioGroupItem value={value} />
      {children}
    </Label>
  );
}
