"use client";

import { useEffect, useState } from "react";

export default function HomeLoader() {
  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    let active = true;
    let timer: ReturnType<typeof setTimeout>;

    const ready = async () => {
      await Promise.race([
        document.fonts.ready,
        new Promise(resolve => setTimeout(resolve, 1200))
      ]);

      if (!active) return;

      const hero = document.querySelector(".hero");
      const background = hero
        ? getComputedStyle(hero).backgroundImage
        : "";

      const url = background.match(/url\(["']?(.*?)["']?\)/)?.[1];

      if (url) {
        const image = new Image();
        image.src = url;

        await Promise.race([
          image.decode().catch(() => {}),
          new Promise(resolve => setTimeout(resolve, 2500))
        ]);
      }

      if (!active) return;

      setLeaving(true);
      timer = setTimeout(() => setVisible(false), 500);
    };

    ready();

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`home-loader ${leaving ? "loader-leaving" : ""}`}
      role="status"
      aria-label="Chargement du site"
    >
      <div className="loader-content">
        <svg width="86" height="64" viewBox="0 0 100 65"
          fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M8 57L39 9L70 57Z M51 28L65 9L96 57H70"/>
        </svg>
        <strong>ROC ALTITUDE</strong>
        <small>GUIDE DE HAUTE MONTAGNE</small>
        <div className="loader-track">
          <div className="loader-progress"/>
        </div>
      </div>
    </div>
  );
}
