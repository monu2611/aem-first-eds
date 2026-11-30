export default function decorate(block) {
  const rows = [...block.children];

  const nextText = rows[0]?.textContent.trim();
  const prevText = rows[rows.length - 1]?.textContent.trim();

  const slides = rows.slice(1, -1);

  const wrapper = document.createElement('div');
  wrapper.classList.add('carousel-wrapper');

  const track = document.createElement('div');
  track.classList.add('carousel-track');

  slides.forEach((slide) => {
    slide.classList.add('carousel-slide');
    track.append(slide);
  });

  wrapper.append(track);

  const prevBtn = document.createElement('button');
  prevBtn.className = 'carousel-prev';
  prevBtn.textContent = prevText || '<<';

  const nextBtn = document.createElement('button');
  nextBtn.className = 'carousel-next';
  nextBtn.textContent = nextText || '>>';

  block.innerHTML = '';
  block.append(prevBtn, wrapper, nextBtn);

  let currentSlide = 0;

  function updateSlide() {
    track.style.transform = `translateX(-${currentSlide * 100}%)`;
  }

  nextBtn.addEventListener('click', () => {
    currentSlide = (currentSlide + 1) % slides.length;
    updateSlide();
  });

  prevBtn.addEventListener('click', () => {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    updateSlide();
  });

  updateSlide();
}