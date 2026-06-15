/**
 * Wormhole Site — Cloudflare Worker
 * Serves static assets from the ASSETS binding.
 * Client-side routes (SPA) fall back to index.html for TanStack Router.
 */

function hasFileExtension(path: string): boolean {
  const last = path.split("/").pop() ?? "";
  return last.includes(".");
}

export default {
  async fetch(
    request: Request,
    env: { ASSETS: { fetch: (req: Request) => Promise<Response> } },
  ): Promise<Response> {
    const url = new URL(request.url);
    const path = url.pathname;

    // 1) Try ASSETS for exact file matches (CSS, JS, SVG, favicon, etc.)
    try {
      const assetResp = await env.ASSETS.fetch(request);
      if (assetResp.status === 200 || assetResp.status === 304) {
        return assetResp;
      }
    } catch {
      // ASSETS binding may throw if not configured
    }

    // 2) SPA fallback: serve index.html for any path without a file extension.
    //    Use a clean request (don't inherit headers) — ASSETS may 307 otherwise.
    if (path === "/" || !hasFileExtension(path)) {
      const indexReq = new Request(`https://${url.host}/index.html`);
      try {
        return env.ASSETS.fetch(indexReq);
      } catch {
        return new Response("Not Found", { status: 404 });
      }
    }

    return new Response("Not Found", { status: 404 });
  },
};
