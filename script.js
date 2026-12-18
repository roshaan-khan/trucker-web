const menuButton = document.querySelector('.truck-menu-toggle');
const navLinks = document.querySelector('.truck-navlinks');

menuButton.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('is-open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');
});




//gallery slider

let slideIndex = 0;

const track = document.getElementById('galleryTrack');
const gallery = document.querySelector('.gallery-container');
const dots = document.querySelectorAll('.gallery-dots .dot');
const totalSlides = document.querySelectorAll('.gallery-slide').length;

function showSlide(index) {
  if (!track || totalSlides === 0) return;

  slideIndex = (index + totalSlides) % totalSlides;

  track.style.transform = `translateX(-${slideIndex * 100}%)`;

  dots.forEach((dot, i) => {
    dot.classList.toggle('active', i === slideIndex);
  });
}

dots.forEach((dot, index) => {
  dot.addEventListener('click', () => {
    showSlide(index);
  });
});

let startX = 0;
let isDragging = false;

if (gallery) {
  gallery.addEventListener('pointerdown', (event) => {
    startX = event.clientX;
    isDragging = true;
  });

  gallery.addEventListener('pointerup', (event) => {
    if (!isDragging) return;

    const difference = event.clientX - startX;

    if (difference < -40) showSlide(slideIndex + 1);
    if (difference > 40) showSlide(slideIndex - 1);

    isDragging = false;
  });

  gallery.addEventListener('pointercancel', () => {
    isDragging = false;
  });

  gallery.addEventListener('pointerleave', () => {
    isDragging = false;
  });
}




// CONTACT FORM
const truckQuestionForm = document.querySelector(".truck-question-form");
const truckFormMessage = document.querySelector(".truck-form-message");

if (truckQuestionForm && truckFormMessage) {
  truckQuestionForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!truckQuestionForm.checkValidity()) {
      truckQuestionForm.reportValidity();
      return;
    }

    truckFormMessage.textContent =
      "Спасибо! Ваша заявка принята.";

    truckQuestionForm.reset();
  });
}
