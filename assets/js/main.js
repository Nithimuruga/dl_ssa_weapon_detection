const revealElements = document.querySelectorAll('.reveal');

const createPageLoader = () => {
  const loader = document.createElement('div');
  loader.className = 'page-loader';
  loader.innerHTML = `
    <div class="loader-core" role="status" aria-live="polite" aria-label="Loading page">
      <div class="loader-title">SentinelAI Vision</div>
      <div class="loader-bar"></div>
      <div class="loader-sub">Loading AI security learning resources...</div>
    </div>
  `;

  document.body.prepend(loader);
  return loader;
};

const loader = createPageLoader();

window.addEventListener('load', () => {
  requestAnimationFrame(() => {
    document.body.classList.add('page-ready');
    loader.classList.add('hidden');

    window.setTimeout(() => {
      loader.remove();
    }, 650);
  });
});

const setupPageTransitions = () => {
  document.querySelectorAll('a[href]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const href = anchor.getAttribute('href');
      if (!href) return;

      const isHash = href.startsWith('#');
      const isExternal = anchor.origin !== window.location.origin;
      const isSpecial = href.startsWith('mailto:') || href.startsWith('tel:');
      const opensNewTab = anchor.target === '_blank';

      if (isHash || isExternal || isSpecial || opensNewTab) {
        return;
      }

      event.preventDefault();
      document.body.classList.add('page-leave');

      window.setTimeout(() => {
        window.location.href = href;
      }, 340);
    });
  });
};

setupPageTransitions();

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.15,
    rootMargin: '0px 0px -40px 0px'
  }
);

revealElements.forEach((el) => revealObserver.observe(el));

const heroParallax = document.getElementById('heroParallax');
window.addEventListener('scroll', () => {
  if (!heroParallax) return;
  const offset = window.scrollY * 0.18;
  heroParallax.style.transform = `scale(1.08) translateY(${offset}px)`;
});

const menuToggle = document.getElementById('menuToggle');
const siteNav = document.getElementById('siteNav');

if (menuToggle && siteNav) {
  menuToggle.addEventListener('click', () => {
    siteNav.classList.toggle('open');
  });

  siteNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      siteNav.classList.remove('open');
    });
  });
}

const demoForm = document.getElementById('demoForm');
const successPanel = document.getElementById('successPanel');

const validators = {
  name: (value) => value.trim().length >= 2 || 'Please enter at least 2 characters.',
  email: (value) => /^(?!\.)([a-zA-Z0-9_'+\-.]*)[a-zA-Z0-9_+-]@([a-zA-Z0-9][a-zA-Z0-9\-]*\.)+[a-zA-Z]{2,}$/.test(value.trim()) || 'Please enter a valid email address.',
  organization: (value) => value.trim().length >= 2 || 'Organization name is required.',
  deployment: (value) => value.trim().length > 0 || 'Please select a deployment scale.',
  message: (value) => value.trim().length >= 20 || 'Please provide at least 20 characters.'
};

const setFieldError = (field, message) => {
  const fieldWrap = field.closest('.field-wrap');
  const errorNode = document.querySelector(`[data-error-for="${field.name}"]`);

  if (!fieldWrap || !errorNode) return;

  if (message) {
    fieldWrap.classList.add('is-invalid');
    errorNode.textContent = message;
  } else {
    fieldWrap.classList.remove('is-invalid');
    errorNode.textContent = '';
  }
};

if (demoForm) {
  const fields = [...demoForm.querySelectorAll('input, select, textarea')];

  const validateField = (field) => {
    const checker = validators[field.name];
    if (!checker) return true;
    const result = checker(field.value || '');
    if (result === true) {
      setFieldError(field, '');
      return true;
    }

    setFieldError(field, result);
    return false;
  };

  fields.forEach((field) => {
    field.addEventListener('input', () => validateField(field));
    field.addEventListener('blur', () => validateField(field));
  });

  demoForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const isValid = fields.every((field) => validateField(field));
    if (!isValid) return;

    demoForm.reset();
    if (successPanel) {
      successPanel.classList.add('show');
      window.setTimeout(() => {
        successPanel.classList.remove('show');
      }, 5000);
    }
  });
}
