// === NAV SCROLL ===
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

// === MOBILE MENU ===
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const spans = menuToggle.querySelectorAll('span');
  if (navLinks.classList.contains('open')) {
    spans[0].style.transform = 'rotate(45deg) translate(4px,4px)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(4px,-4px)';
    spans.forEach(s => s.style.background = '#0F0E0D');
  } else {
    spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  }
});
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  navLinks.classList.remove('open');
  menuToggle.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
}));

// === REVEAL ON SCROLL ===
const reveals = document.querySelectorAll('.reveal');
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      const delay = entry.target.dataset.index ? parseInt(entry.target.dataset.index) * 120 : 0;
      setTimeout(() => entry.target.classList.add('visible'), delay);
      revealObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
reveals.forEach(el => revealObs.observe(el));

// === INTERACTIVE QUIZ ===
let currentStep = 0;
const totalSteps = 3;
const answers = {};
const steps = document.querySelectorAll('.quiz-step');
const progressBar = document.getElementById('quizProgressBar');

const resultMap = {
  'transition-process-1on1': { title: 'Individual Consultation', desc: 'A private, deeply personalized session to navigate your family transition with complete confidentiality and expert guidance.' },
  'transition-understand-solo': { title: 'Educational Masterclass', desc: 'Begin with our Women in Transition masterclass to build a clear foundation of your legal options and rights.' },
  'career-decide-1on1': { title: 'Individual Consultation', desc: 'A bespoke advisory session tailored to your specific career or workplace legal challenge.' },
  'corporate-decide-group': { title: 'Professional Certification', desc: 'Our advanced institutional program designed for corporate leaders seeking certified legal decision-making frameworks.' },
  'default': { title: 'Guided Container', desc: 'Our signature multi-week mentorship program offers the perfect balance of legal clarity, emotional grounding, and ongoing support.' }
};

function getResultKey() {
  const k = `${answers[0]}-${answers[1]}-${answers[2]}`;
  return resultMap[k] ? k : 'default';
}

function showStep(index) {
  steps.forEach(s => s.classList.remove('active'));
  const target = document.querySelector(`.quiz-step[data-step="${index}"]`);
  if (target) { target.classList.add('active'); }
  const pct = index >= totalSteps ? 100 : Math.round((index / totalSteps) * 100);
  progressBar.style.width = pct + '%';
}

document.querySelectorAll('.quiz-opt').forEach(btn => {
  btn.addEventListener('click', () => {
    answers[currentStep] = btn.dataset.val;
    const next = btn.dataset.next;
    if (next === 'result') {
      currentStep = 'result';
      const key = getResultKey();
      const res = resultMap[key] || resultMap['default'];
      document.getElementById('resultTitle').textContent = res.title;
      document.getElementById('resultDesc').textContent = res.desc;
      showStep('result');
    } else {
      currentStep = parseInt(next);
      showStep(currentStep);
    }
  });
});
showStep(0);

// === CONTACT FORM ===
const form = document.getElementById('contactForm');
const success = document.getElementById('formSuccess');
const submitBtn = document.getElementById('formSubmit');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  submitBtn.textContent = 'Sending…';
  submitBtn.disabled = true;
  setTimeout(() => {
    form.querySelectorAll('.form-group').forEach(g => g.style.display = 'none');
    submitBtn.style.display = 'none';
    success.classList.add('visible');
  }, 1400);
});

// === SMOOTH PARALLAX HINT ===
window.addEventListener('scroll', () => {
  const heroImg = document.querySelector('.hero-img');
  if (heroImg && window.scrollY < window.innerHeight) {
    heroImg.style.transform = `scale(1.06) translateY(${window.scrollY * 0.12}px)`;
  }
});
