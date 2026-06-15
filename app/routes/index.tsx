import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Nav */}
      <header className="flex items-center justify-between px-6 py-5 lg:px-12">
        <a href="/" className="flex items-center gap-2.5 font-semibold text-lg tracking-tight text-white">
          <WormholeIcon />
          wormhole
        </a>
        <nav className="flex items-center gap-6 text-sm">
          <a
            href="https://mcp.menuvlog.com"
            className="rounded-lg border border-violet-500/30 px-4 py-1.5 font-medium text-violet-300 transition-colors hover:border-violet-400 hover:text-violet-200"
          >
            Log In
          </a>
          <a href="/privacy" className="text-stone-400 transition-colors hover:text-white">
            Privacy
          </a>
          <a href="/terms" className="text-stone-400 transition-colors hover:text-white">
            Terms
          </a>
        </nav>
      </header>

      {/* Hero */}
      <main className="flex flex-1 flex-col items-center justify-center px-6 pb-24 pt-12 lg:px-12">
        <div className="max-w-3xl text-center">
          <h1 className="text-5xl font-extrabold leading-tight tracking-tight text-white sm:text-6xl lg:text-7xl">
            Connect your tools{" "}
            <span className="bg-gradient-to-r from-violet-500 to-blue-500 bg-clip-text text-transparent">
              to your agents
            </span>
          </h1>

          <p className="mt-6 text-lg leading-relaxed text-stone-400 sm:text-xl">
            Sign up, connect your SaaS apps, and your AI agent gets instant access.
            No code, no deploy, no infrastructure.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#signup"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-6 py-3 font-medium text-white transition-opacity hover:opacity-90"
            >
              Get started
            </a>
            <a
              href="#how-it-works"
              className="inline-flex items-center gap-2 rounded-xl border border-stone-800 px-6 py-3 font-medium text-stone-300 transition-colors hover:border-stone-600 hover:text-white"
            >
              How it works
            </a>
          </div>
        </div>

        {/* How it works */}
        <section id="how-it-works" className="mt-32 w-full max-w-5xl">
          <h2 className="text-center text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Three steps
          </h2>

          <div className="mt-16 grid gap-8 sm:grid-cols-3">
            <StepCard
              step="01"
              title="Create your account"
              description="Sign up in 30 seconds. You get a personal MCP endpoint that your AI agents connect to. Nothing to install, nothing to configure."
              icon={<PlugIcon />}
            />
            <StepCard
              step="02"
              title="Connect your apps"
              description="Pick from Google Workspace, Notion, Slack, and more. One-click OAuth. You review every permission before granting access."
              icon={<ShieldIcon />}
            />
            <StepCard
              step="03"
              title="Your agent is ready"
              description="Paste your MCP endpoint URL into any AI agent. It discovers all your connected apps and tools instantly. No per-app wiring."
              icon={<SparkleIcon />}
            />
          </div>
        </section>

        {/* Top 10 integrations */}
        <section className="mt-32 w-full max-w-5xl">
          <h2 className="text-center text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Top 10 integrations
          </h2>
          <p className="mt-4 text-center text-stone-400">
            Starting with these ten. Each integration is built and maintained by us. You just click connect.
          </p>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            <AppCard
              name="Google Workspace"
              description="Gmail, Calendar, Drive"
              color="bg-blue-500/10 text-blue-400 border-blue-500/20"
            />
            <AppCard
              name="Notion"
              description="Notes, docs, wikis"
              color="bg-zinc-500/10 text-zinc-400 border-zinc-500/20"
            />
            <AppCard
              name="Slack"
              description="Messages, channels"
              color="bg-green-500/10 text-green-400 border-green-500/20"
            />
            <AppCard
              name="GitHub"
              description="Repos, issues, PRs"
              color="bg-purple-500/10 text-purple-400 border-purple-500/20"
            />
            <AppCard
              name="Linear"
              description="Project tracking"
              color="bg-indigo-500/10 text-indigo-400 border-indigo-500/20"
            />
            <AppCard
              name="Stripe"
              description="Payments, invoices"
              color="bg-teal-500/10 text-teal-400 border-teal-500/20"
            />
            <AppCard
              name="Airtable"
              description="Spreadsheets, databases"
              color="bg-orange-500/10 text-orange-400 border-orange-500/20"
            />
            <AppCard
              name="Salesforce"
              description="CRM, pipelines"
              color="bg-sky-500/10 text-sky-400 border-sky-500/20"
            />
            <AppCard
              name="HubSpot"
              description="Marketing, sales"
              color="bg-amber-500/10 text-amber-400 border-amber-500/20"
            />
            <AppCard
              name="Jira"
              description="Issues, sprints"
              color="bg-blue-500/10 text-blue-400 border-blue-500/20"
            />
          </div>
        </section>

        {/* Your data stays yours */}
        <section className="mt-32 w-full max-w-5xl">
          <h2 className="text-center text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Your data stays yours
          </h2>
          <p className="mt-4 text-center text-stone-400">
            Wormhole proxies your data in real time. Nothing is stored on our databases.
          </p>

          <div className="mt-14 grid gap-8 sm:grid-cols-3">
            <div className="text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-500/10 text-violet-400">
                <EyeIcon />
              </div>
              <h3 className="mt-5 font-semibold text-white">Read-only by default</h3>
              <p className="mt-2 text-sm text-stone-400">
                Your agent can read your calendar, drafts, and files. It cannot modify, delete, or send anything unless you say so.
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-500/10 text-violet-400">
                <ServerIcon />
              </div>
              <h3 className="mt-5 font-semibold text-white">No data stored</h3>
              <p className="mt-2 text-sm text-stone-400">
                Wormhole proxies requests in real time. Your OAuth tokens and app data never touch our databases. We do not store, cache, or log your SaaS data.
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-500/10 text-violet-400">
                <RevokeIcon />
              </div>
              <h3 className="mt-5 font-semibold text-white">Revoke access anytime</h3>
              <p className="mt-2 text-sm text-stone-400">
                One click disconnects any app and permanently deletes its tokens. You are always in control.
              </p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section id="signup" className="mt-32 w-full max-w-3xl text-center">
          <div className="rounded-3xl border border-stone-800 bg-gradient-to-b from-stone-900 to-stone-950 p-12 sm:p-16">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Ready to connect your apps?
            </h2>
            <p className="mt-4 text-lg text-stone-400">
              Create your account in 30 seconds. Your personal MCP endpoint is waiting.
            </p>
            <a
              href="#"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-8 py-4 text-lg font-semibold text-white transition-opacity hover:opacity-90"
            >
              Join the waitlist
            </a>
            <p className="mt-4 text-sm text-stone-600">
              No credit card required. Free during beta.
            </p>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-stone-800 px-6 py-8 lg:px-12">
        <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-stone-500">
          <span>Built on Cloudflare Workers</span>
          <div className="flex gap-6">
            <a href="/privacy" className="transition-colors hover:text-stone-300">
              Privacy
            </a>
            <a href="/terms" className="transition-colors hover:text-stone-300">
              Terms
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function StepCard({ step, title, description, icon }: { step: string; title: string; description: string; icon: React.ReactNode }) {
  return (
    <div className="group relative rounded-2xl border border-stone-800 bg-stone-900/40 p-8 transition-colors hover:border-stone-700">
      <span className="font-mono text-xs font-medium tracking-widest text-violet-400">
        {step}
      </span>
      <div className="mt-4 flex items-center gap-3">
        <span className="text-violet-400">{icon}</span>
        <h3 className="text-xl font-semibold text-white">{title}</h3>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-stone-400">{description}</p>
    </div>
  );
}

function AppCard({ name, description, color }: { name: string; description: string; color: string }) {
  return (
    <div className={`rounded-xl border bg-stone-900/40 px-5 py-4 transition-colors hover:border-stone-600 ${color}`}>
      <span className="font-semibold text-sm text-white">{name}</span>
      <p className="mt-1 text-xs text-stone-400">{description}</p>
    </div>
  );
}

// ── SVG Icons ──

function WormholeIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="10" stroke="url(#wh-g)" strokeWidth="2" />
      <circle cx="12" cy="12" r="5" stroke="url(#wh-g)" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="2" fill="url(#wh-g)" />
      <defs>
        <linearGradient id="wh-g" x1="2" y1="2" x2="22" y2="22">
          <stop stopColor="#7c3aed" />
          <stop offset="1" stopColor="#3b82f6" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function PlugIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22v-5" />
      <path d="M9 8V2" />
      <path d="M15 8V2" />
      <path d="M18 8v3a6 6 0 0 1-12 0V8" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function SparkleIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
      <path d="M5 3v4" />
      <path d="M19 17v4" />
      <path d="M3 5h4" />
      <path d="M17 19h4" />
    </svg>
  );
}

function EyeIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function ServerIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
      <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
      <line x1="6" y1="6" x2="6.01" y2="6" />
      <line x1="6" y1="18" x2="6.01" y2="18" />
    </svg>
  );
}

function RevokeIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4" />
    </svg>
  );
}
