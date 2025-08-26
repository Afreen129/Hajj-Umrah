function toggleMenu() {
  document.getElementById("navLinks").classList.toggle("active");
}

const carousel = document.querySelector('.carousel'),
      prevBtn = document.querySelector('.prev'),
      nextBtn = document.querySelector('.next'),
      container = document.querySelector('.carousel-container'),
      originals = [...carousel.querySelectorAll('.package-card')],
      TRANSITION = 'transform .5s ease-in-out';

let cardWidth, visibleCount, total = originals.length, current = 0;

const fullWidth = el => el.offsetWidth + parseFloat(getComputedStyle(el).marginLeft) + parseFloat(getComputedStyle(el).marginRight);

function goTo(i, anim = true) {
  carousel.style.transition = anim ? TRANSITION : 'none';
  carousel.style.transform = `translateX(-${i * cardWidth}px)`;
  if (!anim) { void carousel.offsetHeight; carousel.style.transition = TRANSITION; }
}

function build() {
  carousel.innerHTML = '';
  const temp = originals[0].cloneNode(true);
  carousel.appendChild(temp);
  cardWidth = fullWidth(temp);
  carousel.innerHTML = '';

  visibleCount = Math.max(1, Math.floor(container.clientWidth / cardWidth));
  const frag = document.createDocumentFragment();

  for (let i = total - visibleCount; i < total; i++) frag.appendChild(originals[i].cloneNode(true));
  originals.forEach(c => frag.appendChild(c.cloneNode(true)));
  for (let i = 0; i < visibleCount; i++) frag.appendChild(originals[i].cloneNode(true));

  carousel.appendChild(frag);
  current = visibleCount;
  goTo(current, false);
}

function snap() {
  const first = visibleCount, last = visibleCount + total - 1;
  if (current > last) current = first;
  else if (current < first) current = last;
  goTo(current, false);
}

build();
nextBtn.onclick = () => goTo(++current);
prevBtn.onclick = () => goTo(--current);
carousel.ontransitionend = snap;

let t; onresize = () => { clearTimeout(t); t = setTimeout(build, 200); };
