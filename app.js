import { CATEGORIES, categoryOf, convert, format, parseQuery, table } from './src/units.js';
const $ = (id) => document.getElementById(id);
let cat = 'length';
function fillUnits(from, to) {
  const u = Object.keys(CATEGORIES[cat].units), opts = u.map((x) => `<option>${x}</option>`).join('');
  $('from').innerHTML = opts; $('to').innerHTML = opts; $('from').value = from ?? u[0]; $('to').value = to ?? u[Math.min(3, u.length - 1)];
}
function draw() {
  $('cats').innerHTML = Object.keys(CATEGORIES).map((c) => `<button class="${c === cat ? 'on' : ''}" data-c="${c}">${c}</button>`).join('');
  try {
    const v = parseFloat($('val').value), f = $('from').value, t = $('to').value;
    $('res').textContent = Number.isNaN(v) ? '' : format(convert(v, f, t)); $('err').textContent = '';
    $('grid').innerHTML = Number.isNaN(v) ? '' : table(v, f).map((r) => `<div class="cell" data-u="${r.unit}"><small>${r.unit}</small><b>${format(r.value)}</b></div>`).join('');
  } catch (e) { $('err').textContent = e.message; }
}
$('cats').onclick = (e) => { const b = e.target.closest('button'); if (b) { cat = b.dataset.c; fillUnits(); draw(); } };
['val', 'from', 'to'].forEach((id) => ($(id).oninput = draw));
$('swap').onclick = () => { const f = $('from').value; $('from').value = $('to').value; $('to').value = f; draw(); };
$('grid').onclick = (e) => { const c = e.target.closest('.cell'); if (c) { $('to').value = c.dataset.u; draw(); } };
$('q').oninput = () => { try { const { value, from, to } = parseQuery($('q').value); cat = categoryOf(from); fillUnits(from, to); $('val').value = value; draw(); } catch (e) { $('err').textContent = $('q').value ? e.message : ''; } };
$('theme').onclick = () => { const d = document.documentElement; d.dataset.theme = d.dataset.theme === 'dark' ? '' : 'dark'; };
fillUnits('km', 'mi'); draw(); window.__ready = true;
