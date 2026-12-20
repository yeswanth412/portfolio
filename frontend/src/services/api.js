const DEFAULT_PRODUCTION_API_URL = 'https://yeswanth-portfolio-api.onrender.com';

export function getApiBaseUrl() {
  const envUrl = import.meta.env.VITE_API_BASE_URL;
  if (envUrl && typeof envUrl === 'string' && envUrl.trim() !== '') {
    return envUrl.trim().replace(/\/+$/, '');
  }

  if (typeof window !== 'undefined') {
    const host = window.location.hostname;
    if (host && host !== 'localhost' && host !== '127.0.0.1' && !host.startsWith('192.168.')) {
      return DEFAULT_PRODUCTION_API_URL;
    }
    return `${window.location.protocol}//${host || 'localhost'}:8000`;
  }

  return 'http://localhost:8000';
}

/**
 * Fetch health status from backend API.
 */
export async function getHealthStatus() {
  const response = await fetch(`${getApiBaseUrl()}/health`);
  if (!response.ok) {
    throw new Error(`API health check failed with status: ${response.status}`);
  }
  return response.json();
}

/**
 * Send contact inquiry to the backend contact API.
 * @param {{ name: string, email: string, message: string }} contactData
 * @returns {Promise<{ status: string, message: string }>}
 */
export async function sendContactMessage(contactData) {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 55000);

  let response;
  try {
    response = await fetch(`${getApiBaseUrl()}/api/v1/contact`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: contactData.name.trim(),
        email: contactData.email.trim(),
        message: contactData.message.trim(),
      }),
      signal: controller.signal,
    });
  } catch {
    throw new Error('MESSAGE COULD NOT BE SENT. PLEASE TRY AGAIN.');
  } finally {
    window.clearTimeout(timeoutId);
  }

  if (!response.ok) {
    let errorDetail = 'MESSAGE COULD NOT BE SENT. PLEASE TRY AGAIN.';
    try {
      const errorJson = await response.json();
      if (typeof errorJson?.detail === 'string') {
        errorDetail = errorJson.detail;
      } else if (Array.isArray(errorJson?.detail) && errorJson.detail.length > 0) {
        const firstMsg = errorJson.detail[0]?.msg;
        if (typeof firstMsg === 'string' && firstMsg.trim() !== '') {
          errorDetail = firstMsg.replace(/^Value error,\s*/i, '');
        }
      }
    } catch {
      // ignore json parse error
    }
    throw new Error(errorDetail);
  }

  return response.json();
}
