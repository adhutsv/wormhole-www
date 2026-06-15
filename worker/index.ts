/**
 * Wormhole Site — Cloudflare Worker
 * Serves static assets from the ASSETS binding.
 * For client-side routes (SPA), falls back to index.html.
 */

export default {
  async fetch(
    request: Request,
    env: { ASSETS: { fetch: (req: Request) => Promise<Response> } },
  ): Promise<Response> {
    const url = new URL(request.url);
    const path = url.pathname;

    // Try the assets binding first
    try {
      const assetResp = await env.ASSETS.fetch(request);
      // Serve if it's a successful 2xx response
      if (assetResp.ok) return assetResp;
    } catch {
      // ASSETS binding may throw if not configured — fall through
    }

    // SPA fallback: serve index.html for client-side routes
    // Only fallback for paths that don't look like static files.
    // The ASSETS binding returns 307 for directory-like paths —
    // treat those as SPA routes too.
    if (path === "/" || (!path.includes(".") && !path.endsWith("/"))) {
      const indexPath = new URL("/index.html", url);
      const indexRequest = new Request(indexPath, request);
      try {
        return env.ASSETS.fetch(indexRequest);
      } catch {
        return new Response("Not Found", { status: 404 });
      }
    }

    return new Response("Not Found", { status: 404 });
  },
};
