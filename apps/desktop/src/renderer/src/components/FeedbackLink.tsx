import type { ReactElement } from 'react';
import { FEEDBACK_URL, hasFeedbackUrl } from '@/config/feedback';
import { t } from '@/i18n';
import { errorMessage, unwrap } from '@/lib/ipc';
import { showToast } from '@/lib/toast';

export function FeedbackLink(): ReactElement | null {
  if (!hasFeedbackUrl) return null;

  const openFeedback = async (): Promise<void> => {
    try {
      const result = await unwrap(window.api.app.openExternal(FEEDBACK_URL));
      if (!result.opened) {
        showToast(result.message ?? t('common.error'), 'error');
      }
    } catch (caught) {
      showToast(errorMessage(caught), 'error');
    }
  };

  return (
    <button
      type="button"
      className="theme-toggle sidebar__feedback"
      onClick={() => void openFeedback()}
      title={t('shell.feedbackHint')}
    >
      <svg
        className="nav-icon"
        viewBox="0 0 24 24"
        width="18"
        height="18"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        focusable="false"
      >
        <path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
      <span>{t('shell.feedback')}</span>
    </button>
  );
}
