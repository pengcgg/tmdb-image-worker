export default {
  async fetch(req) {
    const url = new URL(req.url);
    if (url.pathname === '/') return new Response('TMDB api worker OK', { headers: { 'content-type': 'text/plain; charset=utf-8' } });
    let path = url.pathname.replace(/^\/3(\/3)+\//, '/3/');
    if (!path.startsWith('/3/')) path = '/3' + path;
    const target = 'https://api.themoviedb.org' + path + url.search;
    const headers = new Headers(req.headers);
    headers.delete('host');
    const resp = await fetch(target, { method: req.method, headers, body: ['GET','HEAD'].includes(req.method) ? undefined : req.body });
    const out = new Headers(resp.headers);
    out.set('access-control-allow-origin', '*');
    return new Response(resp.body, { status: resp.status, headers: out });
  }
};
