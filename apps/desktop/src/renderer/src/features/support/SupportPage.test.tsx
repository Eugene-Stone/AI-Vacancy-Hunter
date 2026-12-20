import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { TELEGRAM_CHANNEL_URL } from '@/config/telegram';
import { SupportPage } from './SupportPage';

vi.mock('@/config/donation', () => ({
  DONATION_URL: 'https://example.com/donate',
  DONATION_CARD: '',
  hasDonationDetails: true,
}));

describe('SupportPage', () => {
  it('opens the Telegram channel from the support block', async () => {
    const openExternal = vi.fn(() =>
      Promise.resolve({ ok: true as const, data: { opened: true } }),
    );
    Object.defineProperty(window, 'api', {
      configurable: true,
      value: { app: { openExternal, copyText: vi.fn() } },
    });

    render(<SupportPage />);

    expect(screen.getByText(/@avh_jobs/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Відкрити Telegram-канал' }));

    await waitFor(() => {
      expect(openExternal).toHaveBeenCalledWith(TELEGRAM_CHANNEL_URL);
    });
  });
});
