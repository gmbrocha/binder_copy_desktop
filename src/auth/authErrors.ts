export function authErrorMessage(error: unknown, operation: 'send' | 'verify' | 'password'): string {
  const e = error as { status?: number; code?: string; message?: string };
  const code = e?.code ?? '';
  if (e?.status === 429 || /rate_limit/.test(code)) return 'Too many sign-in attempts. Wait a minute before trying again.';
  if (/otp_expired/.test(code)) return 'That code has expired. Request a new code and use the latest email.';
  if (/email_address_invalid|validation_failed/.test(code)) return 'Enter a valid email address.';
  if (e?.status && e.status >= 500) return 'The sign-in service could not complete the request. Try again shortly.';
  if (/fetch|network|timeout|connection/i.test(e?.message ?? '')) return 'Could not reach the sign-in service. Check your connection and try again.';
  if (operation === 'password') return 'Could not sign in with that password. Check it or use an email code instead.';
  if (operation === 'verify') return 'That code could not be verified. Use the latest email, or request another code.';
  return 'The sign-in service could not send a code. Try again shortly. If it keeps failing, contact support through TestFlight.';
}
