const menuButton = document.querySelector('.truck-menu-toggle');
const navLinks = document.querySelector('.truck-navlinks');

menuButton.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('is-open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');
});

const questionForm = document.querySelector(".truck-question-form");

if (questionForm) {
    questionForm.addEventListener("submit", function(event) {
        event.preventDefault();
        questionForm.reset();
    });
}
