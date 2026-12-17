/* Scales the big name on the home page so "Dantas Vilela" runs exactly the width of the
   content column, whatever the screen size or font. Without this script the name still
   shows, just a little smaller (the size set in styles.css). */
(() => {
  const title = document.querySelector('.hero__title');
  const last = title && title.querySelector('.hero__last');
  if (!last) return;

  const textWidth = () => {
    const range = document.createRange();
    range.selectNodeContents(last);
    return range.getBoundingClientRect().width;
  };

  const fit = () => {
    title.style.fontSize = '';                       // back to the CSS size, so we measure from a known point
    const base = parseFloat(getComputedStyle(title).fontSize);
    const text = textWidth();
    if (text > 0) title.style.fontSize = `${base * (title.clientWidth / text)}px`;
    title.classList.add('is-fit');                   // reveals the name (see styles.css)
  };

  let frame;
  const schedule = () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(fit);
  };

  fit();
  window.addEventListener('resize', schedule);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);   // measure again once Cal Sans has loaded
  window.addEventListener('load', fit);
})();