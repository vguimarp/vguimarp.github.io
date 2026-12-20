import { cp, mkdir, rm, writeFile, readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { tools, cltTools, extraTools, toolPath } from '../data/tools.js';
import { conteudo } from '../data/conteudo.js';
import { artigos } from '../data/artigos.js';

const dist = new URL('../dist/', import.meta.url);
const origin = process.env.SITE_URL || 'https://meusdireitosclt.com.br';
const SITE = 'Meus Direitos CLT';
const ATUALIZADO = 'dezembro de 2026';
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

const nav = `<nav aria-label="Principal"><a href="/#calculadoras">Calculadoras</a><a href="/artigos/">Artigos</a><a href="/artigos/tabela-inss-2026/">Tabelas 2026</a><a href="/sobre/">Sobre</a></nav>`;
const shell = ({ title, description, path, body, schema = '', type = 'website' }) => `<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#0b5d3b"><title>${esc(title)}</title><meta name="description" content="${esc(description)}"><link rel="canonical" href="${origin}${path}"><meta property="og:type" content="${type}"><meta property="og:site_name" content="${SITE}"><meta property="og:locale" content="pt_BR"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${origin}${path}"><meta name="twitter:card" content="summary"><link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' rx='22' fill='%230b5d3b'/%3E%3Ctext x='50' y='68' font-size='54' text-anchor='middle' fill='white' font-family='Arial' font-weight='700'%3E%E2%9A%96%3C/text%3E%3C/svg%3E"><link rel="stylesheet" href="/style.css?v=${V}"><meta name="google-adsense-account" content="ca-pub-1894514264250391"><script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1894514264250391" crossorigin="anonymous"></script>${schema}</head><body><a class="skip" href="#conteudo">Pular para o conteúdo</a><header class="site-header"><div class="wrap top"><a class="brand" href="/"><span class="logo" aria-hidden="true">⚖</span><span>Meus Direitos <span class="accent">CLT</span></span></a>${nav}</div></header>${body}<footer class="site-footer"><div class="wrap foot-grid"><div><strong>${SITE}</strong><p>Calculadoras trabalhistas gratuitas, atualizadas com as tabelas de 2026 e a legislação vigente. Os resultados são estimativas e não substituem a orientação de um advogado, contador ou do sindicato da sua categoria.</p></div><div><strong>Calculadoras</strong>${cltTools.slice(0, 6).map(t => `<a href="${toolPath(t)}">${t.short}</a>`).join('')}</div><div><strong>Institucional</strong><a href="/sobre/">Sobre</a><a href="/artigos/">Artigos</a><a href="/privacidade/">Privacidade</a><a href="/termos/">Termos de uso</a><a href="/contato/">Contato</a></div></div><div class="wrap copy">© <span id="year">2026</span> ${SITE} · Atualizado em ${ATUALIZADO}</div></footer><script type="module" src="/app.js?v=${V}"></script></body></html>`;

const card = t => `<a class="tool-card" href="${toolPath(t)}" data-search="${esc((t.name + ' ' + t.summary).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase())}"><span class="tool-icon" aria-hidden="true">${t.icon}</span><span><strong>${esc(t.short || t.name)}</strong><small>${esc(t.summary)}</small></span></a>`;
const urls = [];
const page = async (path, html) => { const dir = new URL(`.${path}`, dist); await mkdir(dir, { recursive: true }); await writeFile(new URL('index.html', dir), html); urls.push(path); };

// Home
await page('/', shell({
  title: 'Calculadoras Trabalhistas 2026 Grátis — Rescisão, Férias, 13º | Meus Direitos CLT',
  description: 'Descubra quanto você tem direito a receber: calculadora de rescisão, férias, 13º salário, FGTS, seguro-desemprego, horas extras, insalubridade e periculosidade com as regras de 2026.',
  path: '/',
  schema: ld({ '@context': 'https://schema.org', '@type': 'WebSite', name: SITE, url: origin + '/', inLanguage: 'pt-BR' }),
  body: `<main id="conteudo"><section class="hero"><div class="wrap hero-grid"><div><div class="eyebrow">Atualizado: jornada de 42 h e salário mínimo 2027 · grátis · sem cadastro</div><h1>Descubra quanto você tem <span class="accent">direito a receber</span></h1><p class="lead">Calculadoras trabalhistas com as regras da CLT e as tabelas de INSS, IR e seguro-desemprego de 2026. Faça a conta da sua rescisão, férias ou 13º em menos de 1 minuto.</p><div class="hero-actions"><a class="cta" href="/calculadora-rescisao/">Calcular minha rescisão</a><a class="cta ghost" href="#calculadoras">Ver todas as calculadoras</a></div></div><ul class="trust"><li><strong>Tabelas 2026</strong>INSS, IRRF com isenção até R$ 5 mil, salário mínimo de R$ 1.621</li><li><strong>Base na lei</strong>Cada cálculo cita a CLT, as súmulas do TST e as NRs</li><li><strong>Privado</strong>Os números que você digita ficam no seu aparelho</li></ul></div></section>
<section id="calculadoras" class="wrap section"><div class="section-head"><h2>Calculadoras trabalhistas</h2><p>Escolha o que você quer calcular.</p></div><label class="sr" for="search">Buscar calculadora</label><input id="search" class="search" type="search" placeholder="Ex.: rescisão, férias, insalubridade" autocomplete="off"><div id="cards" class="cards">${cltTools.map(card).join('')}</div><p id="empty-search" class="empty" hidden>Nenhuma calculadora encontrada.</p></section>
<section class="wrap section"><div class="section-head"><h2>Guias e tabelas 2026</h2><p>Entenda seus direitos antes de assinar a rescisão.</p></div><div class="posts">${artigos.map(a => `<a class="post" href="/artigos/${a.slug}/"><strong>${esc(a.titulo)}</strong><small>${esc(a.descricao)}</small></a>`).join('')}</div></section>
<section class="wrap section"><details class="extras"><summary>Outras ferramentas gratuitas</summary><div class="cards small">${extraTools.map(card).join('')}</div></details></section></main>`
}));

// Calculadoras
for (const t of tools) {
  const path = toolPath(t);
  const c = conteudo[t.slug];
  const isClt = t.category === 'Trabalhista';
  const related = (isClt ? cltTools : extraTools.filter(x => x.category === t.category)).filter(x => x.slug !== t.slug).slice(0, 6);
  const relArt = (c?.artigos || []).map(artigoBy).filter(Boolean);
  const crumbs = [['Início', '/'], [isClt ? 'Calculadoras trabalhistas' : 'Ferramentas', isClt ? '/#calculadoras' : '/#'], [t.short || t.name, path]];
  const body = `<main id="conteudo" class="wrap page"><nav class="breadcrumbs" aria-label="Trilha"><a href="/">Início</a> › <a href="${crumbs[1][1]}">${crumbs[1][0]}</a> › ${esc(t.short || t.name)}</nav><div class="layout"><div class="main-col"><header class="page-head"><span class="tool-icon big" aria-hidden="true">${t.icon}</span><div><h1>${esc(t.name)}</h1><p class="lead">${esc(c?.intro || t.summary)}</p>${isClt ? `<p class="updated">Atualizado em ${ATUALIZADO} · regras da CLT e tabelas 2026</p>` : ''}</div></header><section id="tool-root" class="panel" data-tool="${t.slug}"><form id="tool-form" novalidate></form><div id="result" class="result" tabindex="-1" aria-live="polite" hidden></div><p class="note">${esc(t.example)}</p></section><div class="ad-slot" aria-hidden="true"></div>${c ? `<article class="prose">${c.secoes.map(s => `<h2>${esc(s.h)}</h2>${s.html}`).join('')}</article>${faqHtml(c.faq)}` : ''}</div><aside class="side">${relArt.length ? `<div class="side-card"><h2>Leia também</h2>${relArt.map(a => `<a href="/artigos/${a.slug}/">${esc(a.titulo)}</a>`).join('')}</div>` : ''}<div class="side-card"><h2>${isClt ? 'Outras calculadoras' : 'Relacionadas'}</h2>${related.map(x => `<a href="${toolPath(x)}">${x.icon} ${esc(x.short || x.name)}</a>`).join('')}</div><div class="side-card warn"><h2>Atenção</h2><p>O resultado é uma estimativa. Convenções coletivas, médias de variáveis e faltas podem alterar os valores. Confira o seu holerite e o TRCT.</p></div></aside></div></main>`;
  const schema = ld({ '@context': 'https://schema.org', '@type': 'WebApplication', name: t.name, description: t.summary, applicationCategory: 'FinanceApplication', operatingSystem: 'Web', inLanguage: 'pt-BR', offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' }, url: origin + path }) + crumbsLd(crumbs) + faqLd(c?.faq);
  await page(path, shell({ title: `${t.title || t.name + ' grátis'} | ${SITE}`, description: t.summary, path, schema, body }));
}

// Artigos
await page('/artigos/', shell({ title: `Guias de direitos trabalhistas e tabelas 2026 | ${SITE}`, description: 'Guias sobre rescisão, demissão, seguro-desemprego, INSS, Imposto de Renda, insalubridade e periculosidade, com as regras de 2026.', path: '/artigos/', body: `<main id="conteudo" class="wrap page"><h1>Guias e tabelas 2026</h1><p class="lead">Explicações diretas sobre os seus direitos, com base na CLT e nas normas em vigor.</p><div class="posts">${artigos.map(a => `<a class="post" href="/artigos/${a.slug}/"><strong>${esc(a.titulo)}</strong><small>${esc(a.descricao)}</small></a>`).join('')}</div></main>` }));
for (const a of artigos) {
  const path = `/artigos/${a.slug}/`;
  const calc = toolBy(a.calculadora);
  const outros = artigos.filter(x => x.slug !== a.slug).slice(0, 5);
  const body = `<main id="conteudo" class="wrap page"><nav class="breadcrumbs" aria-label="Trilha"><a href="/">Início</a> › <a href="/artigos/">Artigos</a></nav><div class="layout"><article class="main-col prose article"><h1>${esc(a.titulo)}</h1><p class="updated">Atualizado em ${ATUALIZADO}</p>${calc ? `<a class="calc-cta" href="${toolPath(calc)}"><span>${calc.icon}</span> Faça a conta agora: <strong>${esc(calc.name)}</strong> →</a>` : ''}${a.html}<div class="ad-slot" aria-hidden="true"></div>${faqHtml(a.faq)}<p class="disclaimer">Conteúdo informativo, que não substitui a orientação de um advogado ou contador. Fontes: CLT, Constituição Federal, súmulas do TST e normas do Ministério do Trabalho e da Receita Federal.</p></article><aside class="side"><div class="side-card"><h2>Calculadoras</h2>${cltTools.map(x => `<a href="${toolPath(x)}">${x.icon} ${esc(x.short)}</a>`).join('')}</div><div class="side-card"><h2>Mais guias</h2>${outros.map(x => `<a href="/artigos/${x.slug}/">${esc(x.titulo)}</a>`).join('')}</div></aside></div></main>`;
  const schema = ld({ '@context': 'https://schema.org', '@type': 'Article', headline: a.titulo, description: a.descricao, datePublished: a.data, dateModified: a.data, inLanguage: 'pt-BR', mainEntityOfPage: origin + path, author: { '@type': 'Organization', name: SITE }, publisher: { '@type': 'Organization', name: SITE } }) + crumbsLd([['Início', '/'], ['Artigos', '/artigos/'], [a.titulo, path]]) + faqLd(a.faq);
  await page(path, shell({ title: `${a.titulo} | ${SITE}`, description: a.descricao, path, schema, body, type: 'article' }));
}

// Institucionais
const inst = {
  sobre: ['Sobre o Meus Direitos CLT', `<p>O <strong>Meus Direitos CLT</strong> é um site independente de calculadoras e guias trabalhistas. Ele existe para que qualquer trabalhador consiga conferir, de forma rápida e gratuita, quanto tem direito a receber na rescisão, nas férias, no 13º e em outras situações do contrato de trabalho.</p><p>Os cálculos seguem a Consolidação das Leis do Trabalho (CLT), a Constituição Federal, as súmulas do Tribunal Superior do Trabalho e as tabelas oficiais de 2026 do INSS, da Receita Federal e do Ministério do Trabalho. O conteúdo é revisado sempre que a legislação ou as tabelas mudam.</p><p>Os resultados são estimativas. Para casos específicos, procure o sindicato da sua categoria, um advogado trabalhista ou a Defensoria Pública.</p>`],
  privacidade: ['Política de privacidade', `<p>As calculadoras funcionam no seu navegador: os valores digitados não são enviados nem armazenados por este site.</p><p>Este site poderá exibir anúncios do Google AdSense. O Google e seus parceiros podem usar cookies para exibir anúncios com base nas suas visitas a este e a outros sites. Você pode desativar a publicidade personalizada nas <a href="https://adssettings.google.com">Configurações de anúncios do Google</a>. Saiba mais em <a href="https://policies.google.com/technologies/ads">policies.google.com/technologies/ads</a>.</p><p>Podemos usar estatísticas agregadas de acesso para melhorar o conteúdo. Não vendemos dados pessoais.</p>`],
  termos: ['Termos de uso', `<p>As calculadoras e os textos deste site têm finalidade informativa e são oferecidos gratuitamente. Os resultados são estimativas baseadas nas regras gerais da legislação e podem não refletir convenções coletivas, acordos individuais ou decisões judiciais específicas. Confira sempre os valores com documentos oficiais e, se necessário, com um profissional habilitado.</p>`],
  contato: ['Contato', `<p>Encontrou um erro em algum cálculo ou tem uma sugestão de calculadora? Envie sua mensagem para <a href="mailto:contato@meusdireitosclt.com.br">contato@meusdireitosclt.com.br</a>. Respondemos em até 3 dias úteis.</p><p>Não fazemos atendimento jurídico individual. Para dúvidas sobre o seu caso, procure o sindicato da sua categoria, a Defensoria Pública ou um advogado trabalhista.</p>`]
};
for (const [slug, [h, html]] of Object.entries(inst)) await page(`/${slug}/`, shell({ title: `${h} | ${SITE}`, description: h + ' — ' + SITE, path: `/${slug}/`, body: `<main id="conteudo" class="wrap page"><article class="prose narrow"><h1>${h}</h1>${html}</article></main>` }));

await writeFile(new URL('404.html', dist), shell({ title: `Página não encontrada | ${SITE}`, description: 'Página não encontrada.', path: '/404.html', body: `<main id="conteudo" class="wrap page"><h1>Página não encontrada</h1><p class="lead">Talvez você esteja procurando uma das <a href="/#calculadoras">calculadoras trabalhistas</a>.</p></main>` }));
const today = new Date().toISOString().slice(0, 10);
await writeFile(new URL('sitemap.xml', dist), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map(p => `<url><loc>${origin}${p}</loc><lastmod>${today}</lastmod></url>`).join('')}</urlset>`);
await writeFile(new URL('googleb7f30a7b90f3baef.html', dist), 'google-site-verification: googleb7f30a7b90f3baef.html');
await writeFile(new URL('ads.txt', dist), 'google.com, pub-1894514264250391, DIRECT, f08c47fec0942fa0\n');
await writeFile(new URL('robots.txt', dist), `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`);
await writeFile(new URL('_headers', dist), `/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n`);
console.log(`Build concluído: ${tools.length} ferramentas, ${artigos.length} artigos, ${urls.length} URLs indexáveis.`);
