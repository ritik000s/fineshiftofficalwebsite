/** Menu, desk details, See / Chase / Tell screens and the cash calculator. */
const get = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;

const menuButton = get<HTMLButtonElement>('menu-button');
const nav = get('main-nav');
const setMenu = (open: boolean) => {
  nav.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', String(open));
};
menuButton.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', (event) => {
  if ((event.target as HTMLElement).closest('a')) setMenu(false);
});

const press = (buttons: NodeListOf<HTMLButtonElement>, active: HTMLButtonElement) =>
  buttons.forEach((button) => button.setAttribute('aria-pressed', String(button === active)));

const desks = document.querySelectorAll<HTMLButtonElement>('.desk');
export function selectDesk(button: HTMLButtonElement) {
  press(desks, button);
  get('desk-stuck').textContent = button.dataset.stuck ?? '';
  get('desk-help').textContent = button.dataset.help ?? '';
}

const tabs = document.querySelectorAll<HTMLButtonElement>('.tab');
const panels = document.querySelectorAll<HTMLElement>('[data-panel]');
tabs.forEach((tab, i) =>
  tab.addEventListener('click', () => {
    press(tabs, tab);
    get('screen-title').textContent = tab.dataset.title ?? '';
    panels.forEach((panel, k) => {
      panel.hidden = k !== i;
    });
  }),
);

const approve = get<HTMLButtonElement>('approve');
approve.addEventListener('click', () => {
  approve.textContent = 'Approved';
  approve.disabled = true;
  get('draft-note').textContent = 'Drafted by the helper. Approved by you.';
});

const sales = get<HTMLInputElement>('sales');
const days = get<HTMLInputElement>('days');
const dayCells = document.querySelectorAll('.day');
function calculate() {
  const cash = (sales.valueAsNumber * days.valueAsNumber) / 365;
  get('sales-out').textContent = sales.valueAsNumber.toLocaleString('en-IN');
  get('days-out').textContent = days.value;
  get('cash-out').textContent = cash < 10 ? cash.toFixed(1) : String(Math.round(cash));
  dayCells.forEach((cell, i) => cell.classList.toggle('on', i < days.valueAsNumber));
}
sales.addEventListener('input', calculate);
days.addEventListener('input', calculate);
calculate();
