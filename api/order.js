const DEFAULT_TOPIC = (process.env.NTFY_TOPIC || 'tanya-meghna-dhru-8419').trim();
const DEFAULT_SERVER = (process.env.NTFY_SERVER || 'https://ntfy.sh').trim().replace(/\/+$/, '');

function sanitizeTopic(raw) {
  return String(raw || '').trim().replace(/[^A-Za-z0-9_-]/g, '');
}

export async function POST(request) {
  try {
    const body = await request.json();
    const title = String(body?.title || '').trim();
    if (!title) {
      return Response.json({ ok: false, error: 'Title is required' }, { status: 400 });
    }

    const author = String(body?.author || '').trim() || 'Not specified';
    const note = String(body?.note || '').trim() || 'Standard edition';
    const topic = sanitizeTopic(body?.topic) || DEFAULT_TOPIC;
    const rawSrv = String(body?.serverUrl || DEFAULT_SERVER).trim().replace(/\/+$/, '');
    const base = rawSrv.startsWith('https://') || rawSrv.startsWith('http://') ? rawSrv : DEFAULT_SERVER;

    const msg = [
      'New Book Order from Tanya (মেঘনা)',
      `Title: ${title}`,
      `Author: ${author}`,
      `Note: ${note}`,
    ].join('\n');

    const headerTitle = `Book Order: ${title}`.replace(/[^\x20-\x7E]/g, '').trim() || 'New Book Order';

    const resp = await fetch(`${base}/${encodeURIComponent(topic)}`, {
      method: 'POST',
      headers: {
        Title: headerTitle,
        Priority: 'high',
        Tags: 'book,rose',
      },
      body: msg,
    });

    const pushSent = resp.ok;
    return Response.json({
      ok: true,
      pushSent,
      pushErr: pushSent ? '' : `ntfy HTTP ${resp.status}`,
      topic,
    });
  } catch (err) {
    console.error('order POST error:', err);
    return Response.json({ ok: false, error: err?.message || 'Order failed' }, { status: 500 });
  }
}
