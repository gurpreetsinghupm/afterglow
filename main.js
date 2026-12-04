// Afterglow site: scroll reveals and the style switcher.
(() => {
  if (new URLSearchParams(location.search).has("shot")) document.documentElement.classList.add("static");
  const io = "IntersectionObserver" in window
    ? new IntersectionObserver((entries) => {
        for (const e of entries) if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 })
    : null;
  document.querySelectorAll(".reveal").forEach((el) => (io ? io.observe(el) : el.classList.add("in")));

  const captions = {
    "scene-artist-dark": "Black-and-white photos of the artist, drifting behind the lyrics.",
    "scene-aurora-dark": "Flowing light drawn from the album's own colours.",
    "scene-glass-light": "A frosted panel floating over the colour field.",
    "scene-minimal-dark": "Just the words — large, centred and calm.",
  };
  const shot = document.getElementById("style-shot");
  const caption = document.getElementById("style-caption");
  document.querySelectorAll(".tabs button").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tabs button").forEach((b) => b.setAttribute("aria-selected", String(b === btn)));
      const name = btn.dataset.shot;
      shot.style.opacity = "0";
      const next = new Image();
      next.onload = () => {
        shot.src = next.src;
        shot.alt = "Afterglow in the " + btn.textContent + " style";
        caption.textContent = captions[name] || "";
        shot.style.opacity = "1";
      };
      next.src = "assets/img/" + name + ".webp";
    });
  });

  // Only play the looping clip while it is on screen.
  const clip = document.querySelector(".share-demo video");
  if (clip && io) {
    new IntersectionObserver(([e]) => (e.isIntersecting ? clip.play().catch(() => {}) : clip.pause()), { threshold: 0.2 }).observe(clip);
  }
})();
