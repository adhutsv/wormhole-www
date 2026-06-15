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
      // If the asset binding returns 200, serve it
      if (assetResp.ok) return assetResp;
      // If it returns 404 but the path looks like a file (has an extension),
      // let the 404 through
      if (path.includes(".") && !path.endsWith("/")) {
        return assetResp;
      }
    } catch {
      // ASSETS binding may throw if not configured — fall through
    }

    // SPA fallback: serve index.html for client-side routes
    const indexPath = new URL("/index.html", url);
    const indexRequest = new Request(indexPath, request);
    try {
      return env.ASSETS.fetch(indexRequest);
    } catch {
      return new Response("Not Found", { status: 404 });
    }
  },
};
