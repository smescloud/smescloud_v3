export default function AboutPage() {
  return (
    <main>
      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-semibold tracking-tight text-slate-900 md:text-5xl">
              Enterprise power for small and medium businesses.
            </h1>
            <p className="mt-5 text-lg leading-7 text-slate-600 md:text-xl md:leading-8">
              We build and operate managed platforms that give small teams the operational capabilities of large
              enterprises — without enterprise cost or complexity.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="/services/Workspace-As-A-Service"
                className="rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:opacity-95"
              >
                Get a Workspace
              </a>
              <a
                href="/contact"
                className="rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50"
              >
                Talk to Us
              </a>
            </div>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-900">Operational clarity</h3>
              <p className="mt-3 text-base leading-6 text-slate-600">
                Managed cloud workspaces that remove platform ambiguity and help teams ship with confidence.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-900">Enterprise-grade foundation</h3>
              <p className="mt-3 text-base leading-6 text-slate-600">
                Enterprise-grade infrastructure built for predictable performance and secure multi-tenant platform
                controls.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-900">Built for small teams</h3>
              <p className="mt-3 text-base leading-6 text-slate-600">
                Production-ready environments that let startups and SaaS teams focus on business outcomes.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-2xl font-semibold tracking-tight text-slate-900">Our Vision</h2>
              <p className="mt-4 text-lg leading-7 text-slate-700">
                To make enterprise-grade operational capability accessible to small and medium businesses, without
                enterprise cost, complexity, or teams.
              </p>
              <p className="mt-3 text-base text-slate-500">
                Business size should never limit access to secure, scalable, and intelligent systems.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-2xl font-semibold tracking-tight text-slate-900">Our Mission</h2>
              <p className="mt-4 text-lg leading-7 text-slate-700">
                We design and operate managed platforms that combine infrastructure, applications, and intelligence —
                so founders and teams can focus on building and running their business, not managing technology.
              </p>
              <ul className="mt-5 space-y-2 text-base text-slate-700">
                <li>Managed, production-ready cloud workspaces for developers and SaaS teams</li>
                <li>Secure, scalable foundations built with enterprise best practices</li>
                <li>Business systems that reduce operational effort instead of increasing it</li>
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {["Security-first", "Reliability", "Simplicity", "Predictable pricing"].map((chip) => (
              <span
                key={chip}
                className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-600"
              >
                {chip}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-2xl font-semibold tracking-tight text-slate-900">What We Offer Today</h2>
              <p className="mt-4 text-lg leading-7 text-slate-700">
                Today, SMESCloud provides Workspace-as-a-Service — secure, isolated, and production-ready environments
                designed for developers, startups, and growing teams.
              </p>
              <ul className="mt-5 space-y-2 text-base text-slate-700">
                <li>Managed cloud workspaces with standardized delivery</li>
                <li>Operational safeguards for a secure multi-tenant platform</li>
                <li>Predictable pricing that scales with real usage</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-2xl font-semibold tracking-tight text-slate-900">What We’re Building Next</h2>
              <p className="mt-4 text-lg leading-7 text-slate-700">
                We are expanding the platform to include AI-powered ERP and AI-powered CRM systems designed
                specifically for small and medium businesses — tools that simplify operations, decision-making, and
                growth without enterprise overhead.
              </p>
              <ul className="mt-5 space-y-2 text-base text-slate-700">
                <li>Connected business systems designed for clarity</li>
                <li>Fewer handoffs between tools and teams</li>
                <li>Operational intelligence without additional complexity</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-8 md:p-10">
            <div className="max-w-3xl">
              <h2 className="text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
                Ready for enterprise-grade operations without enterprise overhead?
              </h2>
              <p className="mt-4 text-lg leading-7 text-slate-700">
                Start with Workspace-as-a-Service and grow into a platform built for predictable pricing and long-term
                reliability.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="/services/Workspace-As-A-Service"
                  className="rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:opacity-95"
                >
                  Get a Workspace
                </a>
                <a
                  href="/contact"
                  className="rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50"
                >
                  Talk to Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
