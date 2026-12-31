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

/* ---------- Header groups (Solutions, Industries) on touch screens ---------- */
$$<HTMLButtonElement>('.grp-btn').forEach((button) => {
  button.addEventListener('click', () => {
    const open = button.getAttribute('aria-expanded') !== 'true';
    $$<HTMLButtonElement>('.grp-btn').forEach((other) => other.setAttribute('aria-expanded', 'false'));
    button.setAttribute('aria-expanded', String(open));
  });
});
document.addEventListener('click', (event) => {
  if (!(event.target instanceof Element) || event.target.closest('.grp')) return;
  $$<HTMLButtonElement>('.grp-btn').forEach((button) => button.setAttribute('aria-expanded', 'false'));
});

/* ---------- Role tabs (home page) ---------- */
$$<HTMLElement>('[data-tabs]').forEach((group) => {
  const tabs = $$<HTMLButtonElement>('[role="tab"]', group);
  const panels = $$<HTMLElement>('[data-panel]', group);
  const select = (tab: HTMLButtonElement, focus = false) => {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
    });
    panels.forEach((panel) => {
      panel.hidden = panel.id !== tab.getAttribute('aria-controls');
    });
    if (focus) tab.focus();
  };
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => select(tab));
    tab.addEventListener('keydown', (event) => {
      const keys: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
      const step = keys[event.key];
      if (step === undefined) return;
      event.preventDefault();
      const next = tabs[(i + step + tabs.length) % tabs.length];
      if (next) select(next, true);
    });
  });
});

/* ---------- Lost-time calculator ---------- */
$$<HTMLElement>('[data-calc]').forEach((calc) => {
  const inputs = $$<HTMLInputElement>('[data-input]', calc);
  const out = $<HTMLElement>('[data-result]', calc);
  const update = () => {
    const [machines, shifts, minutes, rate, days] = inputs.map((input) => Math.max(0, Number(input.value) || 0));
    const yearly = (machines ?? 0) * (shifts ?? 0) * ((minutes ?? 0) / 60) * (rate ?? 0) * (days ?? 0);
    if (out) out.textContent = Math.round(yearly).toLocaleString('en-IN');
  };
  inputs.forEach((input) => input.addEventListener('input', update));
  update();
});

/* ---------- Camera frame slider ---------- */
$$<HTMLElement>('[data-slider]').forEach((slider) => {
  const range = $<HTMLInputElement>('[data-range]', slider);
  const set = () => slider.style.setProperty('--p', `${range?.value ?? 50}%`);
  range?.addEventListener('input', set);
  set();
});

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
      if (status) status.textContent = 'Thank you. We will send a written note within five working days.';
    } catch {
      fail();
    }
  });
});
