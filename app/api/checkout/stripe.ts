// Shared Stripe helpers for checkout + verify routes.
// Logging is deliberately minimal: HTTP status and Stripe error type/code
// only. Never log the API key, request headers, or Stripe error messages
// (messages can echo back parts of a malformed key).

export function stripeKey(): string | undefined {
  // Trim stray whitespace/newlines from copy-paste into the env var UI.
  const key = process.env.STRIPE_SECRET_KEY?.trim();
  return key ? key : undefined;
}

export function stripeErrorFields(body: unknown): { type: string | null; code: string | null } {
  const err = (body as { error?: { type?: unknown; code?: unknown } } | null)?.error;
  return {
    type: typeof err?.type === "string" ? err.type : null,
    code: typeof err?.code === "string" ? err.code : null,
  };
}

export function logStripeError(context: string, status: number, body: unknown): void {
  const { type, code } = stripeErrorFields(body);
  console.error(`[stripe] ${context} failed status=${status} type=${type ?? "unknown"} code=${code ?? "none"}`);
}

export function logStripeFetchError(context: string, error: unknown): void {
  const name = error instanceof Error ? error.name : "UnknownError";
  console.error(`[stripe] ${context} fetch failed error=${name}`);
}
