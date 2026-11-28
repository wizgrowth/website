import { ENQUIRY_GOALS, type GoalKey, type Timeline } from './enquiry-goals';

// The enquiry form's state and the rules that change it. No React in here: the
// provider runs this reducer, the dialog only reads the result.

export type FieldName = 'goal' | 'name' | 'email' | 'phone' | 'company' | 'website';
export type ErrorKey = 'goals' | 'goal' | 'name' | 'email' | 'phone' | 'website';

export type FormValues = Record<FieldName, string> & { timeline: Timeline };
export type FormErrors = Partial<Record<ErrorKey, string>>;

export type FormState = {
  goals: readonly GoalKey[];
  values: FormValues;
  errors: FormErrors;
  /** The line under the send buttons: what happened, or what to do next. */
  note: string;
};

export const DEFAULT_NOTE =
  'Nothing is sent from this page. WhatsApp or your email app opens with the message ready for you to send.';

export const initialFormState: FormState = {
  goals: [],
  values: {
    goal: '',
    name: '',
    email: '',
    phone: '',
    company: '',
    website: '',
    timeline: 'Just exploring',
  },
  errors: {},
  note: DEFAULT_NOTE,
};

export type FormAction =
  | { type: 'toggle-goal'; goal: GoalKey; checked: boolean }
  | { type: 'preset-goal'; goal: GoalKey; onlyIfEmpty: boolean }
  | { type: 'preset-brief'; value: string }
  | { type: 'set-field'; field: FieldName; value: string }
  | { type: 'set-timeline'; value: Timeline }
  | { type: 'set-errors'; errors: FormErrors }
  | { type: 'set-note'; note: string };

// "Help me decide" stands alone: choosing a real goal clears it, and choosing it
// clears the others.
function withGoal(goals: readonly GoalKey[], goal: GoalKey): readonly GoalKey[] {
  if (goals.includes(goal)) return goals;
  return goal === 'unsure' ? ['unsure'] : [...goals.filter((g) => g !== 'unsure'), goal];
}

export function formReducer(state: FormState, action: FormAction): FormState {
  switch (action.type) {
    case 'toggle-goal': {
      const goals = action.checked
        ? withGoal(state.goals, action.goal)
        : state.goals.filter((g) => g !== action.goal);
      return { ...state, goals, errors: { ...state.errors, goals: undefined } };
    }
    case 'preset-goal': {
      if (action.onlyIfEmpty && state.goals.length > 0) return state;
      return {
        ...state,
        goals: withGoal(state.goals, action.goal),
        errors: { ...state.errors, goals: undefined },
      };
    }
    case 'preset-brief':
      // A starting point for "what would you like to change", only when the visitor has written nothing.
      return state.values.goal.trim()
        ? state
        : { ...state, values: { ...state.values, goal: action.value } };
    case 'set-field':
      return {
        ...state,
        values: { ...state.values, [action.field]: action.value },
        errors: { ...state.errors, [action.field]: undefined },
      };
    case 'set-timeline':
      return { ...state, values: { ...state.values, timeline: action.value } };
    case 'set-errors':
      return { ...state, errors: action.errors };
    case 'set-note':
      return { ...state, note: action.note };
  }
}

/** The goals in the order the choices are listed, whatever order they were picked in. */
export function orderedGoals(goals: readonly GoalKey[]): GoalKey[] {
  return ENQUIRY_GOALS.map((g) => g.key).filter((key) => goals.includes(key));
}

// --- validation -----------------------------------------------------------------

const PHONE_PATTERN = /^[+()\d\s.-]{7,25}$/;

/** A phone number is optional; when given it needs 7 to 15 digits. */
export function isValidPhone(raw: string): boolean {
  const value = raw.trim();
  if (!value) return true;
  const digits = value.replace(/\D/g, '').length;
  return PHONE_PATTERN.test(value) && digits >= 7 && digits <= 15;
}

/** '' when blank, the cleaned address when usable, null when it is not a website. */
export function normalizeWebsite(raw: string): string | null {
  const value = raw.trim();
  if (!value) return '';
  try {
    const url = new URL(/^[a-z]+:\/\//i.test(value) ? value : `https://${value}`);
    const usable =
      ['https:', 'http:'].includes(url.protocol) &&
      url.hostname.includes('.') &&
      !/\s/.test(value) &&
      !url.username &&
      !url.password;
    return usable ? url.href : null;
  } catch {
    return null;
  }
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type ValidationResult = { errors: FormErrors; first: ErrorKey | null; openMore: boolean };

/** Every problem at once, plus which field to focus first and whether the optional details need opening. */
export function validateForm(state: FormState): ValidationResult {
  const { goals, values } = state;
  const errors: FormErrors = {};
  let openMore = false;

  if (goals.length === 0) errors.goals = 'Choose at least one, or "Help me decide".';
  if (!values.goal.trim()) errors.goal = 'Tell us a little about what you would like to change.';
  if (!values.name.trim()) errors.name = 'What should we call you?';
  if (!EMAIL_PATTERN.test(values.email.trim()))
    errors.email = 'Enter an email address like you@company.com.';
  if (!isValidPhone(values.phone)) {
    errors.phone = 'Add a valid phone number, or leave this blank.';
    openMore = true;
  }
  if (normalizeWebsite(values.website) === null) {
    errors.website = 'Use a website like yourbrand.com, or leave this blank.';
    openMore = true;
  }

  const order: ErrorKey[] = ['goals', 'goal', 'name', 'email', 'phone', 'website'];
  return { errors, first: order.find((key) => errors[key]) ?? null, openMore };
}
