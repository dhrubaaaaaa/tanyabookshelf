const DEFAULT_TOPIC = (process.env.NTFY_TOPIC || 'tanya-meghna-dhru-8419').trim();
const DEFAULT_SERVER = (process.env.NTFY_SERVER || 'https://ntfy.sh').trim().replace(/\/+$/, '');

function sanitizeTopic(raw) {
  return String(raw || '').trim().replace(/[^A-Za-z0-9_-]/g, '');
}

export async function POST(request) {
  try {
    let body = {};
    try {
      body = await request.json();
    } catch (_) {
      body = {};
    }
    const topic = sanitizeTopic(body?.topic) || DEFAULT_TOPIC;
    const rawSrv = String(body?.serverUrl || DEFAULT_SERVER).trim().replace(/\/+$/, '');
    const base = rawSrv.startsWith('https://') || rawSrv.startsWith('http://') ? rawSrv : DEFAULT_SERVER;

    const resp = await fetch(`${base}/${encodeURIComponent(topic)}`, {
      method: 'POST',
      headers: {
        Title: 'Tanya (Meghna) Bookshelf',
        Priority: 'high',
        Tags: 'book,rose',
      },
      body: 'Phone push notifications are live! Every book order will arrive here instantly.',
    });

    if (!resp.ok) {
      return Response.json({ ok: false, topic, error: `ntfy HTTP ${resp.status}` }, { status: 502 });
    }
    return Response.json({ ok: true, topic, error: '' });
  } catch (err) {
    console.error('push-test error:', err);
    return Response.json({ ok: false, error: err?.message || 'Push test failed' }, { status: 500 });
  }
}
