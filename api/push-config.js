const DEFAULT_TOPIC = (process.env.NTFY_TOPIC || 'tanya-meghna-dhru-8419').trim();
const DEFAULT_SERVER = (process.env.NTFY_SERVER || 'https://ntfy.sh').trim().replace(/\/+$/, '');

function sanitizeTopic(raw) {
  return String(raw || '').trim().replace(/[^A-Za-z0-9_-]/g, '');
}

export async function GET() {
  return Response.json({
    configured: true,
    topic: DEFAULT_TOPIC,
    serverUrl: DEFAULT_SERVER,
  });
}

export async function POST(request) {
  try {
    const body = await request.json();
    const topic = sanitizeTopic(body?.topic) || DEFAULT_TOPIC;
    const rawSrv = String(body?.serverUrl || DEFAULT_SERVER).trim().replace(/\/+$/, '');
    if (!rawSrv.startsWith('https://') && !rawSrv.startsWith('http://')) {
      return Response.json({ error: 'Server URL must start with https:// or http://' }, { status: 400 });
    }
    return Response.json({
      ok: true,
      configured: true,
      topic,
      serverUrl: rawSrv,
    });
  } catch (err) {
    console.error('push-config POST error:', err);
    return Response.json({ error: err?.message || 'Invalid request' }, { status: 500 });
  }
}
