"use client";

import { useState } from "react";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import logo from '../../public/logo.svg'
import Image from "next/image";
import {
  faBolt,
  faCode,
  faArrowRight,
  faArrowUpRightFromSquare,
  faBars,
  faXmark,
  faClockRotateLeft,
  faMagnifyingGlass,
  faLayerGroup,
  faTerminal,
  faCheck,
  faPaperPlane,
} from "@fortawesome/free-solid-svg-icons";

const features = [
  {
    icon: faLayerGroup,
    title: "Dedicated endpoints",
    description:
      "Create unique webhook endpoints and organize incoming requests in one place.",
  },
  {
    icon: faClockRotateLeft,
    title: "Request history",
    description:
      "Keep track of incoming requests and revisit previous payloads whenever you need.",
  },
  {
    icon: faCode,
    title: "JSON inspection",
    description:
      "Explore request bodies in a readable format. Understand exactly what your application receives.",
  },
  {
    icon: faMagnifyingGlass,
    title: "Find requests faster",
    description:
      "Search and filter your captured requests to find the information you're looking for.",
  },
];

const requests = [
  {
    method: "POST",
    path: "/hook/payment-events",
    event: "payment.succeeded",
    time: "Just now",
    color: "text-status-success",
  },
  {
    method: "POST",
    path: "/hook/user-events",
    event: "user.created",
    time: "2 min ago",
    color: "text-status-success",
  },
  {
    method: "GET",
    path: "/hook/payment-events",
    event: "health.check",
    time: "5 min ago",
    color: "text-status-info",
  },
];

const currentYear = new Date().getFullYear();

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="min-h-screen overflow-hidden bg-app-background text-text-primary selection:bg-button-primary selection:text-white">
      {/* Navigation */}
      <nav className="relative z-20 border-b border-border-default bg-app-background/90 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center">
              <Image src={logo} alt='Logo' />
            </div>
            <span className="text-lg font-bold tracking-tight">
              Webhook<span className="text-text-pinkest">Inspector</span>
            </span>
          </Link>

          <div className="hidden items-center gap-9 md:flex">
            <Link
              href="#features"
              className="text-sm text-text-secondary transition hover:text-text-primary"
            >
              Features
            </Link>
            <Link
              href="#how-it-works"
              className="text-sm text-text-secondary transition hover:text-text-primary"
            >
              How it works
            </Link>
            <Link
              href="#preview"
              className="text-sm text-text-secondary transition hover:text-text-primary"
            >
              Preview
            </Link>
          </div>

          <div className="hidden items-center gap-5 md:flex">
            <a
              href="/login"
              className="text-sm font-medium text-text-secondary transition hover:text-text-primary"
            >
              Log in
            </a>
            <a
              href="/register"
              className="group flex items-center gap-2 rounded-lg bg-button-primary px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-button-primary/15 transition hover:bg-button-primary-hover"
            >
              Get started
              <FontAwesomeIcon
                icon={faArrowRight}
                className="transition group-hover:translate-x-1"
              />
            </a>
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-xl text-text-primary md:hidden"
            aria-label="Toggle navigation"
          >
            <FontAwesomeIcon icon={menuOpen ? faXmark : faBars} />
          </button>
        </div>

        {menuOpen && (
          <div className="absolute left-0 top-full flex w-full flex-col gap-5 border-b border-border-default bg-sidebar-background p-6 shadow-xl md:hidden">
            <a
              onClick={() => setMenuOpen(false)}
              href="#features"
              className="text-sm text-text-secondary"
            >
              Features
            </a>
            <a
              onClick={() => setMenuOpen(false)}
              href="#how-it-works"
              className="text-sm text-text-secondary"
            >
              How it works
            </a>
            <a
              onClick={() => setMenuOpen(false)}
              href="#preview"
              className="text-sm text-text-secondary"
            >
              Preview
            </a>
            <a href="/login" className="text-sm text-text-secondary">
              Log in
            </a>
            <a
              href="/register"
              className="rounded-lg bg-button-primary px-5 py-3 text-center text-sm font-semibold text-white"
            >
              Get started
            </a>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section className="relative px-6 pb-24 pt-24 lg:px-10 lg:pb-32 lg:pt-32">
        <div className="pointer-events-none absolute left-1/2 top-0 z-0 h-137.5 w-200 -translate-x-1/2 rounded-full bg-button-primary/10 blur-[150px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
          <div className="max-w-2xl">
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-border-default bg-card-background/70 px-4 py-2 text-xs font-medium text-text-secondary">
              <span className="h-2 w-2 animate-pulse rounded-full bg-status-success" />
              A better way to debug webhooks
              <FontAwesomeIcon
                icon={faArrowUpRightFromSquare}
                className="ml-1 text-text-muted"
              />
            </div>

            <h1 className="text-5xl font-bold leading-[1.12] tracking-tight sm:text-6xl lg:text-7xl">
              Webhooks,
              <br />
              without the
              <br />
              <span className="bg-linear-to-r from-button-primary via-[#FF75BE] to-[#F7A6D1] bg-clip-text text-transparent">
                guesswork.
              </span>
            </h1>

            <p className="mt-7 max-w-lg text-base leading-8 text-text-secondary sm:text-lg">
              Capture, inspect, and debug incoming webhook requests. See exactly
              what your applications receive, all in one straightforward
              workspace.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="/register"
                className="group flex items-center gap-3 rounded-lg bg-button-primary px-7 py-4 text-sm font-bold text-white shadow-[0_8px_35px_#ff149330] transition hover:-translate-y-1 hover:bg-button-primary-hover"
              >
                Start inspecting
                <FontAwesomeIcon
                  icon={faArrowRight}
                  className="transition group-hover:translate-x-1"
                />
              </a>
              <a
                href="#how-it-works"
                className="flex items-center gap-2 rounded-lg border border-border-default bg-card-background/60 px-7 py-4 text-sm font-semibold text-text-primary transition hover:border-border-hover hover:bg-card-hover"
              >
                See how it works
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-text-muted">
              <span className="flex items-center gap-2">
                <FontAwesomeIcon
                  icon={faCheck}
                  className="text-status-success"
                />
                Simple workflow
              </span>
              <span className="flex items-center gap-2">
                <FontAwesomeIcon
                  icon={faCheck}
                  className="text-status-success"
                />
                Developer focused
              </span>
              <span className="flex items-center gap-2">
                <FontAwesomeIcon
                  icon={faCheck}
                  className="text-status-success"
                />
                No complicated setup
              </span>
            </div>
          </div>

          {/* Product mockup */}
          <div className="relative mx-auto w-full max-w-xl" id="preview">
            <div className="absolute -inset-6 rounded-3xl bg-button-primary/10 blur-3xl" />

            <div className="relative overflow-hidden rounded-2xl border border-border-hover bg-content-background shadow-2xl shadow-black/40">
              <div className="flex items-center justify-between border-b border-border-default bg-sidebar-background px-5 py-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-button-primary/15 text-button-primary">
                    <FontAwesomeIcon icon={faBolt} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">Request inspector</p>
                    <p className="text-[10px] text-text-muted">
                      Your workspace
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 rounded-full border border-status-success/20 bg-status-success/10 px-3 py-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-status-success" />
                  <span className="text-[10px] font-semibold text-status-success">
                    Active
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-[115px_1fr] sm:grid-cols-[145px_1fr]">
                <div className="border-r border-border-default bg-sidebar-background/60 p-3">
                  <p className="mb-4 text-[9px] font-bold uppercase tracking-widest text-text-muted">
                    Endpoints
                  </p>
                  <div className="mb-2 rounded-lg bg-nav-item-active px-2 py-3">
                    <div className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-status-success" />
                      <span className="truncate text-[10px] font-medium text-nav-item-active-text">
                        Payments
                      </span>
                    </div>
                    <p className="mt-2 text-[9px] text-text-muted">
                      12 requests
                    </p>
                  </div>
                  <div className="rounded-lg px-2 py-3">
                    <div className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-status-success" />
                      <span className="truncate text-[10px] text-text-secondary">
                        Users
                      </span>
                    </div>
                    <p className="mt-2 text-[9px] text-text-muted">
                      8 requests
                    </p>
                  </div>
                  <div className="mt-3 border-t border-border-default pt-4">
                    <p className="text-[9px] text-text-muted">+ New endpoint</p>
                  </div>
                </div>

                <div className="min-w-0 p-3 sm:p-5">
                  <div className="mb-5 flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold">Payments</p>
                      <p className="mt-1 text-[9px] text-text-muted">
                        Incoming requests
                      </p>
                    </div>
                    <span className="rounded-md border border-border-default px-2 py-1 text-[9px] text-text-muted">
                      All requests
                    </span>
                  </div>

                  <div className="space-y-2">
                    {requests.map((request, i) => (
                      <div
                        key={i}
                        className={`rounded-lg border p-3 transition ${
                          i === 0
                            ? "border-border-hover bg-request-selected/50"
                            : "border-border-default bg-request-background"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`text-[9px] font-bold ${request.color}`}
                          >
                            {request.method}
                          </span>
                          <span className="text-[9px] text-text-muted">
                            {request.time}
                          </span>
                        </div>
                        <p className="mt-2 truncate text-[10px] font-medium text-text-primary">
                          {request.path}
                        </p>
                        <p className="mt-1 truncate text-[9px] text-text-muted">
                          {request.event}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="border-t border-border-default bg-json-background p-4">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-[10px] font-bold text-text-secondary">
                    REQUEST BODY
                  </span>
                  <span className="text-[9px] text-status-success">JSON</span>
                </div>
                <div className="space-y-1 font-mono text-[10px] leading-5">
                  <p className="text-text-secondary">{"{"}</p>
                  <p className="pl-4">
                    <span className="text-[#FF75BE]">{"event"}</span>
                    <span className="text-text-secondary">: </span>
                    <span className="text-status-success">
                      {"payment.succeeded"}
                    </span>
                    ,
                  </p>
                  <p className="pl-4">
                    <span className="text-[#FF75BE]">{"amount"}</span>
                    <span className="text-text-secondary">: </span>
                    <span className="text-status-info">2999</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-[#FF75BE]">{"currency"}</span>
                    <span className="text-text-secondary">: </span>
                    <span className="text-status-success">{"USD"}</span>
                  </p>
                  <p className="text-text-secondary">{"}"}</p>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-6 -left-5 hidden items-center gap-3 rounded-xl border border-border-default bg-card-background p-4 shadow-xl sm:flex">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-status-success/10 text-status-success">
                <FontAwesomeIcon icon={faCheck} />
              </div>
              <div>
                <p className="text-xs font-semibold">Request captured</p>
                <p className="mt-1 text-[10px] text-text-muted">
                  Successfully received
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="h-px bg-linear-to-r from-transparent via-border-hover to-transparent" />
      </div>

      {/* Features */}
      <section id="features" className="px-6 py-24 lg:px-10 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-text-pinkest">
              What you get
            </p>
            <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">
              Everything you need.
              <br />
              <span className="text-text-muted">{`Nothing you don't.`}</span>
            </h2>
            <p className="mt-6 leading-7 text-text-secondary">
              {`Debugging webhook integrations shouldn't mean digging through
              endless logs. Get the information you need in one place.`}
            </p>
          </div>

          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="group rounded-xl border border-border-default bg-card-background/60 p-6 transition duration-300 hover:-translate-y-1 hover:border-border-hover hover:bg-card-hover"
              >
                <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-xl border border-button-primary/20 bg-button-primary/10 text-xl text-text-pinkest transition group-hover:bg-button-primary group-hover:text-white">
                  <FontAwesomeIcon icon={feature.icon} />
                </div>
                <h3 className="mb-3 text-base font-semibold">
                  {feature.title}
                </h3>
                <p className="text-sm leading-7 text-text-muted">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section
        id="how-it-works"
        className="border-y border-border-default bg-sidebar-background/50 px-6 py-24 lg:px-10 lg:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-text-pinkest">
              Simple by design
            </p>
            <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">
              From webhook to insight
              <br />
              <span className="text-text-muted">in three steps.</span>
            </h2>
          </div>

          <div className="relative mt-16 grid gap-12 md:grid-cols-3 md:gap-8">
            <div className="absolute left-[16%] right-[16%] top-8 hidden border-t border-dashed border-border-hover md:block" />
            {[
              {
                number: "01",
                icon: faTerminal,
                title: "Create an endpoint",
                description:
                  "Set up a dedicated endpoint to receive your incoming webhook requests.",
              },
              {
                number: "02",
                icon: faPaperPlane,
                title: "Send a webhook",
                description:
                  "Point your application or webhook provider to your endpoint and send a request.",
              },
              {
                number: "03",
                icon: faMagnifyingGlass,
                title: "Inspect the request",
                description:
                  "Explore the captured payload, headers, and request details from your workspace.",
              },
            ].map((step) => (
              <div
                key={step.number}
                className="relative flex flex-col items-center text-center"
              >
                <div className="relative z-10 mb-7 flex h-16 w-16 items-center justify-center rounded-2xl border border-border-hover bg-card-background text-xl text-text-pinkest shadow-[0_0_30px_#ff149315]">
                  <FontAwesomeIcon icon={step.icon} />
                </div>
                <span className="mb-3 text-xs font-bold tracking-widest text-text-pinkest">
                  STEP {step.number}
                </span>
                <h3 className="mb-3 text-lg font-semibold">{step.title}</h3>
                <p className="max-w-xs text-sm leading-7 text-text-muted">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Developer section */}
      <section className="px-6 py-24 lg:px-10 lg:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-text-pinkest">
              Built for your workflow
            </p>
            <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
              Spend less time
              <br />
              <span className="text-text-pinkest">debugging.</span>
              <br />
              More time building.
            </h2>
            <p className="mt-6 max-w-lg text-sm leading-8 text-text-secondary sm:text-base">
              {`
                Whether you're integrating a payment provider, building
                event-driven systems, or testing your own backend, Webhook
                Inspector gives you a dedicated place to understand incoming
                requests.`}
            </p>
            <a
              href="/register"
              className="mt-8 inline-flex items-center gap-3 text-sm font-semibold text-text-pinkest transition hover:text-button-primary-hover"
            >
              Get started today
              <FontAwesomeIcon icon={faArrowRight} />
            </a>
          </div>

          <div className="overflow-hidden rounded-2xl border border-border-default bg-json-background shadow-2xl">
            <div className="flex items-center justify-between border-b border-border-default bg-card-background px-5 py-4">
              <div className="flex items-center gap-2">
                <FontAwesomeIcon icon={faCode} className="text-text-pinkest" />
                <span className="text-xs font-semibold">request.json</span>
              </div>
              <span className="rounded-md bg-status-success/10 px-2 py-1 text-[10px] text-status-success">
                Captured
              </span>
            </div>

            <div className="flex gap-4 p-5 font-mono text-xs leading-8 sm:p-7">
              <div className="select-none text-right text-text-muted/50">
                {Array.from({ length: 14 }, (_, i) => (
                  <div key={i}>{i + 1}</div>
                ))}
              </div>
              <div className="min-w-0 overflow-x-auto">
                <p className="text-text-secondary">{"{"}</p>
                <p className="pl-4">
                  <span className="text-[#FF75BE]">{"id"}</span>:{" "}
                  <span className="text-status-success">{"evt_123456"}</span>,
                </p>
                <p className="pl-4">
                  <span className="text-[#FF75BE]">{"type"}</span>:{" "}
                  <span className="text-status-success">
                    {"checkout.completed"}
                  </span>
                  ,
                </p>
                <p className="pl-4">
                  <span className="text-[#FF75BE]">{"created"}</span>:{" "}
                  <span className="text-status-info">1734512400</span>,
                </p>
                <p className="pl-4">
                  <span className="text-[#FF75BE]">{"data"}</span>: {"{"}
                </p>
                <p className="pl-8">
                  <span className="text-[#FF75BE]">{"object"}</span>: {"{"}
                </p>
                <p className="pl-12">
                  <span className="text-[#FF75BE]">{"customer"}</span>:{" "}
                  <span className="text-status-success">{"cus_789"}</span>,
                </p>
                <p className="pl-12">
                  <span className="text-[#FF75BE]">{"total"}</span>:{" "}
                  <span className="text-status-info">4999</span>,
                </p>
                <p className="pl-8">{"}"}</p>
                <p className="pl-4">{"}"}</p>
                <p className="text-text-secondary">{"}"}</p>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-border-default bg-card-background px-5 py-3">
              <span className="text-[10px] text-text-muted">JSON payload</span>
              <span className="text-[10px] text-status-success">
                Valid response data
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-24 lg:px-10 lg:pb-32">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-border-hover bg-card-background px-7 py-16 text-center sm:px-12 sm:py-20">
          <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-96 -translate-x-1/2 rounded-full bg-button-primary/15 blur-[100px]" />

          <div className="relative">
            <div className="mx-auto mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-button-primary text-2xl text-white shadow-[0_0_35px_#ff149355]">
              <FontAwesomeIcon icon={faBolt} />
            </div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">
              Ready to make sense
              <br />
              of your webhooks?
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-text-secondary sm:text-base">
              Create your workspace, set up an endpoint, and start inspecting
              your incoming requests.
            </p>
            <a
              href="/register"
              className="group mt-9 inline-flex items-center gap-3 rounded-lg bg-button-primary px-8 py-4 text-sm font-bold text-white shadow-lg shadow-button-primary/20 transition hover:-translate-y-1 hover:bg-button-primary-hover"
            >
              Get started
              <FontAwesomeIcon
                icon={faArrowRight}
                className="transition group-hover:translate-x-1"
              />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border-default bg-sidebar-background/50 px-6 py-9 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 sm:flex-row">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center">
              <Image src={logo} alt='Logo' />
            </div>
            <span className="text-sm font-bold">
              Webhook<span className="text-text-pinkest">Inspector</span>
            </span>
          </Link>

          <p className="text-center text-xs text-text-muted">
            Built for developers, by developers.
          </p>

          <div className="flex items-center gap-6 text-xs text-text-muted">
            <a href="#features" className="transition hover:text-text-primary">
              Features
            </a>
            <a href="/login" className="transition hover:text-text-primary">
              Log in
            </a>
            <a href="/register" className="transition hover:text-text-primary">
              Sign up
            </a>
          </div>
        </div>

        <div className="mx-auto mt-8 max-w-7xl border-t border-border-default pt-6 text-center text-[11px] text-text-muted">
          © {currentYear} Webhook Inspector. All rights reserved.
        </div>
      </footer>
    </main>
  );
}
