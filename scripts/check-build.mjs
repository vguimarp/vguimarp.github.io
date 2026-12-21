import { access, readFile } from 'node:fs/promises';
import { tools, toolPath } from '../data/tools.js';
import { artigos } from '../data/artigos.js';

const failures = [];
const check = async (path, required) => {
  try {
    const html = await readFile(new URL(`../dist${path}index.html`, import.meta.url), 'utf8');
    for (const r of required) if (!html.includes(r)) failures.push(`${path}: ausente ${r}`);
  } catch { failures.push(`${path}: página ausente`); }
};
for (const tool of tools) await check(toolPath(tool), ['<title>', tool.category === 'Trabalhista' ? 'rel="canonical"' : 'content="noindex, follow"', 'application/ld+json', 'id="tool-form"']);
for (const a of artigos) await check(`/artigos/${a.slug}/`, ['<title>', 'rel="canonical"', '"Article"']);
for (const file of ['index.html', 'sitemap.xml', 'robots.txt', '404.html']) {
  try { await access(new URL(`../dist/${file}`, import.meta.url)); } catch { failures.push(`${file}: ausente`); }
}
if (failures.length) { console.error(failures.join('\n')); process.exit(1); }
console.log(`Verificação estática aprovada: ${tools.length} ferramentas e ${artigos.length} artigos.`);
