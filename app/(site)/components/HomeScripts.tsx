"use client";

import { useEffect } from "react";

type SlickJQuery = {
  length: number;
  hasClass: (name: string) => boolean;
  slick: (optionsOrMethod: Record<string, unknown> | string) => SlickJQuery;
};

type JQueryFn = (selector: string) => SlickJQuery;

type LenisInstance = {
  raf: (time: number) => void;
  destroy: () => void;
};

type LenisConstructor = new (options: {
  duration: number;
  smooth: boolean;
  direction: string;
}) => LenisInstance;

declare global {
  interface Window {
    jQuery?: JQueryFn;
    $?: JQueryFn;
    Lenis?: LenisConstructor;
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

const SLIDER_SELECTORS = [
  ".hero-slider",
  ".departments-slider",
  ".doctors-slider",
  ".search-slider",
  ".health-slider",
  ".blog-slider",
  ".specialties-slider",
  ".tab-doctors-slider",
];

export default function HomeScripts() {
  useEffect(() => {
    let cancelled = false;
    let rafId: number | null = null;
    let lenis: LenisInstance | null = null;
    const timeouts: number[] = [];

    const prevArrow =
      '<button type="button" class="slick-prev"><i class="ti ti-arrow-left"></i></button>';
    const nextArrow =
      '<button type="button" class="slick-next"><i class="ti ti-arrow-right"></i></button>';

    // Mobile sidebar & accordion (replaces assets/js/menu.js)
    const mobileSidebar = document.getElementById("mobile-sidebar");
    const sidebarPanel = document.getElementById("sidebar-panel");
    const mobileBackdrop = document.getElementById("mobile-backdrop");
    const openBtn = document.getElementById("mobile-menu-open");
    const closeBtn = document.getElementById("mobile-menu-close");

    const openMenu = () => {
      if (!mobileSidebar || !sidebarPanel || !mobileBackdrop) return;
      mobileSidebar.classList.remove("invisible");
      const id = window.setTimeout(() => {
        sidebarPanel.classList.remove("translate-x-full");
        mobileBackdrop.classList.remove("opacity-0");
        mobileBackdrop.classList.add("opacity-100");
      }, 20);
      timeouts.push(id);
    };

    const closeMenu = () => {
      if (!mobileSidebar || !sidebarPanel || !mobileBackdrop) return;
      sidebarPanel.classList.add("translate-x-full");
      mobileBackdrop.classList.remove("opacity-100");
      mobileBackdrop.classList.add("opacity-0");
      const id = window.setTimeout(() => {
        mobileSidebar.classList.add("invisible");
      }, 300);
      timeouts.push(id);
    };

    openBtn?.addEventListener("click", openMenu);
    closeBtn?.addEventListener("click", closeMenu);
    mobileBackdrop?.addEventListener("click", closeMenu);

    const megaToggles = Array.from(
      document.querySelectorAll<HTMLElement>(".mobile-mega-toggle")
    );
    const megaHandlers = megaToggles.map((toggle) => {
      const handler = () => {
        const currentContent = toggle.nextElementSibling as HTMLElement | null;
        const currentArrow = toggle.querySelector(".accordion-arrow");
        if (!currentContent) return;

        const isOpen =
          Boolean(currentContent.style.maxHeight) &&
          currentContent.style.maxHeight !== "0px";

        megaToggles.forEach((otherToggle) => {
          if (otherToggle !== toggle) {
            const otherContent =
              otherToggle.nextElementSibling as HTMLElement | null;
            const otherArrow = otherToggle.querySelector(".accordion-arrow");
            if (otherContent) {
              otherContent.style.maxHeight = "0px";
              otherContent.style.marginTop = "0px";
            }
            otherArrow?.classList.remove("rotate-180");
          }
        });

        if (isOpen) {
          currentContent.style.maxHeight = "0px";
          currentContent.style.marginTop = "0px";
          currentArrow?.classList.remove("rotate-180");
        } else {
          const marginTop = 16;
          currentContent.style.marginTop = `${marginTop}px`;
          currentContent.style.maxHeight = `${currentContent.scrollHeight + marginTop}px`;
          currentArrow?.classList.add("rotate-180");
        }
      };
      toggle.addEventListener("click", handler);
      return { toggle, handler };
    });

    // FAQ accordion
    const faqButtons = Array.from(
      document.querySelectorAll<HTMLButtonElement>(".faq-btn")
    );
    const faqHandlers = faqButtons.map((button) => {
      const handler = () => {
        const currentItem = button.closest(".faq-item");
        if (!currentItem) return;
        const currentContent =
          currentItem.querySelector<HTMLElement>(".faq-content");
        const currentIcon = currentItem.querySelector(".faq-icon");
        if (!currentContent || !currentIcon) return;

        document.querySelectorAll(".faq-item").forEach((item) => {
          if (item !== currentItem) {
            const content = item.querySelector<HTMLElement>(".faq-content");
            const icon = item.querySelector(".faq-icon");
            if (content) {
              content.style.maxHeight = "0px";
              content.classList.remove("opacity-100");
              content.classList.add("opacity-0");
            }
            icon?.classList.remove("rotate-45");
          }
        });

        const isOpen =
          Boolean(currentContent.style.maxHeight) &&
          currentContent.style.maxHeight !== "0px";

        if (isOpen) {
          currentContent.style.maxHeight = "0px";
          currentContent.classList.remove("opacity-100");
          currentContent.classList.add("opacity-0");
          currentIcon.classList.remove("rotate-45");
        } else {
          currentContent.style.maxHeight = `${currentContent.scrollHeight}px`;
          currentContent.classList.remove("opacity-0");
          currentContent.classList.add("opacity-100");
          currentIcon.classList.add("rotate-45");
        }
      };
      button.addEventListener("click", handler);
      return { button, handler };
    });

    // Tab switching + lazy Slick init for hidden tabs
    const initSpecialtiesSlider = () => {
      const $ = window.jQuery;
      if (!$) return;
      const el = $(".specialties-slider");
      if (el.length && !el.hasClass("slick-initialized")) {
        el.slick({
          slidesToShow: 4,
          slidesToScroll: 1,
          autoplay: false,
          autoplaySpeed: 2500,
          dots: false,
          arrows: true,
          prevArrow,
          nextArrow,
          responsive: [
            { breakpoint: 1280, settings: { slidesToShow: 3 } },
            { breakpoint: 991, settings: { slidesToShow: 2 } },
            { breakpoint: 576, settings: { slidesToShow: 1 } },
          ],
        });
      }
    };

    const initTabDoctorsSlider = () => {
      const $ = window.jQuery;
      if (!$) return;
      const el = $(".tab-doctors-slider");
      if (el.length && !el.hasClass("slick-initialized")) {
        el.slick({
          slidesToShow: 4,
          slidesToScroll: 1,
          autoplay: false,
          dots: false,
          arrows: true,
          prevArrow,
          nextArrow,
          responsive: [
            { breakpoint: 991, settings: { slidesToShow: 2 } },
            { breakpoint: 576, settings: { slidesToShow: 1 } },
          ],
        });
      }
    };

    const tabButtons = Array.from(
      document.querySelectorAll<HTMLButtonElement>(".tab-btn[data-tab]")
    );
    const tabHandlers = tabButtons.map((button) => {
      const handler = () => {
        const tabId = button.dataset.tab;
        if (!tabId) return;

        document.querySelectorAll(".tab-content").forEach((tab) => {
          tab.classList.add("hidden");
        });

        document.querySelectorAll(".tab-btn").forEach((btn) => {
          btn.classList.remove("text-white", "bg-secondary");
          btn.classList.add("text-black", "bg-white");
        });

        document.getElementById(tabId)?.classList.remove("hidden");

        button.classList.remove("text-black", "bg-white");
        button.classList.add("text-white", "bg-secondary");

        if (tabId === "tab2") {
          timeouts.push(window.setTimeout(initSpecialtiesSlider, 50));
        }
        if (tabId === "tab3") {
          timeouts.push(window.setTimeout(initTabDoctorsSlider, 50));
        }
      };
      button.addEventListener("click", handler);
      return { button, handler };
    });

    // Load jQuery -> Slick Carousel -> Lenis and initialize sliders
    async function initPlugins() {
      try {
        if (!window.jQuery) {
          await loadScript(
            "https://cdnjs.cloudflare.com/ajax/libs/jquery/3.7.0/jquery.min.js"
          );
        }
        await loadScript(
          "https://cdn.jsdelivr.net/npm/slick-carousel@1.8.1/slick/slick.min.js"
        );
        await loadScript(
          "https://unpkg.com/lenis@1.3.11/dist/lenis.min.js"
        );
      } catch (err) {
        console.error(err);
        return;
      }

      if (cancelled) return;

      if (typeof window.Lenis !== "undefined") {
        lenis = new window.Lenis({
          duration: 1.2,
          smooth: true,
          direction: "vertical",
        });

        const raf = (time: number) => {
          lenis?.raf(time);
          rafId = window.requestAnimationFrame(raf);
        };
        rafId = window.requestAnimationFrame(raf);
      }

      const $ = window.jQuery;
      if (!$) return;

      const hero = $(".hero-slider");
      if (hero.length && !hero.hasClass("slick-initialized")) {
        hero.slick({
          dots: false,
          arrows: true,
          prevArrow,
          nextArrow,
          autoplay: false,
          autoplaySpeed: 3000,
          speed: 700,
          pauseOnHover: false,
          cssEase: "cubic-bezier(0.22,1,0.36,1)",
        });
      }

      const departments = $(".departments-slider");
      if (departments.length && !departments.hasClass("slick-initialized")) {
        departments.slick({
          slidesToShow: 2,
          slidesToScroll: 1,
          autoplay: true,
          autoplaySpeed: 3000,
          dots: false,
          arrows: true,
          prevArrow,
          nextArrow,
          responsive: [
            { breakpoint: 1024, settings: { slidesToShow: 2 } },
            { breakpoint: 480, settings: { slidesToShow: 1 } },
          ],
        });
      }

      const doctors = $(".doctors-slider");
      if (doctors.length && !doctors.hasClass("slick-initialized")) {
        doctors.slick({
          slidesToShow: 4,
          slidesToScroll: 1,
          autoplay: true,
          autoplaySpeed: 3000,
          dots: false,
          arrows: true,
          prevArrow,
          nextArrow,
          responsive: [
            { breakpoint: 1100, settings: { slidesToShow: 3 } },
            { breakpoint: 991, settings: { slidesToShow: 2 } },
            { breakpoint: 480, settings: { slidesToShow: 1 } },
          ],
        });
      }

      [".search-slider", ".health-slider", ".blog-slider"].forEach((sel) => {
        const slider = $(sel);
        if (slider.length && !slider.hasClass("slick-initialized")) {
          slider.slick({
            slidesToShow: 3,
            slidesToScroll: 1,
            autoplay: false,
            autoplaySpeed: 3000,
            dots: false,
            arrows: true,
            prevArrow,
            nextArrow,
            responsive: [
              { breakpoint: 1024, settings: { slidesToShow: 2 } },
              { breakpoint: 480, settings: { slidesToShow: 1 } },
            ],
          });
        }
      });
    }

    initPlugins();

    return () => {
      cancelled = true;
      timeouts.forEach((id) => window.clearTimeout(id));
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      lenis?.destroy();

      openBtn?.removeEventListener("click", openMenu);
      closeBtn?.removeEventListener("click", closeMenu);
      mobileBackdrop?.removeEventListener("click", closeMenu);
      megaHandlers.forEach(({ toggle, handler }) =>
        toggle.removeEventListener("click", handler)
      );
      faqHandlers.forEach(({ button, handler }) =>
        button.removeEventListener("click", handler)
      );
      tabHandlers.forEach(({ button, handler }) =>
        button.removeEventListener("click", handler)
      );

      const $ = window.jQuery;
      if ($) {
        SLIDER_SELECTORS.forEach((sel) => {
          const el = $(sel);
          if (el.length && el.hasClass("slick-initialized")) {
            el.slick("unslick");
          }
        });
      }
    };
  }, []);

  return null;
}
