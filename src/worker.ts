const MAX_BODY_BYTES = 4096;
const EMAIL_PATTERN = /^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/;

interface NotifyPayload {
  email?: unknown;
  show?: unknown;
  company?: unknown;
}

const json = (body: Record<string, unknown>, status = 200, extraHeaders?: Record<string, string>) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...extraHeaders,
    },
  });

const escapeHtml = (value: string): string =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');

const readBoundedJson = async (request: Request): Promise<NotifyPayload | 'too_large' | 'invalid'> => {
  const lengthHeader = request.headers.get('content-length');
  if (lengthHeader && Number(lengthHeader) > MAX_BODY_BYTES) return 'too_large';

  const reader = request.body?.getReader();
  if (!reader) return 'invalid';

  const chunks: Uint8Array[] = [];
  let total = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > MAX_BODY_BYTES) {
      await reader.cancel();
      return 'too_large';
    }
    chunks.push(value);
  }

  const combined = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    combined.set(chunk, offset);
    offset += chunk.byteLength;
  }

  try {
    const parsed: unknown = JSON.parse(new TextDecoder().decode(combined));
    return parsed && typeof parsed === 'object' ? (parsed as NotifyPayload) : 'invalid';
  } catch {
    return 'invalid';
  }
};

const handleNotify = async (request: Request, env: Env): Promise<Response> => {
  if (request.method !== 'POST') {
    return json({ ok: false, error: 'Method not allowed.' }, 405, { Allow: 'POST' });
  }

  const requestOrigin = new URL(request.url).origin;
  const origin = request.headers.get('origin');
  if (origin && origin !== requestOrigin) {
    return json({ ok: false, error: 'Forbidden.' }, 403);
  }

  const contentType = request.headers.get('content-type') ?? '';
  if (!contentType.toLowerCase().includes('application/json')) {
    return json({ ok: false, error: 'Expected application/json.' }, 415);
  }

  const payload = await readBoundedJson(request);
  if (payload === 'too_large') {
    return json({ ok: false, error: 'Request payload is too large.' }, 413);
  }
  if (payload === 'invalid') {
    return json({ ok: false, error: 'Invalid request payload.' }, 400);
  }

  // Honeypot field: silently succeed so automated bots don't retry.
  if (typeof payload.company === 'string' && payload.company.trim().length > 0) {
    return json({ ok: true });
  }

  const email = typeof payload.email === 'string' ? payload.email.trim() : '';
  if (!email || email.length > 254 || /[\r\n]/.test(email) || !EMAIL_PATTERN.test(email)) {
    return json({ ok: false, error: 'Please enter a valid email address.' }, 400);
  }

  const rawShow = typeof payload.show === 'string' ? payload.show.replace(/[\r\n\t]+/g, ' ').trim() : '';
  const show = (rawShow || 'The Craft').slice(0, 100);
  const referer = request.headers.get('referer') ?? `${requestOrigin}/originals/`;
  const submittedAt = new Date().toISOString();

  const text = [
    `New waitlist signup on cozm.in`,
    '',
    `Show: ${show}`,
    `Email: ${email}`,
    `Page: ${referer}`,
    `Time (UTC): ${submittedAt}`,
  ].join('\n');

  const html = [
    '<h2>New waitlist signup on cozm.in</h2>',
    `<p><strong>Show:</strong> ${escapeHtml(show)}</p>`,
    `<p><strong>Email:</strong> <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></p>`,
    `<p><strong>Page:</strong> ${escapeHtml(referer)}</p>`,
    `<p><strong>Time (UTC):</strong> ${escapeHtml(submittedAt)}</p>`,
  ].join('');

  try {
    const result = await env.EMAIL.send({
      to: env.NOTIFY_TO,
      from: { email: env.NOTIFY_FROM, name: env.NOTIFY_FROM_NAME },
      replyTo: email,
      subject: `New waitlist signup for ${show}`,
      text,
      html,
    });
    console.log(JSON.stringify({ event: 'notify_sent', show, to: env.NOTIFY_TO, messageId: result.messageId }));
    return json({ ok: true });
  } catch (err) {
    const code = err && typeof err === 'object' && 'code' in err ? String(err.code) : 'UNKNOWN';
    const message = err instanceof Error ? err.message : String(err);
    console.error(JSON.stringify({ event: 'notify_failed', show, to: env.NOTIFY_TO, code, message }));
    return json({ ok: false, error: 'Could not save your signup right now. Please try again later.' }, 502);
  }
};

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const { pathname } = new URL(request.url);
    if (pathname === '/api/notify') {
      return handleNotify(request, env);
    }
    if (pathname.startsWith('/api/')) {
      return json({ ok: false, error: 'Not found.' }, 404);
    }
    return env.ASSETS.fetch(request);
  },
} satisfies ExportedHandler<Env>;
