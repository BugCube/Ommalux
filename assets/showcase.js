(() => {
  const gallery = document.querySelector('#screenshots');
  const slides = [...gallery.querySelectorAll('figure')];
  const controls = gallery.querySelector('.gallery-controls');
  const thumbnails = gallery.querySelector('.thumbnails');
  const screens = gallery.querySelector('.screens');
  const description = gallery.querySelector('.slide-description');
  const captions = slides.map(slide => slide.querySelector('figcaption strong').textContent);
  let current = 0;

  const buttons = slides.map((slide, i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-label', captions[i]);
    const image = slide.querySelector('img').cloneNode();
    image.alt = '';
    button.append(image);
    button.addEventListener('click', () => select(i));
    thumbnails.append(button);
    return button;
  });

  function select(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      slide.hidden = i !== current;
      buttons[i].setAttribute('aria-pressed', String(i === current));
    });
    controls.querySelector('span').textContent =
      `${current + 1} / ${slides.length} · ${captions[current]}`;
    const paragraphs = slides[current].querySelectorAll('figcaption p');
    description.replaceChildren(...Array.from(paragraphs, p => p.cloneNode(true)));
  }

  controls.firstElementChild.addEventListener('click', () => select(current - 1));
  controls.lastElementChild.addEventListener('click', () => select(current + 1));
  gallery.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    select(current + (event.key === 'ArrowLeft' ? -1 : 1));
    if (thumbnails.contains(event.target)) buttons[current].focus();
    if (screens.contains(event.target)) slides[current].querySelector('a').focus();
  });

  let start;
  screens.addEventListener('touchstart', event => {
    start = event.touches.length === 1 ? event.touches[0] : null;
  }, { passive: true });
  screens.addEventListener('touchend', event => {
    if (!start) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - start.clientX;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(end.clientY - start.clientY)) {
      select(current + (dx < 0 ? 1 : -1));
    }
    start = null;
  }, { passive: true });

  select(0);
  gallery.classList.add('enhanced');
  controls.hidden = false;
  description.hidden = false;
})();
