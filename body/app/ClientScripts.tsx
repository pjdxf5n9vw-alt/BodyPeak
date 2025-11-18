"use client";

import { useEffect } from "react";

export default function ClientScripts() {
  useEffect(() => {
    const loadScript = (src: string) =>
      new Promise<void>((resolve) => {
        if (document.querySelector(`script[src=\"${src}\"]`)) return resolve();
        const s = document.createElement("script");
        s.src = src;
        s.async = true;
        s.onload = () => resolve();
        document.body.appendChild(s);
      });

    async function init() {
      try {
        // Load feather icons first
        await loadScript("https://cdn.jsdelivr.net/npm/feather-icons/dist/feather.min.js");
        try {
          const w = window as any;
          if (w.feather && typeof w.feather.replace === "function") w.feather.replace();
        } catch (e) {
          // ignore
        }

        // Load Vanta (waves) and initialize on #hero when available
        await loadScript("https://cdn.jsdelivr.net/npm/vanta@latest/dist/vanta.waves.min.js");
        try {
          const w = window as any;
          if (w.VANTA && typeof w.VANTA.WAVES === "function") {
            // If element exists, initialize
            const el = document.getElementById("hero");
            if (el && !el.getAttribute("data-vanta")) {
              // call VANTA.WAVES
              try {
                w.VANTA.WAVES({
                  el,
                  color: 0x1a202c,
                  waveHeight: 20,
                  shininess: 50,
                  waveSpeed: 0.5,
                  zoom: 0.8,
                });
                el.setAttribute("data-vanta", "true");
              } catch (e) {
                // ignore initialization errors
              }
            }
          }
        } catch (e) {
          // ignore
        }

        // Load local component scripts (if present in public/components)
        const localScripts = [
          "/components/navbar.js",
          "/components/category-buttons.js",
          "/components/footer.js",
          "/script.js",
        ];
        for (const s of localScripts) {
          // best-effort: don't await too long
          loadScript(s).catch(() => {});
        }

        // Load deepsite badge if desired
        loadScript("https://deepsite.hf.co/deepsite-badge.js").catch(() => {});
      } catch (err) {
        // swallow — best-effort loader
      }
    }

    init();
  }, []);

  return null;
}
