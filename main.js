/* ============================================================
   Lukas Gamans - Portfolio
   Personal details live in ONE place: edit PROFILE below.
   Leave a field as-is (or "") to keep the on-page placeholder.
   ============================================================ */

const PROFILE = {
  school:   "University of Redlands",
  location: "Claremont, CA",
  linkedin: "https://www.linkedin.com/in/lukas-gamans/",
  github:   "",                            // e.g. "https://github.com/lukasgamans"  (optional)
};

(function () {
  "use strict";

  const isReal = (v) => typeof v === "string" && v && !/^\[.*\]$/.test(v);

  /* ---- fill in personal details from the single config ---- */
  function fillProfile() {
    if (isReal(PROFILE.school)) {
      document.querySelectorAll('[data-pd="school"]').forEach((el) => {
        el.textContent = PROFILE.school;
      });
    }
    if (isReal(PROFILE.location)) {
      document.querySelectorAll('[data-pd="location"]').forEach((el) => {
        el.textContent = PROFILE.location;
      });
      const locLink = document.querySelector('[data-field="location-link"]');
      if (locLink) locLink.textContent = PROFILE.location;
    }
    const li = document.querySelector('[data-field="linkedin"]');
    if (li && isReal(PROFILE.linkedin)) {
      li.href = PROFILE.linkedin;
      li.target = "_blank";
    }
    const gh = document.querySelector('[data-field="github"]');
    if (gh) {
      if (isReal(PROFILE.github)) {
        gh.href = PROFILE.github;
        gh.target = "_blank";
      } else {
        gh.remove(); // no GitHub provided -> drop the pill rather than link to "#"
      }
    }
  }

  /* ---- current year in footer ---- */
  function setYear() {
    const y = document.getElementById("year");
    if (y) y.textContent = new Date().getFullYear();
  }

  /* ---- scroll reveals (IntersectionObserver, no scroll listeners) ---- */
  function revealAll() {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-in"));
  }

  function initReveals() {
    const els = Array.from(document.querySelectorAll(".reveal"));
    if (!("IntersectionObserver" in window) || els.length === 0) {
      revealAll();
      return;
    }
    const io = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            obs.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));

    // safety net: anything still hidden after load becomes visible
    window.addEventListener("load", () => {
      setTimeout(() => {
        els.forEach((el) => {
          const r = el.getBoundingClientRect();
          if (r.top < window.innerHeight) el.classList.add("is-in");
        });
      }, 400);
    });
  }

  /* ---- optional GSAP enhancement: gentle cover parallax ---- */
  function initParallax() {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !window.gsap || !window.ScrollTrigger) return;

    const gsap = window.gsap;
    gsap.registerPlugin(window.ScrollTrigger);

    gsap.utils.toArray(".feature__media").forEach((media) => {
      gsap.fromTo(
        media.querySelector(".feature__monogram"),
        { yPercent: 6 },
        {
          yPercent: -6,
          ease: "none",
          scrollTrigger: {
            trigger: media,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    });
  }

  function init() {
    fillProfile();
    setYear();
    initReveals();
    initParallax();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
