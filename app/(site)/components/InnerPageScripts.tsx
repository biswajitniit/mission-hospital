"use client";

import { useEffect } from "react";

type InnerPageName =
  | "admission-process"
  | "blog-details"
  | "blogs"
  | "cardiology"
  | "career"
  | "contact-us"
  | "doctors"
  | "drArijit-ghosh"
  | "gallery"
  | "health-packages"
  | "international-patient-desk"
  | "news-events"
  | "specialities";

type SlickJQuery = {
  length: number;
  hasClass: (name: string) => boolean;
  slick: (optionsOrMethod: Record<string, unknown> | string) => SlickJQuery;
  on: (event: string, selector: string, handler: (this: HTMLElement) => void) => SlickJQuery;
  off: (event: string, selector?: string) => SlickJQuery;
  removeClass: (names: string) => SlickJQuery;
  addClass: (names: string) => SlickJQuery;
};

type JQueryFn = {
  (target: string | HTMLElement | Document): SlickJQuery;
  fn?: { slick?: unknown };
};

type LenisInstance = {
  raf: (time: number) => void;
  destroy: () => void;
};

type LenisConstructor = new (options: {
  duration: number;
  smooth: boolean;
  direction: string;
}) => LenisInstance;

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

const CONTACT_LOCATIONS: Array<{
  tab: string;
  region: string;
  name: string;
  address: string;
  phones: string[];
  map?: string;
  directions?: string;
  image?: string;
}> = [
  {
    tab: "Durgapur",
    region: "Main Hospital · Durgapur",
    name: "The Mission Hospital",
    address:
      "Immon Kalyan Sarani, Sector IIC, Bidhan Nagar, Durgapur - 713212, Paschim Bardhaman, West Bengal",
    phones: ["8687500500"],
    map: "The Mission Hospital, Durgapur",
    directions: "https://maps.app.goo.gl/Zcm6Ccjdh4fhkiTX7",
    image: "/assets/images/mission-hospital-durgapur.jpg",
  },
  {
    tab: "City Center",
    region: "Outreach Clinic · Durgapur",
    name: "City Center",
    address:
      "The Mission Hospital Super Specialty Clinic, A-49, Moulana Azad Sarani, Durgapur.",
    phones: ["9800885555", "03432542555"],
  },
  {
    tab: "Burdwan",
    region: "Outreach Clinic · West Bengal",
    name: "Burdwan",
    address: "Smartlife Clinic, Khosbagan, Bardhaman, West Bengal - 713101.",
    phones: ["8116605015", "9800802349"],
  },
  {
    tab: "Siliguri",
    region: "Outreach Clinic · North Bengal",
    name: "Siliguri",
    address:
      "Dr. Chhang's Super Specialty Hospital, Himachal Vihar Phase - III Township, Matigara, Siliguri - 734010.",
    phones: ["9800881791"],
  },
  {
    tab: "Raniganj",
    region: "Outreach Clinic · West Bengal",
    name: "Raniganj",
    address:
      "Global Diagnostics & Healthcare, 101, NSB Road West, PO - Searsole, Raniganj - 713358.",
    phones: ["9800666320", "9800881652"],
  },
  {
    tab: "Dhanbad",
    region: "Outreach Clinic · Jharkhand",
    name: "Dhanbad",
    address:
      "The Mission Hospital Super Specialty Clinic, Near Bus Stand, Bartand, Dhanbad - 826001.",
    phones: ["9771493962", "9771493961"],
  },
  {
    tab: "Bokaro",
    region: "Outreach Clinic · Jharkhand",
    name: "Bokaro",
    address:
      "Hi-tech Diagnostic Centre, A-1 Laxmi Market, Center Market, Sector 4, Bokaro Steel City - 827004.",
    phones: ["9771493960"],
  },
  {
    tab: "Bankura",
    region: "Outreach Clinic · West Bengal",
    name: "Bankura",
    address:
      "Bandopadhyay Health Care Pvt. Ltd., Panchbag, Zunbedia Bye Pass, Bankura - 722101.",
    phones: ["9800881648"],
  },
  {
    tab: "Berhampore",
    region: "Outreach Clinic · West Bengal",
    name: "Berhampore",
    address:
      "Manobikshan Pathology, Berhampore, Murshidabad, West Bengal - 742101.",
    phones: ["9800881451"],
  },
  {
    tab: "Krishnanagar",
    region: "Outreach Clinic · West Bengal",
    name: "Krishnanagar",
    address:
      "IMA Bhawan 'Nirnay', 9 Church Road, Near Govt. College, Krishnanagar, Nadia.",
    phones: ["9800881451"],
  },
  {
    tab: "Bolpur",
    region: "Outreach Clinic · West Bengal",
    name: "Bolpur",
    address:
      "Ganguly's Healthcare, 2/1 Saradapally, Jambani, Shantiniketan Road, Bolpur - 721204.",
    phones: ["6296515018"],
  },
  {
    tab: "Jalpaiguri",
    region: "Outreach Clinic · North Bengal",
    name: "Jalpaiguri",
    address:
      "Touch Nursing Home, Netaji Subhash Chandra Bose Road, Rajbari Para, Jalpaiguri - 735101.",
    phones: ["9800881791", "03561222511"],
  },
  {
    tab: "Deoghar",
    region: "Outreach Clinic · Jharkhand",
    name: "Deoghar",
    address:
      "City Care Hospital, Court Road, VIP Chowk, Deoghar, Jharkhand - 814112.",
    phones: ["9771493967"],
  },
  {
    tab: "Ranchi",
    region: "Outreach Clinic · Jharkhand",
    name: "Ranchi",
    address:
      "Balpan Children Hospital, Opposite PHED, Near Jai Prakash Nagar, Booty More, Ranchi.",
    phones: ["9771493963"],
  },
  {
    tab: "Dumka",
    region: "Outreach Clinic · Jharkhand",
    name: "Dumka",
    address:
      "Nu Care Hospital (Ashoka Life Care), Kumar Para, Dumka, Jharkhand - 814101.",
    phones: ["9800144961"],
  },
  {
    tab: "Purulia",
    region: "Outreach Clinic · West Bengal",
    name: "Purulia",
    address:
      "Trident Med, Rajlaxmi Apartment, West Lake Road, near Bharat Sevashram Sangha, Purulia - 723101.",
    phones: [],
  },
  {
    tab: "Illambazar",
    region: "Outreach Clinic · West Bengal",
    name: "Illambazar",
    address:
      "Green Life Polyclinic and Diagnostic Centre, Bolpur Road, near Sat Sangha Kendra, Sukhbazar - 731214.",
    phones: ["9800881650", "8900244444"],
  },
  {
    tab: "Jamshedpur",
    region: "Outreach Clinic · Jharkhand",
    name: "Jamshedpur",
    address:
      "Outer Circle Road, Jiva Clinic, near Medica / Kantilal Hospital, Jamshedpur - 831001.",
    phones: [],
  },
];

const SLICK_PAGES = new Set<InnerPageName>([
  "cardiology",
  "career",
  "drArijit-ghosh",
  "gallery",
  "international-patient-desk",
]);

export default function InnerPageScripts({ page }: { page: InnerPageName }) {
  useEffect(() => {
    let cancelled = false;
    let rafId: number | null = null;
    let lenis: LenisInstance | null = null;
    const timeouts: number[] = [];
    const cleanups: Array<() => void> = [];
    const slickSelectors: string[] = [];

    const prevArrow =
      '<button type="button" class="slick-prev"><i class="ti ti-arrow-left"></i></button>';
    const nextArrow =
      '<button type="button" class="slick-next"><i class="ti ti-arrow-right"></i></button>';

    // 1. Mobile sidebar & accordion
    const mobileSidebar = document.getElementById("mobile-sidebar");
    const sidebarPanel = document.getElementById("sidebar-panel");
    const mobileBackdrop = document.getElementById("mobile-backdrop");
    const openBtn = document.getElementById("mobile-menu-open");
    const closeBtn = document.getElementById("mobile-menu-close");

    const openMenu = () => {
      if (!mobileSidebar || !sidebarPanel || !mobileBackdrop) return;
      mobileSidebar.classList.remove("invisible");
      timeouts.push(
        window.setTimeout(() => {
          sidebarPanel.classList.remove("translate-x-full");
          mobileBackdrop.classList.remove("opacity-0");
          mobileBackdrop.classList.add("opacity-100");
        }, 20)
      );
    };

    const closeMenu = () => {
      if (!mobileSidebar || !sidebarPanel || !mobileBackdrop) return;
      sidebarPanel.classList.add("translate-x-full");
      mobileBackdrop.classList.remove("opacity-100");
      mobileBackdrop.classList.add("opacity-0");
      timeouts.push(
        window.setTimeout(() => {
          mobileSidebar.classList.add("invisible");
        }, 300)
      );
    };

    openBtn?.addEventListener("click", openMenu);
    closeBtn?.addEventListener("click", closeMenu);
    mobileBackdrop?.addEventListener("click", closeMenu);
    cleanups.push(() => {
      openBtn?.removeEventListener("click", openMenu);
      closeBtn?.removeEventListener("click", closeMenu);
      mobileBackdrop?.removeEventListener("click", closeMenu);
    });

    document
      .querySelectorAll<HTMLElement>(".mobile-mega-toggle")
      .forEach((toggle, _, all) => {
        const handler = () => {
          const currentContent =
            toggle.nextElementSibling as HTMLElement | null;
          const currentArrow = toggle.querySelector(".accordion-arrow");
          if (!currentContent) return;
          const isOpen =
            Boolean(currentContent.style.maxHeight) &&
            currentContent.style.maxHeight !== "0px";

          all.forEach((otherToggle) => {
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
        cleanups.push(() => toggle.removeEventListener("click", handler));
      });

    // 2. FAQ Accordions (scoped if [data-faq-accordion] exists, or #package-faqs)
    const bindFaqButtons = (buttons: NodeListOf<HTMLButtonElement>) => {
      buttons.forEach((button) => {
        const handler = () => {
          const currentItem = button.closest(".faq-item");
          if (!currentItem) return;
          const scope =
            button.closest("[data-faq-accordion]") ||
            button.closest("#package-faqs") ||
            document;
          const controlsId = button.getAttribute("aria-controls");
          const currentContent =
            (controlsId ? document.getElementById(controlsId) : null) ||
            currentItem.querySelector<HTMLElement>(".faq-content");
          const currentIcon = currentItem.querySelector(".faq-icon");
          if (!currentContent) return;

          const hasAria = button.hasAttribute("aria-expanded");
          const isOpen = hasAria
            ? button.getAttribute("aria-expanded") === "true"
            : Boolean(currentContent.style.maxHeight) &&
              currentContent.style.maxHeight !== "0px";

          scope.querySelectorAll(".faq-item").forEach((item) => {
            if (item !== currentItem) {
              const btn = item.querySelector<HTMLButtonElement>(".faq-btn");
              const cId = btn?.getAttribute("aria-controls");
              const content =
                (cId ? document.getElementById(cId) : null) ||
                item.querySelector<HTMLElement>(".faq-content");
              const icon = item.querySelector(".faq-icon");
              if (content) {
                content.style.maxHeight = "0px";
                content.classList.remove("opacity-100");
                content.classList.add("opacity-0");
              }
              icon?.classList.remove("rotate-45");
              if (btn?.hasAttribute("aria-expanded")) {
                btn.setAttribute("aria-expanded", "false");
              }
            }
          });

          if (isOpen) {
            currentContent.style.maxHeight = "0px";
            currentContent.classList.remove("opacity-100");
            currentContent.classList.add("opacity-0");
            currentIcon?.classList.remove("rotate-45");
            if (hasAria) button.setAttribute("aria-expanded", "false");
          } else {
            currentContent.style.maxHeight = `${currentContent.scrollHeight}px`;
            currentContent.classList.remove("opacity-0");
            currentContent.classList.add("opacity-100");
            currentIcon?.classList.add("rotate-45");
            if (hasAria) button.setAttribute("aria-expanded", "true");
          }
        };
        button.addEventListener("click", handler);
        cleanups.push(() => button.removeEventListener("click", handler));
      });
    };

    const faqButtons = document.querySelectorAll<HTMLButtonElement>(".faq-btn");
    if (faqButtons.length) {
      bindFaqButtons(faqButtons);
    }

    // 3. Page-specific DOM interactions
    if (page === "blog-details") {
      const article = document.getElementById("article-content");
      const progressBar = document.getElementById("reading-progress-bar");
      const progressTrack = document.getElementById("reading-progress-track");
      const tocLinks = Array.from(
        document.querySelectorAll<HTMLAnchorElement>('#toc-list a[href^="#"]')
      );
      const toggle = document.getElementById("toc-toggle-btn");
      const tocBody = document.getElementById("toc-body-wrapper");
      const toggleIcon = document.getElementById("toc-toggle-icon");

      if (toggle && tocBody) {
        const onToggle = () => {
          const isOpen = toggle.getAttribute("aria-expanded") === "true";
          toggle.setAttribute("aria-expanded", String(!isOpen));
          tocBody.hidden = isOpen;
          if (toggleIcon) {
            toggleIcon.className = isOpen
              ? "ti ti-chevron-down"
              : "ti ti-chevron-up";
          }
        };
        toggle.addEventListener("click", onToggle);
        cleanups.push(() => toggle.removeEventListener("click", onToggle));
      }

      const updateArticlePosition = () => {
        if (!article) return;
        const top = article.getBoundingClientRect().top + window.scrollY;
        const available = Math.max(
          article.offsetHeight - window.innerHeight * 0.5,
          1
        );
        const pct = Math.max(
          0,
          Math.min(
            100,
            ((window.scrollY - top + window.innerHeight * 0.3) / available) *
              100
          )
        );
        if (progressBar) progressBar.style.width = `${pct.toFixed(0)}%`;
        if (progressTrack) {
          progressTrack.setAttribute("aria-valuenow", pct.toFixed(0));
        }
        let current = "";
        for (const link of tocLinks) {
          const section = document.getElementById(link.hash.slice(1));
          if (section && section.getBoundingClientRect().top <= 170) {
            current = link.hash;
          }
        }
        for (const link of tocLinks) {
          const active = link.hash === current;
          link.classList.toggle("bg-blue-50", active);
          link.classList.toggle("text-primary", active);
          link.classList.toggle("font-semibold", active);
          if (active) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        }
      };

      window.addEventListener("scroll", updateArticlePosition, {
        passive: true,
      });
      window.addEventListener("resize", updateArticlePosition);
      updateArticlePosition();
      cleanups.push(() => {
        window.removeEventListener("scroll", updateArticlePosition);
        window.removeEventListener("resize", updateArticlePosition);
      });

      const pageUrl = encodeURIComponent(window.location.href);
      const pageTitle = encodeURIComponent(document.title);
      const shareUrls: Record<string, string> = {
        facebook: `https://www.facebook.com/sharer/sharer.php?u=${pageUrl}`,
        linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${pageUrl}`,
        whatsapp: `https://wa.me/?text=${pageTitle}%20${pageUrl}`,
      };
      document
        .querySelectorAll<HTMLAnchorElement>("[data-share]")
        .forEach((link) => {
          const type = link.getAttribute("data-share");
          if (type && shareUrls[type]) link.href = shareUrls[type];
        });
    }

    if (page === "cardiology") {
      const image = document.getElementById(
        "procedure-image"
      ) as HTMLImageElement | null;
      const title = document.getElementById("procedure-image-title");
      const count = document.getElementById("procedure-count");
      const items = Array.from(document.querySelectorAll<HTMLElement>(".procedure-item"));
      if (image && title && count && items.length) {
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (!entry.isIntersecting) return;
              const item = entry.target as HTMLElement;
              const index = items.indexOf(item);
              image.classList.add("opacity-0");
              timeouts.push(
                window.setTimeout(() => {
                  image.src = item.dataset.image || "";
                  image.alt = item.dataset.alt || "";
                  title.innerHTML = item.dataset.title || "";
                  count.textContent = `Procedure ${String(index + 1).padStart(2, "0")}`;
                  image.classList.remove("opacity-0");
                }, 220)
              );
            });
          },
          { threshold: 0.55 }
        );
        items.forEach((item) => observer.observe(item));
        cleanups.push(() => observer.disconnect());
      }
    }

    if (page === "career") {
      const modal = document.getElementById("job-application-modal");
      if (modal) {
        const form = modal.querySelector("form");
        const closeButton = modal.querySelector("[data-close-job-modal]");
        const backdrop = modal.querySelector("[data-job-modal-backdrop]");
        const titleOut = modal.querySelector("[data-job-title-output]");
        const empOut = modal.querySelector("[data-job-employment-output]");
        const locOut = modal.querySelector("[data-job-location-output]");
        const expOut = modal.querySelector("[data-job-experience-output]");
        const ageOut = modal.querySelector("[data-job-age-output]");
        const roleInput = modal.querySelector<HTMLInputElement>(
          "[data-job-role-input]"
        );
        let activeBtn: HTMLElement | null = null;

        const openModal = (button: HTMLElement) => {
          activeBtn = button;
          const {
            jobTitle,
            employmentTime,
            jobLocation,
            jobExperience,
            jobAgeFactor,
          } = button.dataset;
          if (titleOut) titleOut.textContent = jobTitle || "";
          if (empOut) empOut.textContent = employmentTime || "";
          if (locOut) locOut.textContent = jobLocation || "";
          if (expOut) expOut.textContent = jobExperience || "";
          if (ageOut) ageOut.textContent = jobAgeFactor || "";
          if (roleInput) roleInput.value = jobTitle || "";

          modal.classList.remove("hidden");
          modal.setAttribute("aria-hidden", "false");
          document.body.classList.add("overflow-hidden");
          timeouts.push(
            window.setTimeout(() => {
              document.getElementById("applicant-name")?.focus();
            }, 0)
          );
        };

        const closeModal = () => {
          modal.classList.add("hidden");
          modal.setAttribute("aria-hidden", "true");
          document.body.classList.remove("overflow-hidden");
          form?.reset();
          if (activeBtn) {
            activeBtn.focus();
            activeBtn = null;
          }
        };

        document
          .querySelectorAll<HTMLElement>("[data-open-job-modal]")
          .forEach((button) => {
            const onClick = () => openModal(button);
            button.addEventListener("click", onClick);
            cleanups.push(() => button.removeEventListener("click", onClick));
          });

        const onKeyDown = (event: KeyboardEvent) => {
          if (event.key === "Escape" && !modal.classList.contains("hidden")) {
            closeModal();
          }
        };

        closeButton?.addEventListener("click", closeModal);
        backdrop?.addEventListener("click", closeModal);
        document.addEventListener("keydown", onKeyDown);
        cleanups.push(() => {
          closeButton?.removeEventListener("click", closeModal);
          backdrop?.removeEventListener("click", closeModal);
          document.removeEventListener("keydown", onKeyDown);
        });
      }
    }

    if (page === "contact-us") {
      // Contact tabs
      const tabs = Array.from(document.querySelectorAll<HTMLElement>(".contact-tab"));
      const panels = Array.from(
        document.querySelectorAll<HTMLElement>(".contact-panel")
      );
      tabs.forEach((tab) => {
        const onClick = () => {
          tabs.forEach((t) => {
            const active = t === tab;
            t.setAttribute("aria-selected", String(active));
            t.classList.toggle("bg-secondary", active);
            t.classList.toggle("border-secondary", active);
            t.classList.toggle("text-white", active);
            t.classList.toggle("border-gray-800", !active);
            t.classList.toggle("text-gray-800", !active);
          });
          panels.forEach((p) => {
            const show = p.dataset.panel === tab.dataset.tab;
            p.classList.toggle("hidden", !show);
            p.classList.toggle("grid", show);
          });
        };
        tab.addEventListener("click", onClick);
        cleanups.push(() => tab.removeEventListener("click", onClick));
      });

      // Location switcher
      const tabsBox = document.getElementById("location-tabs");
      if (tabsBox) {
        tabsBox.replaceChildren();
        const telHref = (p: string) => `tel:+91${p.replace(/^0/, "")}`;
        const pillOn = ["bg-secondary", "border-secondary", "text-white"];
        const pillOff = [
          "border-gray-500",
          "text-gray-700",
          "hover:border-secondary",
          "hover:text-secondary",
        ];
        let current = 0;

        const show = (index: number, all: boolean) => {
          current = (index + CONTACT_LOCATIONS.length) % CONTACT_LOCATIONS.length;
          const loc = CONTACT_LOCATIONS[current];

          tabsBox.querySelectorAll("button").forEach((b) => {
            const active = all
              ? b.dataset.index === "all"
              : Number(b.dataset.index) === current &&
                b.dataset.index !== "all";
            b.setAttribute("aria-selected", String(active));
            pillOn.forEach((c) => b.classList.toggle(c, active));
            pillOff.forEach((c) => b.classList.toggle(c, !active));
          });

          const media = document.getElementById("loc-media");
          if (media) {
            media.innerHTML = loc.image
              ? `<img src="${loc.image}" alt="${loc.name}" class="h-full w-full object-cover">`
              : `<div class="flex h-full w-full items-center justify-center bg-gradient-to-br from-primary to-tertiary text-white"><i class="ti ti-stethoscope text-5xl opacity-80"></i></div>`;
          }
          const region = document.getElementById("loc-region");
          const name = document.getElementById("loc-name");
          const address = document.getElementById("loc-address");
          const phone = document.getElementById("loc-phone");
          const directions = document.getElementById(
            "loc-directions"
          ) as HTMLAnchorElement | null;
          const map = document.getElementById(
            "loc-map"
          ) as HTMLIFrameElement | null;
          const count = document.getElementById("loc-count");

          if (region) region.textContent = loc.region;
          if (name) name.textContent = loc.name;
          if (address) address.textContent = loc.address;
          if (phone) {
            phone.innerHTML =
              `<span class="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-secondary text-white"><i class="ti ti-phone-filled text-sm"></i></span>` +
              (loc.phones.length
                ? loc.phones
                    .map(
                      (p) =>
                        `<a href="${telHref(p)}" class="text-black hover:text-secondary">${p}</a>`
                    )
                    .join(" / ")
                : '<span class="text-gray-500">Contact via clinic</span>');
          }

          const query = encodeURIComponent(loc.map || loc.address);
          if (directions) {
            directions.href =
              loc.directions ||
              `https://www.google.com/maps/search/?api=1&query=${query}`;
          }
          if (map) {
            map.src = all
              ? "https://maps.google.com/maps?q=Durgapur,West%20Bengal&z=7&output=embed"
              : `https://maps.google.com/maps?q=${query}&z=15&output=embed`;
          }
          if (count) count.textContent = `${current + 1} / ${CONTACT_LOCATIONS.length}`;
        };

        const makePill = (label: string, index: number | "all") => {
          const b = document.createElement("button");
          b.type = "button";
          b.textContent = label;
          b.dataset.index = String(index);
          b.setAttribute("role", "tab");
          b.className = "rounded-full border px-5 py-2.5 text-sm transition";
          b.addEventListener("click", () =>
            index === "all" ? show(0, true) : show(index, false)
          );
          tabsBox.appendChild(b);
        };

        makePill("All Locations", "all");
        CONTACT_LOCATIONS.forEach((loc, i) => makePill(loc.tab, i));

        const prevBtn = document.getElementById("loc-prev");
        const nextBtn = document.getElementById("loc-next");
        const onPrev = () => show(current - 1, false);
        const onNext = () => show(current + 1, false);
        prevBtn?.addEventListener("click", onPrev);
        nextBtn?.addEventListener("click", onNext);
        cleanups.push(() => {
          prevBtn?.removeEventListener("click", onPrev);
          nextBtn?.removeEventListener("click", onNext);
        });

        show(0, true);
      }
    }

    if (page === "drArijit-ghosh") {
      document
        .querySelectorAll<HTMLButtonElement>(".tab-btn[data-tab]")
        .forEach((button) => {
          const handler = () => {
            const tabId = button.dataset.tab;
            if (!tabId) return;
            document.querySelectorAll(".tab-content").forEach((tab) => {
              tab.classList.add("hidden");
            });
            document.querySelectorAll(".tab-btn").forEach((btn) => {
              btn.classList.remove("text-white", "bg-slate-500");
              btn.classList.add("text-gray-600");
            });
            document.getElementById(tabId)?.classList.remove("hidden");
            button.classList.add("text-white", "bg-slate-500");
            button.classList.remove("text-gray-600");
          };
          button.addEventListener("click", handler);
          cleanups.push(() => button.removeEventListener("click", handler));
        });
    }

    if (page === "news-events") {
      document
        .querySelectorAll<HTMLButtonElement>(".tab-btn[data-tab]")
        .forEach((button) => {
          const handler = () => {
            const tabId = button.dataset.tab;
            if (!tabId) return;
            document.querySelectorAll(".tab-content").forEach((tab) => {
              tab.classList.add("hidden");
              tab.setAttribute("aria-hidden", "true");
            });
            document.querySelectorAll(".tab-btn").forEach((btn) => {
              btn.classList.remove("text-white", "bg-primary", "border-primary");
              btn.classList.add(
                "text-gray-600",
                "bg-slate-100",
                "border-slate-300"
              );
              btn.setAttribute("aria-selected", "false");
            });
            const target = document.getElementById(tabId);
            target?.classList.remove("hidden");
            target?.setAttribute("aria-hidden", "false");
            button.classList.add("text-white", "bg-primary", "border-primary");
            button.classList.remove(
              "text-gray-600",
              "bg-slate-100",
              "border-slate-300"
            );
            button.setAttribute("aria-selected", "true");
          };
          button.addEventListener("click", handler);
          cleanups.push(() => button.removeEventListener("click", handler));
        });
    }

    if (page === "gallery") {
      const galleryAlbums: Record<string, string[]> = {
        infrastructure: [
          "photo-1587351021759-3e566b6af7cc",
          "photo-1551076805-e1869033e561",
          "photo-1538108149393-fbbd81895907",
          "photo-1586773860418-d37222d8fce3",
        ],
        "patient-care": [
          "photo-1576091160399-112ba8d25d1d",
          "photo-1559757148-5c350d0d3c56",
          "photo-1551190822-a9333d879b1f",
          "photo-1585435557343-3b092031a831",
        ],
        "medical-team": [
          "photo-1579684385127-1ef15d508118",
          "photo-1551601651-2a8555f1a136",
          "photo-1631815588090-d4bfec5b1ccb",
          "photo-1551076805-e1869033e561",
        ],
        events: [
          "photo-1511632765486-a01980e01a18",
          "photo-1612531386530-97286d97c2d2",
          "photo-1576091160550-2173dba999ef",
          "photo-1504813184591-01572f98c85f",
        ],
        "behind-the-scenes": [
          "photo-1584982751601-97dcc096659c",
          "photo-1584515933487-779824d29309",
          "photo-1587854692152-cbe660dbde88",
          "photo-1584820927498-cfe5211fd8bf",
        ],
        "community-outreach": [
          "photo-1532938911079-1b06ac7ceec7",
          "photo-1505751172876-fa1923c5c528",
          "photo-1559757148-5c350d0d3c56",
          "photo-1612531386530-97286d97c2d2",
        ],
        facilities: [
          "photo-1586773860418-d37222d8fce3",
          "photo-1582719471384-894fbb16e074",
          "photo-1538108149393-fbbd81895907",
          "photo-1587351021759-3e566b6af7cc",
        ],
        "health-awareness": [
          "photo-1505751172876-fa1923c5c528",
          "photo-1579684453423-f84349ef60b0",
          "photo-1551190822-a9333d879b1f",
          "photo-1585435557343-3b092031a831",
        ],
      };

      const galleryModal = document.getElementById(
        "gallery-modal"
      ) as HTMLDialogElement | null;
      const galleryModalTitle = document.getElementById("gallery-modal-title");
      const galleryModalCount = document.getElementById("gallery-modal-count");
      const galleryModalImage = document.getElementById(
        "gallery-modal-image"
      ) as HTMLImageElement | null;
      const galleryModalThumbnails = document.getElementById(
        "gallery-modal-thumbnails"
      );
      const closeGalleryBtn = document.getElementById("gallery-modal-close");
      let galleryOpener: HTMLElement | null = null;

      if (
        galleryModal &&
        galleryModalTitle &&
        galleryModalCount &&
        galleryModalImage &&
        galleryModalThumbnails
      ) {
        const setGalleryImage = (
          photoId: string,
          index: number,
          selectedButton: HTMLButtonElement
        ) => {
          galleryModalImage.src = `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=1600&q=85`;
          galleryModalImage.alt = `${galleryModalTitle.textContent} - Photo ${index + 1}`;
          galleryModalThumbnails.querySelectorAll("button").forEach((btn) => {
            btn.classList.remove("border-primary");
            btn.classList.add("border-transparent");
            btn.setAttribute("aria-pressed", "false");
          });
          selectedButton.classList.remove("border-transparent");
          selectedButton.classList.add("border-primary");
          selectedButton.setAttribute("aria-pressed", "true");
        };

        const openGallery = (card: HTMLElement) => {
          const galleryId = card.dataset.galleryId;
          const photos = galleryId ? galleryAlbums[galleryId] : undefined;
          if (!photos) return;

          galleryOpener = card;
          galleryModalTitle.textContent =
            card.querySelector("h2")?.textContent || "";
          galleryModalCount.textContent = `${photos.length} Photos`;
          galleryModalThumbnails.replaceChildren();

          photos.forEach((photoId, index) => {
            const thumb = document.createElement("button");
            thumb.type = "button";
            thumb.className =
              "h-20 w-20 shrink-0 overflow-hidden rounded-xl border-2 border-transparent transition focus:outline-none focus:ring-2 focus:ring-primary md:h-28 md:w-auto";
            thumb.setAttribute("aria-label", `Show photo ${index + 1}`);
            thumb.setAttribute("aria-pressed", "false");

            const img = document.createElement("img");
            img.src = `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=360&q=80`;
            img.alt = "";
            img.loading = "lazy";
            img.className = "h-full w-full object-cover";
            thumb.append(img);

            thumb.addEventListener("click", () =>
              setGalleryImage(photoId, index, thumb)
            );
            galleryModalThumbnails.append(thumb);
          });

          const first = galleryModalThumbnails
            .firstElementChild as HTMLButtonElement | null;
          if (first) setGalleryImage(photos[0], 0, first);
          galleryModal.showModal();
        };

        document
          .querySelectorAll<HTMLElement>("[data-gallery-id]")
          .forEach((card) => {
            const onClick = () => openGallery(card);
            const onKeyDown = (event: KeyboardEvent) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openGallery(card);
              }
            };
            card.addEventListener("click", onClick);
            card.addEventListener("keydown", onKeyDown);
            cleanups.push(() => {
              card.removeEventListener("click", onClick);
              card.removeEventListener("keydown", onKeyDown);
            });
          });

        const onCloseClick = () => galleryModal.close();
        const onBackdropClick = (event: MouseEvent) => {
          if (event.target === galleryModal) galleryModal.close();
        };
        const onClose = () => {
          galleryOpener?.focus();
          galleryOpener = null;
        };

        closeGalleryBtn?.addEventListener("click", onCloseClick);
        galleryModal.addEventListener("click", onBackdropClick);
        galleryModal.addEventListener("close", onClose);
        cleanups.push(() => {
          closeGalleryBtn?.removeEventListener("click", onCloseClick);
          galleryModal.removeEventListener("click", onBackdropClick);
          galleryModal.removeEventListener("close", onClose);
        });
      }
    }

    if (page === "health-packages") {
      const packageCardGrid = document.getElementById("package-card-grid");
      const packageLoadStatus = document.getElementById("package-load-status");
      const loadMorePackages = document.getElementById(
        "load-more-packages"
      ) as HTMLButtonElement | null;

      if (packageCardGrid && loadMorePackages && packageLoadStatus) {
        const initialCount = 8;
        const cards = Array.from(packageCardGrid.querySelectorAll("article"));
        cards.forEach((card, index) => {
          card.classList.toggle("hidden", index >= initialCount);
        });
        loadMorePackages.hidden = cards.length <= initialCount;

        const onLoadMore = () => {
          packageCardGrid
            .querySelectorAll("article.hidden")
            .forEach((card) => card.classList.remove("hidden"));
          loadMorePackages.hidden = true;
          packageLoadStatus.textContent = `All ${packageCardGrid.querySelectorAll("article").length} health screening options are now shown.`;
        };
        loadMorePackages.addEventListener("click", onLoadMore);
        cleanups.push(() =>
          loadMorePackages.removeEventListener("click", onLoadMore)
        );
      }

      const packageModal = document.getElementById(
        "package-modal"
      ) as HTMLDialogElement | null;
      const closeModalBtn = document.getElementById("close-package-modal");
      let lastOpener: HTMLElement | null = null;

      if (packageCardGrid && packageModal) {
        const onGridClick = (event: Event) => {
          const button =
            event.target instanceof Element
              ? event.target.closest<HTMLElement>(".package-details-button")
              : null;
          if (!button) return;
          const card = button.closest("article");
          if (!card) return;

          lastOpener = button;
          const packageName = card.querySelector("h3")?.textContent?.trim() || "";
          const nameEl = document.getElementById("modal-package-name");
          const catEl = document.getElementById("modal-package-category");
          const descEl = document.getElementById("modal-package-description");
          const origEl = document.getElementById("modal-package-original-price");
          const priceEl = document.getElementById("modal-package-price");
          const itemsEl = document.getElementById("modal-package-items");
          const selectedEl = document.getElementById(
            "selected-package"
          ) as HTMLInputElement | null;

          if (nameEl) nameEl.textContent = packageName;
          if (catEl) {
            catEl.textContent = card.querySelector("span")?.textContent?.trim() || "";
          }
          if (descEl) descEl.textContent = card.dataset.packageDescription || "";
          if (origEl) origEl.textContent = card.dataset.packageOriginalPrice || "";
          if (priceEl) priceEl.textContent = card.dataset.packagePrice || "";
          if (selectedEl) selectedEl.value = packageName;
          if (itemsEl) {
            itemsEl.replaceChildren(
              ...Array.from(card.querySelectorAll("[data-package-item]")).map(
                (item) => {
                  const li = document.createElement("li");
                  li.className =
                    "flex items-start gap-3 rounded-xl border border-gray-100 bg-white p-4 leading-6 text-gray-700";
                  const icon = document.createElement("i");
                  icon.className =
                    "ti ti-circle-check-filled mt-0.5 shrink-0 text-lg text-primary";
                  icon.setAttribute("aria-hidden", "true");
                  const text = document.createElement("span");
                  text.textContent = item.textContent?.trim() || "";
                  li.append(icon, text);
                  return li;
                }
              )
            );
          }

          packageModal.showModal();
          document.body.classList.add("overflow-hidden");
        };

        const closeModal = () => packageModal.close();
        const onBackdropClick = (event: MouseEvent) => {
          if (event.target === packageModal) closeModal();
        };
        const onClose = () => {
          document.body.classList.remove("overflow-hidden");
          lastOpener?.focus();
        };

        packageCardGrid.addEventListener("click", onGridClick);
        closeModalBtn?.addEventListener("click", closeModal);
        packageModal.addEventListener("click", onBackdropClick);
        packageModal.addEventListener("close", onClose);
        cleanups.push(() => {
          packageCardGrid.removeEventListener("click", onGridClick);
          closeModalBtn?.removeEventListener("click", closeModal);
          packageModal.removeEventListener("click", onBackdropClick);
          packageModal.removeEventListener("close", onClose);
        });
      }
    }

    // 4. Load Lenis (and jQuery + Slick where needed)
    async function initPlugins() {
      const needsSlick = SLICK_PAGES.has(page);
      try {
        if (needsSlick) {
          if (!(window as unknown as { jQuery?: JQueryFn }).jQuery) {
            await loadScript(
              "https://cdnjs.cloudflare.com/ajax/libs/jquery/3.7.0/jquery.min.js"
            );
          }
          await loadScript(
            "https://cdn.jsdelivr.net/npm/slick-carousel@1.8.1/slick/slick.min.js"
          );
        }
        await loadScript(
          "https://unpkg.com/lenis@1.3.11/dist/lenis.min.js"
        );
      } catch (err) {
        console.error(err);
        return;
      }

      if (cancelled) return;

      const LenisCtor = (window as unknown as { Lenis?: LenisConstructor }).Lenis;
      if (typeof LenisCtor !== "undefined") {
        lenis = new LenisCtor({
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

      const $ = (window as unknown as { jQuery?: JQueryFn }).jQuery;
      if (!needsSlick || !$ || !$.fn?.slick) return;

      if (page === "cardiology") {
        [".treatment-slider", ".doctors-slider", ".blog-slider"].forEach((sel) => {
          const el = $(sel);
          if (el.length && !el.hasClass("slick-initialized")) {
            slickSelectors.push(sel);
            el.slick({
              slidesToShow: 4,
              slidesToScroll: 1,
              autoplay: false,
              autoplaySpeed: 3000,
              dots: false,
              arrows: true,
              prevArrow,
              nextArrow,
              responsive: [
                { breakpoint: 1024, settings: { slidesToShow: 3 } },
                { breakpoint: 768, settings: { slidesToShow: 2 } },
                { breakpoint: 480, settings: { slidesToShow: 1 } },
              ],
            });
          }
        });
      }

      if (page === "career") {
        const sel = ".team-testimonial-slider";
        const el = $(sel);
        if (el.length && !el.hasClass("slick-initialized")) {
          slickSelectors.push(sel);
          el.slick({
            slidesToShow: 3,
            slidesToScroll: 1,
            infinite: true,
            arrows: true,
            dots: false,
            autoplay: false,
            prevArrow:
              '<button type="button" class="slick-prev" aria-label="Previous doctors"><i class="ti ti-arrow-left"></i></button>',
            nextArrow:
              '<button type="button" class="slick-next" aria-label="Next doctors"><i class="ti ti-arrow-right"></i></button>',
            responsive: [
              { breakpoint: 1024, settings: { slidesToShow: 2 } },
              { breakpoint: 640, settings: { slidesToShow: 1 } },
            ],
          });
        }
      }

      if (page === "drArijit-ghosh") {
        [".doctors-slider", ".blog-slider"].forEach((sel) => {
          const el = $(sel);
          if (el.length && !el.hasClass("slick-initialized")) {
            slickSelectors.push(sel);
            el.slick({
              slidesToShow: 4,
              slidesToScroll: 1,
              autoplay: false,
              autoplaySpeed: 3000,
              dots: false,
              arrows: true,
              prevArrow,
              nextArrow,
              responsive: [
                { breakpoint: 1024, settings: { slidesToShow: 3 } },
                { breakpoint: 768, settings: { slidesToShow: 2 } },
                { breakpoint: 480, settings: { slidesToShow: 1 } },
              ],
            });
          }
        });

        const dateEl = $(".date-slider");
        if (dateEl.length && !dateEl.hasClass("slick-initialized")) {
          slickSelectors.push(".date-slider");
          dateEl.slick({
            slidesToShow: 4,
            slidesToScroll: 1,
            infinite: false,
            arrows: true,
            prevArrow: $(".date-prev"),
            nextArrow: $(".date-next"),
            dots: false,
            responsive: [
              { breakpoint: 768, settings: { slidesToShow: 3 } },
              { breakpoint: 480, settings: { slidesToShow: 2 } },
            ],
          });
          dateEl.on("click", ".date-card", function () {
            $(".date-card")
              .removeClass("active bg-secondary text-white")
              .addClass("bg-gray-100 text-slate-700");
            $(this)
              .addClass("active bg-secondary text-white")
              .removeClass("bg-gray-100 text-slate-700");
          });
          cleanups.push(() => dateEl.off("click", ".date-card"));
        }
      }

      if (page === "gallery") {
        const sel = ".career-marquee";
        const el = $(sel);
        if (el.length && !el.hasClass("slick-initialized")) {
          slickSelectors.push(sel);
          el.slick({
            infinite: true,
            autoplay: true,
            autoplaySpeed: 0,
            speed: 6000,
            focusOnSelect: true,
            cssEase: "linear",
            arrows: false,
            dots: false,
            variableWidth: true,
            adaptiveHeight: false,
            rtl: false,
          });
        }
      }

      if (page === "international-patient-desk") {
        const sel = ".doctors-slider";
        const el = $(sel);
        if (el.length && !el.hasClass("slick-initialized")) {
          slickSelectors.push(sel);
          el.slick({
            slidesToShow: 4,
            slidesToScroll: 1,
            autoplay: false,
            dots: false,
            arrows: true,
            prevArrow:
              '<button type="button" class="slick-prev" aria-label="Previous doctors"><i class="ti ti-arrow-left"></i></button>',
            nextArrow:
              '<button type="button" class="slick-next" aria-label="Next doctors"><i class="ti ti-arrow-right"></i></button>',
            responsive: [
              { breakpoint: 1024, settings: { slidesToShow: 3 } },
              { breakpoint: 768, settings: { slidesToShow: 2 } },
              { breakpoint: 480, settings: { slidesToShow: 1 } },
            ],
          });
        }
      }
    }

    initPlugins();

    return () => {
      cancelled = true;
      timeouts.forEach((id) => window.clearTimeout(id));
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      lenis?.destroy();
      cleanups.forEach((fn) => fn());

      const $ = (window as unknown as { jQuery?: JQueryFn }).jQuery;
      if ($) {
        slickSelectors.forEach((sel) => {
          const el = $(sel);
          if (el.length && el.hasClass("slick-initialized")) {
            el.slick("unslick");
          }
        });
      }
    };
  }, [page]);

  return null;
}
