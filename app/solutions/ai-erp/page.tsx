const upcomingCapabilities = [
  {
    title: "Operational visibility in one place",
    description:
      "Bring finance, operations, and internal workflows into a unified view so teams can track performance, spot delays, and make faster decisions.",
  },
  {
    title: "Automation for repetitive processes",
    description:
      "Reduce manual work with AI-assisted process automation for approvals, task routing, reminders, and recurring operational activities.",
  },
  {
    title: "Smarter forecasting and planning",
    description:
      "Turn day-to-day business data into useful forecasts, trend insights, and planning signals that help leadership stay proactive.",
  },
];

export default function AIERPPage() {
  return (
    <section className="content-section bg-white">
      <div className="container py-16 md:py-24">
        <div className="rounded-[2rem] border border-emerald-100 bg-gradient-to-br from-white via-emerald-50 to-teal-100 p-8 shadow-sm md:p-12">
          <div className="inline-flex items-center rounded-full border border-amber-200 bg-amber-50 px-4 py-2 text-sm font-semibold uppercase tracking-[0.18em] text-amber-700">
            AI ERP in progress
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-start">
            <div className="max-w-3xl">
              <h1 className="text-4xl font-extrabold leading-tight text-slate-900 md:text-5xl">
                AI Powered ERP built for clearer operations, smarter planning, and faster business execution.
              </h1>

              <p className="mt-5 text-lg leading-8 text-slate-600">
                Our upcoming AI Powered ERP is designed to help growing businesses connect operational data, automate repetitive
                processes, improve reporting, and bring more structure to finance and workflow management.
              </p>

              <p className="mt-4 text-lg leading-8 text-slate-600">
                We are actively building this solution right now. The product is still under development, but the goal is
                clear: an ERP experience that combines intelligence, automation, and practical control in one modern platform.
              </p>
            </div>

            <div className="rounded-[1.75rem] bg-slate-900 p-6 text-white shadow-xl shadow-slate-900/15">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-emerald-300">Something powerful is coming</p>
              <h2 className="mt-4 text-2xl font-bold leading-tight">We are building AI Powered ERP now.</h2>
              <p className="mt-4 text-sm leading-7 text-slate-300">
                Intelligent reporting, operational workflows, forecasting support, and AI-assisted automation are all part of
                what is being crafted behind the scenes.
              </p>
              <div className="mt-5 rounded-2xl border border-white/10 bg-white/10 px-4 py-4 text-sm font-medium leading-6 text-emerald-50">
                This page is a live preview while development is in progress. More capabilities, workflows, and updates will be revealed soon.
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
