import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/privacy")({
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <div className="min-h-screen">
      <header className="flex items-center px-6 py-5 lg:px-12">
        <a href="/" className="text-sm text-stone-400 transition-colors hover:text-white">
          &larr; Back
        </a>
      </header>

      <main className="mx-auto max-w-3xl px-6 pb-24 lg:px-12">
        <article className="prose prose-invert prose-stone max-w-none">
          <h1>Privacy Policy</h1>
          <p className="text-stone-400">Last updated: June 2026</p>
          <p>
            Wormhole (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;) is an open-source MCP gateway you deploy on
            your own Cloudflare infrastructure. This privacy policy explains how we handle data when you use
            the Wormhole Worker.
          </p>

          <h2>Data we access</h2>
          <p>
            Wormhole accesses the following Google Workspace data on your behalf, strictly through the OAuth tokens
            you provide during setup:
          </p>
          <ul>
            <li><strong>Gmail drafts</strong> — read-only access to draft email metadata and content</li>
            <li><strong>Calendar events</strong> — read-only access to event summaries, times, and attendees</li>
            <li><strong>Drive files</strong> — read-only access to file metadata for files you have created or opened with this app</li>
          </ul>

          <h2>How we use data</h2>
          <p>
            All data accessed through Wormhole is processed solely to fulfil the tool requests made by your AI agents.
            Data is fetched in real time from Google APIs and returned directly to the requesting agent. Wormhole does not
            store, cache, or retain any Google Workspace data beyond the duration of a single request.
          </p>

          <h2>Data storage</h2>
          <p>
            The only data Wormhole stores persistently in your Cloudflare Worker are OAuth tokens (encrypted at rest by
            Cloudflare Durable Objects) and server configuration metadata. No email content, calendar details, or file
            contents are stored.
          </p>

          <h2>Third-party sharing</h2>
          <p>
            Wormhole does not share your data with any third party. The Worker runs entirely on your own Cloudflare
            account. No data is sent to external analytics, monitoring, or advertising services.
          </p>

          <h2>Your control</h2>
          <p>
            You can revoke Wormhole&rsquo;s access to your Google account at any time through your
            Google account permissions page. Disconnecting a service in the Wormhole dashboard immediately
            deletes the associated OAuth tokens.
          </p>

          <h2>Contact</h2>
          <p>
            Wormhole is maintained as an open-source project. For privacy-related inquiries,
            open an issue on the GitHub repository.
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
