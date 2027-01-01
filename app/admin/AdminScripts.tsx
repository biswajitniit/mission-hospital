"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    feather?: {
      replace: (options?: Record<string, unknown>) => void;
    };
  }
}

function loadScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${src}"]`
    );
    if (existing) {
      if (existing.dataset.loaded === "true") {
        resolve();
        return;
      }
      existing.addEventListener("load", () => resolve(), { once: true });
      existing.addEventListener(
        "error",
        () => reject(new Error(`Failed to load ${src}`)),
        { once: true }
      );
      return;
    }

    const script = document.createElement("script");
    script.src = src;
    script.async = false;
    script.addEventListener(
      "load",
      () => {
        script.dataset.loaded = "true";
        resolve();
      },
      { once: true }
    );
    script.addEventListener(
      "error",
      () => reject(new Error(`Failed to load ${src}`)),
      { once: true }
    );
    document.body.appendChild(script);
  });
}

export default function AdminScripts() {
  useEffect(() => {
    let cancelled = false;

    async function init() {
      try {
        await loadScript("/admin-assets/js/vendor.min.js");
        if (cancelled) return;
        await loadScript("/admin-assets/js/app.min.js");
        if (cancelled) return;
        window.feather?.replace();
      } catch (err) {
        console.error(err);
      }
    }

    init();

    return () => {
      cancelled = true;
    };
  }, []);

  return null;
}
