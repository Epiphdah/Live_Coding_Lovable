document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("projectsBtn");
  if (!btn) return;

  btn.addEventListener("click", () => {
    btn.animate(
      [
        { transform: "scale(1)" },
        { transform: "scale(0.95)" },
        { transform: "scale(1)" },
      ],
      { duration: 220, easing: "ease-out" }
    );
    alert("Projects page coming soon — thanks for your interest!");
  });
});
