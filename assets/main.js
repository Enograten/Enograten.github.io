const root = document.documentElement;
const dialog = document.querySelector('.preview-dialog');

if (typeof dialog?.showModal === 'function') {
  const title = dialog.querySelector('#preview-title');
  const scroller = dialog.querySelector('.preview-scroll');
  const zoom = dialog.querySelector('.zoom-preview');
  const screenshot = document.createElement('img');
  let activePreview;
  let pageScrollY = 0;

  scroller.append(screenshot);

  function setZoom(isZoomed) {
    scroller.classList.toggle('is-zoomed', isZoomed);
    zoom.setAttribute('aria-pressed', String(isZoomed));
    zoom.textContent = isZoomed ? 'Fit width' : 'Zoom in';
  }

  zoom.addEventListener('click', () => {
    setZoom(!scroller.classList.contains('is-zoomed'));
  });

  document.querySelectorAll('[data-project-preview]').forEach(preview => {
    preview.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

      event.preventDefault();
      activePreview = preview;
      pageScrollY = window.scrollY;
      title.textContent = preview.dataset.projectPreview;
      screenshot.alt = preview.querySelector('img').alt;
      screenshot.src = preview.href;

      root.style.setProperty('--scroll-lock-top', `-${pageScrollY}px`);
      root.classList.add('preview-open');
      dialog.showModal();
      setZoom(false);
      scroller.scrollTop = 0;
      scroller.scrollLeft = 0;
      scroller.focus({ preventScroll: true });
    });
  });

  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });

  dialog.addEventListener('close', () => {
    root.classList.remove('preview-open');
    root.style.removeProperty('--scroll-lock-top');
    window.scrollTo({ top: pageScrollY, behavior: 'instant' });
    activePreview?.focus({ preventScroll: true });
  });
}
