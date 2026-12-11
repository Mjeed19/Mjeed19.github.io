// Pieces shared by several sections.
import { esc, roll } from '../helpers.mjs';
import { icons } from '../icons.mjs';

// "Details" button that opens a panel.
export const more = (t, id, name) => `<button class="arrow more" type="button" data-open="${id}" aria-haspopup="dialog" aria-label="${t.details}: ${esc(name)}">${roll(t.details)}${icons.plus}</button>`;

// A box with provider and date on top, name, and an optional note (degrees and certificates).
export const box = (i) => `<li class="item box rv"><div class="bt"><span>${esc(i.org)}</span><time>${esc(i.date)}</time></div><b>${esc(i.name)}</b>${i.note ? `<small>${esc(i.note)}</small>` : ''}</li>`;

// Items grouped by their "group" field, keeping the order they were written in.
export const groups = (list) => {
  const g = [];
  (list || []).forEach((x) => {
    const k = x.group || '';
    let e = g.find((y) => y.name === k);
    if (!e) g.push(e = { name: k, items: [] });
    e.items.push(x);
  });
  return g;
};
