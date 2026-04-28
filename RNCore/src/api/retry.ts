/**
 * src/api/retry.ts
 *
 * Transient status codes that warrant an automatic retry.
 * 502: Bad Gateway, 503: Service Unavailable, 504: Gateway Timeout.
 */
const TRANSIENT_STATUSES = [502, 503, 504];

/**
 * Standard fetch wrapper with exponential backoff.
 * @param input - The resource you wish to fetch.
 * @param init - An object containing any custom settings.
 * @param maxAttempts - Maximum number of retry attempts.
 * @param baseDelay - Base delay in ms (doubles with each attempt).
 */
export async function fetchWithRetry(
  input: RequestInfo,
  init?: RequestInit,
  maxAttempts = 3,
  baseDelay = 200,
): Promise<Response> {
  let attempt = 0;
  let lastResponse: Response | null = null;

  while (attempt < maxAttempts) {
    try {
      const resp = await fetch(input, init);
      if (resp.ok) return resp;

      lastResponse = resp;
      // Exit retry loop if the error is permanent (e.g., 400, 401, 404, 500)
      if (!TRANSIENT_STATUSES.includes(resp.status)) return resp;
    } catch (err) {
      // Network-level errors (no connection, timeout) are treated as transient
      if (attempt === maxAttempts - 1) throw err;
    }

    attempt++;
    if (attempt >= maxAttempts) break;

    // Exponential backoff: 400ms, then 800ms
    const delay = baseDelay * Math.pow(2, attempt);
    await new Promise(r => setTimeout(r, delay));
  }

  if (!lastResponse) {
    throw new Error(
      'Network failure: Max retry attempts reached without response',
    );
  }

  return lastResponse;
}
