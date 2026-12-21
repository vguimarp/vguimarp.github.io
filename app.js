import { toolBySlug } from './data/tools.js';
import { calculate } from './lib/calculations.js';

const $ = id => document.getElementById(id);
const normalize = value => value.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

function homeSearch() {
  const search = $('search'), cards = $('cards'), empty = $('empty-search');
  if (!search || !cards) return;
  const filters = $('filters'), buttons = [...filters.querySelectorAll('button')];
  const entries = [...cards.children].map(el => [el, normalize(el.dataset.search)]);
  let active = buttons[0];
  const apply = () => {
    const words = normalize(search.value).split(/[^a-z0-9]+/).filter(Boolean);
    let count = 0;
    for (const [el, keywords] of entries) {
      el.hidden = (active !== buttons[0] && active.textContent !== el.dataset.group)
        || !words.every(word => keywords.includes(word));
      if (!el.hidden) count++;
    }
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button === active)));
    empty.hidden = count > 0;
    $('count').textContent = count === 1 ? '1 calculadora' : count + ' calculadoras';
  };
  buttons.forEach(button => button.addEventListener('click', () => { active = button; apply(); }));
  $('clear-all').addEventListener('click', () => {
    active = buttons[0]; search.value = ''; apply(); search.focus();
  });
  search.addEventListener('input', apply);
  search.addEventListener('keydown', event => {
    if (event.key === 'Enter' && !event.isComposing) {
      const matches = cards.querySelectorAll('a:not([hidden])');
      if (matches.length === 1) matches[0].click();
    }
  });
  filters.hidden = search.parentElement.hidden = false;
  apply();
}

function quickSalary() {
  const form = $('quick');
  if (!form) return;
  const field = $('gross'), result = $('estimate');
  form.hidden = false;
  field.addEventListener('input', () => { result.textContent = ''; field.removeAttribute('aria-invalid'); });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const raw = field.value.trim().replace(/^R\$\s*/i, '');
    const br = /^(?:\d{1,3}(?:\.\d{3})+|\d+)(?:,\d{1,2})?$/.test(raw);
    const salario = br ? Number(raw.replaceAll('.', '').replace(',', '.'))
      : /^\d+\.\d{1,2}$/.test(raw) ? Number(raw) : NaN;
    if (!(salario > 0 && Number.isSafeInteger(Math.round(salario * 100)))) {
      field.setAttribute('aria-invalid', 'true');
      result.textContent = 'Informe um salário maior que zero, como 3.000,00.';
      field.focus(); return;
    }
    try {
      const lines = calculate('salario-liquido', {salario}).split('\n');
      const net = lines.find(line => line.startsWith('Salário líquido: '));
      if (!net) throw new Error();
      result.textContent = [net.replace('Salário líquido:', 'Líquido estimado:'),
        lines.filter(line => /^(INSS|IRRF):/.test(line)).join(' · '),
        lines.find(line => line.startsWith('Observação:'))].filter(Boolean).join('\n');
    } catch { result.textContent = 'Não foi possível simular. Use a calculadora completa abaixo.'; }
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

function shareBox(result, tool, calculation) {
  const wrap = document.createElement('div'); wrap.className = 'share';
  const url = location.origin + location.pathname;
  const msg = `Fiz a conta no ${tool.name} (grátis, sem cadastro): ${url}`;
  const wa = document.createElement('a'); wa.className = 'share-wa'; wa.target = '_blank'; wa.rel = 'noopener';
  wa.href = `https://wa.me/?text=${encodeURIComponent(msg)}`; wa.textContent = 'Enviar link pelo WhatsApp';
  const copy = document.createElement('button'); copy.type = 'button'; copy.className = 'share-copy'; copy.textContent = 'Copiar resultado';
  copy.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(`${tool.name}\n${calculation}\n${url}`); copy.textContent = 'Copiado!'; } catch { copy.textContent = 'Não foi possível copiar'; }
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
  form.addEventListener('input', () => { $('result').hidden = true; $('result').replaceChildren(); });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const result = $('result');
    try {
      const values = Object.fromEntries([...new FormData(form)].map(([k, v]) => [k, typeof v === 'string' ? v.replace(/\s/g, '').replace(/^(\d{1,3}(\.\d{3})+)(,\d+)?$/, m => m.replace(/\./g, '')).replace(',', '.') : v]));
      for (const f of tool.fields) if (f.type !== 'number') values[f.id] = new FormData(form).get(f.id);
      const calculation = calculate(tool.slug, values);
      renderResult(result, calculation);
      if (tool.category === 'Trabalhista') shareBox(result, tool, calculation);
      result.className = 'result success';
    } catch (error) {
      result.textContent = error instanceof Error ? error.message : 'Não foi possível concluir.';
      result.className = 'result error';
    }
    result.hidden = false; result.focus();

  });
}

homeSearch();
quickSalary();
renderTool();
const year = $('year');
if (year) year.textContent = String(new Date().getFullYear());
