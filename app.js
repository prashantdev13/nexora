"use strict";

// NEXORA — Interactive Experience

document.addEventListener("DOMContentLoaded", () => {

  // 1. Add live digital clock
  const clock = document.createElement("div");
  clock.className = "live-clock";
  clock.setAttribute("aria-label", "Current local time");
  document.body.appendChild(clock);

  function updateClock() {
    clock.textContent = new Intl.DateTimeFormat("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true
    }).format(new Date());
  }

  updateClock();
  setInterval(updateClock, 1000);

  // 2. 3D mouse-follow effect
  const orb = document.querySelector(".orb-container");

  if (orb && window.matchMedia("(pointer: fine)").matches) {
    orb.addEventListener("mousemove", (event) => {
      const rect = orb.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;

      orb.style.transform =
        `rotateY(${x * 12}deg) rotateX(${-y * 12}deg)`;
    });

    orb.addEventListener("mouseleave", () => {
      orb.style.transform = "";
    });
  }

  // 3. Scroll reveal animation
  const revealItems = document.querySelectorAll(
    ".feature-card, .discover h2, .discover .eyebrow"
  );

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealItems.forEach((item) => {
      item.classList.add("reveal");
      observer.observe(item);
    });
  }

  // 4. Interactive navigation
  document.querySelectorAll('.navbar nav a, .nav-button, .primary-button').forEach((link) => {
    link.addEventListener("click", () => {
      document.querySelectorAll(".navbar nav a").forEach((item) => {
        item.classList.remove("active");
      });

      if (link.closest("nav")) {
        link.classList.add("active");
      }
    });
  });

  // 5. Feature card interaction
  document.querySelectorAll(".feature-card").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      if (event.pointerType !== "mouse") return;

      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;

      card.style.setProperty("--mouse-x", `${x * 100}%`);
      card.style.setProperty("--mouse-y", `${y * 100}%`);
    });
  });

  console.log("NEXORA initialized successfully.");
});
