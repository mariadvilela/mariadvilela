/* Horizontal screen scroller: previous/next buttons and click-and-drag with a mouse.
   Touch, trackpad and keyboard scrolling work natively. */
(() => {
  const scroller = document.querySelector('.cs-scroller');
  if (!scroller) return;

  const prev = document.querySelector('[data-scroll="-1"]');
  const next = document.querySelector('[data-scroll="1"]');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  // Distance from one slide to the next, including the gap
  const step = () => {
    const slides = scroller.querySelectorAll('.cs-slide');
    if (slides.length < 2) return scroller.clientWidth;
    return slides[1].offsetLeft - slides[0].offsetLeft;
  };

  const updateButtons = () => {
    const max = scroller.scrollWidth - scroller.clientWidth;
    if (prev) prev.disabled = scroller.scrollLeft <= 2;
    if (next) next.disabled = scroller.scrollLeft >= max - 2;
  };

  [prev, next].forEach((btn) => {
    if (!btn) return;
    btn.addEventListener('click', () => {
      scroller.scrollBy({
        left: Number(btn.dataset.scroll) * step(),
        behavior: reduceMotion.matches ? 'auto' : 'smooth',
      });
    });
  });

  scroller.addEventListener('scroll', updateButtons, { passive: true });
  window.addEventListener('resize', updateButtons);
  updateButtons();

  // Click and drag (mouse only)
  let down = false;
  let moved = false;
  let startX = 0;
  let startLeft = 0;

  scroller.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    down = true;
    moved = false;
    startX = e.clientX;
    startLeft = scroller.scrollLeft;
  });

  window.addEventListener('pointermove', (e) => {
    if (!down) return;
    const dx = e.clientX - startX;
    if (!moved && Math.abs(dx) > 4) {
      moved = true;
      scroller.classList.add('is-dragging');
    }
    if (moved) scroller.scrollLeft = startLeft - dx;
  });

  const endDrag = () => {
    if (!down) return;
    down = false;
    scroller.classList.remove('is-dragging');
  };
  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);

  // Stop the browser's native image dragging from fighting the scroll drag
  scroller.addEventListener('dragstart', (e) => e.preventDefault());
})();