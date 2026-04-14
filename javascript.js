const menuIcon = document.getElementById('menu-icon');
const navbar = document.querySelector('.navbar');
const navLinks = document.querySelectorAll('.navbar a');
const header = document.querySelector('.header');
const contactForm = document.getElementById('contact-form');

menuIcon.addEventListener('click', () => {
  menuIcon.classList.toggle('bx-x');
  navbar.classList.toggle('active');
});

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    menuIcon.classList.remove('bx-x');
    navbar.classList.remove('active');
  });
});

window.addEventListener('scroll', () => {
  const scrollY = window.pageYOffset;

  document.querySelectorAll('section').forEach(section => {
    const sectionTop = section.offsetTop - 120;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute('id');

    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      document.querySelectorAll('.navbar a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${sectionId}`) {
          link.classList.add('active');
        }
      });
    }
  });

  if (scrollY > 80) {
    header.classList.add('sticky');
  } else {
    header.classList.remove('sticky');
  }
});

if (contactForm) {
  contactForm.addEventListener('submit', event => {
    event.preventDefault();
    alert('Thank you for your message! I will get back to you soon.');
    contactForm.reset();
  });
}

ScrollReveal({
  distance: '80px',
  duration: 1800,
  delay: 200,
  reset: false
});

ScrollReveal().reveal('.home-content, .section-label, .about-content, .skills-grid, .projects-grid, .contact-info, .contact-form', { origin: 'top', interval: 100 });
ScrollReveal().reveal('.home-image, .about-image, .project-card', { origin: 'bottom', interval: 120 });

