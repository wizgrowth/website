'use client';

import {
  createContext,
  use,
  useCallback,
  useMemo,
  useReducer,
  useRef,
  useState,
  type Dispatch,
  type ReactNode,
  type RefObject,
} from 'react';
import type { GoalKey } from './enquiry-goals';
import { trackEnquiryOpen } from './enquiry-analytics';
import { formReducer, initialFormState, type FormAction, type FormState } from './enquiry-form';

export type OpenEnquiryOptions = {
  /** A goal to tick before the dialog opens. */
  goal?: GoalKey;
  /** Tick the goal only when nothing is ticked yet. */
  onlyIfEmpty?: boolean;
  /** The element to give focus back to when the dialog closes. */
  trigger?: HTMLElement | null;
  /** Where the click came from, for analytics (the article's slug, `journal`, ...). Defaults to the page. */
  source?: string;
  /** A first line for "what would you like to change", used only when the visitor has written nothing. */
  brief?: string;
};

// Two contexts on purpose. Opening the enquiry is a stable action that every link
// on the page uses; the form state changes on every keystroke and only the dialog
// reads it. Keeping them apart means typing never re-renders a link.
type EnquiryActions = { open: (options?: OpenEnquiryOptions) => void };

type EnquiryDialogState = {
  isOpen: boolean;
  setOpen: (open: boolean) => void;
  returnFocusRef: RefObject<HTMLElement | null>;
  form: FormState;
  dispatch: Dispatch<FormAction>;
};

const ActionsContext = createContext<EnquiryActions | null>(null);
const DialogContext = createContext<EnquiryDialogState | null>(null);

/**
 * Owns the enquiry form and whether its dialog is open. Wrap a page once. The form state lives
 * here, not in the dialog, so closing the dialog keeps what the visitor typed.
 */
export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [isOpen, setOpen] = useState(false);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const [form, dispatch] = useReducer(formReducer, initialFormState);

  const open = useCallback((options: OpenEnquiryOptions = {}) => {
    const active = document.activeElement;
    returnFocusRef.current = options.trigger ?? (active instanceof HTMLElement ? active : null);
    if (options.goal)
      dispatch({
        type: 'preset-goal',
        goal: options.goal,
        onlyIfEmpty: options.onlyIfEmpty ?? false,
      });
    if (options.brief) dispatch({ type: 'preset-brief', value: options.brief });
    trackEnquiryOpen({ source: options.source, goal: options.goal });
    setOpen(true);
  }, []);

  const actions = useMemo<EnquiryActions>(() => ({ open }), [open]);
  const dialogState = useMemo<EnquiryDialogState>(
    () => ({ isOpen, setOpen, returnFocusRef, form, dispatch }),
    [isOpen, form],
  );

  return (
    <ActionsContext value={actions}>
      <DialogContext value={dialogState}>{children}</DialogContext>
    </ActionsContext>
  );
}

export function useEnquiryActions(): EnquiryActions {
  const actions = use(ActionsContext);
  if (!actions) throw new Error('useEnquiryActions must be used inside <EnquiryProvider>');
  return actions;
}

export function useEnquiryDialog(): EnquiryDialogState {
  const state = use(DialogContext);
  if (!state) throw new Error('useEnquiryDialog must be used inside <EnquiryProvider>');
  return state;
}
