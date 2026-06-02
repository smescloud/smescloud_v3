const upcomingCapabilities = [
  {
    title: "Smarter lead prioritization",
    description:
      "Spot high-intent prospects faster with AI-assisted scoring, activity tracking, and deal signals that help your team focus on the right conversations.",
  },
  {
    title: "Automation that saves time",
    description:
      "Reduce repetitive follow-ups with workflow automation for reminders, next steps, task routing, and customer engagement across your sales cycle.",
  },
  {
    title: "Insights that drive action",
    description:
      "Turn pipeline data into practical recommendations with performance insights, trend visibility, and smarter forecasting for growing teams.",
  },
];

export default function AICRMPage() {
  return (
    <section className="content-section bg-white">
      <div className="container py-16 md:py-24">
        <div className="rounded-[2rem] border border-sky-100 bg-gradient-to-br from-white via-sky-50 to-cyan-100 p-8 shadow-sm md:p-12">
          <div className="inline-flex items-center rounded-full border border-amber-200 bg-amber-50 px-4 py-2 text-sm font-semibold uppercase tracking-[0.18em] text-amber-700">
            AI CRM in progress
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-start">
            <div className="max-w-3xl">
              <h1 className="text-4xl font-extrabold leading-tight text-slate-900 md:text-5xl">
                AI Powered CRM built for faster follow-ups, sharper sales focus, and stronger customer relationships.
              </h1>

              <p className="mt-5 text-lg leading-8 text-slate-600">
                Our upcoming AI Powered CRM is designed to help growing businesses capture leads, organize conversations,
                automate repetitive sales work, and turn daily activity into measurable growth.
              </p>

              <p className="mt-4 text-lg leading-8 text-slate-600">
                We are actively building this solution right now. The product is still under development, but the vision is
                clear: a CRM that brings intelligence, speed, and practical automation into one simple workflow.
              </p>
            </div>

            <div className="rounded-[1.75rem] bg-slate-900 p-6 text-white shadow-xl shadow-slate-900/15">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-300">Something exciting is on the way</p>
              <h2 className="mt-4 text-2xl font-bold leading-tight">We are building AI Powered CRM now.</h2>
              <p className="mt-4 text-sm leading-7 text-slate-300">
                Intelligent lead scoring, guided follow-ups, automation flows, and smart sales insights are all part of what
                is being crafted behind the scenes.
              </p>
              <div className="mt-5 rounded-2xl border border-white/10 bg-white/10 px-4 py-4 text-sm font-medium leading-6 text-cyan-50">
                This page is a live preview while development is in progress. More updates and features will be revealed soon.
              </div>
            </div>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {upcomingCapabilities.map((capability) => (
              <article
                key={capability.title}
                className="rounded-[1.5rem] border border-white/70 bg-white/80 p-6 shadow-sm backdrop-blur"
              >
                <h3 className="text-xl font-bold text-slate-900">{capability.title}</h3>
                <p className="mt-3 text-base leading-7 text-slate-600">{capability.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
