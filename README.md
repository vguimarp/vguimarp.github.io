# Meus Direitos CLT (meusdireitosclt.com.br)

Site estático de calculadoras trabalhistas (CLT) e guias, em pt-BR. Os cálculos rodam no navegador; sem cadastro nem banco de dados.

## Desenvolvimento

Requer Node.js 20 ou superior.

```bash
npm test
npm run build
npm run serve
```

O build publicável é criado em `dist/`. Defina `SITE_URL=https://seu-dominio` durante o build para gerar canonical, sitemap e robots com o domínio definitivo.

## Arquitetura

- `data/tools.js`: catálogo das ferramentas publicadas e campos da interface.
- `lib/calculations.js`: regras puras, validações e cálculos.
- `scripts/build.mjs`: páginas individuais, metadados, sitemap e cabeçalhos.
- `tests/`: testes determinísticos das regras.
- `docs/catalogo-120.csv`: matriz priorizada das 120 candidatas.

Sem cookies, rastreamento ou envio dos valores digitados. Monetização: Google AdSense (anúncios automáticos). Imagem de compartilhamento em static/og.png.
