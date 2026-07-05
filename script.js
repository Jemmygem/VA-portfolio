/* ═══════════════════════════════════════════════════════════
   JEMILAH PORTFOLIO — script.js
   Features: sticky nav, mobile menu, parallax orbs,
             scroll-reveal, active nav links, contact form
═══════════════════════════════════════════════════════════ */

'use strict';

/* ──────────────────────────────────────
   DOM references
────────────────────────────────────── */
const navbar     = document.getElementById('navbar');
const navToggle  = document.getElementById('navToggle');
const navLinks   = document.getElementById('navLinks');
const navLinkEls = document.querySelectorAll('.nav-link');
const revealEls  = document.querySelectorAll('[data-scroll-reveal]');
const orb1       = document.querySelector('.orb-1');
const orb2       = document.querySelector('.orb-2');
const orb3       = document.querySelector('.orb-3');
const contactForm = document.getElementById('contactForm');
const formNote   = document.getElementById('formNote');

/* ──────────────────────────────────────
   1. Sticky Navbar on Scroll
────────────────────────────────────── */
function handleScroll () {
  if (window.scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  updateActiveLink();
  revealOnScroll();
}

window.addEventListener('scroll', handleScroll, { passive: true });

/* ──────────────────────────────────────
   2. Mobile Menu Toggle
────────────────────────────────────── */
navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.classList.toggle('active', isOpen);
  // Prevent body scroll when menu is open
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

// Close menu on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.classList.remove('active');
    document.body.style.overflow = '';
  });
});

// Close menu on outside click
document.addEventListener('click', (e) => {
  if (
    navLinks.classList.contains('open') &&
    !navLinks.contains(e.target) &&
    !navToggle.contains(e.target)
  ) {
    navLinks.classList.remove('open');
    navToggle.classList.remove('active');
    document.body.style.overflow = '';
  }
});

/* ──────────────────────────────────────
   3. Active Nav Link on Scroll
────────────────────────────────────── */
const sections = document.querySelectorAll('section[id]');

function updateActiveLink () {
  const scrollMid = window.scrollY + window.innerHeight * 0.4;
  sections.forEach(sec => {
    const top    = sec.offsetTop;
    const bottom = top + sec.offsetHeight;
    const link   = document.querySelector(`.nav-link[href="#${sec.id}"]`);
    if (!link) return;
    if (scrollMid >= top && scrollMid < bottom) {
      navLinkEls.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    }
  });
}

/* ──────────────────────────────────────
   4. Scroll Reveal
────────────────────────────────────── */
function revealOnScroll () {
  const triggerPoint = window.innerHeight * 0.88;
  revealEls.forEach((el, i) => {
    if (el.classList.contains('revealed')) return;
    const rect = el.getBoundingClientRect();
    if (rect.top < triggerPoint) {
      // Stagger siblings in same parent grid
      const delay = (i % 4) * 90;
      setTimeout(() => el.classList.add('revealed'), delay);
    }
  });
}

/* Call once in case elements are already visible */
revealOnScroll();

/* ──────────────────────────────────────
   5. Parallax Floating Orbs
────────────────────────────────────── */
let mouseX = 0, mouseY = 0;
let targetX1 = 0, targetY1 = 0;
let targetX2 = 0, targetY2 = 0;
let curX1 = 0, curY1 = 0;
let curX2 = 0, curY2 = 0;
let orbRaf = null;

document.addEventListener('mousemove', (e) => {
  const xFrac = (e.clientX / window.innerWidth  - 0.5);
  const yFrac = (e.clientY / window.innerHeight - 0.5);

  targetX1 = xFrac * 40;
  targetY1 = yFrac * 40;
  targetX2 = xFrac * -28;
  targetY2 = yFrac * -28;

  if (!orbRaf) orbRaf = requestAnimationFrame(animateOrbs);
});

function animateOrbs () {
  curX1 += (targetX1 - curX1) * 0.06;
  curY1 += (targetY1 - curY1) * 0.06;
  curX2 += (targetX2 - curX2) * 0.06;
  curY2 += (targetY2 - curY2) * 0.06;

  if (orb1) orb1.style.transform = `translate(${curX1}px, ${curY1}px)`;
  if (orb2) orb2.style.transform = `translate(${curX2}px, ${curY2}px)`;
  if (orb3) orb3.style.transform = `translate(${curX1 * 0.5}px, ${curY2 * 0.5}px)`;

  const stillMoving =
    Math.abs(targetX1 - curX1) > 0.1 ||
    Math.abs(targetY1 - curY1) > 0.1;

  orbRaf = stillMoving ? requestAnimationFrame(animateOrbs) : null;
}

/* Ambient slow drift animation for orbs when idle */
(function idleDrift () {
  let t = 0;
  function drift () {
    t += 0.003;
    const idleX = Math.sin(t) * 18;
    const idleY = Math.cos(t * 1.3) * 12;

    // Only apply if no mouse movement recently
    if (Math.abs(targetX1) < 1 && Math.abs(targetY1) < 1) {
      if (orb1) orb1.style.transform = `translate(${idleX}px, ${idleY}px)`;
      if (orb2) orb2.style.transform = `translate(${-idleX * 0.7}px, ${-idleY * 0.7}px)`;
      if (orb3) orb3.style.transform = `translate(${idleX * 0.3}px, ${idleY * 0.5}px)`;
    }
    requestAnimationFrame(drift);
  }
  drift();
})();

/* ──────────────────────────────────────
   6. Smooth Scroll for nav links (fallback)
────────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const targetId = anchor.getAttribute('href');
    if (targetId === '#') return;
    const target = document.querySelector(targetId);
    if (!target) return;
    e.preventDefault();
    const offset = navbar.offsetHeight + 8;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* ──────────────────────────────────────
   7. Contact Form Handler
────────────────────────────────────── */
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name    = contactForm.name.value.trim();
    const email   = contactForm.email.value.trim();
    const message = contactForm.message.value.trim();

    // Basic validation
    if (!name || !email || !message) {
      showNote('Please fill in all fields.', true);
      return;
    }
    if (!isValidEmail(email)) {
      showNote('Please enter a valid email address.', true);
      return;
    }

    // Simulate submission (replace with real backend / Formspree / EmailJS)
    const submitBtn = contactForm.querySelector('[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.querySelector('.btn-text').textContent = 'Sending…';

    setTimeout(() => {
      showNote('✓ Message sent! I\'ll get back to you shortly.', false);
      contactForm.reset();
      submitBtn.disabled = false;
      submitBtn.querySelector('.btn-text').textContent = 'Send Message';
    }, 1600);

    /*
    ────────────────────────────────────────────────
    TO CONNECT A REAL FORM SERVICE, replace the
    setTimeout above with a fetch to your endpoint.

    Example with Formspree:
    ────────────────────────────────────────────────
    const data = new FormData(contactForm);
    fetch('https://formspree.io/f/YOUR_FORM_ID', {
      method: 'POST',
      body: data,
      headers: { 'Accept': 'application/json' }
    })
    .then(res => {
      if (res.ok) {
        showNote('✓ Message sent!', false);
        contactForm.reset();
      } else {
        showNote('Something went wrong. Please try again.', true);
      }
      submitBtn.disabled = false;
      submitBtn.querySelector('.btn-text').textContent = 'Send Message';
    });
    ────────────────────────────────────────────────
    */
  });
}

function showNote (msg, isError) {
  formNote.textContent = msg;
  formNote.classList.toggle('error', isError);
  setTimeout(() => { formNote.textContent = ''; }, 5000);
}

function isValidEmail (email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/* ──────────────────────────────────────
   8. Image fallback helper (project cards)
      Ensures placeholder shows if image 404s
────────────────────────────────────── */
document.querySelectorAll('.project-img').forEach(img => {
  img.addEventListener('error', () => {
    img.style.display = 'none';
    const placeholder = img.nextElementSibling;
    if (placeholder && placeholder.classList.contains('project-img-placeholder')) {
      placeholder.style.display = 'flex';
    }
  });
});

/* ──────────────────────────────────────
   Init
────────────────────────────────────── */
handleScroll();