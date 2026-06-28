const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

hamburger.addEventListener('click', function () {
  hamburger.classList.toggle('open');
  navMenu.classList.toggle('open');
});

document.querySelectorAll('.nav-link').forEach(function (link) {
  link.addEventListener('click', function () {
    hamburger.classList.remove('open');
    navMenu.classList.remove('open');
  });
});

const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

function updateActiveLink() {
  let current = '';
  sections.forEach(function (section) {
    const sectionTop = section.offsetTop - 80;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(function (link) {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) {
      link.classList.add('active');
    }
  });
}

const sendBtn = document.getElementById('send-btn');

sendBtn.addEventListener('click', function () {
  const name = document.getElementById('name');
  const email = document.getElementById('email');
  const message = document.getElementById('message');

  const nameError = document.getElementById('name-error');
  const emailError = document.getElementById('email-error');
  const messageError = document.getElementById('message-error');

  let valid = true;

  [name, email, message].forEach(function (el) { el.classList.remove('error'); });
  [nameError, emailError, messageError].forEach(function (el) { el.textContent = ''; });

  if (name.value.trim() === '') {
    nameError.textContent = 'Nama tidak boleh kosong.';
    name.classList.add('error');
    valid = false;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (email.value.trim() === '') {
    emailError.textContent = 'Email tidak boleh kosong.';
    email.classList.add('error');
    valid = false;
  } else if (!emailRegex.test(email.value.trim())) {
    emailError.textContent = 'Email harus valid.';
    email.classList.add('error');
    valid = false;
  }

  if (message.value.trim().length < 10) {
    messageError.textContent = 'Pesan minimal 10 karakter.';
    message.classList.add('error');
    valid = false;
  }

  if (valid) {
    document.getElementById('form-success').style.display = 'block';
    name.value = '';
    email.value = '';
    message.value = '';
  }
});

document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const targetId = this.getAttribute('href').substring(1);
    const targetEl = document.getElementById(targetId);
    if (targetEl) {
      const offsetTop = targetEl.offsetTop - 64;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  });
});

const backToTop = document.getElementById('back-to-top');

backToTop.addEventListener('click', function () {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

function onScroll() {

  if (window.scrollY > 400) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }

  updateActiveLink();

  animateSkillBars();
}

window.addEventListener('scroll', onScroll);

let skillsAnimated = false;

function animateSkillBars() {
  if (skillsAnimated) return;

  const skillsSection = document.getElementById('skills');
  const sectionTop = skillsSection.getBoundingClientRect().top;
  const windowHeight = window.innerHeight;

  if (sectionTop < windowHeight - 100) {
    document.querySelectorAll('.skill-fill').forEach(function (bar) {
      const targetWidth = bar.getAttribute('data-width') + '%';
      bar.style.width = targetWidth;
    });
    skillsAnimated = true;
  }
}

window.addEventListener('load', function () {
  updateActiveLink();
  animateSkillBars();
});
