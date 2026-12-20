import type { ReactElement } from 'react';
import { TELEGRAM_CHANNEL_URL } from '@/config/telegram';
import { t } from '@/i18n';
import { errorMessage, unwrap } from '@/lib/ipc';
import { showToast } from '@/lib/toast';

export function TelegramLink(): ReactElement {
  const openChannel = async (): Promise<void> => {
    try {
      const result = await unwrap(window.api.app.openExternal(TELEGRAM_CHANNEL_URL));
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
      onClick={() => void openChannel()}
      title={t('shell.telegramHint')}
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
        <path d="M22 2 11 13" />
        <path d="M22 2 15 22l-4-9-9-4z" />
      </svg>
      <span>{t('shell.telegram')}</span>
    </button>
  );
}
