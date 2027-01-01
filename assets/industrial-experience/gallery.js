const lightbox = document.querySelector('.lightbox');

if (lightbox && typeof lightbox.showModal === 'function') {
  const figure = lightbox.querySelector('.lightbox-figure');
  const image = figure.querySelector('img');
  const caption = figure.querySelector('figcaption');
  const controls = lightbox.querySelector('.lightbox-controls');
  const counter = lightbox.querySelector('.image-count');
  const thumbnails = lightbox.querySelector('.lightbox-thumbnails');
  const close = lightbox.querySelector('.lightbox-close');
  let photos = [];
  let current = 0;
  let opener;
  let loadToken = 0;

  function preloadAdjacent(index) {
    if (photos.length < 2) return;
    [index - 1, index + 1].forEach((offset) => {
      const target = photos[(offset + photos.length) % photos.length];
      if (!target) return;
      const preloader = new Image();
      preloader.src = target.href;
    });
  }

  function showPhoto(index) {
    current = (index + photos.length) % photos.length;
    const photo = photos[current];
    const token = ++loadToken;

    figure.classList.add('is-loading');
    const finishLoad = () => {
      if (token === loadToken) figure.classList.remove('is-loading');
    };
    image.onload = finishLoad;
    image.onerror = finishLoad;
    image.alt = photo.querySelector('img').alt;
    image.src = photo.href;
    if (image.complete && image.naturalWidth > 0) finishLoad();

    caption.replaceChildren(...Array.from(
      photo.parentElement.querySelector('figcaption').childNodes,
      node => node.cloneNode(true)
    ));
    counter.textContent = `${current + 1} / ${photos.length}`;
    Array.from(thumbnails.children).forEach((button, position) => {
      button.setAttribute('aria-current', String(position === current));
    });
    preloadAdjacent(current);
  }

  function openGallery(links, trigger, initialIndex = 0) {
    photos = links;
    opener = trigger;
    controls.hidden = photos.length < 2;
    thumbnails.replaceChildren();
    if (photos.length > 1) {
      photos.forEach((photo, index) => {
        const button = document.createElement('button');
        const preview = photo.querySelector('img').cloneNode();
        preview.loading = 'eager';
        preview.decoding = 'async';
        button.type = 'button';
        button.setAttribute('aria-label', photo.parentElement.querySelector('figcaption strong').textContent);
        button.dataset.index = index;
        preview.alt = '';
        button.append(preview);
        thumbnails.append(button);
      });
    }
    showPhoto(initialIndex);
    lightbox.showModal();
  }

  document.querySelectorAll('[data-gallery]').forEach(trigger => {
    const fallback = trigger.nextElementSibling;
    const links = Array.from(fallback.querySelectorAll('.training-photo'));
    trigger.addEventListener('click', () => openGallery(links, trigger));
    trigger.hidden = false;
    fallback.hidden = true;
    // Use existing thumbnails as direct, keyboard-accessible gallery entry points.
    const experience = trigger.closest('.experience');
    if (experience && links.length) {
      const previews = document.createElement('div');
      previews.className = 'experience-preview';
      links.slice(0, 3).forEach((photo, index) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.setAttribute('aria-haspopup', 'dialog');
        const img = photo.querySelector('img').cloneNode(true);
        const label = photo.parentElement.querySelector('figcaption strong')?.textContent || img.alt;
        img.alt = '';
        img.loading = 'lazy';
        const name = document.createElement('span');
        name.textContent = label;
        button.setAttribute('aria-label', 'Enlarge ' + label);
        button.append(img, name);
        button.addEventListener('click', () => openGallery(links, button, index));
        previews.append(button);
      });
      trigger.closest('.experience-actions').before(previews);
    }
  });

  document.querySelectorAll('[data-open-gallery]').forEach(preview => {
    const trigger = preview.closest('article')?.querySelector('[data-gallery]');
    if (trigger) preview.addEventListener('click', () => trigger.click());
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
    loadToken += 1;
    figure.classList.remove('is-loading');
    image.removeAttribute('src');
    thumbnails.replaceChildren();
    opener?.focus();
  });
}
