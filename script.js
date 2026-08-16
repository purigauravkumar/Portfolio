document.addEventListener('DOMContentLoaded', () => {
  const html = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const copyBtn = document.getElementById('copyEmail');
  const emailLink = document.getElementById('emailLink');
  const toTop = document.getElementById('toTop');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Theme
  const savedTheme = localStorage.getItem('portfolio-theme');
  if (savedTheme === 'dark' || savedTheme === 'light') html.setAttribute('data-theme', savedTheme);

  themeToggle?.addEventListener('click', () => {
    const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem('portfolio-theme', next);
  });

  // Mobile navigation
  navToggle?.addEventListener('click', () => {
    const open = navMenu.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(open));
  });

  navMenu?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      navToggle?.setAttribute('aria-expanded', 'false');
    });
  });

  // Active section
  const sections = document.querySelectorAll('main section[id]');
  const links = document.querySelectorAll('.nav__link[href^="#"]');
  if (sections.length && links.length) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        links.forEach(link => link.classList.remove('active'));
        document.querySelector(`.nav__link[href="#${entry.target.id}"]`)?.classList.add('active');
      });
    }, { rootMargin: '-40% 0px -50% 0px' });
    sections.forEach(section => observer.observe(section));
  }

  // Reveal
  const reveals = document.querySelectorAll('.reveal');
  if (reduceMotion) {
    reveals.forEach(el => el.classList.add('in-view'));
  } else {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    reveals.forEach(el => revealObserver.observe(el));
  }

  // Copy email
  copyBtn?.addEventListener('click', async () => {
    const email = emailLink?.textContent.trim();
    if (!email) return;
    const original = copyBtn.textContent;
    try {
      await navigator.clipboard.writeText(email);
      copyBtn.textContent = 'Copied';
    } catch {
      copyBtn.textContent = 'Copy failed';
    }
    setTimeout(() => { copyBtn.textContent = original; }, 1600);
  });

  // Back to top
  window.addEventListener('scroll', () => {
    toTop?.classList.toggle('show', window.scrollY > 550);
  }, { passive: true });

  toTop?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  });

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
});
