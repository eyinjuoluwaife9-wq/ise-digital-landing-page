const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

const contactForm = document.getElementById('contactForm');
const successAlert = document.getElementById('successAlert');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault(); // Prevents the page from refreshing

  // Display success alert
  successAlert.style.display = 'block';

  // Clear all form inputs
  contactForm.reset();

  // Automatically hide the alert after 4 seconds
  setTimeout(() => {
    successAlert.style.display = 'none';
  }, 4000);
});

contactForm.addEventListener('submit', (e) => {
  // Shows the success alert
  successAlert.classList.add('show');
  
  // Submit form data after showing alert
  setTimeout(() => {
    contactForm.submit();
  }, 1000);
});