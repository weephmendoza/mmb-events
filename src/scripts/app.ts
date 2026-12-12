/**
 * Single-page behaviour for the MMB Events site.
 * No framework: the page is static HTML and this adds navigation state,
 * the mobile menu and the enquiry form handler.
 */

const header = document.querySelector<HTMLElement>('[data-header]');
const menuButton = document.querySelector<HTMLButtonElement>('[data-menu-button]');
const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-nav-link]'));

/* ---- Header: elevate once the page scrolls ---- */
const onScroll = () => header?.toggleAttribute('data-scrolled', window.scrollY > 8);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

/* ---- Mobile menu ---- */
const setMenu = (open: boolean) => {
  if (!header || !menuButton) return;
  header.toggleAttribute('data-open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
};
menuButton?.addEventListener('click', () => setMenu(!header?.hasAttribute('data-open')));
navLinks.forEach((link) => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && header?.hasAttribute('data-open')) {
    setMenu(false);
    menuButton?.focus();
  }
});
window.matchMedia('(min-width: 62rem)').addEventListener('change', (e) => e.matches && setMenu(false));

/* ---- Scroll spy: highlight the section in view and keep the URL hash in sync ---- */
const sections = navLinks
  .map((link) => document.querySelector<HTMLElement>(link.hash))
  .filter((el): el is HTMLElement => Boolean(el));

const setActive = (id: string | null) => {
  navLinks.forEach((link) => {
    if (id && link.hash === `#${id}`) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  });
};

if ('IntersectionObserver' in window && sections.length) {
  const spy = new IntersectionObserver(
    (entries) => {
      const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) {
        setActive(visible.target.id);
        history.replaceState(null, '', `#${visible.target.id}`);
      }
    },
    { rootMargin: '-35% 0px -55% 0px', threshold: [0, 0.1, 0.25, 0.5] },
  );
  sections.forEach((s) => spy.observe(s));

  const hero = document.getElementById('home');
  if (hero) {
    new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setActive(null);
        if (location.hash) history.replaceState(null, '', location.pathname + location.search);
      }
    }, { rootMargin: '-40% 0px -40% 0px' }).observe(hero);
  }
}

/* ---- Enquiry form: opens the visitor's email app with the message filled in ---- */
const form = document.querySelector<HTMLFormElement>('[data-enquiry-form]');
const status = document.querySelector<HTMLElement>('[data-form-status]');

form?.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }
  const data = new FormData(form);
  const get = (key: string) => String(data.get(key) ?? '').trim();
  const to = form.dataset.to ?? '';

  const subject = `Event enquiry: ${get('type')} (${get('name')})`;
  const lines: Array<string | false> = [
    `Name: ${get('name')}`,
    `Email: ${get('email')}`,
    get('phone') !== '' && `Phone: ${get('phone')}`,
    get('organization') !== '' && `Organization: ${get('organization')}`,
    `Type of event: ${get('type')}`,
    get('date') !== '' && `Target date: ${get('date')}`,
    '',
    get('message'),
  ];
  const body = lines.filter((l): l is string => l !== false).join('\n');

  if (status) {
    status.textContent = `Opening your email app. If nothing opens, write to ${to} directly.`;
  }
  window.location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
