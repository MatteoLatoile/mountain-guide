"use client";

import { useEffect, useState } from "react";

type Phase = "loading" | "leaving" | "ready";

const sleep = (ms: number) => new Promise<void>((resolve) => window.setTimeout(resolve, ms));

async function preloadBackground(element: Element | null): Promise<void> {
  if (!element) return;
  const imageCSS = window.getComputedStyle(element).backgroundImage;
  const match = imageCSS.match(/url\(["']?([^"')]+)["']?\)/);
  if (!match) return;
  const url = match[1];
  await new Promise<void>((resolve) => {
    const image = new window.Image();
    let finished = false;
    const done = () => {
      if (finished) return;
      finished = true;
      resolve();
    };
    image.onload = done;
    image.onerror = done; // A broken remote image must never block the website.
    image.src = url;
    if (image.complete) done();
  });
}

/**
 * Entry choreography belongs to the home page, not the global motion shell.
 * The overlay only leaves after GSAP, fonts and the main hero photo are ready.
 * A watchdog prevents slow images or fonts from trapping visitors.
 */
export default function HomeExperience() {
  const [phase, setPhase] = useState<Phase>("loading");

  useEffect(() => {
    let alive = true;
    let exitTimer: number | undefined;
    let watchdog: number | undefined;
    let cleanupAnimations: (() => void) | undefined;
    let released = false;
    const overflow = document.body.style.overflow;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hero = document.querySelector<HTMLElement>(".roc-hero");
    const background = hero?.querySelector<HTMLElement>(".roc-hero-image");

    document.body.style.overflow = "hidden";

    const reveal = (start?: () => void) => {
      if (!alive || released) return;
      released = true;
      window.clearTimeout(watchdog);
      setPhase("leaving");
      exitTimer = window.setTimeout(() => {
        if (!alive) return;
        setPhase("ready");
        document.body.style.overflow = overflow;
        start?.();
      }, reduced ? 120 : 560);
    };

    watchdog = window.setTimeout(() => reveal(), 7000);

    void (async () => {
      try {
        // Dynamically import animation code while the screen is covered.
        // Noncritical cards below the fold load later via their own skeletons.
        const animation = reduced
          ? null
          : await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
        await Promise.race([
          Promise.allSettled([
            document.fonts.ready,
            preloadBackground(background ?? null),
          ]),
          sleep(6200),
        ]);
        if (!alive || released) return;

        if (reduced || !animation || !hero || !background) {
          reveal();
          return;
        }

        const gsap = animation[0].default;
        const ScrollTrigger = animation[1].ScrollTrigger;
        gsap.registerPlugin(ScrollTrigger);
        const context = gsap.context(() => {
          const intro = hero.querySelectorAll(
            ".roc-hero-inner > small, .roc-hero-inner > h1, .roc-hero-inner > p, .roc-hero-inner > .actions",
          );
          const scrollCue = hero.querySelector(".roc-scroll");

          gsap.set(background, { scale: 1.15, xPercent: -1.5, autoAlpha: 0.75 });
          gsap.set(intro, { y: 52, autoAlpha: 0 });
          if (scrollCue) gsap.set(scrollCue, { y: 16, autoAlpha: 0 });

          const entrance = gsap.timeline({ paused: true });
          entrance
            .to(background, {
              scale: 1.035,
              xPercent: 0,
              autoAlpha: 1,
              duration: 2.5,
              ease: "power2.out",
            }, 0)
            .to(intro, {
              y: 0,
              autoAlpha: 1,
              duration: 1.05,
              stagger: 0.13,
              ease: "power3.out",
            }, 0.18);
          if (scrollCue) {
            entrance.to(scrollCue, {
              y: 0,
              autoAlpha: 1,
              duration: 0.65,
              ease: "power2.out",
            }, 1.08);
          }

          gsap.to(background, {
            yPercent: 9,
            ease: "none",
            scrollTrigger: {
              trigger: hero,
              start: "top top",
              end: "bottom top",
              scrub: 0.65,
              invalidateOnRefresh: true,
            },
          });

          // The timeline exists but is paused until the overlay is gone.
          cleanupAnimations = () => context.revert();
          reveal(() => entrance.play(0));
        }, hero);
      } catch {
        // Recover the visible hero if a GSAP animation fails after setup.
        background?.removeAttribute("style");
        hero?.querySelectorAll<HTMLElement>(
          ".roc-hero-inner > small, .roc-hero-inner > h1, .roc-hero-inner > p, .roc-hero-inner > .actions, .roc-scroll",
        ).forEach((node) => node.removeAttribute("style"));
        reveal();
      }
    })();

    return () => {
      alive = false;
      window.clearTimeout(watchdog);
      window.clearTimeout(exitTimer);
      cleanupAnimations?.();
      document.body.style.overflow = overflow;
    };
  }, []);

  if (phase === "ready") return null;

  return (
    <div
      className={`roc-main-loader ${phase === "leaving" ? "roc-main-loader--leaving" : ""}`}
      role="status"
      aria-label="Préparation de l'expérience Roc Altitude"
      aria-live="polite"
    >
      <div className="roc-main-loader__core">
        <svg viewBox="0 0 120 68" width="94" height="56" fill="none" aria-hidden="true">
          <path className="roc-main-loader__mountain" d="M5 61 44 5l30 43 16-21 26 34" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path className="roc-main-loader__summit" d="M32 22 44 5l12 17" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        </svg>
        <span className="roc-main-loader__name">ROC ALTITUDE</span>
        <span className="roc-main-loader__detail">L’AVENTURE COMMENCE ICI</span>
        <div className="roc-main-loader__rail" aria-hidden="true"><span /></div>
        <p>Préparation de votre expérience</p>
      </div>
    </div>
  );
}