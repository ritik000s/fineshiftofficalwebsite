/** Scroll effects: the story, the eight desks, sections sliding in and numbers counting up. */
import { OrdersBackground } from './background';
import { selectDesk } from './widgets';

const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const root = document.documentElement;
const layer = document.querySelector<HTMLElement>('.layer')!;
const story = document.querySelector<HTMLElement>('[data-story]')!;
const phrases = [...document.querySelectorAll<HTMLElement>('.phrase')].map((element) => ({
  element,
  words: [...element.querySelectorAll<HTMLElement>('[data-w]')],
}));
const deskStory = document.querySelector<HTMLElement>('[data-desks]')!;
const deskBar = document.querySelector<HTMLElement>('[data-fill]')!;
const deskButtons = [...document.querySelectorAll<HTMLButtonElement>('.desk')];
const background = new OrdersBackground(document.querySelector<HTMLCanvasElement>('#orders-canvas')!);

const EASE = 'cubic-bezier(.2,.7,.2,1)';
const clamp = (value: number) => Math.max(0, Math.min(1, value));
let live = false;
let lastDesk = -1;

function progressOf(section: HTMLElement) {
  const box = section.getBoundingClientRect();
  return clamp(-box.top / Math.max(1, box.height - layer.clientHeight));
}

function onScroll() {
  if (!live) return;
  const progress = progressOf(story);
  const position = progress * phrases.length;
  background.progress = progress;
  background.inStory = story.getBoundingClientRect().top < innerHeight * 0.6;

  phrases.forEach(({ element, words }, i) => {
    const local = position - i;
    const last = i === phrases.length - 1;
    element.style.opacity = String(i === 0 && local <= 0 ? 1 : local < 0 ? 0 : last ? 1 : clamp((1 - local) / 0.18));
    words.forEach((word, k) => {
      word.style.opacity = String(Math.max(0.16, Math.min(1, (local / 0.55) * (words.length + 1) - k)));
    });
  });

  const along = progressOf(deskStory);
  deskBar.style.width = `${Math.max(4, along * 100)}%`;
  const desk = Math.min(deskButtons.length - 1, Math.floor(along * deskButtons.length));
  if (desk !== lastDesk) {
    lastDesk = desk;
    selectDesk(deskButtons[desk]!);
  }
}

function countUp(element: HTMLElement) {
  const node = element.firstChild;
  const full = node?.nodeValue;
  if (!node || !full) return;
  const target = parseInt(full, 10);
  const start = performance.now();
  const run = (now: number) => {
    const done = Math.min(1, (now - start) / 1200);
    node.nodeValue = done < 1 ? full.replace(/\d+/, String(Math.round(target * (1 - (1 - done) ** 3)))) : full;
    if (done < 1) requestAnimationFrame(run);
  };
  requestAnimationFrame(run);
}

const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting || !live) continue;
      const element = entry.target as HTMLElement;
      observer.unobserve(element);
      if ('rv' in element.dataset)
        element.animate(
          [
            { opacity: 0, transform: 'translateY(48px)' },
            { opacity: 1, transform: 'none' },
          ],
          { duration: 800, easing: EASE },
        );
      if (element.dataset.grow)
        element.animate([{ transform: `scale${element.dataset.grow}(0)` }, { transform: 'none' }], {
          duration: 1200,
          easing: EASE,
        });
      if ('count' in element.dataset) countUp(element);
    }
  },
  { rootMargin: '0px 0px -4% 0px' },
);

function setMode() {
  live = !reduced.matches;
  root.classList.toggle('live', live);
  if (!live)
    phrases.forEach(({ element, words }) =>
      [element, ...words].forEach((item) => item.style.removeProperty('opacity')),
    );
  background.resize();
  onScroll();
}

// Clicking a desk scrolls to its place in the story, so the two never disagree.
deskButtons.forEach((button, i) =>
  button.addEventListener('click', () => {
    if (!live) {
      selectDesk(button);
      return;
    }
    const box = deskStory.getBoundingClientRect();
    scrollBy({
      top: box.top + ((i + 0.5) / deskButtons.length) * (box.height - layer.clientHeight),
      behavior: 'instant',
    });
  }),
);

let previous = 0;
function frame(now: number) {
  requestAnimationFrame(frame);
  const seconds = Math.min(0.05, (now - previous) / 1000);
  previous = now;
  if (!live || !background.isVisible()) return;
  background.step(seconds);
  background.draw();
}

document.querySelectorAll('[data-rv],[data-count],[data-grow]').forEach((element) => observer.observe(element));
new ResizeObserver(() => {
  background.resize();
  onScroll();
}).observe(layer);
addEventListener('scroll', onScroll, { passive: true });
addEventListener('pointermove', (event) => background.setPointer(event.clientX, event.clientY), { passive: true });
reduced.addEventListener('change', setMode);
setMode();
requestAnimationFrame(frame);
