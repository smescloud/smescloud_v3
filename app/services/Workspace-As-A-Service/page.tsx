"use client";

import React, { useEffect, useMemo, useState } from "react";

/**
 * SMESCloud - Workspace as a Service (single-page wireframe)
 * Goal: Kubespaces-style density (big type, crisp copy, minimal sections)
 * - ONE page combining Features + Plans
 * - ONLY 3 sections: Hero, What you get, Plans
 * - No Kubernetes words on-page (no "namespace", "cluster", etc.)
 * - Tailwind only
 */

type TierKey = "essentials" | "starter" | "growth" | "premium" | "enterprise";

type Tier = {
  key: TierKey;
  name: string;
  resources: string;
  priceMonthly?: string;
  priceAnnual?: string;
  summary: string;
  details: string[];
  cta: string;
  note?: string;
};

const TIERS: Tier[] = [
  {
    key: "essentials",
    name: "Essentials",
    resources: "1 vCPU - 2 GB RAM - 20 GB Storage",
    priceMonthly: "$12 USD",
    priceAnnual: "$9 USD",
    summary: "For learning, prototyping, and lightweight demos.",
    details: [
      "Ideal for students, learners, and early prototypes",
      "Run small APIs, web apps, or proof-of-concepts",
      "Not intended for heavy workload",
    ],
    cta: "Deploy Now",
  },
  {
    key: "starter",
    name: "Starter",
    resources: "2 vCPU - 4 GB RAM - 40 GB Storage",
    priceMonthly: "$25 USD",
    priceAnnual: "$19 USD",
    summary: "For active development, testing, and UAT workloads.",
    details: [
      "Suitable for real application development",
      "Supports background jobs and databases",
      "Commonly used for Quick Demos",
    ],
    cta: "Deploy Now",
  },
  {
    key: "growth",
    name: "Growth",
    resources: "4 vCPU - 8 GB RAM - 80 GB Storage",
    priceMonthly: "$45 USD",
    priceAnnual: "$39 USD",
    summary: "For production workloads with real users.",
    details: [
      "Designed for production web and mobile backends",
      "Stable resource ratios for predictable performance",
      "Used by teams shipping real products",
    ],
    cta: "Deploy Now",
  },
  {
    key: "premium",
    name: "Premium",
    resources: "8 vCPU - 16 GB RAM - 160 GB Storage",
    priceMonthly: "$60 USD",
    priceAnnual: "$50 USD",
    summary: "For high-traffic or resource-intensive applications.",
    details: [
      "Handles heavier workloads and higher concurrency",
      "Suitable for growing SaaS products and data-heavy apps",
      "For serious production workloads with high user traffic",
    ],
    cta: "Deploy Now",
  },
  {
    key: "enterprise",
    name: "Enterprise",
    resources: "Custom",
    summary:
      "If your workload requires non-standard resources (for example, memory-heavy or storage-heavy applications), you can request a custom environment.",
    details: [
      "We review all requests manually to ensure platform stability",
      "We confirm feasibility and pricing before provisioning",
    ],
    cta: "Let's Discuss",
    note: "Need a custom environment?",
  },
];

export default function WorkspaceAsAServiceOnePager() {
  const [tierKey, setTierKey] = useState<TierKey>("starter");
  const tier = useMemo(() => TIERS.find((t) => t.key === tierKey)!, [tierKey]);
  const [billing, setBilling] = useState<"monthly" | "annually">("annually");
  const [slideIndex, setSlideIndex] = useState(0);
  const slides = [
    {
      title: "Go live in minutes - connect Git, apply our template, deploy.",
      subtitle: "Live URL + HTTPS included",
    },
    {
      title: "GitOps by default - changes sync automatically, rollback by reverting a commit.",
      subtitle: "Rollback = revert a commit",
    },
    {
      title: "Secure by default - HTTPS, SSO, isolation, predictable limits.",
      subtitle: "Isolated workspace per app",
    },
    {
      title: "Pricing you can predict - pick a tier, scale inside plan limits.",
      subtitle: "Upgrade anytime to meet real user workloads",
    },
  ];
  const totalSlides = slides.length;
  const steps = [
    {
      t: "Connect GitHub",
      d: "Link your repo and choose a branch.",
      icon: <GitHubIcon className="h-6 w-6" />,
    },
    {
      t: "Click Sync",
      d: "We pull your repo and apply the template.",
      icon: <SyncIcon className="h-6 w-6" />,
    },
    {
      t: "Go live",
      d: "Your app deploys with HTTPS + domain support.",
      icon: <LiveIcon className="h-6 w-6" />,
    },
  ];

  useEffect(() => {
    const id = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % totalSlides);
    }, 6500);
    return () => clearInterval(id);
  }, [totalSlides]);

  return (
    <div className="min-h-screen bg-white text-[14px] text-slate-900">
      {/* NAV */}
      <div className="sticky top-0 z-20 border-b border-slate-200 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-center px-4 py-2">
          <div className="nav-tabs flex items-center gap-6 text-[20px] font-semibold text-slate-700">
            <a href="#features" className="nav-tab">Features</a>
            <a href="#how-it-works" className="nav-tab">How it works</a>
            <a href="#plans" className="nav-tab">Pricing</a>
          </div>
        </div>
      </div>

      {/* SECTION 1 - HERO */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-6xl px-4 pt-12 pb-10 md:pt-20">
          <div className="flex flex-col items-center text-center">
            <h1 className="hero-headline mx-auto max-w-5xl text-[40px] font-black tracking-[-0.01em] leading-[1.04] md:text-[72px] lg:text-[82px]">
              <span className="block">Push Code to Git</span>
              <span className="block">Go Live in Minutes</span>
            </h1>
            <p className="hero-subhead mt-5 max-w-3xl text-[16px] leading-7 text-slate-600 md:text-[20px] md:leading-8">
              Create a secure, isolated workspace in minutes. Deploy from Git. Get HTTPS and a custom domain by default.
            </p>

            <div className="mt-8 w-full max-w-4xl">
              <div className="p-4">
                <div className="relative overflow-hidden">
                  <div
                    className="flex transition-transform duration-700 ease-out"
                    style={{ transform: `translateX(-${slideIndex * 100}%)` }}
                  >
                    {slides.map((slide) => (
                      <div key={slide.title} className="w-full flex-none">
                        <div className="p-6 md:p-8">
                          <div className="text-[18px] font-semibold text-slate-900 md:text-[22px]">
                            {slide.title}
                          </div>
                          <div className="mt-2 text-[12px] text-slate-600 md:text-[14px]">
                            {slide.subtitle}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-2 flex items-center justify-center gap-2">
                  {slides.map((_, index) => (
                    <button
                      key={`dot-${index}`}
                      type="button"
                      onClick={() => setSlideIndex(index)}
                      className={
                        "h-2 w-2 rounded-full transition " +
                        (index === slideIndex ? "bg-slate-900" : "bg-slate-300 hover:bg-slate-400")
                      }
                      aria-label={`Go to slide ${index + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="scroll-mt-24 mx-auto max-w-6xl px-4 pb-6">
        <div className="text-center">
          <h2 className="text-[20px] font-semibold tracking-tight text-slate-900 md:text-[28px]">How it works</h2>
          <p className="mx-auto mt-2 max-w-2xl text-[13px] leading-6 text-slate-600 md:text-[15px]">
            From repo to a live, isolated workspace in three steps.
          </p>
        </div>
        <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:gap-6">
            {steps.map((x, index) => (
              <React.Fragment key={x.t}>
                <div className="flex items-start gap-4 md:flex-1 md:flex-col md:items-center md:text-center">
                  <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-slate-300 bg-white text-slate-900">
                    {x.icon}
                    <div className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-white text-[12px] font-semibold text-slate-700 ring-1 ring-slate-300">
                      {index + 1}
                    </div>
                  </div>
                  <div>
                    <div className="text-[15px] font-semibold text-slate-900">{x.t}</div>
                    <div className="mt-1 text-[13px] leading-5 text-slate-600">{x.d}</div>
                  </div>
                </div>
                {index < steps.length - 1 ? (
                  <div className="hidden md:flex md:mt-4 items-center justify-center">
                    <ArrowRightIcon className="h-7 w-16 text-slate-900" />
                  </div>
                ) : null}
              </React.Fragment>
            ))}
          </div>
        </div>

      </section>

      {/* SECTION 2 - FEATURES (CRISP) */}
      <section id="features" className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <div className="inline-flex rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-white shadow-sm">
              Focus on what matters
            </div>
            <h2 className="mt-4 text-[22px] font-semibold tracking-tight md:text-[30px]">
              A better way to ship.
            </h2>
            <p className="mt-4 max-w-xl text-[14px] leading-6 text-slate-600 md:text-[16px] md:leading-7">
              You don't need to build an internal platform first. Start with a clean workspace and deploy like a pro.
            </p>

            <div className="mt-6 space-y-3 text-[14px] text-slate-700">
              <Check icon={<GlobeLockIcon className="h-5 w-5" />}>
                Bring your own domain - HTTPS included.
              </Check>
              <Check icon={<ShieldIcon className="h-5 w-5" />}>
                Isolation + access controls built-in.
              </Check>
              <Check icon={<GitBranchIcon className="h-5 w-5" />}>
                Deploy from Git, rollback by reverting a commit.
              </Check>
              <Check icon={<ScaleIcon className="h-5 w-5" />}>
                Scale resources inside your plan limits.
              </Check>
            </div>
          </div>

          {/* Feature grid */}
          <div className="grid gap-4 md:grid-cols-2">
            <FeatureCard
              title="Isolation"
              desc="Separate workspaces for clients, features, or environments."
              icon={<IsolationIcon className="h-6 w-6" />}
            />
            <FeatureCard
              title="Automatic routing"
              desc="Templates handle public access and HTTPS."
              icon={<RoutingIcon className="h-6 w-6" />}
            />
            <FeatureCard
              title="Integrate"
              desc="Use your existing CI (GitHub Actions, GitLab, etc.)."
              icon={<IntegrateIcon className="h-6 w-6" />}
            />
            <FeatureCard
              title="Monitor"
              desc="Visibility into logs and resource usage (plan-based)."
              icon={<MonitorIcon className="h-6 w-6" />}
            />
          </div>
        </div>
      </section>

      {/* SECTION 3 - PLANS */}
      <section id="plans" className="scroll-mt-24 mx-auto max-w-6xl px-4 pb-16 pt-10">
        <div className="text-center">
          <h2 className="text-[22px] font-semibold tracking-tight md:text-[30px]">Choose a workspace tier</h2>
          <p className="mx-auto mt-4 max-w-2xl text-[14px] leading-6 text-slate-600 md:text-[16px] md:leading-7">
            Select the resources that match your workload and deploy in minutes.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-[13px] font-semibold text-slate-600 md:text-[14px]">
            <span className={billing === "monthly" ? "text-slate-900" : ""}>Billed Monthly</span>
            <button
              type="button"
              role="switch"
              aria-checked={billing === "annually"}
              onClick={() => setBilling((prev) => (prev === "annually" ? "monthly" : "annually"))}
              className="relative h-8 w-14 rounded-full bg-slate-900/80 p-1 transition"
            >
              <span
                className={
                  "block h-6 w-6 rounded-full bg-white shadow transition " +
                  (billing === "annually" ? "translate-x-6" : "translate-x-0")
                }
              />
            </button>
            <span className={billing === "annually" ? "text-slate-900" : ""}>Billed Annually</span>
          </div>
        </div>

        <div className="mt-10 grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-5">
          {TIERS.map((t) => {
            const active = t.key === tierKey;
            const isPopular = t.key === "growth";
            const price = billing === "monthly" ? t.priceMonthly : t.priceAnnual;
            return (
              <label
                key={t.key}
                className={
                  "relative cursor-pointer rounded-3xl border bg-white p-6 pt-8 transition shadow-sm hover:shadow-md min-h-[220px] flex flex-col " +
                  (active ? "border-indigo-500 ring-1 ring-indigo-100" : "border-slate-200")
                }
              >
                {isPopular ? (
                  <div className="absolute left-1/2 -top-3 -translate-x-1/2 whitespace-nowrap rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-1 text-[11px] font-semibold uppercase tracking-wide text-white shadow-sm">
                    Most Popular
                  </div>
                ) : null}
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-[22px] font-semibold tracking-tight leading-tight">{t.name}</div>
                    <div className="mt-2 text-[14px] text-slate-600">{t.resources}</div>
                    {price ? (
                      <div className="mt-3 text-[18px] font-semibold text-slate-900">{price}</div>
                    ) : null}
                  </div>
                  <input
                    type="radio"
                    name="tier"
                    className="mt-1 h-4 w-4 accent-indigo-600"
                    checked={active}
                    onChange={() => setTierKey(t.key)}
                  />
                </div>
                <div className="mt-4 text-[14px] text-slate-500">{t.summary}</div>
              </label>
            );
          })}
        </div>

        {/* Selected tile */}
        <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="text-[14px] text-slate-500">Selected plan</div>
              <div className="text-[22px] font-semibold tracking-tight">{tier.name}</div>
              <div className="mt-1 text-[14px] text-slate-600">{tier.resources}</div>
              {(billing === "monthly" ? tier.priceMonthly : tier.priceAnnual) ? (
                <div className="mt-2 text-[18px] font-semibold text-slate-900">
                  {billing === "monthly" ? tier.priceMonthly : tier.priceAnnual}
                </div>
              ) : null}
            </div>
            <button className="rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-3 text-[14px] font-semibold text-white shadow-sm hover:opacity-95">
              {tier.cta}
            </button>
          </div>

          <div className="mt-5 text-[14px] text-slate-600">{tier.summary}</div>
          <div className="mt-4 space-y-2 text-[14px] text-slate-700">
            {tier.details.map((detail) => (
              <div key={detail} className="flex gap-2">
                <span className="mt-[7px] h-1.5 w-1.5 rounded-full bg-indigo-300" />
                <span>{detail}</span>
              </div>
            ))}
          </div>
          {tier.note ? (
            <div className="mt-4 text-[14px] font-semibold text-slate-700">{tier.note}</div>
          ) : null}
        </div>
      </section>

      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600&family=Playfair+Display:wght@600;700;800&display=swap");
      `}</style>
      <style jsx>{`
        .hero-headline {
          font-family: "Playfair Display", "Times New Roman", serif;
        }

        .hero-subhead {
          font-family: "Manrope", "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
          font-weight: 500;
        }

        .nav-tabs {
          perspective: 900px;
        }

        .nav-tab {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 6px 12px;
          border-radius: 999px;
          transition: transform 220ms ease, box-shadow 220ms ease, color 220ms ease, background-color 220ms ease;
          transform-style: preserve-3d;
        }

        .nav-tab:hover {
          color: #0f172a;
          background: rgba(15, 23, 42, 0.04);
          transform: translateY(-2px) rotateX(8deg);
          box-shadow: 0 12px 24px rgba(15, 23, 42, 0.18);
        }

      `}</style>
    </div>
  );
}

function FeatureCard({
  title,
  desc,
  icon,
}: {
  title: string;
  desc: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-700 ring-1 ring-indigo-100">
          {icon}
        </div>
        <div>
          <div className="text-[22px] font-semibold tracking-tight leading-tight">{title}</div>
          <div className="mt-1 text-[14px] leading-6 text-slate-600 md:text-[14px] md:leading-6">
            {desc}
          </div>
        </div>
      </div>
    </div>
  );
}

function Check({ children, icon }: { children: React.ReactNode; icon: React.ReactNode }) {
  return (
    <div className="flex gap-3">
      <div className="mt-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-indigo-50 text-indigo-700 ring-1 ring-indigo-100">
        {icon}
      </div>
      <div>{children}</div>
    </div>
  );
}

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.868-.014-1.703-2.782.604-3.369-1.341-3.369-1.341-.455-1.156-1.11-1.465-1.11-1.465-.908-.62.069-.608.069-.608 1.003.07 1.531 1.031 1.531 1.031.892 1.53 2.341 1.088 2.91.832.091-.647.349-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.682-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0 1 12 6.844a9.57 9.57 0 0 1 2.504.337c1.909-1.294 2.748-1.025 2.748-1.025.546 1.377.202 2.394.1 2.647.64.698 1.028 1.591 1.028 2.682 0 3.842-2.338 4.687-4.566 4.935.359.309.678.92.678 1.855 0 1.338-.012 2.418-.012 2.747 0 .268.18.58.688.481A10.004 10.004 0 0 0 22 12c0-5.523-4.477-10-10-10Z" />
    </svg>
  );
}

function SyncIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 12a9 9 0 0 1 15-6" />
      <polyline points="18 3 18 9 12 9" />
      <path d="M21 12a9 9 0 0 1-15 6" />
      <polyline points="6 21 6 15 12 15" />
    </svg>
  );
}

function LiveIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
      <path d="M16.24 7.76a6 6 0 0 1 0 8.48" />
      <path d="M7.76 7.76a6 6 0 0 0 0 8.48" />
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
      <path d="M4.93 4.93a10 10 0 0 0 0 14.14" />
    </svg>
  );
}

function ArrowRightIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M2 12h48" />
      <path d="M44 6l8 6-8 6" />
    </svg>
  );
}

function IsolationIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <rect x="3" y="4" width="8" height="8" rx="2" />
      <rect x="13" y="12" width="8" height="8" rx="2" />
      <rect x="11" y="7" width="2" height="2" rx="1" />
      <rect x="11" y="15" width="2" height="2" rx="1" />
    </svg>
  );
}

function RoutingIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <circle cx="6" cy="6" r="2" />
      <circle cx="18" cy="18" r="2" />
      <path d="M8 6h6a4 4 0 0 1 4 4v6" />
      <path d="M6 8v6a4 4 0 0 0 4 4h6" />
    </svg>
  );
}

function IntegrateIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="7" height="7" rx="2" />
      <rect x="14" y="14" width="7" height="7" rx="2" />
      <rect x="10" y="7" width="8" height="2" rx="1" />
      <rect x="7" y="10" width="2" height="8" rx="1" />
    </svg>
  );
}

function MonitorIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <rect x="7" y="18" width="10" height="2" rx="1" />
      <rect x="11" y="16" width="2" height="4" rx="1" />
      <path d="M7 13l3-3 2 2 4-4" fill="none" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function GlobeLockIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="11" cy="12" r="8" />
      <path d="M3 12h16" />
      <path d="M11 4a12 12 0 0 1 0 16" />
      <path d="M11 4a12 12 0 0 0 0 16" />
      <rect x="16" y="14" width="6" height="5" rx="1" />
      <path d="M17.5 14v-1a1.5 1.5 0 0 1 3 0v1" />
    </svg>
  );
}

function ShieldIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6l7-3z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  );
}

function GitBranchIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="6" cy="6" r="2" />
      <circle cx="18" cy="18" r="2" />
      <circle cx="6" cy="18" r="2" />
      <path d="M6 8v6a4 4 0 0 0 4 4h6" />
      <path d="M6 8a4 4 0 0 1 4-4h6" />
    </svg>
  );
}

function ScaleIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 20h16" />
      <path d="M12 4v14" />
      <path d="M6 10h12" />
      <path d="M8 10l-3 5h6l-3-5z" />
      <path d="M16 10l-3 5h6l-3-5z" />
    </svg>
  );
}
