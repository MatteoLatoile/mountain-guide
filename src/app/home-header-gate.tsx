"use client";

import { useEffect } from "react";

/**
 * Uniquement sur l'accueil : affiche le menu fixe quand le hero (100svh)
 * a entierement quitte la zone visible. Ailleurs, le header reste habituel.
 */
export default function HomeHeaderGate() {
  useEffect(() => {
    const body = document.body;
    const update = () => {
      const hero = document.querySelector<HTMLElement>(".roc-home .roc-hero");
      const afterHero = hero
        ? hero.getBoundingClientRect().bottom <= 1
        : window.scrollY >= window.innerHeight;
      body.classList.toggle("roc-home-header-visible", afterHero);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    // The effect may mount before browser scroll restoration is applied.
    const raf = window.requestAnimationFrame(update);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      body.classList.remove("roc-home-header-visible");
    };
  }, []);

  return null;
}