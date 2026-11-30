(() => {
  const gallery = document.querySelector('#photo-gallery');
  const photos = [...gallery.querySelectorAll('.dogs-photo')].map(figure => ({
    link: figure.querySelector('a'),
    src: figure.querySelector('a').href,
    alt: figure.querySelector('img').alt
  }));
  const dialog = document.querySelector('.dogs-lightbox');
  const fullPhoto = dialog.querySelector('.dogs-full-photo');
  const count = dialog.querySelector('.dogs-lightbox-count');
  const previous = dialog.querySelector('.dogs-previous');
  const next = dialog.querySelector('.dogs-next');
  let activeIndex = 0;
  let returnFocus;

  if (!photos.length) return;

  function showPhoto(index) {
    activeIndex = (index + photos.length) % photos.length;
    const photo = photos[activeIndex];
    fullPhoto.src = photo.src;
    fullPhoto.alt = photo.alt;
    count.textContent = `${activeIndex + 1} / ${photos.length}`;
    previous.disabled = next.disabled = photos.length < 2;
  }

  photos.forEach((photo, index) => {
    // Links still open the full photo when JavaScript or native dialogs are unavailable.
    if (typeof dialog.showModal !== 'function') return;
    photo.link.setAttribute('aria-haspopup', 'dialog');
    photo.link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      returnFocus = photo.link;
      showPhoto(index);
      dialog.showModal();
      document.body.classList.add('dogs-viewing');
    });
  });

  dialog.querySelector('.dogs-close').addEventListener('click', () => dialog.close());
  previous.addEventListener('click', () => showPhoto(activeIndex - 1));
  next.addEventListener('click', () => showPhoto(activeIndex + 1));
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      showPhoto(activeIndex + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });
  dialog.addEventListener('close', () => {
    document.body.classList.remove('dogs-viewing');
    returnFocus?.focus();
  });
})();
