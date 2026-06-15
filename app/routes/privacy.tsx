import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/privacy")({
  component: PrivacyPage,
});

function PrivacyPage() {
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
          <h1>Privacy Policy</h1>
          <p className="text-stone-400">Last updated: June 2026</p>

          <p>
            Wormhole connects your AI agent to the SaaS apps you use every day. This privacy policy
            explains what data Wormhole accesses, how it is handled, and your rights.
          </p>

          <h2>What data we access</h2>
          <p>
            Wormhole only accesses data you explicitly authorise. When you connect a SaaS app, you
            go through that app&rsquo;s own OAuth consent screen. You see exactly what permissions are
            being requested before you approve. Wormhole never accesses anything beyond the permissions
            you grant.
          </p>
          <p>Examples of what connecting different apps looks like:</p>
          <ul>
            <li>
              <strong>Google Workspace</strong> &mdash; read-only access to draft emails, calendar
              events, and Drive file metadata. No inbox access, no ability to send or delete.
            </li>
            <li>
              <strong>Notion</strong> &mdash; read access to pages and databases you choose to share.
              No ability to create, edit, or delete content.
            </li>
            <li>
              <strong>Slack</strong> &mdash; read channel names, message history, and user profiles.
              No ability to send messages or modify workspace settings.
            </li>
            <li>
              <strong>GitHub</strong> &mdash; read access to repositories, issues, and pull requests.
              No ability to push code or modify repository settings.
            </li>
          </ul>
          <p>
            Every app has its own permission set. You review and approve each one individually. Wormhole
            will never request more than what each integration needs to function.
          </p>

          <h2>How we use your data</h2>
          <p>
            All data accessed through Wormhole is processed solely to fulfil the tool requests made
            by your AI agent. When your agent asks for your calendar events, Wormhole fetches them
            from Google Calendar and returns them directly to the agent. When your agent asks for your
            Notion pages, Wormhole fetches them from Notion and returns them immediately.
          </p>
          <p>
            Data is fetched in real time and returned directly. Wormhole does not store, cache, log,
            or retain any of your SaaS data beyond the duration of a single request.
          </p>

          <h2>What we store</h2>
          <p>
            The only information Wormhole stores persistently is:
          </p>
          <ul>
            <li>
              <strong>OAuth tokens</strong> &mdash; encrypted at rest, used only to authenticate
              API requests on your behalf.
            </li>
            <li>
              <strong>Configuration metadata</strong> &mdash; which apps you have connected and
              basic status information.
            </li>
          </ul>
          <p>
            No email content, calendar details, file contents, messages, or any other application
            data is ever stored.
          </p>

          <h2>Third-party sharing</h2>
          <p>
            Wormhole does not share your data with any third party. Wormhole is a hosted service
            running on Cloudflare Workers. Your tokens and configuration data are stored on
            Wormhole&rsquo;s infrastructure. No data is sent to external analytics, monitoring, or
            advertising services.
          </p>

          <h2>About our infrastructure</h2>
          <p>
            Wormhole is a hosted service. Your OAuth tokens and configuration are stored on
            Wormhole&rsquo;s infrastructure, which runs on Cloudflare Workers. You do not need
            a Cloudflare account to use Wormhole. We manage the infrastructure so you can focus
            on connecting your apps and using your agent.
          </p>

          <h2>Your control</h2>
          <p>
            You are always in control:
          </p>
          <ul>
            <li>
              Revoke access to any connected app at any time through that app&rsquo;s account
              permissions page (for Google: your Google Account security settings; for GitHub:
              your GitHub Applications settings, and so on).
            </li>
            <li>
              Disconnecting an app in the Wormhole dashboard immediately and permanently deletes
              the associated OAuth tokens. No residual access remains.
            </li>
          </ul>

          <h2>Data retention</h2>
          <p>
            OAuth tokens are retained only while an app remains connected. When you disconnect an
            app, all associated tokens are deleted immediately. Application data is never retained
            beyond the duration of a single API request.
          </p>

          <h2>Legal basis (GDPR)</h2>
          <p>
            Wormhole processes data based on your explicit consent, which you provide by connecting
            each SaaS app and approving its specific permissions. You can withdraw consent at any
            time by disconnecting the app.
          </p>

          <h2>Contact</h2>
          <p>
            Wormhole is maintained as an open-source project. For privacy-related inquiries or to
            exercise your data rights, open an issue on our GitHub repository or contact the
            maintainer through the project page.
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
