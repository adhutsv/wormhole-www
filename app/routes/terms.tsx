import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/terms")({
  component: TermsPage,
});

function TermsPage() {
  return (
    <div className="min-h-screen">
      <header className="flex items-center px-6 py-5 lg:px-12">
        <a href="/" className="text-sm text-stone-400 transition-colors hover:text-white">
          &larr; Back
        </a>
      </header>

      <main className="mx-auto max-w-3xl px-6 pb-24 lg:px-12">
        <article className="prose prose-invert prose-stone max-w-none">
          <h1>Terms of Service</h1>
          <p className="text-stone-400">Last updated: June 2026</p>

          <h2>1. Acceptance of terms</h2>
          <p>
            By deploying and using Wormhole (the &ldquo;Software&rdquo;), you agree to these Terms of Service.
            If you do not agree, do not use the Software.
          </p>

          <h2>2. Description of service</h2>
          <p>
            Wormhole is an open-source MCP (Model Context Protocol) gateway that connects AI agents to
            Cloudflare services and Google Workspace. The Software is deployed on your own Cloudflare Workers
            infrastructure and is not hosted or operated by us.
          </p>

          <h2>3. Your responsibilities</h2>
          <p>You are responsible for:</p>
          <ul>
            <li>Configuring and securing your Cloudflare account and Worker deployment</li>
            <li>Managing API tokens and OAuth credentials used by the Software</li>
            <li>Complying with the terms of service of any third-party services you connect through Wormhole</li>
            <li>Ensuring your use of Wormhole complies with applicable laws</li>
          </ul>

          <h2>4. Open-source licence</h2>
          <p>
            Wormhole is provided under the MIT licence. You may use, modify, and distribute the Software
            subject to the terms of that licence. The Software is provided &ldquo;as is&rdquo;, without warranty
            of any kind.
          </p>

          <h2>5. Limitation of liability</h2>
          <p>
            To the fullest extent permitted by law, the authors and contributors of Wormhole shall not be
            liable for any damages arising from the use of the Software. You deploy and operate Wormhole
            on your own infrastructure at your own risk.
          </p>

          <h2>6. Changes to terms</h2>
          <p>
            These terms may be updated from time to time. Continued use of the Software after changes
            constitutes acceptance of the revised terms.
          </p>
        </article>
      </main>

      <footer className="border-t border-stone-800 px-6 py-8 lg:px-12">
        <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-stone-500">
          <span>Wormhole — open source MCP gateway</span>
          <div className="flex gap-6">
            <a href="/privacy" className="transition-colors hover:text-stone-300">Privacy</a>
            <a href="/terms" className="transition-colors hover:text-stone-300">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
