// =====================================================
// PERSONAL DETAILS — EDIT THIS SECTION WHENEVER NEEDED
// =====================================================
const PORTFOLIO_PROFILE = {
  name: "Hasini",
  location: "Parvathipuram, Andhra Pradesh, India",
  // Add your own details between the quotes. Keep them empty until ready.
  email: "",
  linkedin: "",
  github: "",
  // Optional: add a photo path such as "images/hasini.jpg" after placing it in an images folder.
  profilePhoto: "",
  // Add repository/demo URLs here when you have published the projects.
  projectLinks: {
    "portfolio-github": "",
    "portfolio-demo": "",
    "java-github": "",
    "java-demo": "",
    "agrilife-github": "",
    "agrilife-demo": ""
  }
};

// Apply personal details to every matching part of the page.
document.querySelectorAll('[data-profile="name"]').forEach(el => el.textContent = PORTFOLIO_PROFILE.name);
document.querySelectorAll('[data-profile="location"]').forEach(el => el.textContent = PORTFOLIO_PROFILE.location);
document.querySelectorAll('[data-profile-initial]').forEach(el => {
  const initial = PORTFOLIO_PROFILE.name.trim().charAt(0).toUpperCase();
  if (el.dataset.profileInitial === 'brand') {
    if (el.firstChild) el.firstChild.textContent = initial;
  } else {
    el.textContent = initial;
  }
});
const emailDisplay = document.querySelector('[data-profile="emailDisplay"]');
if (emailDisplay && PORTFOLIO_PROFILE.email) emailDisplay.textContent = PORTFOLIO_PROFILE.email;
const linkedinDisplay = document.querySelector('[data-profile="linkedinDisplay"]');
if (linkedinDisplay && PORTFOLIO_PROFILE.linkedin) linkedinDisplay.textContent = 'LinkedIn Profile ↗';
const githubDisplay = document.querySelector('[data-profile="githubDisplay"]');
if (githubDisplay && PORTFOLIO_PROFILE.github) githubDisplay.textContent = 'GitHub Profile ↗';

// Profile photo is optional. Keep the initials design if no photo is supplied.
if (PORTFOLIO_PROFILE.profilePhoto) {
  const photoBox = document.querySelector('.profile-placeholder');
  if (photoBox) {
    photoBox.style.backgroundImage = `linear-gradient(rgba(12,15,35,.12), rgba(12,15,35,.12)), url("${PORTFOLIO_PROFILE.profilePhoto}")`;
    photoBox.style.backgroundSize = 'cover';
    photoBox.style.backgroundPosition = 'center';
    photoBox.querySelector('.profile-initial')?.remove();
    photoBox.querySelector('.image-hint')?.remove();
  }
}

// Configure social and contact links only when a real URL/address is supplied.
document.querySelectorAll('[data-social], [data-contact]').forEach(link => {
  const key = link.dataset.social || link.dataset.contact;
  const value = PORTFOLIO_PROFILE[key];
  if (value) link.href = key === 'email' ? `mailto:${value}` : value;
  else if (link.dataset.contact) link.href = '#contact';
});

// Mobile navigation menu
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});
document.querySelectorAll('.nav-link').forEach(link => link.addEventListener('click', () => {
  navLinks.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation');
}));

// Light / dark theme toggle. Dark theme remains the default.
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
function setTheme(theme) {
  document.body.classList.toggle('light-theme', theme === 'light');
  themeIcon.textContent = theme === 'light' ? '☀' : '☾';
  themeToggle.setAttribute('aria-label', theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme');
  try { localStorage.setItem('portfolio-theme', theme); } catch (error) { /* Storage may be unavailable in private browsing. */ }
}
let savedTheme = null;
try { savedTheme = localStorage.getItem('portfolio-theme'); } catch (error) { /* Keep default theme. */ }
if (savedTheme) setTheme(savedTheme);
themeToggle.addEventListener('click', () => setTheme(document.body.classList.contains('light-theme') ? 'dark' : 'light'));

// Reveal animations, with a fallback for browsers without IntersectionObserver.
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(element => revealObserver.observe(element));

  const sections = document.querySelectorAll('main section[id]');
  const navItems = document.querySelectorAll('.nav-link');
  const sectionObserver = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) navItems.forEach(item => item.classList.toggle('active', item.getAttribute('href') === `#${entry.target.id}`));
  }), { rootMargin: '-35% 0px -55% 0px' });
  sections.forEach(section => sectionObserver.observe(section));
} else {
  document.querySelectorAll('.reveal').forEach(element => element.classList.add('visible'));
}

// Contact form validation and email-app handoff.
const contactForm = document.getElementById('contactForm');
const formNote = document.getElementById('formNote');
contactForm.addEventListener('submit', event => {
  event.preventDefault();
  if (!contactForm.reportValidity()) return;
  if (!PORTFOLIO_PROFILE.email) {
    formNote.textContent = 'Please add your email address in the PORTFOLIO_PROFILE section at the top of script.js.';
    return;
  }
  const formData = new FormData(contactForm);
  const name = formData.get('name').trim();
  const email = formData.get('email').trim();
  const subject = formData.get('subject').trim();
  const message = formData.get('message').trim();
  const emailSubject = encodeURIComponent(`${subject} — Portfolio message from ${name}`);
  const emailBody = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
  formNote.textContent = 'Opening your email app. Review the message and press Send there.';
  window.location.href = `mailto:${PORTFOLIO_PROFILE.email}?subject=${emailSubject}&body=${emailBody}`;
});

// Keep the footer year current.
document.getElementById('year').textContent = new Date().getFullYear();

// Project links stay safely inactive until real URLs are added in PORTFOLIO_PROFILE.
document.querySelectorAll('[data-project-link]').forEach(link => {
  const url = PORTFOLIO_PROFILE.projectLinks[link.dataset.projectLink];
  if (url) {
    link.href = url;
    link.target = '_blank';
    link.rel = 'noreferrer';
    link.classList.remove('placeholder-link');
  } else {
    link.href = '#';
    link.addEventListener('click', event => {
      event.preventDefault();
      alert('Add this project URL in the projectLinks section at the top of script.js.');
    });
  }
});
