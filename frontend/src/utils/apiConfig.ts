/** Bypass ngrok free-tier browser warning (returns 403 HTML without this). */
export const NGROK_SKIP_BROWSER_WARNING = 'ngrok-skip-browser-warning';

export function getNgrokHeaders(): Record<string, string> {
  return { [NGROK_SKIP_BROWSER_WARNING]: 'true' };
}

/** Empty string = same origin (Vite dev proxy → localhost:8080). Set VITE_API_BASE_URL for a direct backend URL (e.g. second ngrok tunnel). */
export function getApiBaseUrl(): string {
  const configured = import.meta.env.VITE_API_BASE_URL;
  if (configured && typeof configured === 'string') {
    return configured.replace(/\/$/, '');
  }
  return '';
}

function appendNgrokSkipQuery(url: string): string {
  const separator = url.includes('?') ? '&' : '?';
  return `${url}${separator}${NGROK_SKIP_BROWSER_WARNING}=true`;
}

export function getWebSocketUrl(token: string): string {
  const apiBase = getApiBaseUrl();
  if (apiBase) {
    const url = new URL(apiBase);
    const protocol = url.protocol === 'https:' ? 'wss:' : 'ws:';
    return appendNgrokSkipQuery(
      `${protocol}//${url.host}/ws?token=${encodeURIComponent(token)}`
    );
  }
  const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
  return appendNgrokSkipQuery(
    `${protocol}//${window.location.host}/ws?token=${encodeURIComponent(token)}`
  );
}
