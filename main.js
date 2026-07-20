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
  phone:    "+1 (909) 843-0625",           // shows a tap-to-call pill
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
      if (locLink) {
        locLink.textContent = PROFILE.location;
        // make the location pill a real link -> open the city in Google Maps
        locLink.href =
          "https://www.google.com/maps/search/?api=1&query=" +
          encodeURIComponent(PROFILE.location);
      }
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
    const ph = document.querySelector('[data-field="phone"]');
    if (ph) {
      if (isReal(PROFILE.phone)) {
        ph.href = "tel:" + PROFILE.phone.replace(/[^\d+]/g, "");
        ph.textContent = PROFILE.phone;
      } else {
        ph.remove(); // no phone provided -> drop the pill rather than link to "#"
      }
    }
  }

  /* ---- swap in real project photos when present; otherwise keep the
         designed fallback cover (no broken-image icons) ---- */
  function initCovers() {
    document.querySelectorAll(".feature__media").forEach((media) => {
      // montage (.feature__shots img) or a single cover photo (.feature__img)
      const shots = media.querySelector(".feature__shots");
      const imgs = shots
        ? Array.from(shots.querySelectorAll("img"))
        : Array.from(media.querySelectorAll(".feature__img"));
      if (imgs.length === 0) return;

      imgs.forEach((img) => {
        const ok = () => media.classList.add("has-img"); // reveal once any load
        const fail = () => img.remove(); // drop broken images, keep the rest
        if (img.complete) {
          img.naturalWidth > 0 ? ok() : fail();
        } else {
          img.addEventListener("load", ok, { once: true });
          img.addEventListener("error", fail, { once: true });
        }
      });
    });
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
    initCovers();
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
