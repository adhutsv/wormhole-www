import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/terms")({
  component: TermsPage,
});

function TermsPage() {
  return (
    <div className="min-h-screen">
      <header className="flex items-center justify-between px-6 py-5 lg:px-12">
        <a href="/" className="text-sm text-stone-400 transition-colors hover:text-white">
          &larr; Back
        </a>
        <a
          href="https://mcp.menuvlog.com"
          className="rounded-lg border border-violet-500/30 px-4 py-1.5 text-sm font-medium text-violet-300 transition-colors hover:border-violet-400 hover:text-violet-200"
        >
          Log In
        </a>
      </header>

      <main className="mx-auto max-w-3xl px-6 pb-24 lg:px-12">
        <article className="prose prose-invert prose-stone max-w-none">
          <h1>Terms of Service</h1>
          <p className="text-stone-400">Last updated: June 2026</p>

          <h2>1. Acceptance of terms</h2>
          <p>
            By using Wormhole, you agree to these Terms of Service. If you do not agree, do not use
            Wormhole.
          </p>

          <h2>2. What Wormhole does</h2>
          <p>
            Wormhole is a hosted service that connects your AI agent to SaaS applications you
            choose, such as Google Workspace, Notion, Slack, GitHub, and others. We manage the
            infrastructure. You manage your accounts and app connections. Wormhole handles
            authentication so your agent can access your apps through a single MCP endpoint.
          </p>

          <h2>3. Your account</h2>
          <p>When you use Wormhole, you are responsible for:</p>
          <ul>
            <li>
              Keeping your Wormhole account credentials secure.
            </li>
            <li>
              Reviewing and approving the permissions requested by each connected SaaS app before
              granting access.
            </li>
            <li>
              Complying with each connected app&rsquo;s own terms of service.
            </li>
            <li>
              Ensuring your use of Wormhole complies with applicable laws in your jurisdiction.
            </li>
          </ul>

          <h2>4. Third-party services</h2>
          <p>
            Wormhole connects to third-party SaaS applications at your direction and on your behalf.
            We are not responsible for the content, data practices, availability, or terms of those
            applications. Each connected service operates under its own terms and privacy policy.
            You should review each app&rsquo;s terms before connecting it.
          </p>

          <h2>5. Open-source licence</h2>
          <p>
            Wormhole is provided under the MIT licence. You may use, modify, and distribute it
            subject to the terms of that licence. The software is provided &ldquo;as is,&rdquo;
            without warranty of any kind, express or implied.
          </p>

          <h2>6. Limitation of liability</h2>
          <p>
            To the fullest extent permitted by law, the authors and contributors of Wormhole shall
            not be liable for any direct, indirect, incidental, or consequential damages arising
            from your use of Wormhole or any connected third-party service. You use Wormhole at
            your own risk.
          </p>

          <h2>7. Changes to terms</h2>
          <p>
            These terms may be updated from time to time. We will post notice of significant changes
            on the Wormhole website. Continued use of Wormhole after changes are posted constitutes
            acceptance of the revised terms.
          </p>

          <h2>8. Service availability</h2>
          <p>
            Wormhole is currently in beta. We aim to provide reliable service but do not guarantee
            uninterrupted availability. We may take the service offline for maintenance or updates.
            We will endeavour to provide advance notice of planned downtime.
          </p>

          <h2>9. Contact</h2>
          <p>
            Questions about these terms? Open an issue on the Wormhole GitHub repository or reach
            out through the project page.
          </p>
        </article>
      </main>

      <footer className="border-t border-stone-800 px-6 py-8 lg:px-12">
        <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-stone-500">
          <span>Built on Cloudflare Workers</span>
          <div className="flex gap-6">
            <a href="/privacy" className="transition-colors hover:text-stone-300">Privacy</a>
            <a href="/terms" className="transition-colors hover:text-stone-300">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
