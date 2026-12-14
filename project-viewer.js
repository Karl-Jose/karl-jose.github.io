(() => {
  const images = document.querySelectorAll(
    '.gallery .campaign-card > img, #architecture ~ .grid .work-card > img, ' +
    '#logos ~ .grid .work-card > img, #social ~ .grid > img'
  );
  if (!images.length || typeof HTMLDialogElement === 'undefined') return;

  const dialog = document.createElement('dialog');
  dialog.className = 'project-viewer';
  dialog.setAttribute('aria-label', 'Project image');

  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'project-viewer-close';
  close.setAttribute('aria-label', 'Close project image');
  close.autofocus = true;
  close.textContent = '×';

  const media = document.createElement('div');
  media.className = 'project-viewer-media';
  const backdrop = document.createElement('img');
  backdrop.className = 'project-viewer-image-fill';
  backdrop.alt = '';
  const photo = document.createElement('img');
  photo.className = 'project-viewer-image';
  media.append(backdrop, photo);

  const caption = document.createElement('p');
  caption.className = 'project-viewer-caption';
  caption.setAttribute('aria-live', 'polite');

  const footer = document.createElement('div');
  footer.className = 'project-viewer-footer';
  const previous = document.createElement('button');
  const next = document.createElement('button');
  previous.type = next.type = 'button';
  previous.className = next.className = 'project-viewer-page';
  previous.textContent = 'Previous';
  next.textContent = 'Next';
  footer.append(previous, caption, next);
  dialog.append(close, media, footer);
  document.body.append(dialog);

  let opener;
  let galleryImages = [];
  let galleryIndex = -1;
  let galleryName = '';

  function descriptionFor(image) {
    return image.closest('figure')?.querySelector('figcaption')?.innerText
      .replace(/\s+/g, ' ').trim();
  }

  function showImage(image) {
    const description = descriptionFor(image);
    const inGallery = galleryIndex !== -1;
    const source = image.dataset.viewerSrc || image.currentSrc || image.src;

    dialog.setAttribute('aria-label', inGallery ? galleryName + ' campaign posters' : description || image.alt);
    photo.alt = image.alt;
    photo.src = backdrop.src = source;
    caption.textContent = inGallery
      ? `${description || image.alt} · ${galleryIndex + 1} of ${galleryImages.length}`
      : description || '';
    caption.hidden = !inGallery && !description;
    footer.hidden = !inGallery && !description;
    footer.classList.toggle('has-navigation', inGallery);
    previous.hidden = next.hidden = !inGallery;
    previous.setAttribute('aria-disabled', String(galleryIndex <= 0));
    next.setAttribute('aria-disabled', String(galleryIndex >= galleryImages.length - 1));
  }

  function moveInGallery(step) {
    const target = galleryIndex + step;
    if (galleryIndex < 0 || target < 0 || target >= galleryImages.length) return;
    galleryIndex = target;
    showImage(galleryImages[galleryIndex]);
  }

  previous.addEventListener('click', () => moveInGallery(-1));
  next.addEventListener('click', () => moveInGallery(1));
  dialog.addEventListener('keydown', event => {
    if (galleryIndex < 0 || (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight')) return;
    event.preventDefault();
    moveInGallery(event.key === 'ArrowLeft' ? -1 : 1);
  });
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    photo.removeAttribute('src');
    backdrop.removeAttribute('src');
    opener?.focus({ preventScroll: true });
  });

  for (const image of images) {
    const description = descriptionFor(image);
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'project-image-button';
    button.setAttribute('aria-haspopup', 'dialog');
    button.setAttribute('aria-label', 'Enlarge image: ' + (description || image.alt));
    image.before(button);
    button.append(image);

    button.addEventListener('click', () => {
      opener = button;
      const gallery = image.closest('[data-viewer-gallery]');
      galleryImages = gallery ? Array.from(gallery.querySelectorAll('.campaign-card img')) : [];
      galleryName = gallery?.dataset.viewerGallery || '';
      galleryIndex = galleryImages.indexOf(image);
      showImage(image);
      dialog.showModal();
    });
  }
})();
