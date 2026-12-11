"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Brain,
  Clock3,
  FileCheck2,
  Menu,
  Play,
  ShieldCheck,
  X,
} from "lucide-react";

const heroVideoUrl =
  "https://stream.mux.com/tLkHO1qZoaaQOUeVWo8hEBeGQfySP02EPS02BmnNFyXys.m3u8";

const navItems = [
  { label: "WALKTHROUGH", href: "#product-demo" },
  { label: "AI ANALYZER", href: "/ai-analyzer" },
  { label: "AUDIT", href: "/audit-readiness" },
  { label: "DASHBOARD", href: "/dashboard" },
];

const featureCards = [
  {
    icon: ShieldCheck,
    label: "Supplier certificates",
    value: "Track expiry, evidence, and renewal priority.",
  },
  {
    icon: Brain,
    label: "AI risk assistance",
    value: "Flag potential ingredient and document risks with confidence.",
  },
  {
    icon: FileCheck2,
    label: "Audit readiness",
    value: "Organize documents around checklist gaps before inspection.",
  },
  {
    icon: Clock3,
    label: "Smart reminders",
    value: "Surface missing evidence before it becomes audit stress.",
  },
];

const footerWorkspaceLinks = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "Suppliers", href: "/suppliers" },
  { label: "Documents", href: "/documents" },
  { label: "AI Analyzer", href: "/ai-analyzer" },
  { label: "Audit Readiness", href: "/audit-readiness" },
];

const footerAccountLinks = [
  { label: "Sign In", href: "/login" },
  { label: "Create Account", href: "/register" },
  { label: "Help Center", href: "/help" },
];

export function ThayyibLandingPage({
  fontClassName,
}: {
  fontClassName: string;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [demoStarted, setDemoStarted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const demoVideoRef = useRef<HTMLVideoElement>(null);

  function startDemo() {
    setDemoStarted(true);
    void demoVideoRef.current?.play();
  }

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    const video = videoRef.current;
    const saveData =
      (navigator as Navigator & { connection?: { saveData?: boolean } })
        .connection?.saveData === true;

    if (
      !video ||
      saveData ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let cancelled = false;
    let hlsInstance: { destroy: () => void } | null = null;

    const loadBackgroundVideo = async () => {
      if (cancelled) {
        return;
      }

      if (video.canPlayType("application/vnd.apple.mpegurl")) {
        video.src = heroVideoUrl;
        return;
      }

      const { default: Hls } = await import("hls.js");

      if (cancelled || !Hls.isSupported()) {
        return;
      }

      const hls = new Hls({ enableWorker: false });
      hlsInstance = hls;
      hls.loadSource(heroVideoUrl);
      hls.attachMedia(video);
    };

    const timer = window.setTimeout(() => {
      void loadBackgroundVideo();
    }, 300);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      hlsInstance?.destroy();
    };
  }, []);

  return (
    <main
      className={`${fontClassName} thayyib-landing-aura min-h-screen overflow-hidden text-white [font-family:var(--font-inter)]`}
    >
      <section className="relative isolate min-h-screen overflow-hidden">
        <div className="animate-aura-drift pointer-events-none absolute -inset-12 bg-[radial-gradient(ellipse_55%_45%_at_72%_24%,rgba(94,210,156,0.28),transparent_68%),radial-gradient(ellipse_44%_38%_at_18%_68%,rgba(213,174,85,0.16),transparent_64%)]" />
        <video
          ref={videoRef}
          aria-hidden="true"
          autoPlay
          className="absolute inset-0 h-full w-full object-cover opacity-45 mix-blend-screen"
          loop
          muted
          playsInline
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,12,11,0.94)_0%,rgba(7,12,11,0.78)_36%,rgba(8,22,18,0.42)_72%,rgba(7,12,11,0.78)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(0deg,#070b0a_0%,rgba(7,11,10,0.62)_16%,rgba(7,11,10,0)_52%)]" />
        <div className="pointer-events-none absolute inset-y-0 left-1/4 hidden w-px bg-white/8 lg:block" />
        <div className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-px bg-white/8 lg:block" />
        <div className="pointer-events-none absolute inset-y-0 left-3/4 hidden w-px bg-white/8 lg:block" />

        <svg
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-20 h-56 w-[760px] -translate-x-1/2 opacity-80"
          viewBox="0 0 760 220"
        >
          <defs>
            <filter id="thayyib-glow" x="-20%" y="-80%" width="140%" height="260%">
              <feGaussianBlur stdDeviation="25" />
            </filter>
          </defs>
          <ellipse
            cx="380"
            cy="86"
            fill="#123f35"
            filter="url(#thayyib-glow)"
            rx="286"
            ry="42"
          />
          <ellipse
            cx="380"
            cy="84"
            fill="#5ed29c"
            filter="url(#thayyib-glow)"
            opacity="0.34"
            rx="210"
            ry="25"
          />
        </svg>

        <header className="absolute inset-x-0 top-0 z-30">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
            <Link
              className="flex items-center gap-3 text-white"
              href="/"
              aria-label="Thayyib landing page"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 p-1.5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.18)] backdrop-blur-md">
                <Image
                  alt=""
                  className="h-full w-full object-contain"
                  height={445}
                  src="/brand/thayyib-mark.png"
                  width={652}
                />
              </span>
              <span className="text-lg font-extrabold tracking-tight">Thayyib</span>
            </Link>

            <nav className="hidden items-center gap-8 lg:flex">
              {navItems.map((item) => (
                <Link
                  className="rounded-sm text-sm font-semibold tracking-[0.06em] text-[#e2f5eb]/82 transition hover:text-[#5ed29c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5ed29c]"
                  href={item.href}
                  key={item.label}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <button
              aria-expanded={menuOpen}
              aria-label="Open menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white backdrop-blur-md transition hover:border-[#5ed29c]/60 hover:text-[#5ed29c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5ed29c] lg:hidden"
              onClick={() => setMenuOpen(true)}
              type="button"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </header>

        {menuOpen && (
          <div
            aria-label="Navigation menu"
            aria-modal="true"
            className="fixed inset-0 z-50 overflow-y-auto bg-[#070b0a]/96 px-5 py-5 backdrop-blur-xl lg:hidden"
            role="dialog"
          >
            <div className="flex items-center justify-between">
              <span className="text-lg font-extrabold tracking-tight">Thayyib</span>
              <button
                aria-label="Close menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white transition hover:border-[#5ed29c]/60 hover:text-[#5ed29c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5ed29c]"
                onClick={() => setMenuOpen(false)}
                type="button"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="mt-12 grid gap-4">
              {navItems.map((item) => (
                <Link
                  className="border-b border-white/10 py-4 text-2xl font-extrabold tracking-tight text-white transition hover:text-[#5ed29c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5ed29c] sm:text-3xl"
                  href={item.href}
                  key={item.label}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        )}

        <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center px-5 pb-12 pt-24 sm:px-8 sm:pb-16 sm:pt-28 lg:pb-44">
          <div className="grid w-full items-center gap-12 lg:grid-cols-[minmax(0,1.2fr)_420px]">
            <div className="animate-landing-rise max-w-3xl">
              <div className="liquid-glass-card mb-7 flex min-h-[164px] w-full max-w-[260px] flex-col justify-between p-5 sm:mb-8 sm:h-[196px] sm:w-[216px]">
                <p className="text-[13px] font-semibold tracking-[0.22em] text-[#e2f5eb]/80">
                  [ 2026 ]
                </p>
                <div>
                  <p className="text-[18px] font-semibold leading-tight text-white">
                    Built for{" "}
                    <span className="[font-family:var(--font-instrument-serif)] italic">
                      Halal
                    </span>{" "}
                    Compliance Teams
                  </p>
                  <p className="mt-3 text-xs leading-5 text-[#e2f5eb]/74">
                    AI-assisted findings with sources, confidence, and human
                    verification built in.
                  </p>
                </div>
              </div>

              <h1 className="max-w-4xl text-[34px] font-extrabold uppercase leading-[0.98] tracking-[-0.025em] text-white sm:text-6xl sm:leading-[0.94] lg:text-[72px]">
                Become audit-ready faster
                <span className="text-[#5ed29c]">.</span>
              </h1>
              <p className="mt-5 max-w-xl text-sm leading-7 text-[#e2f5eb]/80 sm:mt-6 sm:text-base">
                Thayyib helps food manufacturers organize compliance documents,
                track supplier certificates, detect potential risks, and prepare
                for halal audits with confidence.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row">
                <Link
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#5ed29c] px-6 text-sm font-extrabold uppercase tracking-[0.12em] text-[#070b0a] transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5ed29c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#070b0a] sm:w-auto"
                  href="/login?redirectTo=/ai-analyzer"
                >
                  Start Compliance Check
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-white/18 bg-white/8 px-6 text-sm font-bold uppercase tracking-[0.12em] text-white transition hover:border-[#5ed29c]/60 hover:text-[#5ed29c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5ed29c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#070b0a] sm:w-auto"
                  href="#product-demo"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  Watch 30s Walkthrough
                </a>
              </div>

              <p className="mt-6 max-w-lg text-xs leading-6 text-[#e2f5eb]/70">
                AI analysis is assistance only. Potential risk detected. Please
                verify with a qualified halal compliance officer.
              </p>
            </div>

            <ComplianceOrbitIllustration />
          </div>
        </div>

        <div
          id="features"
          className="relative inset-x-0 bottom-0 z-20 border-t border-white/10 bg-[#070b0a]/78 backdrop-blur-xl lg:absolute"
        >
          <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-white/10 px-5 py-2 sm:grid-cols-2 sm:gap-px sm:divide-y-0 sm:px-8 sm:py-3 lg:grid-cols-4">
            {featureCards.map((feature) => (
              <div
                className="flex gap-3 border-white/10 py-4 sm:min-h-24 sm:px-3 sm:py-3 lg:border-l lg:first:border-l-0"
                key={feature.label}
              >
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#5ed29c]/12 text-[#5ed29c]">
                  <feature.icon className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-bold text-white">{feature.label}</p>
                  <p className="mt-1 text-xs leading-5 text-[#e2f5eb]/72">
                    {feature.value}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="product-demo"
        className="relative isolate overflow-hidden border-t border-white/10 bg-[radial-gradient(ellipse_62%_42%_at_50%_0%,rgba(94,210,156,0.18),transparent_62%),radial-gradient(ellipse_48%_36%_at_86%_88%,rgba(213,174,85,0.12),transparent_65%),linear-gradient(180deg,#070d0b_0%,#070b0a_55%,#091612_100%)] py-14 sm:py-24"
      >
        <div className="pointer-events-none absolute inset-y-0 left-1/4 hidden w-px bg-white/8 lg:block" />
        <div className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-px bg-white/8 lg:block" />
        <div className="pointer-events-none absolute inset-y-0 left-3/4 hidden w-px bg-white/8 lg:block" />

        <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-extrabold tracking-[-0.025em] text-white sm:text-5xl">
                See{" "}
                <span className="[font-family:var(--font-instrument-serif)] font-normal italic text-[#5ed29c]">
                  Thayyib
                </span>{" "}
                in action.
              </h2>
              <p className="mt-3 text-sm leading-7 text-[#e2f5eb]/78 sm:mt-4 sm:text-base">
                A 30-second walkthrough of the workspace.
              </p>
            </div>

            <Link
              className="inline-flex h-11 w-full shrink-0 items-center justify-center gap-2 rounded-full border border-[#5ed29c]/40 bg-[#5ed29c]/12 px-5 text-xs font-extrabold uppercase tracking-[0.14em] text-[#5ed29c] transition hover:bg-[#5ed29c] hover:text-[#070b0a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5ed29c] sm:w-auto"
              href="/dashboard"
            >
              Explore Live Workspace
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="relative mt-8 aspect-video w-full overflow-hidden rounded-xl border border-white/14 bg-[#07100e] shadow-[0_28px_72px_rgba(0,0,0,0.6)] sm:mt-10 sm:rounded-2xl">
            <video
              ref={demoVideoRef}
              className="h-full w-full object-cover"
              controls={demoStarted}
              playsInline
              poster="/media/thayyib-launch-poster.webp"
              preload="metadata"
              onPlay={() => setDemoStarted(true)}
            >
              <source src="/media/thayyib-launch.mp4" type="video/mp4" />
            </video>

            {!demoStarted && (
              <button
                aria-label="Play Thayyib 30-second product walkthrough video"
                className="group absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#070b0a]/35 transition hover:bg-[#070b0a]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#5ed29c] sm:gap-4"
                onClick={startDemo}
                type="button"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#5ed29c] text-[#070b0a] shadow-[0_14px_34px_rgba(0,0,0,0.55)] transition duration-200 group-hover:scale-105 group-hover:bg-white sm:h-20 sm:w-20">
                  <Play className="ml-0.5 h-6 w-6 fill-current sm:ml-1 sm:h-8 sm:w-8" />
                </span>
                <span className="rounded-full border border-white/16 bg-[#070b0a]/85 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur-md sm:px-4 sm:text-xs">
                  Play 30s Walkthrough
                </span>
              </button>
            )}
          </div>
        </div>
      </section>

      <footer className="relative border-t border-white/10 bg-[#050908] text-[#e2f5eb]">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-14">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-[1.4fr_1fr_1fr] md:gap-10">
            <div className="col-span-2 max-w-sm md:col-span-1">
              <Link
                className="inline-flex items-center gap-3 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5ed29c]"
                href="/"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 p-1.5">
                  <Image
                    alt=""
                    className="h-full w-full object-contain"
                    height={445}
                    src="/brand/thayyib-mark.png"
                    width={652}
                  />
                </span>
                <span className="text-lg font-extrabold tracking-tight">
                  Thayyib
                </span>
              </Link>
              <p className="mt-4 text-sm leading-6 text-[#e2f5eb]/72">
                AI-assisted halal compliance workspace for food manufacturers.
              </p>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#5ed29c]">
                Workspace
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {footerWorkspaceLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      className="text-[#e2f5eb]/76 transition hover:text-[#5ed29c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5ed29c]"
                      href={item.href}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#5ed29c]">
                Access
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {footerAccountLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      className="text-[#e2f5eb]/76 transition hover:text-[#5ed29c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5ed29c]"
                      href={item.href}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-[#e2f5eb]/66 sm:flex-row sm:items-center sm:justify-between">
            <p>&copy; 2026 Thayyib &middot; Group Low Battery</p>
            <p>
              Decision support only. Final halal verification requires a
              qualified compliance officer.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}

function ComplianceOrbitIllustration() {
  return (
    <div
      aria-hidden="true"
      className="relative hidden h-[420px] w-[420px] items-center justify-center lg:flex"
    >
      <svg
        className="h-full w-full overflow-visible"
        fill="none"
        viewBox="0 0 420 420"
      >
        <defs>
          <radialGradient id="orbit-core-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(94, 210, 156, 0.28)" />
            <stop offset="60%" stopColor="rgba(18, 63, 53, 0.14)" />
            <stop offset="100%" stopColor="rgba(7, 11, 10, 0)" />
          </radialGradient>
        </defs>

        <circle cx="210" cy="210" fill="url(#orbit-core-glow)" r="196" />

        <g className="animate-orbit-slow">
          <circle
            cx="210"
            cy="210"
            r="172"
            stroke="rgba(94, 210, 156, 0.24)"
            strokeDasharray="6 10"
            strokeWidth="1.2"
          />
          <circle cx="210" cy="38" fill="#5ed29c" r="4" />
          <circle cx="382" cy="210" fill="#ffd36b" r="3.5" />
        </g>

        <g className="animate-orbit-reverse">
          <circle
            cx="210"
            cy="210"
            r="122"
            stroke="rgba(226, 245, 235, 0.16)"
            strokeDasharray="3 9"
            strokeWidth="1.2"
          />
          <circle cx="88" cy="210" fill="#5ed29c" r="3.5" />
        </g>

        <path
          className="animate-signal-flow"
          d="M 88 98 Q 148 148 210 210"
          stroke="rgba(94, 210, 156, 0.52)"
          strokeDasharray="6 6"
          strokeWidth="1.5"
        />
        <path
          className="animate-signal-flow"
          d="M 332 98 Q 272 148 210 210"
          stroke="rgba(255, 211, 107, 0.48)"
          strokeDasharray="6 6"
          strokeWidth="1.5"
        />
        <path
          className="animate-signal-flow"
          d="M 88 322 Q 148 272 210 210"
          stroke="rgba(122, 199, 255, 0.48)"
          strokeDasharray="6 6"
          strokeWidth="1.5"
        />
        <path
          className="animate-signal-flow"
          d="M 332 322 Q 272 272 210 210"
          stroke="rgba(94, 210, 156, 0.56)"
          strokeDasharray="6 6"
          strokeWidth="1.5"
        />

        <circle
          cx="210"
          cy="210"
          fill="#0a1613"
          r="52"
          stroke="rgba(94, 210, 156, 0.48)"
          strokeWidth="1.5"
        />
        <circle
          cx="210"
          cy="210"
          r="66"
          stroke="rgba(94, 210, 156, 0.2)"
          strokeWidth="1"
        />
      </svg>

      <div className="pointer-events-none absolute flex h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-white/10 p-2.5 backdrop-blur-md">
        <Image
          alt=""
          className="h-full w-full object-contain"
          height={445}
          src="/brand/thayyib-mark.png"
          width={652}
        />
      </div>

      <span className="absolute left-4 top-14 rounded-full border border-[#5ed29c]/35 bg-[#0a1613]/90 px-3 py-1.5 text-xs font-semibold text-[#e2f5eb]">
        Suppliers
      </span>
      <span className="absolute right-2 top-14 rounded-full border border-[#ffd36b]/35 bg-[#0a1613]/90 px-3 py-1.5 text-xs font-semibold text-[#ffd36b]">
        Certificates
      </span>
      <span className="absolute bottom-14 left-4 rounded-full border border-[#7ac7ff]/35 bg-[#0a1613]/90 px-3 py-1.5 text-xs font-semibold text-[#7ac7ff]">
        AI Analyzer
      </span>
      <span className="absolute bottom-14 right-2 rounded-full border border-[#5ed29c]/45 bg-[#0a1613]/90 px-3 py-1.5 text-xs font-semibold text-[#5ed29c]">
        Audit Ready
      </span>
    </div>
  );
}
