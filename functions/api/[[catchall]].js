export async function onRequest(context) {
  const url = new URL(context.request.url);
  const backendUrl = new URL(url.pathname + url.search, 'https://af-final.onrender.com');
  
  // Clean headers: strip internal Cloudflare and loop headers to prevent 429/403 loop detection on Render
  const cleanHeaders = new Headers();
  for (const [key, value] of context.request.headers.entries()) {
    const lower = key.toLowerCase();
    if (
      lower.startsWith('cf-') ||
      lower === 'cdn-loop' ||
      lower === 'x-real-ip' ||
      lower === 'x-forwarded-for' ||
      lower === 'x-forwarded-proto' ||
      lower === 'host'
    ) {
      continue;
    }
    cleanHeaders.set(key, value);
  }
  cleanHeaders.set('host', 'af-final.onrender.com');

  const body = ['GET', 'HEAD'].includes(context.request.method)
    ? undefined
    : await context.request.arrayBuffer();

  const maxRetries = 2;
  let lastResponse = null;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    if (attempt > 0) {
      await new Promise(r => setTimeout(r, 2200));
    }

    try {
      const proxyRequest = new Request(backendUrl.toString(), {
        method: context.request.method,
        headers: cleanHeaders,
        body: body ? body.slice(0) : undefined,
        redirect: 'follow',
      });

      const response = await fetch(proxyRequest);
      lastResponse = response;

      const isHibernating = response.status === 429 || response.status === 502 || response.status === 503;
      if (!isHibernating || attempt === maxRetries) {
        break;
      }
    } catch (fetchErr) {
      if (attempt === maxRetries) {
        return new Response(JSON.stringify({ error: 'Backend unreachable: ' + fetchErr.message }), {
          status: 502,
          headers: { 'Content-Type': 'application/json', 'access-control-allow-origin': '*' }
        });
      }
    }
  }

  if (lastResponse) {
    const resHeaders = new Headers(lastResponse.headers);
    resHeaders.set('access-control-allow-origin', '*');
    resHeaders.set('access-control-allow-methods', 'GET, POST, PUT, DELETE, OPTIONS, PATCH');
    resHeaders.set('access-control-allow-headers', 'Content-Type, Authorization');
    resHeaders.delete('content-encoding');
    resHeaders.delete('content-length');

    if (lastResponse.status === 429 || lastResponse.status === 502) {
      return new Response(JSON.stringify({ error: 'Database server is waking up from standby. Please wait a few seconds and try again.' }), {
        status: 503,
        headers: {
          'Content-Type': 'application/json',
          'access-control-allow-origin': '*',
          'access-control-allow-methods': 'GET, POST, PUT, DELETE, OPTIONS, PATCH',
          'access-control-allow-headers': 'Content-Type, Authorization'
        }
      });
    }

    return new Response(lastResponse.body, {
      status: lastResponse.status,
      statusText: lastResponse.statusText,
      headers: resHeaders
    });
  }

  return new Response(JSON.stringify({ error: 'No response received from backend' }), {
    status: 502,
    headers: { 'Content-Type': 'application/json', 'access-control-allow-origin': '*' }
  });
}
