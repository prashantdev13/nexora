"use strict";

document.addEventListener("DOMContentLoaded", () => {
  // Interactive 3D orb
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

  // Reveal content on scroll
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

  // Card pointer glow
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
