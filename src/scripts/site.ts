/**
 * The one script of the site. Kept small on purpose.
 *  - Header, mobile menu and scroll progress
 *  - Reveal on scroll
 *  - Plant Vision & AI: the diagram box follows the step in view
 *  - Contact form: checks, upload limits, and the error message until the endpoint is set
 * Everything degrades to a readable page when JavaScript or motion is off.
 */
const root = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const $ = <T extends Element = HTMLElement>(selector: string, scope: ParentNode = document): T | null =>
  scope.querySelector<T>(selector);
const $$ = <T extends Element = HTMLElement>(selector: string, scope: ParentNode = document): T[] =>
  [...scope.querySelectorAll<T>(selector)];
const clamp = (value: number) => Math.max(0, Math.min(1, value));

/* ---------- Header, menu, progress ---------- */
const header = $('#top-bar');
const progress = $<HTMLElement>('#scroll-progress');
const menuButton = $<HTMLButtonElement>('#menu-button');
const nav = $('#main-nav');

menuButton?.addEventListener('click', () => {
  const open = !nav?.classList.contains('open');
  nav?.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', String(open));
});
nav?.addEventListener('click', (event) => {
  if ((event.target as HTMLElement).closest('a')) {
    nav.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
  }
});

function onScroll() {
  header?.classList.toggle('solid', scrollY > 12);
  const max = root.scrollHeight - innerHeight;
  if (progress) progress.style.transform = `scaleX(${max > 0 ? clamp(scrollY / max) : 0})`;
}
let queued = false;
addEventListener(
  'scroll',
  () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      onScroll();
    });
  },
  { passive: true },
);
onScroll();

/* ---------- Reveal on scroll (only when motion is allowed) ---------- */
function setMode() {
  root.classList.toggle('live', !reduced.matches);
}
setMode();
reduced.addEventListener('change', setMode);

const revealed = $$('.rv');
const reveal = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('in');
      reveal.unobserve(entry.target);
    }
  },
  { rootMargin: '0px 0px -8% 0px' },
);
revealed.forEach((element) => reveal.observe(element));

/* ---------- Plant Vision & AI: the box follows the step in view ---------- */
const steps = $$<HTMLElement>('[data-step]');
if (steps.length) {
  const setBox = (n: string) => {
    $$<SVGGElement>('.pipe .node').forEach((node) => node.classList.toggle('hot', node.dataset.box === n));
  };
  const stepWatch = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting && entry.target instanceof HTMLElement) setBox(entry.target.dataset.step ?? '1');
      }
    },
    { rootMargin: '-45% 0px -45% 0px' },
  );
  steps.forEach((step) => stepWatch.observe(step));
}

/* ---------- Contact form ---------- */
const errorText =
  'Something went wrong. Please try again or email contact@fineshift.com.';
$$<HTMLFormElement>('[data-form]').forEach((form) => {
  const status = $<HTMLElement>('[data-status]', form);
  const endpoint = form.dataset.endpoint ?? '';
  const files = $<HTMLInputElement>('[data-files]', form);

  const fail = () => {
    if (status) {
      status.classList.add('error');
      status.textContent = errorText;
    }
  };

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (status) {
      status.classList.remove('error');
      status.textContent = '';
    }
    const invalid = $$<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>('[required]', form).find(
      (field) => !field.checkValidity(),
    );
    if (invalid) {
      invalid.focus();
      invalid.reportValidity();
      return;
    }
    const chosen = [...(files?.files ?? [])];
    const tooMany = chosen.length > 5;
    const tooBig = chosen.some((file) => file.size > 25 * 1024 * 1024);
    if (tooMany || tooBig) {
      if (files) files.focus();
      fail();
      return;
    }

    // Nothing is sent until the endpoint is set. The form shows the error message.
    if (!endpoint) return fail();

    const data = new FormData(form);
    const payload: Record<string, string> = {
      form: form.dataset.kind ?? '',
      page: location.pathname,
      referrer: document.referrer,
      consentAt: new Date().toISOString(),
    };
    for (const [key, value] of data.entries()) if (typeof value === 'string') payload[key] = value;

    if (status) status.textContent = 'Sending…';
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!response.ok) throw new Error(String(response.status));
      form.reset();
      if (status) status.textContent = 'Thank you. An engineer will reply within one working day.';
    } catch {
      fail();
    }
  });
});
