const previewDialog = document.querySelector('.preview-dialog');

if (typeof previewDialog?.showModal === 'function') {
  const screenshot = document.createElement('img');
  let activePreview;

  previewDialog.append(screenshot);

  document.querySelectorAll('[data-project-preview]').forEach(preview => {
    preview.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

      event.preventDefault();
      activePreview = preview;
      screenshot.alt = preview.querySelector('img').alt;
      screenshot.src = preview.href;
      previewDialog.showModal();
    });
  });

  previewDialog.addEventListener('close', () => activePreview?.focus());
}
