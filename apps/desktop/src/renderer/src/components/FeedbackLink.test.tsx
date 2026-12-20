import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { FeedbackLink } from './FeedbackLink';

const mockedFeedback = vi.hoisted(() => ({
  FEEDBACK_URL: 'https://forms.gle/Y513QSK2ZcUuzR9n7',
  hasFeedbackUrl: true,
}));

vi.mock('@/config/feedback', () => mockedFeedback);

describe('FeedbackLink', () => {
  it('opens the feedback form via the external browser', async () => {
    const openExternal = vi.fn(() =>
      Promise.resolve({ ok: true as const, data: { opened: true } }),
    );
    Object.defineProperty(window, 'api', {
      configurable: true,
      value: { app: { openExternal } },
    });

    render(<FeedbackLink />);

    fireEvent.click(screen.getByRole('button', { name: 'Відгук і підтримка' }));

    await waitFor(() => {
      expect(openExternal).toHaveBeenCalledWith(mockedFeedback.FEEDBACK_URL);
    });
  });
});
