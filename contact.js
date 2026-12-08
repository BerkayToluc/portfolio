/* Contact card: click (or the button) flips it; the card also leans toward the pointer. */
(() => {
  const wrap = document.getElementById("bkWrap"), tilt = document.getElementById("bkTilt"), inner = document.getElementById("bkIn"),
        front = document.getElementById("bkFront"), back = document.getElementById("bkBack"), btn = document.getElementById("bkFlip");
  if (!wrap) return;
  let on = false;
  const set = v => {
    on = v;
    inner.classList.toggle("on", on);
    btn.setAttribute("aria-pressed", on);
    front.toggleAttribute("inert", on); back.toggleAttribute("inert", !on);
    front.setAttribute("aria-hidden", on); back.setAttribute("aria-hidden", !on);
  };
  btn.addEventListener("click", () => set(!on));
  tilt.addEventListener("click", e => { if (!e.target.closest("a")) set(!on); });

  if (matchMedia("(hover:hover) and (pointer:fine)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    wrap.addEventListener("pointermove", e => {
      const r = tilt.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      tilt.style.setProperty("--rx", (-y * 14).toFixed(1) + "deg");
      tilt.style.setProperty("--ry", (x * 18 - 4).toFixed(1) + "deg");
      tilt.style.setProperty("--rz", "0deg");
    });
    wrap.addEventListener("pointerleave", () => ["--rx", "--ry", "--rz"].forEach(p => tilt.style.removeProperty(p)));
  }
})();
