/**
 * Публичная ссылка на форму отзыва и поддержки.
 *
 * Значение приходит только на этапе сборки из gitignored `.env.local`
 * (AVH_FEEDBACK_URL) или из переменных окружения. Без значения кнопка
 * отзыва и поддержки в сайдбаре скрыта.
 */
declare const __FEEDBACK_URL__: string | undefined;

export const FEEDBACK_URL = typeof __FEEDBACK_URL__ === 'string' ? __FEEDBACK_URL__.trim() : '';

export const hasFeedbackUrl = FEEDBACK_URL.length > 0;
