const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.navigation');
const contactForm = document.querySelector('#contact-form');
const courseworkChoices = document.querySelectorAll('.coursework-choice');
const courseworkViewer = document.querySelector('.coursework-viewer');
const courseworkImage = document.querySelector('.coursework-image');
const courseworkCaption = document.querySelector('.coursework-caption');
const courseworkClose = document.querySelector('.coursework-close');
let courseworkOpener;

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  navigation.classList.toggle('is-open', !isOpen);
});

courseworkChoices.forEach((button) => {
  button.addEventListener('click', () => {
    courseworkOpener = button;
    courseworkChoices.forEach((choice) => choice.setAttribute('aria-pressed', String(choice === button)));
    courseworkImage.src = button.dataset.image;
    courseworkImage.alt = button.dataset.alt;
    courseworkCaption.textContent = button.dataset.title;
    courseworkViewer.showModal();
  });
});

courseworkClose.addEventListener('click', () => courseworkViewer.close());
courseworkViewer.addEventListener('click', (event) => {
  if (event.target === courseworkViewer) courseworkViewer.close();
});
courseworkViewer.addEventListener('close', () => {
  courseworkChoices.forEach((choice) => choice.setAttribute('aria-pressed', 'false'));
  courseworkOpener?.focus();
});

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const formData = new FormData(contactForm);
  const name = formData.get('name').trim();
  const senderEmail = formData.get('email').trim();
  const subject = formData.get('subject').trim() || `Portfolio message from ${name}`;
  const message = formData.get('message').trim();
  const body = `Name: ${name}\nEmail: ${senderEmail}\n\n${message}`;
  const gmailDraft = new URL('https://mail.google.com/mail/');
  gmailDraft.search = new URLSearchParams({
    view: 'cm',
    fs: '1',
    to: 'kevin.sarhane@gmail.com',
    su: subject,
    body,
  }).toString();
  window.open(gmailDraft.toString(), '_blank', 'noopener,noreferrer');
});

document.querySelector('#year').textContent = new Date().getFullYear();
