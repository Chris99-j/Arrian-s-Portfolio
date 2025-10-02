// Auto-scroll all carousels
const carousels = document.querySelectorAll('.carousel');

carousels.forEach(carousel => {
  let scrollAmount = 0;
  setInterval(() => {
    if(scrollAmount >= carousel.scrollWidth - carousel.clientWidth) {
      scrollAmount = 0;
      carousel.scrollTo({ left: 0, behavior: 'smooth' });
    } else {
      scrollAmount += 300;
      carousel.scrollTo({ left: scrollAmount, behavior: 'smooth' });
    }
  }, 3000);
});
