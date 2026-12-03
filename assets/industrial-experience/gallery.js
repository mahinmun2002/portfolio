const lightbox = document.querySelector('.lightbox');

if (lightbox && typeof lightbox.showModal === 'function') {
  const image = lightbox.querySelector('.lightbox-figure img');
  const caption = lightbox.querySelector('figcaption');
  const controls = lightbox.querySelector('.lightbox-controls');
  const counter = lightbox.querySelector('.image-count');
  const thumbnails = lightbox.querySelector('.lightbox-thumbnails');
  const close = lightbox.querySelector('.lightbox-close');
  let photos = [];
  let current = 0;
  let opener;

  function showPhoto(index) {
    current = (index + photos.length) % photos.length;
    const photo = photos[current];
    image.alt = photo.querySelector('img').alt;
    image.src = photo.href;
    caption.replaceChildren(...Array.from(
      photo.parentElement.querySelector('figcaption').childNodes,
      node => node.cloneNode(true)
    ));
    counter.textContent = `${current + 1} / ${photos.length}`;
    Array.from(thumbnails.children).forEach((button, position) => {
      button.setAttribute('aria-current', String(position === current));
    });
  }

  function openGallery(links, trigger) {
    photos = links;
    opener = trigger;
    controls.hidden = photos.length < 2;
    thumbnails.replaceChildren();
    if (photos.length > 1) {
      photos.forEach((photo, index) => {
        const button = document.createElement('button');
        const preview = photo.querySelector('img').cloneNode();
        button.type = 'button';
        button.setAttribute('aria-label', photo.parentElement.querySelector('figcaption strong').textContent);
        button.dataset.index = index;
        preview.alt = '';
        button.append(preview);
        thumbnails.append(button);
      });
    }
    showPhoto(0);
    lightbox.showModal();
  }

  document.querySelectorAll('[data-gallery]').forEach(trigger => {
    const fallback = trigger.nextElementSibling;
    const links = Array.from(fallback.querySelectorAll('.training-photo'));
    trigger.addEventListener('click', () => openGallery(links, trigger));
    trigger.hidden = false;
    fallback.hidden = true;
  });

  document.addEventListener('click', event => {
    const trigger = event.target.closest('a[data-zoom]');
    if (!trigger || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

    const photo = trigger.querySelector('img')
      ? trigger
      : trigger.closest('article').querySelector('figure a[data-zoom]');
    event.preventDefault();
    openGallery([photo], trigger);
  });

  thumbnails.addEventListener('click', event => {
    const button = event.target.closest('button[data-index]');
    if (button) showPhoto(Number(button.dataset.index));
  });
  lightbox.querySelector('[data-previous]').addEventListener('click', () => showPhoto(current - 1));
  lightbox.querySelector('[data-next]').addEventListener('click', () => showPhoto(current + 1));
  lightbox.addEventListener('keydown', event => {
    if (photos.length < 2) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      showPhoto(current + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });
  close.addEventListener('click', () => lightbox.close());
  lightbox.addEventListener('click', event => {
    if (event.target === lightbox) lightbox.close();
  });
  lightbox.addEventListener('close', () => {
    image.removeAttribute('src');
    thumbnails.replaceChildren();
    opener?.focus();
  });
}
