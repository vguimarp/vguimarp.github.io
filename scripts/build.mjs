import { cp, mkdir, rm, writeFile, readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { tools, cltTools, extraTools, toolPath, ANO } from '../data/tools.js';
import { minimoVigente, money, TABELA_INSS_ANO } from '../lib/calculations.js';
import { conteudo } from '../data/conteudo.js';
import { artigos } from '../data/artigos.js';
import { oferta } from '../data/oferta.js';

const CHECKOUT = process.env.OFERTA_CHECKOUT || oferta.checkout;

const dist = new URL('../dist/', import.meta.url);
const origin = process.env.SITE_URL || 'https://meusdireitosclt.com.br';
const SITE = 'Meus Direitos CLT';
// Data da última revisão do conteúdo e das regras das calculadoras (mude ao revisar).
const CALC_REVISAO = '2026-12-24';
const dataBR = iso => iso.split('-').reverse().join('/');
const REGRAS = `INSS: tabela ${TABELA_INSS_ANO} · IR: Lei 15.270/2025 (isenção até R$ 5 mil) · salário mínimo ${money(minimoVigente())}`;
const LEIS = {
  clt: ['CLT (Decreto-Lei 5.452/1943)', 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452.htm'],
  cf: ['Constituição Federal, art. 7º', 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm'],
  fgts: ['Lei 8.036/1990 (FGTS)', 'https://www.planalto.gov.br/ccivil_03/leis/l8036consol.htm'],
  aviso: ['Lei 12.506/2011 (aviso prévio proporcional)', 'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2011/lei/l12506.htm'],
  seguro: ['Lei 7.998/1990 (seguro-desemprego e abono)', 'https://www.planalto.gov.br/ccivil_03/leis/l7998.htm'],
  decimo: ['Lei 4.090/1962 (13º salário)', 'https://www.planalto.gov.br/ccivil_03/leis/l4090.htm'],
  dsr: ['Lei 605/1949 (repouso semanal e feriados)', 'https://www.planalto.gov.br/ccivil_03/leis/l0605.htm'],
  dom: ['Lei Complementar 150/2015 (emprego doméstico)', 'https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp150.htm'],
  ir: ['Lei 15.270/2025 (isenção do IR até R$ 5 mil)', 'https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/l15270.htm'],
  ir9250: ['Lei 9.250/1995 (deduções do IR)', 'https://www.planalto.gov.br/ccivil_03/leis/l9250.htm']
};
const FONTES_CALC = { rescisao: ['clt', 'fgts', 'aviso', 'decimo'], ferias: ['clt', 'cf'], 'decimo-terceiro': ['decimo', 'clt'], 'salario-liquido': ['clt'], inss: ['cf'], irrf: ['ir', 'ir9250'], 'rescisao-domestica': ['dom', 'aviso', 'decimo'], 'salario-bruto': ['clt'], 'valor-dia-hora': ['clt', 'cf'], 'horas-extras': ['clt', 'cf', 'dsr'], fgts: ['fgts'], 'seguro-desemprego': ['seguro'], 'aviso-previo': ['aviso', 'clt'], insalubridade: ['clt'], periculosidade: ['clt'], 'adicional-noturno': ['clt'] };
const fontesHtml = keys => `<p class="fontes"><strong>Fontes oficiais:</strong> ${keys.map(k => `<a href="${LEIS[k][1]}" rel="noopener" target="_blank">${LEIS[k][0]}</a>`).join(' · ')}.</p>`;
const OG = '/og.png';
const slugify = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
// Sumário automático e âncoras nos H2 dos artigos.
const comSumario = html => {
  const hs = [...html.matchAll(/<h2>(.*?)<\/h2>/g)].map(m => m[1]);
  const out = html.replace(/<h2>(.*?)<\/h2>/g, (_, t) => `<h2 id="${slugify(t.replace(/<[^>]+>/g, ''))}">${t}</h2>`);
  return hs.length >= 3 ? `<nav class="toc" aria-label="Neste artigo"><strong>Neste artigo</strong>${hs.map(t => `<a href="#${slugify(t.replace(/<[^>]+>/g, ''))}">${t.replace(/<[^>]+>/g, '')}</a>`).join('')}</nav>${out}` : out;
};
const relacionados = a => {
  const palavras = new Set(a.slug.split('-').filter(w => w.length > 3));
  return artigos.filter(x => x.slug !== a.slug).map(x => ({ x, n: (x.calculadora && x.calculadora === a.calculadora ? 3 : 0) + x.slug.split('-').filter(w => palavras.has(w)).length })).sort((p, q) => q.n - p.n || (q.x.data > p.x.data ? 1 : -1)).slice(0, 6).map(({ x }) => x);
};
const lastmod = {};
await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });
const assetFiles = ['app.js', 'style.css', 'data/tools.js', 'lib/calculations.js'];
const V = createHash('sha1').update((await Promise.all(assetFiles.map(f => readFile(new URL(`../${f}`, import.meta.url))))).join('')).digest('hex').slice(0, 8);
await cp(new URL('../style.css', import.meta.url), new URL('style.css', dist));
await writeFile(new URL('app.js', dist), (await readFile(new URL('../app.js', import.meta.url), 'utf8')).replace("'./data/tools.js'", `'./data/tools.js?v=${V}'`).replace("'./lib/calculations.js'", `'./lib/calculations.js?v=${V}'`));
await mkdir(new URL('data/', dist)); await mkdir(new URL('lib/', dist));
await cp(new URL('../data/tools.js', import.meta.url), new URL('data/tools.js', dist));
await cp(new URL('../lib/calculations.js', import.meta.url), new URL('lib/calculations.js', dist));

const esc = v => String(v).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const ld = obj => `<script type="application/ld+json">${JSON.stringify(obj).replaceAll('<', '\\u003c')}</script>`;
const faqLd = faq => faq?.length ? ld({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }) : '';
const crumbsLd = items => ld({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: origin + path })) });
const faqHtml = faq => faq?.length ? `<section class="faq"><h2>Perguntas frequentes</h2>${faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</section>` : '';
const artigoBy = slug => artigos.find(a => a.slug === slug);
const toolBy = slug => tools.find(t => t.slug === slug);

const nav = `<nav aria-label="Principal"><a href="/#calculadoras">Calculadoras</a><a href="/artigos/">Artigos</a><a href="/tabelas/">Tabelas</a><a href="/sobre/">Sobre</a></nav>`;
const shell = ({ title, description, path, body, schema = '', type = 'website', robots = '' }) => `<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#0b5d3b"><title>${esc(title)}</title><meta name="description" content="${esc(description)}">${robots ? `<meta name="robots" content="${robots}">` : `<link rel="canonical" href="${origin}${path}">`}<meta property="og:type" content="${type}"><meta property="og:site_name" content="${SITE}"><meta property="og:locale" content="pt_BR"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${origin}${path}"><meta property="og:image" content="${origin}${OG}"><meta name="twitter:card" content="summary_large_image"><link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' rx='22' fill='%230b5d3b'/%3E%3Ctext x='50' y='68' font-size='54' text-anchor='middle' fill='white' font-family='Arial' font-weight='700'%3E%E2%9A%96%3C/text%3E%3C/svg%3E"><link rel="stylesheet" href="/style.css?v=${V}"><meta name="google-adsense-account" content="ca-pub-1894514264250391"><script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1894514264250391" crossorigin="anonymous"></script>${schema}</head><body><a class="skip" href="#conteudo">Pular para o conteúdo</a><header class="site-header"><div class="wrap top"><a class="brand" href="/"><span class="logo" aria-hidden="true">⚖</span><span>Meus Direitos <span class="accent">CLT</span></span></a>${nav}</div></header>${body}<footer class="site-footer"><div class="wrap foot-grid"><div><strong>${SITE}</strong><p>Calculadoras trabalhistas gratuitas, atualizadas com as tabelas oficiais vigentes e as regras da CLT. Os resultados são estimativas e não substituem a orientação de um advogado, contador ou do sindicato da sua categoria.</p></div><div><strong>Calculadoras</strong>${cltTools.slice(0, 6).map(t => `<a href="${toolPath(t)}">${t.short}</a>`).join('')}</div><div><strong>Institucional</strong><a href="/sobre/">Sobre</a><a href="/artigos/">Artigos</a><a href="/privacidade/">Privacidade</a><a href="/termos/">Termos de uso</a><a href="/contato/">Contato</a></div></div><div class="wrap copy">© <span id="year">2026</span> ${SITE}</div></footer><script type="module" src="/app.js?v=${V}"></script></body></html>`;

const groups = {
  'Saída do emprego': {
    rescisao: ['Veja as verbas, os descontos e a multa do FGTS.', 'acerto demissão desligamento justa causa pedido de demissao'],
    'rescisao-domestica': ['Confira as verbas do emprego doméstico.', 'diarista cuidadora babá empregada esocial acerto demissao domestico'],
    'aviso-previo': ['Calcule os dias de aviso e a data de saída.', 'demissão projeção indenizado'],
    fgts: ['Estime o saldo e a multa sobre os depósitos.', 'fundo de garantia demissão 40%'],
    'seguro-desemprego': ['Estime o valor e o número de parcelas.', 'desempregado demissão benefício']
  },
  'Salário e descontos': {
    'salario-liquido': ['Veja quanto sobra depois dos descontos.', 'holerite contracheque quanto vou receber imposto de renda irrf'],
    'salario-bruto': ['Parta do líquido desejado para encontrar o bruto.', 'inverso reverso holerite'],
    inss: ['Confira o desconto por faixa de contribuição.', 'previdência holerite desconto salário'],
    irrf: ['Veja o IR retido, a isenção até R$ 5 mil e a redução.', 'imposto de renda irrf leão retido na fonte isenção 5 mil dependentes pensão']
  },
  'Férias e 13º': {
    ferias: ['Inclua o terço de férias e os dias vendidos.', 'vender abono pecuniário descanso'],
    'decimo-terceiro': ['Confira as duas parcelas e os descontos.', 'décimo terceiro 13 13º natal gratificação']
  },
  'Horas e adicionais': {
    'horas-extras': ['Estime as horas a 50% ou 100% e o reflexo no descanso.', 'hora extra he dsr'],
    'valor-dia-hora': ['Converta o salário mensal em valor por dia ou hora.', 'diária jornada divisor'],
    'adicional-noturno': ['Calcule o adicional pelas horas à noite.', 'noturna madrugada noite'],
    insalubridade: ['Compare os graus mínimo, médio e máximo.', 'insalubre adicional risco'],
    periculosidade: ['Estime o adicional a partir do salário-base.', 'perigoso risco adicional']
  }
};
const topics = new Map(Object.entries(groups).flatMap(([group, entries]) =>
  Object.entries(entries).map(([slug, [summary, aliases]]) => [slug, {group, summary, aliases}])));
const paths = {
  rescisao:'M5 3h10l4 4v14H5z M14 3v5h5 M9 12h6 M9 16h4',
  'rescisao-domestica':'M2 11l10-8 10 8 M5 9v12h14V9 M10 21v-7h4v7',
  ferias:'M3 12a9 9 0 0 1 18 0H3 M12 3c-5 5-5 9-5 9m5-9c5 5 5 9 5 9 M12 12v7a2 2 0 0 1-4 0 M12 1v2',
  'decimo-terceiro':'M3 9h18v4H3z M5 13v8h14v-8 M12 9v12 M12 9C3 9 5 1 9 4q2 1 3 5c9 0 7-8 3-5q-2 1-3 5',
  'salario-liquido':'M20 8H5a2 2 0 0 1 0-4h13v4 M3 6v12a2 2 0 0 0 2 2h15V8 M21 12h-5a2 2 0 0 0 0 4h5z',
  'salario-bruto':'M3 19h18 M5 15l5-5 4 4 6-8 M14 6h6v6',
  inss:'M12 2l8 3v6q0 7-8 11-8-4-8-11V5z M8 11l3 3 5-5',
  irrf:'M6 3h12v18l-3-2-3 2-3-2-3 2z M9 8h6 M9 12h6 M9 16h3',
  'horas-extras':'M21 12a9 9 0 1 1-9-9 M12 7v5l3 2 M19 2v6 M16 5h6',
  'valor-dia-hora':'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0 M12 6v6l4 2',
  'aviso-previo':'M4 5h16v16H4z M8 3v4 M16 3v4 M4 10h16 M9 15l2 2 4-4',
  fgts:'M3 8l9-5 9 5H3 M6 11v6 M12 11v6 M18 11v6 M3 20h18',
  'seguro-desemprego':'M3 7h18v13H3z M8 7V4h8v3 M3 12q9 4 18 0 M12 13v3',
  'adicional-noturno':'M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12z M18 3v6 M15 6h6',
  insalubridade:'M12 3L2 21h20z M12 10v4 M12 17v.5',
  periculosidade:'M14 2L4 14h7l-1 8 10-12h-7z',
  arrow:'M4 12h16 M14 6l6 6-6 6',
  search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0 M15 15l6 6',
  calculator:'M5 2h14v20H5z M8 6h8v3H8z M9 13h.5 M14 13h.5 M9 17h.5 M14 17h.5'
};
const glyph = name => `<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name] || paths.calculator}"/></svg>`;
const card = t => {
  const info = topics.get(t.slug);
  const words = [t.name,t.short,info?.aliases,info?.summary].join(' ');
  return `<a class="tool-card" href="${toolPath(t)}" data-group="${esc(info?.group || '')}" data-search="${esc(words)}"><span class="tool-icon" aria-hidden="true">${info ? glyph(t.slug) : t.icon}</span><span><strong>${esc(t.short || t.name)}</strong><small>${esc(info?.summary || t.summary)}</small></span>${info ? glyph('arrow') : ''}</a>`;
};
const urls = [];
const page = async (path, html, mod = CALC_REVISAO, indexar = true) => { lastmod[path] = mod; const dir = new URL(`.${path}`, dist); await mkdir(dir, { recursive: true }); await writeFile(new URL('index.html', dir), html); if (indexar) urls.push(path); };

// Home
await page('/', shell({
  title: `Calculadoras trabalhistas grátis ${ANO} | Meus Direitos CLT`,
  description: `Simule rescisão, salário líquido, férias, 13º e FGTS. Veja os descontos e a memória de cálculo nas calculadoras trabalhistas gratuitas, sem cadastro.`,
  path: '/',
  schema: ld({ '@context': 'https://schema.org', '@type': 'WebSite', name: SITE, url: origin + '/', inLanguage: 'pt-BR' }) + ld({ '@context': 'https://schema.org', '@type': 'Organization', name: SITE, url: origin + '/', logo: origin + OG }),
  body: `<main id="conteudo" class="home">
<section class="intro"><div class="wrap intro-grid">
<div><h1>Calculadoras <span>trabalhistas</span></h1>
<p>Estime sua rescisão, confira as férias ou veja quanto vai cair na conta. Grátis e sem cadastro.</p>
<div class="start"><a class="cta" href="/calculadora-rescisao/">Calcular rescisão ${glyph('arrow')}</a><a href="/calculadora-rescisao-empregada-domestica/">Rescisão de doméstica</a></div></div>
<div class="preview"><h2>${glyph('salario-liquido')} Salário líquido</h2>
<form id="quick" hidden><label for="gross">Salário bruto mensal</label>
<div class="quick-row"><div><span>R$</span><input id="gross" required inputmode="decimal" autocomplete="off" placeholder="3.000,00" maxlength="18"></div><button>Calcular</button></div>
<output id="estimate" for="gross" aria-live="polite"></output>
<small>INSS ${TABELA_INSS_ANO} e IRRF, sem dependentes ou outros descontos. Cálculo no seu aparelho.</small></form>
<a href="/calculadora-salario-liquido/">Incluir dependentes e outros descontos →</a></div>
</div></section>
<section id="calculadoras" class="wrap section">
<div class="section-head"><h2>O que você quer calcular?</h2>
<div class="finder" hidden><label for="search">${glyph('search')} Buscar calculadora</label><input id="search" class="search" type="search" placeholder="Ex. férias, acerto, FGTS" autocomplete="off" aria-controls="cards"></div></div>
<div id="filters" hidden><div role="group" aria-label="Filtrar por assunto">${['Todas', ...Object.keys(groups)].map((g,i)=>`<button type="button" aria-pressed="${!i}">${esc(g)}</button>`).join('')}</div><span id="count" role="status"></span></div>
<div id="cards" class="cards">${cltTools.map(card).join('')}</div>
<div id="empty-search" class="empty" hidden><p>Nenhuma calculadora encontrada. Tente outro termo ou assunto.</p><button type="button" id="clear-all">Limpar busca e filtros</button></div></section>
<section class="wrap section guides"><div class="section-head"><h2>Guias trabalhistas</h2><div><a href="/tabelas/">Tabelas e prazos</a><a href="/artigos/">Todos os artigos →</a></div></div><div class="posts">${[...artigos].sort((p,q)=>q.data.localeCompare(p.data)).slice(0,6).map(a => `<a class="post" href="/artigos/${a.slug}/"><time datetime="${a.data}">${dataBR(a.data)}</time><strong>${esc(a.titulo)}</strong></a>`).join('')}</div></section>
<section class="wrap section"><details class="extras"><summary>Outras ferramentas gratuitas</summary><div class="cards small">${extraTools.map(card).join('')}</div></details></section></main>`
}));

// Calculadoras
for (const t of tools) {
  const path = toolPath(t);
  const c = conteudo[t.slug];
  const isClt = t.category === 'Trabalhista';
  const related = (isClt ? cltTools : extraTools.filter(x => x.category === t.category)).filter(x => x.slug !== t.slug)
    .sort((a,b) => Number(topics.get(b.slug)?.group === topics.get(t.slug)?.group) - Number(topics.get(a.slug)?.group === topics.get(t.slug)?.group)).slice(0, 6);
  const relArt = (c?.artigos || []).map(artigoBy).filter(Boolean);
  const crumbs = [['Início', '/'], [isClt ? 'Calculadoras trabalhistas' : 'Ferramentas', isClt ? '/#calculadoras' : '/#'], [t.short || t.name, path]];
  const body = `<main id="conteudo" class="wrap page"><nav class="breadcrumbs" aria-label="Trilha"><a href="/">Início</a> › <a href="${crumbs[1][1]}">${crumbs[1][0]}</a> › ${esc(t.short || t.name)}</nav><div class="layout"><div class="main-col"><header class="page-head"><span class="tool-icon big" aria-hidden="true">${isClt ? glyph(t.slug) : t.icon}</span><div><h1>${esc(t.name)}</h1><p class="lead">${esc(c?.intro || t.summary)}</p>${isClt ? `<p class="updated">Revisado em ${dataBR(CALC_REVISAO)} · ${REGRAS}</p>` : ''}</div></header><section id="tool-root" class="panel" data-tool="${t.slug}"><form id="tool-form" novalidate></form><noscript>Ative o JavaScript para calcular. <a href="/tabelas/">Consultar tabelas e prazos</a></noscript><div id="result" class="result" tabindex="-1" aria-live="polite" hidden></div><p class="note">${esc(t.example)}</p></section>${CHECKOUT && t.slug === 'rescisao' ? `<aside class="panel"><h2>Já recebeu o termo de rescisão?</h2><p>Compare cada valor com o que a lei prevê e use modelos de carta prontos para cobrar a diferença.</p><a class="cta" href="${oferta.path}">Ver o ${oferta.nome} (R$ ${oferta.preco})</a></aside>` : ''}<div class="ad-slot" aria-hidden="true"></div>${c ? `<article class="prose">${c.secoes.map(s => `<h2>${esc(s.h)}</h2>${s.html}`).join('')}${FONTES_CALC[t.slug] ? fontesHtml(FONTES_CALC[t.slug]) : ''}</article>${faqHtml(c.faq)}` : ''}</div><aside class="side">${relArt.length ? `<div class="side-card"><h2>Leia também</h2>${relArt.map(a => `<a href="/artigos/${a.slug}/">${esc(a.titulo)}</a>`).join('')}</div>` : ''}<div class="side-card"><h2>${isClt ? 'Outras calculadoras' : 'Relacionadas'}</h2>${related.map(x => `<a href="${toolPath(x)}">${esc(x.short || x.name)}</a>`).join('')}</div><div class="side-card warn"><h2>Atenção</h2><p>O resultado é uma estimativa. Convenções coletivas, médias de variáveis e faltas podem alterar os valores. Confira o seu holerite e o TRCT.</p></div></aside></div></main>`;
  const schema = ld({ '@context': 'https://schema.org', '@type': 'WebApplication', name: t.name, description: t.summary, applicationCategory: 'FinanceApplication', operatingSystem: 'Web', inLanguage: 'pt-BR', offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' }, url: origin + path }) + crumbsLd(crumbs) + faqLd(c?.faq);
  // Ferramentas fora do tema trabalhista: continuam no ar, mas fora do Google (noindex) para manter o foco do site.
  await page(path, shell({ title: `${t.title || t.name + ' grátis'} | ${SITE}`, description: t.summary, path, schema, body, robots: isClt ? '' : 'noindex, follow' }), isClt ? CALC_REVISAO : '2026-10-10', isClt);
}

// Artigos
await page('/artigos/', shell({ title: `Guias de direitos trabalhistas e tabelas ${ANO} | ${SITE}`, description: 'Guias sobre rescisão, demissão, seguro-desemprego, INSS, Imposto de Renda, insalubridade e periculosidade, com as regras vigentes.', path: '/artigos/', body: `<main id="conteudo" class="wrap page"><h1>Guias e tabelas ${ANO}</h1><p class="lead">Explicações diretas sobre os seus direitos, com base na CLT e nas normas em vigor.</p><div class="posts">${[...artigos].sort((p, q) => q.data.localeCompare(p.data)).map(a => `<a class="post" href="/artigos/${a.slug}/"><time datetime="${a.data}">${dataBR(a.data)}</time><strong>${esc(a.titulo)}</strong><small>${esc(a.descricao)}</small></a>`).join('')}</div></main>` }), artigos.map(a => a.data).sort().at(-1));
for (const a of artigos) {
  const path = `/artigos/${a.slug}/`;
  const calc = toolBy(a.calculadora);
  const outros = relacionados(a);
  const body = `<main id="conteudo" class="wrap page"><nav class="breadcrumbs" aria-label="Trilha"><a href="/">Início</a> › <a href="/artigos/">Artigos</a> › <span>${esc(a.titulo.split(':')[0])}</span></nav><div class="layout"><article class="main-col prose article"><h1>${esc(a.titulo)}</h1><p class="updated">Atualizado em ${dataBR(a.data)} · Equipe Meus Direitos CLT · <a href="/sobre/#metodologia">como revisamos</a></p>${calc ? `<a class="calc-cta" href="${toolPath(calc)}"><span>${calc.icon}</span> Faça a conta agora: <strong>${esc(calc.name)}</strong> →</a>` : ''}${comSumario(a.html)}${fontesHtml(a.fontes || ['clt', 'cf'])}<div class="ad-slot" aria-hidden="true"></div>${faqHtml(a.faq)}<h2>Leia também</h2><ul>${outros.slice(0, 4).map(x => `<li><a href="/artigos/${x.slug}/">${esc(x.titulo)}</a></li>`).join('')}</ul><p class="disclaimer">Conteúdo informativo, que não substitui a orientação de um advogado ou contador. Fontes: CLT, Constituição Federal, súmulas do TST e normas do Ministério do Trabalho e da Receita Federal.</p></article><aside class="side"><div class="side-card"><h2>Calculadoras</h2>${cltTools.map(x => `<a href="${toolPath(x)}">${x.icon} ${esc(x.short)}</a>`).join('')}</div><div class="side-card"><h2>Mais guias</h2>${outros.map(x => `<a href="/artigos/${x.slug}/">${esc(x.titulo)}</a>`).join('')}</div></aside></div></main>`;
  const schema = ld({ '@context': 'https://schema.org', '@type': 'Article', headline: a.titulo, description: a.descricao, datePublished: a.data, dateModified: a.data, inLanguage: 'pt-BR', image: origin + OG, mainEntityOfPage: origin + path, author: { '@type': 'Organization', name: SITE }, publisher: { '@type': 'Organization', name: SITE } }) + crumbsLd([['Início', '/'], ['Artigos', '/artigos/'], [a.titulo, path]]) + faqLd(a.faq);
  await page(path, shell({ title: `${a.titulo} | ${SITE}`, description: a.descricao, path, schema, body, type: 'article' }), a.data);
}

// Hub de tabelas e prazos (valores vigentes, com link para o guia de cada um)
{
  const linha = (item, valor, link) => `<tr><td>${item}</td><td>${valor}</td><td>${link ? `<a href="${link}">ver guia</a>` : ''}</td></tr>`;
  const body = `<main id="conteudo" class="wrap page"><nav class="breadcrumbs" aria-label="Trilha"><a href="/">Início</a> › <span>Tabelas e prazos</span></nav><article class="prose narrow article"><h1>Tabelas trabalhistas ${ANO}: valores e prazos em vigor</h1><p class="updated">Revisado em ${dataBR(CALC_REVISAO)} · Equipe Meus Direitos CLT</p><p class="lead">Os números que mais aparecem no holerite e na rescisão, num só lugar, com o guia completo de cada um.</p>
<h2>Salário mínimo e jornada</h2><table><thead><tr><th>Item</th><th>Valor</th><th></th></tr></thead><tbody>${linha('Salário mínimo 2026', 'R$ 1.621,00 (dia R$ 54,04)', '/artigos/salario-minimo-2026/')}${linha('Salário mínimo 2027 (a partir de 01/01/2027)', 'R$ 1.743,00 (dia R$ 58,10)', '/artigos/salario-minimo-2027/')}${linha('Jornada máxima', '42 h semanais desde 16/12/2026; 40 h a partir de 16/12/2027', '/artigos/jornada-42-horas-divisor-210/')}${linha('Divisor da hora', '210 (200 a partir de 16/12/2027)', '/artigos/jornada-42-horas-divisor-210/')}</tbody></table>
<h2>Descontos do salário</h2><table><thead><tr><th>Item</th><th>Valor</th><th></th></tr></thead><tbody>${linha('INSS 2026', '7,5% a 14%, progressivo; teto de contribuição R$ 8.475,55', '/artigos/tabela-inss-2026/')}${linha('Imposto de Renda', 'Isenção até R$ 5.000 por mês; redução parcial até R$ 7.350 (Lei 15.270/2025)', '/artigos/tabela-imposto-de-renda-2026/')}${linha('FGTS', '8% do salário por mês, depositado pela empresa (não é descontado)', '/artigos/multa-40-fgts-como-calcular/')}</tbody></table>
<h2>Benefícios</h2><table><thead><tr><th>Item</th><th>Valor</th><th></th></tr></thead><tbody>${linha('Seguro-desemprego (tabela 2026)', 'R$ 1.621,00 a R$ 2.518,65 por parcela; 3 a 5 parcelas', '/artigos/seguro-desemprego-2026/')}${linha('Abono salarial PIS/Pasep 2027', 'Até 1 salário mínimo; pagamento de 15/02 a 16/08/2027', '/artigos/abono-salarial-pis-pasep-2027/')}${linha('Insalubridade', '10%, 20% ou 40% do salário mínimo', '/artigos/insalubridade-sobre-salario-minimo/')}${linha('Periculosidade', '30% do salário base', '/artigos/insalubridade-e-periculosidade-diferencas/')}</tbody></table>
<h2>Prazos que todo trabalhador deve saber</h2><table><thead><tr><th>Prazo</th><th>Regra</th><th></th></tr></thead><tbody>${linha('Pagamento do salário', 'Até o 5º dia útil do mês seguinte', '/artigos/quinto-dia-util-2027/')}${linha('Pagamento da rescisão', 'Até 10 dias após o fim do contrato', '/artigos/prazo-pagamento-rescisao/')}${linha('Pedido do seguro-desemprego', 'Do 7º ao 120º dia após a demissão', '/artigos/seguro-desemprego-2026/')}${linha('13º salário', '1ª parcela até 30/11; 2ª até 20/12', '/artigos/13-salario-atrasado-nao-pago/')}${linha('Aviso prévio', '30 dias + 3 por ano completo, até 90 dias', '/calculadora-aviso-previo/')}${linha('Feriados nacionais 2027', '10 feriados; Carnaval e Corpus Christi são pontos facultativos', '/artigos/feriados-2027/')}${linha('Ação trabalhista', 'Até 2 anos após a saída, cobrando os últimos 5 anos', '/artigos/direitos-demissao-sem-justa-causa/')}</tbody></table>
<p>As tabelas de INSS e seguro-desemprego de 2027 são publicadas pelo governo em janeiro. Esta página é atualizada assim que saem.</p>${fontesHtml(['clt', 'cf', 'fgts', 'seguro'])}</article></main>`;
  await page('/tabelas/', shell({ title: `Tabelas Trabalhistas ${ANO}: salário mínimo, INSS, IR, seguro-desemprego e prazos | ${SITE}`, description: 'Salário mínimo 2026 e 2027, tabela do INSS, Imposto de Renda, seguro-desemprego, abono PIS, jornada de 42 horas e os prazos da CLT em uma só página.', path: '/tabelas/', body, schema: crumbsLd([['Início', '/'], ['Tabelas e prazos', '/tabelas/']]) }));
}

// Oferta paga (só existe quando há link de pagamento)
if (CHECKOUT) {
  const cta = `<p><a class="cta" href="${esc(CHECKOUT)}" rel="noopener">Comprar por R$ ${oferta.preco}</a></p>`;
  const faq = [
    ['Preciso pagar para calcular a rescisão?', 'Não. A calculadora do site continua gratuita. O kit serve para comparar o cálculo com o termo que a empresa entregou e cobrar por escrito.'],
    ['Como recebo?', 'Os arquivos são liberados pela plataforma de pagamento depois que a compra é aprovada.'],
    ['Em que programa abre?', 'A planilha abre no Excel e no Google Planilhas. As cartas abrem no Word e no Google Docs. O guia é um PDF.'],
    ['E se eu não gostar?', 'Você pode pedir o reembolso em até 7 dias pela própria plataforma de pagamento.'],
    ['O kit substitui um advogado?', 'Não. É um material informativo, com regras gerais da CLT. Ele não garante valores nem analisa o seu caso.']
  ];
  const body = `<main id="conteudo" class="wrap page"><article class="prose narrow article"><h1>Confira se a sua rescisão veio certa</h1><p class="lead">Você digita os valores do termo de rescisão e a planilha mostra, verba por verba, onde há diferença para o que a lei prevê.</p>${cta}<h2>O que vem no kit</h2><ul><li><strong>Planilha de conferência:</strong> calcula saldo, aviso, 13º, férias, INSS, Imposto de Renda e multa do FGTS, e compara com o seu TRCT.</li><li><strong>8 modelos de carta:</strong> rescisão atrasada, correção de valores, documentos, FGTS não depositado, 13º atrasado, dois pedidos de demissão e proposta de acordo.</li><li><strong>Guia em 5 passos:</strong> os erros mais comuns, os prazos e a quem recorrer.</li></ul><h2>Para quem não serve</h2><p>O kit não cobre contrato de experiência encerrado antes do prazo, emprego doméstico, estabilidade nem regras da sua convenção coletiva.</p>${cta}${faqHtml(faq)}</article></main>`;
  await page(oferta.path, shell({ title: `${oferta.nome}: planilha, cartas e guia | ${SITE}`, description: 'Compare o seu termo de rescisão com o que a CLT prevê. Planilha, 8 modelos de carta e guia em 5 passos.', path: oferta.path, body }));
}

// Institucionais
const inst = {
  sobre: ['Sobre o Meus Direitos CLT', `<p>O <strong>Meus Direitos CLT</strong> é um site independente de calculadoras e guias trabalhistas. Ele existe para que qualquer trabalhador consiga conferir, de forma rápida e gratuita, quanto tem direito a receber na rescisão, nas férias, no 13º e em outras situações do contrato de trabalho.</p><p>Os cálculos seguem a Consolidação das Leis do Trabalho (CLT), a Constituição Federal, as súmulas do Tribunal Superior do Trabalho e as tabelas oficiais do INSS, da Receita Federal e do Ministério do Trabalho. O conteúdo é revisado sempre que a legislação ou as tabelas mudam.</p><h2 id="metodologia">Como fazemos e revisamos os cálculos</h2><ul><li><strong>Fontes primárias:</strong> cada regra vem do texto da lei (CLT, Constituição, leis do FGTS, do seguro-desemprego e do 13º), das súmulas do TST e das portarias oficiais do INSS, da Receita Federal e do Ministério do Trabalho. Os links ficam no fim de cada página.</li><li><strong>Testes automáticos:</strong> as fórmulas são conferidas por testes com casos conhecidos (por exemplo, o desconto do INSS sobre o salário mínimo e o valor da hora com o divisor 210) antes de qualquer publicação.</li><li><strong>Atualização:</strong> quando muda uma tabela ou uma lei, atualizamos as calculadoras e os guias e registramos a data de revisão no topo da página.</li><li><strong>Correções:</strong> encontrou um erro? Escreva para o <a href="/contato/">contato</a>. Corrigimos e atualizamos a data de revisão.</li></ul><h2>Limites</h2><p>Os resultados são estimativas pelas regras gerais da lei. Convenções coletivas, faltas, médias de variáveis e decisões judiciais podem mudar os valores. Para casos específicos, procure o sindicato da sua categoria, um advogado trabalhista ou a Defensoria Pública.</p><p>O site é mantido com anúncios do Google AdSense, que não influenciam o conteúdo.</p>`],
  privacidade: ['Política de privacidade', `<p>As calculadoras funcionam no seu navegador: os valores digitados não são enviados nem armazenados por este site.</p><p>Este site poderá exibir anúncios do Google AdSense. O Google e seus parceiros podem usar cookies para exibir anúncios com base nas suas visitas a este e a outros sites. Você pode desativar a publicidade personalizada nas <a href="https://adssettings.google.com">Configurações de anúncios do Google</a>. Saiba mais em <a href="https://policies.google.com/technologies/ads">policies.google.com/technologies/ads</a>.</p><p>Podemos usar estatísticas agregadas de acesso para melhorar o conteúdo. Não vendemos dados pessoais.</p>`],
  termos: ['Termos de uso', `<p>As calculadoras e os textos deste site têm finalidade informativa e são oferecidos gratuitamente. Os resultados são estimativas baseadas nas regras gerais da legislação e podem não refletir convenções coletivas, acordos individuais ou decisões judiciais específicas. Confira sempre os valores com documentos oficiais e, se necessário, com um profissional habilitado.</p>`],
  contato: ['Contato', `<p>Encontrou um erro em algum cálculo ou tem uma sugestão de calculadora? Envie sua mensagem para <a href="mailto:contato@meusdireitosclt.com.br">contato@meusdireitosclt.com.br</a>.</p><p>Não fazemos atendimento jurídico individual. Para dúvidas sobre o seu caso, procure o sindicato da sua categoria, a Defensoria Pública ou um advogado trabalhista.</p>`]
};
for (const [slug, [h, html]] of Object.entries(inst)) await page(`/${slug}/`, shell({ title: `${h} | ${SITE}`, description: h + ' — ' + SITE, path: `/${slug}/`, body: `<main id="conteudo" class="wrap page"><article class="prose narrow"><h1>${h}</h1>${html}</article></main>` }));

await writeFile(new URL('404.html', dist), shell({ title: `Página não encontrada | ${SITE}`, description: 'Página não encontrada.', path: '/404.html', robots: 'noindex', body: `<main id="conteudo" class="wrap page"><h1>Página não encontrada</h1><p class="lead">Talvez você esteja procurando uma das <a href="/#calculadoras">calculadoras trabalhistas</a>.</p></main>` }));
const today = new Date().toISOString().slice(0, 10);
await writeFile(new URL('sitemap.xml', dist), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map(p => `<url><loc>${origin}${p}</loc><lastmod>${lastmod[p] || today}</lastmod></url>`).join('')}</urlset>`);
await cp(new URL('../static/og.png', import.meta.url), new URL('og.png', dist));
await writeFile(new URL('googleb7f30a7b90f3baef.html', dist), 'google-site-verification: googleb7f30a7b90f3baef.html');
await writeFile(new URL('ads.txt', dist), 'google.com, pub-1894514264250391, DIRECT, f08c47fec0942fa0\n');
await writeFile(new URL('robots.txt', dist), `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`);
await writeFile(new URL('_headers', dist), `/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n`);
console.log(`Build concluído: ${tools.length} ferramentas, ${artigos.length} artigos, ${urls.length} URLs indexáveis.`);
