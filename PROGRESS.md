# PROGRESS — meusdireitosclt.com.br

## Últimas execuções
- 2026-12-24 (noite, pedido do Vitor: mais visitas): nova página /artigos/valor-do-dia-trabalhado-salario-minimo/ (tabela 1 a 30 dias); reforçadas as duas de pedido de demissão, que tinham muitas aparições e zero cliques (tabelas, exemplos, comparação). Próximo: conferir cliques/posição no Search Console a partir de 04/01 e reforçar do mesmo jeito multa-40-fgts, prazo-pagamento-rescisao, direitos-demissao-sem-justa-causa.
- 2026-12-24 (noite): corrigido erro na rescisão: quando o aviso projetado completava o ano aquisitivo, as férias proporcionais zeravam (agora 12/12 + avos novos; teste incluído). AdSense recusou o site em 24/12 (motivo só no painel). Criada oferta paga desligada: preencher `checkout` em data/oferta.js liga a página /kit-conferencia-rescisao/ e o bloco na calculadora de rescisão. NÃO ligar sem aprovação do Vitor.
- 2026-12-24: Decreto 13.219/2026 (DOU extra de 23/12) incorporado: artigo salario-minimo-2027 com nº do decreto e valores oficiais (dia R$ 58,10; hora R$ 8,30 até 15/12/2027 e R$ 8,72 a partir de 16/12/2027); abono 2027 atualizado. Nova calculadora /calculadora-imposto-de-renda-salario/ (IRRF passo a passo, dependentes, pensão, previdência complementar), ligada a tabela-imposto-de-renda-2026 e salário líquido.
- 2026-12-21 (tarde): artigos /artigos/ferias-coletivas-fim-de-ano/ e /artigos/13-salario-atrasado-nao-pago/, com links a partir de feriado-natal, 13º proporcional e tabela de prazos (/tabelas/). Decreto do mínimo 2027 ainda não publicado (busca às 15h20).
- 2026-12-21: nova home com salário líquido, filtros e sinônimos. Busca, navegação móvel, cartões, cópia do resultado e validação de links revisados. Ver docs/auditoria-home-2026-12-21.md.
- 2026-12-21: ferramentas fora do tema (não trabalhistas) com noindex e fora do sitemap, a pedido do Vitor (continuam acessíveis).
- 2026-12-21 (cont.): novas calculadoras /calculadora-rescisao-empregada-domestica/ (LC 150: FGTS 8% + 3,2%, seguro 3 parcelas de 1 SM, 15 meses em 24) e /calculadora-salario-bruto/ (cálculo reverso, tabela de exemplos gerada no build). Link da rescisão CLT para a de doméstica. Decreto do mínimo 2027 ainda não publicado em 21/12.
- 2026-12-21 (pedido do Vitor: auditoria + 2027 + aprender com top 10 do Google): corrigido estouro horizontal no celular nas calculadoras; campos de valor aceitam "2.500,00"; dicas nos campos; WhatsApp/copiar/imprimir no resultado; memória de cálculo (INSS faixa a faixa e IR) no salário líquido; nova calculadora /calculadora-inss/; bug do 13º na rescisão de dezembro (aviso projetado para o ano seguinte perdia o 13º do ano; agora soma e desconta a 1ª parcela); salário mínimo e ano dos títulos mudam sozinhos em 01/01/2027; aviso automático "INSS pela tabela 2026" em 2027; FGTS estimado inclui 1/3 de férias; hub /tabelas/; artigos feriados-2027 e quinto-dia-util-2027 (datas calculadas por código); sumário, fontes oficiais (Planalto), "Leia também" por tema, data real de atualização por página, sitemap com lastmod real, 404 noindex, og:image, schema Organization, "Sobre" com metodologia.

## Pendências (ordem)
1. A partir de 01/01/2027: conferir no site publicado a troca automática do mínimo (títulos, seguro, insalubridade) e atualizar artigos que dizem "em 2027 passa a" (salario-minimo-2026, tabelas).
2. Portaria INSS 2027 (jan): trocar INSS_2026/TABELA_INSS_ANO em lib/calculations.js, tabelas em conteudo.js, /tabelas/ e criar artigo tabela-inss-2027. Idem seguro-desemprego 2027 (MTE, jan).
3. Portaria MGI de feriados 2027: conferir pontos facultativos no artigo feriados-2027.
4. Ao revisar calculadoras, atualizar CALC_REVISAO em scripts/build.mjs.
5. Jornada: 40 h/divisor 200 a partir de 16/12/2027 (EC 141/2026).

## Ideias priorizadas (do estudo dos concorrentes)
- Calculadoras que faltam: férias de doméstica, PJ x CLT, custo do funcionário, dias úteis, saque-aniversário FGTS, salário-família (conferir valores 2026/2027).
- Exemplo resolvido em todas as calculadoras (já há em INSS e 13º); tabela "salário líquido de R$ X" para cauda longa.
- Glossário trabalhista (TRCT, DSR, avos, aviso projetado).
- Artigos: tabela INSS 2027, seguro-desemprego 2027, IRPF 2027 (prazo/informe; isenção até R$ 5 mil), informe de rendimentos (fev), licença-maternidade/paternidade, 1ª parcela do 13º nas férias (pedido em janeiro).

## Autoria e contato
- Manter a autoria institucional “Equipe Meus Direitos CLT”, sem nome pessoal ou registro profissional.
- E-mail contato@meusdireitosclt.com.br NÃO recebe: o domínio não tem registro MX (checado em 21/12/2026). Vitor precisa criar redirecionamento de e-mail no DNS (registro.br) ou trocar o endereço. Não mexer em DNS.
