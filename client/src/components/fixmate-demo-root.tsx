"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    __FIXMATE_DEMO_BOOTED__?: boolean;
    FIXMATE_GOOGLE_AUTH_ENABLED?: boolean;
  }
}

export function FixMateDemoRuntime() {
  useEffect(() => {
    document.body.className = "bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 min-h-screen flex flex-col transition-colors duration-200";
    window.FIXMATE_GOOGLE_AUTH_ENABLED = process.env.NEXT_PUBLIC_GOOGLE_AUTH_ENABLED === "true";

    if (document.getElementById("fixmate-demo-runtime")) return;

    const script = document.createElement("script");
    script.id = "fixmate-demo-runtime";
    script.src = "/fixmate-demo.js?v=20261222-performance-v1";
    script.async = true;
    script.fetchPriority = "low";
    script.onload = () => { script.dataset.loaded = "true"; };
    script.onerror = () => {
      const viewport = document.getElementById("appViewport");
      if (viewport) {
        viewport.setAttribute("aria-busy", "false");
        viewport.innerHTML = '<section class="mx-auto my-12 max-w-xl rounded-2xl border border-rose-200 bg-rose-50 p-6 text-sm text-rose-800"><strong class="block text-base">FixMate could not finish loading</strong><p class="mt-2">Please refresh the page to retry.</p></section>';
      }
    };
    document.head.appendChild(script);
  }, []);

  return null;
}
