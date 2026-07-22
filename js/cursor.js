function initCursorGlow() {
  const glow = document.getElementById('cursor-glow');
  if (!glow || !window.matchMedia('(hover: hover)').matches) return;

  let raf = null;
  let tx = 0, ty = 0, cx = 0, cy = 0;

  window.addEventListener('pointermove', (e) => {
    tx = e.clientX;
    ty = e.clientY;
    glow.classList.add('active');
    if (!raf) raf = requestAnimationFrame(loop);
  });

  window.addEventListener('pointerleave', () => glow.classList.remove('active'));

  function loop() {
    cx += (tx - cx) * 0.12;
    cy += (ty - cy) * 0.12;
    glow.style.left = `${cx}px`;
    glow.style.top = `${cy}px`;
    if (Math.abs(tx - cx) > 0.5 || Math.abs(ty - cy) > 0.5) {
      raf = requestAnimationFrame(loop);
    } else {
      raf = null;
    }
  }
}
