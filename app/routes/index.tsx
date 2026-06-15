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
        <a
          href="https://github.com/adhutsv/wormhole"
          className="text-sm text-stone-400 transition-colors hover:text-white"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>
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
            One endpoint. All your Cloudflare services and Google Workspace,
            accessible through a single MCP interface. No more wiring up
            individual integrations for every tool your agents need.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://github.com/adhutsv/wormhole"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-6 py-3 font-medium text-white transition-opacity hover:opacity-90"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
              </svg>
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
              title="Connect"
              description="Add your Cloudflare account with an API token. Connect Google Workspace with OAuth — read-only access to Gmail, Calendar, and Drive."
              icon={<PlugIcon />}
            />
            <StepCard
              step="02"
              title="Authorise"
              description="Wormhole handles OAuth tokens and API keys securely in your own Cloudflare Worker. No data leaves your infrastructure."
              icon={<ShieldIcon />}
            />
            <StepCard
              step="03"
              title="Use"
              description="Your AI agents discover all available tools through a single MCP endpoint. No per-tool wiring, no vendor lock-in."
              icon={<SparkleIcon />}
            />
          </div>
        </section>

        {/* Supported services */}
        <section className="mt-32 w-full max-w-5xl">
          <h2 className="text-center text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Supported services
          </h2>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <ServiceBadge name="Cloudflare API" icon={<CloudflareIcon />} />
            <ServiceBadge name="Gmail" icon={<GmailIcon />} />
            <ServiceBadge name="Calendar" icon={<CalendarIcon />} />
            <ServiceBadge name="Drive" icon={<DriveIcon />} />
          </div>
        </section>

        {/* Architecture */}
        <section className="mt-32 w-full max-w-5xl">
          <h2 className="text-center text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Runs on your infrastructure
          </h2>

          <p className="mt-6 text-center text-lg text-stone-400">
            Wormhole is a single Cloudflare Worker. You deploy it once, and it
            becomes the gateway between your agents and your services. No
            third-party services, no data egress, no usage limits.
          </p>

          <div className="mt-10 overflow-hidden rounded-2xl border border-stone-800 bg-stone-900/50 p-6">
            <pre className="overflow-x-auto text-sm text-stone-300">
              <code className="font-mono">{`# Deploy in under a minute
npx wrangler deploy

# Your agents connect to
https://mcp.yourdomain.com/mcp

# Tools are auto-discovered
→ gmail_list_drafts
→ calendar_list_events
→ drive_list_files
→ cloudflare-api_search
→ ...and any MCP server you add`}</code>
            </pre>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-stone-800 px-6 py-8 lg:px-12">
        <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-stone-500">
          <span>Wormhole — open source MCP gateway</span>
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

function ServiceBadge({ name, icon }: { name: string; icon: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-stone-800 bg-stone-900/40 px-5 py-4 transition-colors hover:border-stone-700">
      <span className="text-stone-400">{icon}</span>
      <span className="font-medium text-stone-200">{name}</span>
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

function CloudflareIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M16.509 16.845c.148-.507.091-.97-.155-1.316-.225-.317-.605-.499-1.062-.52l-8.66-.113a.156.156 0 0 1-.133-.07.194.194 0 0 1-.02-.156.239.239 0 0 1 .203-.156l8.736-.114c1.033-.049 2.005-.393 2.758-1.002.855-.71 1.373-1.678 1.49-2.847a4.17 4.17 0 0 0-.986-3.004 4.34 4.34 0 0 0-2.902-1.606h-.014c-.02 0-.035-.014-.042-.029a4.807 4.807 0 0 0-.176-.344 5.954 5.954 0 0 0-1.266-1.68C14.093 4.69 12.614 4.04 11.003 4c-2.037-.07-3.867.844-4.92 2.31a5.04 5.04 0 0 0-.098.134c-.014.02-.035.02-.049.014a2.857 2.857 0 0 0-.218-.07c-.507-.142-1.028-.17-1.541-.085a3.921 3.921 0 0 0-2.58 1.569C.63 9.036.317 10.628.817 12.176c.493 1.527 1.59 2.607 3.06 3.08a14.94 14.94 0 0 0 2.835.578l1.674.17c.077.008.12.085.07.142-.803.994-1.787 2.425-2.187 3.558-.401 1.132-.148 1.894.908 1.894.732 0 1.864-.606 3.121-2.254.247-.324.486-.662.718-1.008l.028-.042c.014-.021.035-.028.056-.014.225.148.486.247.753.296.514.099 1.028.078 1.52-.056.507-.141.936-.38 1.273-.704.344-.324.605-.718.774-1.161z" />
    </svg>
  );
}

function GmailIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z" />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  );
}

function DriveIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M4.433 22.396l4-6.929H24l-4 6.929H4.433zm3.566-6.929l-4-6.929L12.965 1.61l4 6.929-8.966 3.928zM13.568 7.54l4-6.929L24 4.608l-4 6.929-6.432-3.997z" />
    </svg>
  );
}
