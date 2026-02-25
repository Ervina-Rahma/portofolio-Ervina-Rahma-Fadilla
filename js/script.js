/*==Home split==*/
const { animate,  splitText, stagger } = anime;

const { chars: chars1 } = splitText('home__profession1', {chars: true});
const { chars: chars2 } = splitText('home__profession2', {chars: true});

animate(chars1, {
  y: [
    { to: ['100%', '0%'] },
    { to: '-100%', delay: 4000, ease: 'in(3)' }
  ],
  duration: 900,
  ease: 'out(3)',
  delay: stagger(80),
  loop: true,
});
animate(chars2, {
  y: [
    { to: ['100%', '0%'] },
    { to: '-100%', delay: 4000, ease: 'in(3)' }
  ],
  duration: 900,
  ease: 'out(3)',
  delay: stagger(80),
  loop: true,
});


const swiperProjects = new Swiper(".projects__swiper", {
  loop: true,
  spaceBetween: 24,
  grabCursor: true,

  pagination: {
    el: ".projects__pagination",
    clickable: true,
  },

  breakpoints: {
    768: {
      slidesPerView: 2,
    },
    1024: {
      slidesPerView: 3,
    },
  },
});