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

    console.log(`[wormhole-site] ${request.method} ${path}`);

    // 1) Try ASSETS for exact file matches (CSS, JS, SVG, etc.)
    try {
      const assetResp = await env.ASSETS.fetch(request);
      console.log(`[wormhole-site] ASSETS returned ${assetResp.status} for ${path}`);
      // Serve 200/304 (actual assets). 307 redirects mean ASSETS
      // didn't find a match — fall through to SPA routing.
      if (assetResp.status === 200 || assetResp.status === 304) {
        return assetResp;
      }
    } catch (err) {
      console.error(`[wormhole-site] ASSETS error for ${path}:`, err);
    }

    // 2) For routes without file extensions (SPA client-side routes),
    //    or the root, serve index.html so TanStack Router handles it.
    if (path === "/" || !hasFileExtension(path)) {
      console.log(`[wormhole-site] SPA fallback: serving /index.html for ${path}`);
      const indexUrl = new URL("/index.html", url);
      try {
        const resp = await env.ASSETS.fetch(new Request(indexUrl, request));
        console.log(`[wormhole-site] SPA fallback result: ${resp.status}`);
        return resp;
      } catch (err) {
        console.error(`[wormhole-site] SPA fallback error:`, err);
        return new Response("Not Found", { status: 404 });
      }
    }

    return new Response("Not Found", { status: 404 });
  },
};
