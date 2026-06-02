"use client";

import Link from "next/link";
import { useDeferredValue, useEffect, useState } from "react";

type GroupId = "workspace" | "crm" | "erp" | "future";

type ResourceGroup = {
  id: GroupId;
  title: string;
  badge: string;
  intro: string;
  href?: string;
  articles: string[];
};

const groups: ResourceGroup[] = [
  {
    id: "workspace",
    title: "Workspace As A Service",
    badge: "Service docs",
    intro: "Deployment, pricing, onboarding, access, and operations for workspace environments.",
    href: "/services/Workspace-As-A-Service",
    articles: ["Overview", "Your First Deployment", "Pricing and Plans", "Custom Domains and HTTPS", "Teams and Access"],
  },
  {
    id: "crm",
    title: "AI Powered CRM",
    badge: "Solution docs",
    intro: "Lead scoring, automation, pipeline visibility, rollout notes, and customer workflow guidance.",
    href: "/solutions/ai-crm",
    articles: ["Overview", "Lead Scoring Basics", "Workflow Automation", "Pipeline Visibility", "Launch Roadmap"],
  },
  {
    id: "erp",
    title: "AI Powered ERP",
    badge: "Solution docs",
    intro: "Operations, automation, reporting, approvals, and rollout guidance for ERP workflows.",
    href: "/solutions/ai-erp",
    articles: ["Overview", "Process Automation", "Reporting and Forecasting", "Roles and Approvals", "Launch Roadmap"],
  },
  {
    id: "future",
    title: "Future Products",
    badge: "Publishing framework",
    intro: "Templates for launch guides, admin docs, troubleshooting, and future product knowledge bases.",
    articles: ["New Product Launch Template", "Admin Guide Template", "Troubleshooting Template", "Integration Guide Template"],
  },
];

const initialOpen: Record<GroupId, boolean> = {
  workspace: true,
  crm: true,
  erp: true,
  future: true,
};

function getTheme(id: GroupId) {
  if (id === "workspace") {
    return {
      icon: "W",
      chip: "border-cyan-200 bg-cyan-50 text-cyan-700",
      iconClass: "border-cyan-200 bg-cyan-100 text-cyan-700",
      surface: "border-cyan-100 from-cyan-50 via-white to-sky-50",
      button: "bg-cyan-600 hover:bg-cyan-700",
    };
  }

  if (id === "crm") {
    return {
      icon: "C",
      chip: "border-amber-200 bg-amber-50 text-amber-700",
      iconClass: "border-amber-200 bg-amber-100 text-amber-700",
      surface: "border-amber-100 from-amber-50 via-white to-orange-50",
      button: "bg-amber-600 hover:bg-amber-700",
    };
  }

  if (id === "erp") {
    return {
      icon: "E",
      chip: "border-emerald-200 bg-emerald-50 text-emerald-700",
      iconClass: "border-emerald-200 bg-emerald-100 text-emerald-700",
      surface: "border-emerald-100 from-emerald-50 via-white to-teal-50",
      button: "bg-emerald-600 hover:bg-emerald-700",
    };
  }

  return {
    icon: "F",
    chip: "border-violet-200 bg-violet-50 text-violet-700",
    iconClass: "border-violet-200 bg-violet-100 text-violet-700",
    surface: "border-violet-100 from-violet-50 via-white to-fuchsia-50",
    button: "bg-violet-600 hover:bg-violet-700",
  };
}

function articleId(groupId: GroupId, article: string) {
  return `${groupId}::${article}`;
}

export default function LearnPage() {
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState(articleId(groups[0].id, groups[0].articles[0]));
  const [openGroups, setOpenGroups] = useState(initialOpen);
  const deferredQuery = useDeferredValue(query);
  const normalizedQuery = deferredQuery.trim().toLowerCase();

  const filteredGroups = groups
    .map((group) => {
      if (!normalizedQuery) return group;
      const groupMatch = `${group.title} ${group.badge} ${group.intro}`.toLowerCase().includes(normalizedQuery);
      const articles = groupMatch ? group.articles : group.articles.filter((article) => article.toLowerCase().includes(normalizedQuery));
      return { ...group, articles };
    })
    .filter((group) => group.articles.length > 0);

  const visibleIds = filteredGroups.flatMap((group) => group.articles.map((article) => articleId(group.id, article)));
  const firstVisibleId = visibleIds[0];

  useEffect(() => {
    if (firstVisibleId && !visibleIds.includes(selectedId)) {
      setSelectedId(firstVisibleId);
    }
  }, [firstVisibleId, selectedId, visibleIds]);

  const selectedEntry =
    groups
      .flatMap((group) => group.articles.map((article) => ({ group, article })))
      .find((entry) => articleId(entry.group.id, entry.article) === selectedId) ??
    { group: groups[0], article: groups[0].articles[0] };

  const activeGroup = selectedEntry.group;
  const activeArticle = selectedEntry.article;
  const activeTheme = getTheme(activeGroup.id);
  const visibleActiveGroup = filteredGroups.find((group) => group.id === activeGroup.id) ?? activeGroup;

  return (
    <section className="bg-[#f5f7fb] py-8 md:py-12">
      <div className="container">
        <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_24px_80px_rgba(15,23,42,0.08)]">
          <div className="flex flex-col gap-4 border-b border-slate-200 px-6 py-4 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-3">
              <span className="text-2xl font-black tracking-tight text-slate-950">Resources</span>
              <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-500">v1.0</span>
            </div>
            <div className="flex flex-wrap items-center gap-5 text-sm font-semibold text-slate-600">
              <a href="#resource-overview" className="transition hover:text-slate-950">Overview</a>
              <a href="#product-index" className="transition hover:text-slate-950">Product Index</a>
              <a href="#publishing-notes" className="transition hover:text-slate-950">Publishing Notes</a>
              <Link href="/contact" className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-slate-50">
                Support
              </Link>
            </div>
          </div>

          <div className="grid lg:grid-cols-[320px_1fr]">
            <aside className="border-b border-slate-200 bg-[#fbfcfe] px-5 py-6 lg:border-b-0 lg:border-r">
              <div className="relative">
                <label className="sr-only" htmlFor="resource-search">Search resources</label>
                <input
                  id="resource-search"
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="What are you looking for?"
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 pr-11 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-300"
                />
                <svg aria-hidden="true" viewBox="0 0 24 24" className="pointer-events-none absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-3.5-3.5" />
                </svg>
              </div>

              <div className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                {normalizedQuery ? `${visibleIds.length} results` : "Documentation sections"}
              </div>

              <div className="mt-4 space-y-5">
                {filteredGroups.map((group) => {
                  const theme = getTheme(group.id);
                  const isOpen = openGroups[group.id];
                  return (
                    <section key={group.id}>
                      <div className="flex items-start justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => setOpenGroups((prev) => ({ ...prev, [group.id]: !prev[group.id] }))}
                          className="flex min-w-0 items-start gap-3 text-left"
                        >
                          <span className={`mt-0.5 inline-flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full border text-xs font-black ${theme.iconClass}`}>
                            {theme.icon}
                          </span>
                          <span className="min-w-0">
                            <span className="block text-[17px] font-semibold text-slate-900">{group.title}</span>
                            <span className="mt-1 block text-xs leading-5 text-slate-500">{group.articles.length} article{group.articles.length === 1 ? "" : "s"}</span>
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setOpenGroups((prev) => ({ ...prev, [group.id]: !prev[group.id] }))}
                          className="rounded-md px-2 py-1 text-lg leading-none text-slate-400 transition hover:text-slate-700"
                          aria-label={isOpen ? `Collapse ${group.title}` : `Expand ${group.title}`}
                        >
                            {isOpen ? "-" : "+"}
                        </button>
                      </div>

                      {isOpen ? (
                        <div className="ml-[18px] mt-3 border-l border-slate-200 pl-4">
                          <div className="space-y-1">
                            {group.articles.map((article) => {
                              const currentId = articleId(group.id, article);
                              const isSelected = currentId === selectedId;
                              return (
                                <button
                                  key={currentId}
                                  type="button"
                                  onClick={() => setSelectedId(currentId)}
                                  className={
                                    "block w-full rounded-xl px-3 py-2 text-left text-sm transition " +
                                    (isSelected ? "bg-slate-950 text-white shadow-sm" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900")
                                  }
                                >
                                  {article}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      ) : null}
                    </section>
                  );
                })}
              </div>
            </aside>

            <main className="px-6 py-6 md:px-8 md:py-8 lg:px-10 lg:py-10">
              {visibleIds.length === 0 ? (
                <div className="flex min-h-[520px] flex-col items-start justify-center">
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">Search results</p>
                  <h1 className="mt-4 text-4xl font-black tracking-tight text-slate-950 md:text-5xl">No matching resources found.</h1>
                  <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">Try another keyword or clear the search to browse the full product structure again.</p>
                  <button type="button" onClick={() => setQuery("")} className="mt-8 rounded-xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
                    Clear search
                  </button>
                </div>
              ) : (
                <>
                  <div className="flex flex-col gap-3 border-b border-slate-200 pb-6 md:flex-row md:items-center md:justify-between">
                    <div>
                      <p className="text-sm font-semibold text-slate-500">Resources / {activeGroup.title}</p>
                      <p className="mt-2 text-sm leading-7 text-slate-600">
                        {normalizedQuery ? `Showing ${visibleIds.length} matching result${visibleIds.length === 1 ? "" : "s"} across the resource library.` : activeGroup.intro}
                      </p>
                    </div>
                    <span className={`rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] ${activeTheme.chip}`}>
                      {activeGroup.badge}
                    </span>
                  </div>

                  <section id="resource-overview" className={`mt-8 rounded-[2rem] border bg-gradient-to-br ${activeTheme.surface} p-6 md:p-8`}>
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">{activeGroup.title}</p>
                    <h1 className="mt-3 text-4xl font-black tracking-[-0.03em] text-slate-950 md:text-5xl">{activeArticle}</h1>
                    <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-700">
                      Use this article to document <span className="font-semibold text-slate-950">{activeArticle.toLowerCase()}</span> for <span className="font-semibold text-slate-950">{activeGroup.title}</span>. Add your real screenshots, step-by-step instructions, prerequisites, and support notes here as the resource library grows.
                    </p>
                    <div className="mt-8 flex flex-wrap gap-3">
                      {activeGroup.href ? (
                        <Link href={activeGroup.href} className={`rounded-xl px-5 py-3 text-sm font-semibold text-white shadow-sm transition ${activeTheme.button}`}>
                          Open product page
                        </Link>
                      ) : (
                        <span className="rounded-xl border border-slate-300 bg-white/80 px-5 py-3 text-sm font-semibold text-slate-500">Product page coming later</span>
                      )}
                      <Link href="/contact" className="rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-slate-50">
                        Contact support
                      </Link>
                    </div>
                  </section>

                  <div className="mt-8 grid gap-8 xl:grid-cols-[1.15fr_0.85fr]">
                    <section>
                      <div className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm">
                        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">What to include in this article</p>
                        <div className="mt-5 space-y-4">
                          {[
                            `Explain the purpose of ${activeArticle.toLowerCase()} in plain language.`,
                            `List the exact steps users should follow inside ${activeGroup.title}.`,
                            `Add screenshots, examples, and troubleshooting notes when the article is ready.`,
                          ].map((item) => (
                            <div key={item} className="flex gap-3 rounded-2xl bg-slate-50 px-4 py-4">
                              <span className={`mt-1 inline-flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full border text-xs font-black ${activeTheme.iconClass}`}>
                                {activeTheme.icon}
                              </span>
                              <p className="text-sm leading-7 text-slate-700">{item}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      <section id="product-index" className="mt-8 rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm">
                        <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
                          <div>
                            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">Product index</p>
                            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950">More under {activeGroup.title}</h2>
                          </div>
                          <p className="text-sm leading-7 text-slate-500">{visibleActiveGroup.articles.length} item{visibleActiveGroup.articles.length === 1 ? "" : "s"}</p>
                        </div>

                        <div className="mt-6 grid gap-4 md:grid-cols-2">
                          {visibleActiveGroup.articles.map((article) => {
                            const currentId = articleId(activeGroup.id, article);
                            const isSelected = currentId === selectedId;
                            return (
                              <button
                                key={currentId}
                                type="button"
                                onClick={() => setSelectedId(currentId)}
                                className={
                                  "rounded-[1.35rem] border p-4 text-left transition " +
                                  (isSelected ? "border-slate-900 bg-slate-950 text-white shadow-sm" : "border-slate-200 bg-slate-50 hover:border-slate-300 hover:bg-white")
                                }
                              >
                                <h3 className="text-lg font-bold leading-tight">{article}</h3>
                                <p className={isSelected ? "mt-2 text-sm leading-6 text-white/80" : "mt-2 text-sm leading-6 text-slate-600"}>
                                  Keep this article under the {activeGroup.title} heading so the sidebar stays stable as the library grows.
                                </p>
                              </button>
                            );
                          })}
                        </div>
                      </section>
                    </section>

                    <aside className="space-y-6">
                      <div className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm">
                        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">Selected section</p>
                        <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-950">{activeArticle}</h2>
                        <p className="mt-3 text-sm leading-7 text-slate-600">
                          This panel updates when you click an item in the sidebar. It gives you a clean place to publish the summary, steps, notes, and support guidance for the active article.
                        </p>
                      </div>

                      <div className="rounded-[1.75rem] border border-slate-200 bg-slate-950 p-6 text-white shadow-lg shadow-slate-900/10">
                        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-300">Documentation direction</p>
                        <h2 className="mt-3 text-2xl font-bold leading-tight">Use each product heading as a long article collection.</h2>
                        <p className="mt-4 text-sm leading-7 text-slate-300">
                          Add as many article titles as you need under the correct product in the `groups` array. The search already filters by product names and article titles.
                        </p>
                      </div>

                      <section id="publishing-notes" className="rounded-[1.75rem] border border-slate-200 bg-slate-50 p-6">
                        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">Publishing notes</p>
                        <div className="mt-4 space-y-4">
                          <div className="rounded-2xl bg-white px-4 py-4 shadow-sm">
                            <h3 className="text-sm font-bold text-slate-900">1. Add articles in one place</h3>
                            <p className="mt-1 text-sm leading-6 text-slate-600">Append new titles under the correct product heading at the top of this file.</p>
                          </div>
                          <div className="rounded-2xl bg-white px-4 py-4 shadow-sm">
                            <h3 className="text-sm font-bold text-slate-900">2. Search updates automatically</h3>
                            <p className="mt-1 text-sm leading-6 text-slate-600">Any new product title or article title becomes searchable without extra wiring.</p>
                          </div>
                          <div className="rounded-2xl bg-white px-4 py-4 shadow-sm">
                            <h3 className="text-sm font-bold text-slate-900">3. Keep groups consistent</h3>
                            <p className="mt-1 text-sm leading-6 text-slate-600">Stable product sections make the sidebar easier to scan as the article list gets much longer.</p>
                          </div>
                        </div>
                      </section>
                    </aside>
                  </div>
                </>
              )}
            </main>
          </div>
        </div>
      </div>
    </section>
  );
}
