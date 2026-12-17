import { isHTMLSafe } from '@ember/template';

import type { FeedbackMessageType } from '../types';

export function isSafeString(arg: any): boolean {
  return !arg ? false : (arg.constructor && arg.constructor.name === 'SafeString') || isHTMLSafe(arg);
}

export const ALLOWED_FEEDBACK_MESSAGE_TYPES: FeedbackMessageType[] = ['error', 'warning', 'success'];
