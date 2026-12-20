import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { TELEGRAM_CHANNEL_URL } from '@/config/telegram';
import { TelegramLink } from './TelegramLink';

describe('TelegramLink', () => {
  it('opens the Telegram channel via the external browser', async () => {
    const openExternal = vi.fn(() =>
      Promise.resolve({ ok: true as const, data: { opened: true } }),
    );
    Object.defineProperty(window, 'api', {
      configurable: true,
      value: { app: { openExternal } },
    });

    render(<TelegramLink />);

    fireEvent.click(screen.getByRole('button', { name: 'Telegram-канал' }));

    await waitFor(() => {
      expect(openExternal).toHaveBeenCalledWith(TELEGRAM_CHANNEL_URL);
    });
  });
});
