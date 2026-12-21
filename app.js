import { toolBySlug } from './data/tools.js';
import { calculate } from './lib/calculations.js';

const $ = id => document.getElementById(id);
const normalize = value => value.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

function homeSearch() {
  const search = $('search'), cards = $('cards'), empty = $('empty-search');
  if (!search || !cards) return;
  search.addEventListener('input', () => {
    const q = normalize(search.value.trim());
    let visible = 0;
    for (const item of cards.children) { const ok = item.dataset.search.includes(q); item.hidden = !ok; if (ok) visible += 1; }
    empty.hidden = visible > 0;
  });
}

function inputFor(field) {
  let input;
  if (field.type === 'select') {
    input = document.createElement('select');
    for (const [value, label] of field.options) input.add(new Option(label, value));
  } else if (field.type === 'textarea') {
    input = document.createElement('textarea'); input.rows = 6; input.placeholder = field.placeholder || '';
  } else {
    input = document.createElement('input');
    // Campo de texto com teclado numérico: aceita "2.500,00", "2500,50" ou "2500.50".
    if (field.type === 'number') { input.type = 'text'; input.inputMode = 'decimal'; input.autocomplete = 'off'; input.placeholder = /\(R\$\)/.test(field.label) ? 'Ex.: 2.500,00' : ''; }
    else input.type = field.type;
  }
  input.id = `field-${field.id}`; input.name = field.id; input.required = !field.optional;
  return input;
}

function renderResult(box, text) {
  box.replaceChildren();
  const lines = text.split('\n');
  const rows = lines.filter(line => /^[^:]{2,90}: /.test(line));
  if (rows.length < 2) { box.textContent = text; return; }
  const table = document.createElement('table');
  for (const line of lines) {
    const tr = table.insertRow();
    if (line.startsWith('§ ')) { const th = tr.insertCell(); th.colSpan = 2; th.textContent = line.slice(2); tr.className = 'head'; continue; }
    const i = line.indexOf(': ');
    if (i < 0) { const td = tr.insertCell(); td.colSpan = 2; td.textContent = line; continue; }
    const k = line.slice(0, i).trim(), v = line.slice(i + 2);
    tr.insertCell().textContent = k; tr.insertCell().textContent = v;
    if (/^(Total|13º líquido|Salário líquido|Valor de cada parcela|Adicional|Dias de aviso)/i.test(k)) tr.className = 'strong';
    if (v.trim().startsWith('-')) tr.className = 'minus';
  }
  box.append(table);
}

function shareBox(result, tool) {
  const wrap = document.createElement('div'); wrap.className = 'share';
  const url = location.origin + location.pathname;
  const msg = `Fiz a conta no ${tool.name} (grátis, sem cadastro): ${url}`;
  const wa = document.createElement('a'); wa.className = 'share-wa'; wa.target = '_blank'; wa.rel = 'noopener';
  wa.href = `https://wa.me/?text=${encodeURIComponent(msg)}`; wa.textContent = 'Enviar no WhatsApp';
  const copy = document.createElement('button'); copy.type = 'button'; copy.className = 'share-copy'; copy.textContent = 'Copiar resultado';
  copy.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(`${tool.name}\n${result.innerText}\n${url}`); copy.textContent = 'Copiado!'; } catch { copy.textContent = 'Não foi possível copiar'; }
  });
  const print = document.createElement('button'); print.type = 'button'; print.className = 'share-copy'; print.textContent = 'Imprimir / PDF';
  print.addEventListener('click', () => window.print());
  wrap.append(wa, copy, print); result.append(wrap);
}

function renderTool() {
  const root = $('tool-root');
  if (!root) return;
  const tool = toolBySlug(root.dataset.tool);
  if (!tool) return;
  const form = $('tool-form');
  const fields = document.createElement('div'); fields.className = 'fields';
  for (const field of tool.fields) {
    const label = document.createElement('label');
    if (field.type === 'textarea') label.className = 'full';
    const t = document.createElement('span');
    t.textContent = `${field.label}${field.optional ? ' (opcional)' : ''}`;
    const input = inputFor(field);
    label.append(t, input);
    if (field.hint) { const h = document.createElement('small'); h.className = 'hint'; h.id = `hint-${field.id}`; h.textContent = field.hint; input.setAttribute('aria-describedby', h.id); label.append(h); }
    fields.append(label);
  }
  const button = document.createElement('button');
  button.className = 'primary'; button.type = 'submit';
  button.textContent = tool.category === 'Trabalhista' ? 'Calcular agora' : tool.slug === 'uuid' ? 'Gerar UUID' : 'Calcular / converter';
  form.append(fields, button);
  form.addEventListener('submit', event => {
    event.preventDefault();
    const result = $('result');
    try {
      const values = Object.fromEntries([...new FormData(form)].map(([k, v]) => [k, typeof v === 'string' ? v.replace(/\s/g, '').replace(/^(\d{1,3}(\.\d{3})+)(,\d+)?$/, m => m.replace(/\./g, '')).replace(',', '.') : v]));
      for (const f of tool.fields) if (f.type !== 'number') values[f.id] = new FormData(form).get(f.id);
      renderResult(result, calculate(tool.slug, values));
      result.className = 'result success';
    } catch (error) {
      result.textContent = error instanceof Error ? error.message : 'Não foi possível concluir.';
      result.className = 'result error';
    }
    result.hidden = false; result.focus();
    if (result.className === 'result success' && tool.category === 'Trabalhista') shareBox(result, tool);
  });
}

homeSearch();
renderTool();
const year = $('year');
if (year) year.textContent = String(new Date().getFullYear());
