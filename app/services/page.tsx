const SERVICES = [
  {
    label: "NAMESPACE-AS-A-SERVICE",
    title: "Workspace as a Service",
    description: "Deploy secure, production-ready workspaces in minutes, not weeks.",
    bullets: ["Isolated by default", "GitOps-ready pipelines", "Custom domains + HTTPS"],
    price: "From $9/mo",
    href: "/services/Workspace-As-A-Service",
    icon: <WorkspaceIcon className="h-6 w-6" />,
  },
  {
    label: "DATABASE-AS-A-SERVICE",
    title: "Database-As-A-Service",
    description: "Provision PostgreSQL or MySQL with backups, monitoring, and upgrades.",
    bullets: ["Automated backups", "High availability options", "Encrypted at rest"],
    price: "From $19/mo",
    href: "/services",
    icon: <DatabaseIcon className="h-6 w-6" />,
  },
];

const OUTCOMES = [
  {
    title: "Launch faster",
    body: "Deploy with managed cloud workspaces and remove platform overhead.",
    detail: "Ship reliably with fewer handoffs and clearer ownership.",
    icon: <RocketIcon className="h-6 w-6" />,
  },
  {
    title: "Safer by default",
    body: "Run on a secure multi-tenant platform with isolation and guardrails.",
    detail: "Protect services with policy-driven access and quotas.",
    icon: <LockIcon className="h-6 w-6" />,
  },
  {
    title: "Predictable costs",
    body: "Keep spend under control with predictable pricing and clear limits.",
    detail: "Scale only when usage demands it.",
    icon: <CoinIcon className="h-6 w-6" />,
  },
];

export default function ServicesPage() {
  return (
    <main className="bg-white">
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
              SMEsCloud · Enterprise Power, SMB Price
            </p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-900 md:text-5xl">
              Services that help you ship faster, stay secure, and control costs.
            </h1>
            <p className="mt-4 text-lg leading-7 text-slate-600">
              Choose Workspace-as-a-Service, managed cloud workspaces, and enterprise-grade infrastructure built for
              secure multi-tenant platform operations and predictable pricing.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#pricing"
                className="rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:opacity-95"
              >
                View Services
              </a>
              <a
                href="/contact"
                className="rounded-2xl border border-indigo-200 bg-white px-5 py-3 text-sm font-semibold text-indigo-700 shadow-sm hover:bg-indigo-50"
              >
                Talk to Us
              </a>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {["GitOps-ready", "Isolated by default", "EU-first hosting"].map((chip) => (
                <span
                  key={chip}
                  className="rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-sm font-semibold text-indigo-700"
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16" id="pricing">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">Services</h2>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {SERVICES.map((service) => (
              <ServiceCard key={service.title} {...service} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">Outcomes that matter</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {OUTCOMES.map((outcome) => (
              <OutcomeBlock key={outcome.title} {...outcome} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-12">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center">
            <h2 className="text-3xl font-semibold tracking-[0.18em] text-slate-700 md:text-4xl">
              TRUSTED BY TEAMS LIKE
            </h2>
          </div>
          <div className="mt-8 overflow-hidden">
            <div className="logo-marquee flex gap-6">
              {[
                "Nimble",
                "Cloudbase",
                "Bluecore",
                "Orbit",
                "Northwind",
                "Stackline",
                "Parallel",
                "Mosaic",
                "Aurora",
                "Lightgrid",
                "Summit",
                "Vector",
              ].map((name) => (
                <div
                  key={name}
                  className="flex h-12 items-center justify-center rounded-full border border-slate-200 bg-white px-6 text-sm font-semibold text-slate-500"
                >
                  {name}
                </div>
              ))}
              {[
                "Nimble",
                "Cloudbase",
                "Bluecore",
                "Orbit",
                "Northwind",
                "Stackline",
                "Parallel",
                "Mosaic",
                "Aurora",
                "Lightgrid",
                "Summit",
                "Vector",
              ].map((name, index) => (
                <div
                  key={`${name}-${index}`}
                  className="flex h-12 items-center justify-center rounded-full border border-slate-200 bg-white px-6 text-sm font-semibold text-slate-500"
                >
                  {name}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

type ServiceCardProps = {
  label: string;
  title: string;
  description: string;
  bullets: string[];
  price: string;
  href: string;
  icon: React.ReactNode;
};

function ServiceCard({
  label,
  title,
  description,
  bullets,
  price,
  href,
  icon,
}: ServiceCardProps) {
  return (
    <div className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-slate-300 hover:shadow-md">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3 text-slate-900">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-50 text-slate-700 ring-1 ring-slate-200">
            {icon}
          </div>
          <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</span>
        </div>
      </div>
      <h3 className="mt-4 text-xl font-semibold text-slate-900">{title}</h3>
      <p className="mt-2 text-base text-slate-600">{description}</p>
      <ul className="mt-4 space-y-2 text-sm text-slate-600">
        {bullets.map((item) => (
          <li key={item}>• {item}</li>
        ))}
      </ul>
      <div className="mt-6 flex items-center justify-between text-sm">
        <span className="font-semibold text-slate-900">{price}</span>
        <a className="font-semibold text-indigo-600" href={href}>
          Explore →
        </a>
      </div>
    </div>
  );
}

type OutcomeBlockProps = {
  title: string;
  body: string;
  detail: string;
  icon: React.ReactNode;
};

function OutcomeBlock({ title, body, detail, icon }: OutcomeBlockProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-50 text-slate-700 ring-1 ring-slate-200">
        {icon}
      </div>
      <h3 className="mt-4 text-lg font-semibold text-slate-900">{title}</h3>
      <p className="mt-2 text-base text-slate-600">{body}</p>
      <p className="mt-2 text-sm text-slate-500">{detail}</p>
    </div>
  );
}

function WorkspaceIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M7 20h10" />
      <path d="M9 16v4" />
    </svg>
  );
}

function DatabaseIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <ellipse cx="12" cy="5" rx="7" ry="3" />
      <path d="M5 5v6c0 1.7 3.1 3 7 3s7-1.3 7-3V5" />
      <path d="M5 11v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" />
    </svg>
  );
}

function ToolsIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M14 3l7 7-4 4-7-7z" />
      <path d="M2 22l6-6" />
      <circle cx="7" cy="17" r="2" />
    </svg>
  );
}

function MonitorIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M7 20h10" />
      <path d="M9 16v4" />
      <path d="M7 12l3-3 2 2 4-4" />
    </svg>
  );
}

function ShieldIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6l7-3z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  );
}

function EnterpriseIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M7 7h4v4H7zM13 7h4v4h-4zM7 13h4v4H7zM13 13h4v4h-4z" />
    </svg>
  );
}

function RocketIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M5 19l4-4" />
      <path d="M15 5l4 4" />
      <path d="M6 14l4 4 8-8-4-4-8 8z" />
      <path d="M12 3c3 0 6 3 6 6" />
    </svg>
  );
}

function LockIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="5" y="11" width="14" height="9" rx="2" />
      <path d="M8 11V8a4 4 0 1 1 8 0v3" />
    </svg>
  );
}

function CoinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="12" cy="12" r="8" />
      <path d="M9 10h6" />
      <path d="M9 14h6" />
    </svg>
  );
}
