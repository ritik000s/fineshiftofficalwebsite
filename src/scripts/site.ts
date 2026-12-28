/**
 * The one script of the site. Kept small on purpose (see the budget in the brief, C3).
 *  - Header, menu and scroll progress
 *  - Reveal on scroll, the timeline line and the X-ray bars
 *  - Hero product that tilts flat as you scroll, and follows the pointer
 *  - Pinned story and pinned order line (only when motion is allowed: html.live)
 *  - Self-check, the cash calculator, the two lead forms
 * Everything degrades to a static, readable page when JavaScript or motion is off.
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

function onChrome() {
  header?.classList.toggle('solid', scrollY > 12);
  const max = root.scrollHeight - innerHeight;
  if (progress) progress.style.transform = `scaleX(${max > 0 ? clamp(scrollY / max) : 0})`;
}

/* ---------- Reveal on scroll ---------- */
const revealed = $$('.rv, .chat, .sparkbars, .timeline');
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

/* ---------- Spotlight on cards ---------- */
$$<HTMLElement>('[data-spot]').forEach((card) =>
  card.addEventListener(
    'pointermove',
    (event) => {
      const box = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${event.clientX - box.left}px`);
      card.style.setProperty('--my', `${event.clientY - box.top}px`);
    },
    { passive: true },
  ),
);

/* ---------- Hero product: tilts flat as you scroll, and leans toward the pointer ---------- */
const heroStage = $<HTMLElement>('#hero-stage');
let heroProgress = -1;
function onHero() {
  if (!heroStage) return;
  // 0 at the top of the page, 1 once the visitor has scrolled about 60% of a screen.
  const value = reduced.matches ? 1 : clamp(scrollY / (innerHeight * 0.6));
  if (Math.abs(value - heroProgress) < 0.002) return;
  heroProgress = value;
  heroStage.style.setProperty('--p', value.toFixed(3));
}
addEventListener(
  'pointermove',
  (event) => {
    if (!heroStage || reduced.matches) return;
    heroStage.style.setProperty('--px', ((event.clientX / innerWidth) * 2 - 1).toFixed(3));
    heroStage.style.setProperty('--py', ((event.clientY / innerHeight) * 2 - 1).toFixed(3));
  },
  { passive: true },
);

/* ---------- Pinned story: lines light up while you scroll ---------- */
const storyWrap = $<HTMLElement>('[data-story]');
const phrases = $$<HTMLElement>('[data-phrase]').map((element) => ({
  element,
  words: $$<HTMLElement>('[data-w]', element),
}));

/* ---------- Pinned order line: eight desks ---------- */
const deskWrap = $<HTMLElement>('[data-desks]');
const deskFill = $<HTMLElement>('[data-fill]');
const desks = $$<HTMLButtonElement>('.desk');
const deskStuck = $('#desk-stuck');
const deskHelp = $('#desk-help');

function selectDesk(button: HTMLButtonElement) {
  desks.forEach((desk) => desk.setAttribute('aria-pressed', String(desk === button)));
  if (deskStuck) deskStuck.textContent = button.dataset.stuck ?? '';
  if (deskHelp) deskHelp.textContent = button.dataset.help ?? '';
}

desks.forEach((button, i) =>
  button.addEventListener('click', () => {
    if (!live || !deskWrap) {
      selectDesk(button);
      return;
    }
    // In the pinned mode a click moves the page to that desk, so the story and the buttons agree.
    const box = deskWrap.getBoundingClientRect();
    const span = Math.max(1, box.height - innerHeight);
    scrollTo({ top: scrollY + box.top + ((i + 0.5) / desks.length) * span, behavior: 'instant' });
  }),
);

function progressOf(section: HTMLElement) {
  const box = section.getBoundingClientRect();
  return clamp(-box.top / Math.max(1, box.height - innerHeight));
}

let lastDesk = -1;
function onStory() {
  if (!live) return;
  if (storyWrap) {
    const progressValue = progressOf(storyWrap);
    const position = progressValue * phrases.length;
    phrases.forEach(({ element, words }, i) => {
      const local = position - i;
      const last = i === phrases.length - 1;
      element.style.opacity = String(i === 0 && local <= 0 ? 1 : local < 0 ? 0 : last ? 1 : clamp((1 - local) / 0.18));
      words.forEach((word, k) => {
        // Unlit words stay at half strength, so the text keeps AA contrast while it fades in.
        word.style.opacity = String(0.5 + 0.5 * Math.max(0, Math.min(1, (local / 0.55) * (words.length + 1) - k)));
      });
    });
  }
  if (deskWrap) {
    const along = progressOf(deskWrap);
    if (deskFill) deskFill.style.width = `${Math.max(6, along * 100)}%`;
    const index = Math.min(desks.length - 1, Math.floor(along * desks.length));
    if (index !== lastDesk && desks[index]) {
      lastDesk = index;
      selectDesk(desks[index]);
    }
  }
}

/* ---------- Motion mode ---------- */
let live = false;
function setMode() {
  live = !reduced.matches;
  root.classList.toggle('live', live);
  if (!live) {
    phrases.forEach(({ element, words }) => {
      element.style.removeProperty('opacity');
      words.forEach((word) => word.style.removeProperty('opacity'));
    });
    lastDesk = -1;
  }
  onScroll();
}

function onScroll() {
  onChrome();
  onHero();
  onStory();
}

// Scroll work runs once per frame, however many scroll events the browser sends.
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
addEventListener('resize', onScroll);
reduced.addEventListener('change', () => {
  heroProgress = -1;
  setMode();
});

/* ---------- Self-check ---------- */
const check = $('[data-check]');
if (check) {
  const boxes = $$<HTMLInputElement>('input[type="checkbox"]', check);
  const verdict = $<HTMLElement>('#verdict');
  const title = $('#verdict-title');
  const text = $('#verdict-text');
  const meter = $<HTMLElement>('#meter');
  const update = () => {
    const count = boxes.filter((box) => box.checked).length;
    if (meter) meter.style.width = `${(count / boxes.length) * 100}%`;
    if (!title || !text) return;
    if (count === 0) {
      title.textContent = 'Tick the statements above';
      text.textContent = 'Three or more ticks usually means a good first conversation.';
    } else if (count >= 3) {
      title.textContent = 'A good first conversation';
      text.textContent = verdict?.dataset.high ?? '';
    } else {
      title.textContent = 'Maybe not yet';
      text.textContent = verdict?.dataset.low ?? '';
    }
  };
  boxes.forEach((box) => box.addEventListener('change', update));
  update();
}

/* ---------- Cash calculator (arithmetic on the visitor's own inputs) ---------- */
$$<HTMLElement>('[data-calc]').forEach((section) => {
  const id = section.dataset.calc ?? 'calc';
  const sales = $<HTMLInputElement>(`#${id}-sales`);
  const days = $<HTMLInputElement>(`#${id}-days`);
  const salesOut = $(`#${id}-sales-out`);
  const daysOut = $(`#${id}-days-out`);
  const cash = $(`#${id}-cash`);
  const cells = $$<HTMLElement>('[data-cell]', section);
  if (!sales || !days) return;
  const calculate = () => {
    const salesValue = sales.valueAsNumber;
    const daysValue = days.valueAsNumber;
    const value = (salesValue * daysValue) / 365;
    if (salesOut) salesOut.textContent = salesValue.toLocaleString('en-IN');
    if (daysOut) daysOut.textContent = String(daysValue);
    if (cash) cash.textContent = value < 10 ? value.toFixed(1) : String(Math.round(value));
    cells.forEach((cell, i) => cell.classList.toggle('on', i < daysValue));
  };
  sales.addEventListener('input', calculate);
  days.addEventListener('input', calculate);
  calculate();
});

/* ---------- Lead forms ---------- */
$$<HTMLFormElement>('[data-form]').forEach((form) => {
  const status = $<HTMLElement>('[data-status]', form);
  const endpoint = form.dataset.endpoint ?? '';

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const data = new FormData(form);
    if (data.get('website')) return; // honeypot: quietly drop bot submissions

    const invalid = $$<HTMLInputElement | HTMLSelectElement>('[required]', form).find(
      (field) => !field.checkValidity(),
    );
    if (invalid) {
      invalid.focus();
      if (status) {
        status.classList.add('error');
        status.textContent = 'Please check the highlighted fields.';
      }
      return;
    }
    if (status) status.classList.remove('error');

    if (!endpoint) {
      if (status) {
        status.classList.add('error');
        status.textContent = 'This form is not connected yet, so your request has not been sent. Please try again later.';
      }
      return;
    }

    // Only the answers and the page context. Nothing is stored on the site.
    const payload: Record<string, string> = {
      form: form.dataset.kind ?? '',
      page: location.pathname,
      referrer: document.referrer,
      utm: location.search,
      consentAt: new Date().toISOString(),
    };
    for (const [key, value] of data.entries()) if (key !== 'website' && typeof value === 'string') payload[key] = value;

    if (status) status.textContent = 'Sending…';
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!response.ok) throw new Error(String(response.status));
      form.reset();
      if (status) status.textContent = 'Thank you. Someone from Fineshift will reply within one working day.';
    } catch {
      if (status) {
        status.classList.add('error');
        status.textContent = 'Something went wrong and your request was not sent. Please try again, or use WhatsApp.';
      }
    }
  });
});

/* ---------- Start ---------- */
setMode();
