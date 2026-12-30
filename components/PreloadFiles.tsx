"use client";

import { useEffect } from "react";

/**
 * Downloads files into the browser cache once the page is idle. A plain request
 * is used because Safari and some other browsers ignore <link rel="prefetch">.
 * The cache is shared because our products are on subdomains of this site.
 */
export function PreloadFiles({ hrefs }: { hrefs: string[] }) {
  const key = hrefs.join("|");

  useEffect(() => {
    if (!key) return;
    const connection = (navigator as any).connection;
    if (connection?.saveData || /2g/.test(connection?.effectiveType ?? "")) return;

    const controller = new AbortController();
    const load = () =>
      key.split("|").forEach((href) => {
        fetch(href, { mode: "no-cors", credentials: "include", priority: "low", signal: controller.signal } as RequestInit)
          .then((res) => res.blob())
          .catch(() => {}); // only an optimisation
      });

    // Wait for this page to finish loading first.
    let timer: ReturnType<typeof setTimeout>;
    const start = () => {
      timer = setTimeout(load, 1500);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });

    return () => {
      window.removeEventListener("load", start);
      clearTimeout(timer);
      controller.abort();
    };
  }, [key]);

  return null;
}
