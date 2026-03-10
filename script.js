// dark or light theme toggle
const themeBtn  = document.getElementById('themeBtn');
const themeIcon = document.getElementById('themeIcon');

// Load saved theme when page opens
if (localStorage.getItem('theme') === 'dark') {
  document.body.classList.add('dark');
  themeIcon.classList.replace('fa-moon', 'fa-sun');
}

themeBtn.addEventListener('click', function () {
  document.body.classList.toggle('dark');

  if (document.body.classList.contains('dark')) {
    themeIcon.classList.replace('fa-moon', 'fa-sun');
    localStorage.setItem('theme', 'dark');
  } else {
    themeIcon.classList.replace('fa-sun', 'fa-moon');
    localStorage.setItem('theme', 'light');
  }
});

// mobile toggle menu
const hamburger = document.getElementById('hamburger');
const navLinks   = document.getElementById('navLinks');

hamburger.addEventListener('click', function () {
  navLinks.classList.toggle('open');
});

// menu close when a link is clicked
navLinks.querySelectorAll('a').forEach(function (link) {
  link.addEventListener('click', function () {
    navLinks.classList.remove('open');
  });
});


// smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(function (link) {
  link.addEventListener('click', function (e) {
    var target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    window.scrollTo({
      top: target.offsetTop - 70,
      behavior: 'smooth'
    });
  });
});


// navbar shadow
window.addEventListener('scroll', function () {
  var navbar = document.getElementById('navbar');
  if (window.scrollY > 50) {
    navbar.style.boxShadow = '0 4px 16px rgba(0,0,0,0.12)';
  } else {
    navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.08)';
  }
});


// contact
document.getElementById('contactForm').addEventListener('submit', function (e) {
  e.preventDefault();

  var name    = document.getElementById('name').value.trim();
  var email   = document.getElementById('email').value.trim();
  var message = document.getElementById('message').value.trim();


  document.getElementById('nameErr').textContent  = '';
  document.getElementById('emailErr').textContent = '';
  document.getElementById('msgErr').textContent   = '';
  document.getElementById('successMsg').style.display = 'none';

  var valid = true;

  if (name.length < 2) {
    document.getElementById('nameErr').textContent = 'Please enter your name.';
    valid = false;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    document.getElementById('emailErr').textContent = 'Please enter a valid email.';
    valid = false;
  }

  if (message.length < 10) {
    document.getElementById('msgErr').textContent = 'Message must be at least 10 characters.';
    valid = false;
  }

  if (valid) {
    document.getElementById('successMsg').style.display = 'block';
    this.reset();
  }
});