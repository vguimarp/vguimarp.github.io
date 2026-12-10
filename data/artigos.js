// Artigos do blog — cada um mira uma busca comum no Google.
export const artigos = [
  {
    slug: 'tabela-inss-2026', titulo: 'Tabela INSS 2026: alíquotas, faixas e como calcular o desconto',
    descricao: 'Tabela do INSS 2026 para empregados: alíquotas de 7,5% a 14%, teto de R$ 8.475,55, desconto máximo de R$ 988,09 e exemplo de cálculo.',
    calculadora: 'salario-liquido', data: '2026-12-09',
    html: `<p>O desconto do INSS no contracheque segue uma tabela <strong>progressiva</strong>: cada alíquota incide apenas sobre a parte do salário que está dentro da sua faixa. Esta é a tabela de 2026 para empregados, domésticos e avulsos (Portaria Interministerial MPS/MF nº 13/2026).</p>
<h2>Tabela de contribuição do INSS 2026</h2>
<table><thead><tr><th>Salário de contribuição</th><th>Alíquota</th></tr></thead><tbody><tr><td>Até R$ 1.621,00</td><td>7,5%</td></tr><tr><td>De R$ 1.621,01 a R$ 2.902,84</td><td>9%</td></tr><tr><td>De R$ 2.902,85 a R$ 4.354,27</td><td>12%</td></tr><tr><td>De R$ 4.354,28 a R$ 8.475,55</td><td>14%</td></tr></tbody></table>
<p>O <strong>teto</strong> do INSS em 2026 é de R$ 8.475,55. Quem ganha acima disso contribui com o valor máximo de <strong>R$ 988,09</strong>.</p>
<h2>Como calcular o desconto do INSS</h2>
<p>Exemplo com salário de R$ 3.000:</p><ul><li>7,5% de R$ 1.621,00 = R$ 121,58</li><li>9% de (R$ 2.902,84 − R$ 1.621,00) = R$ 115,37</li><li>12% de (R$ 3.000,00 − R$ 2.902,84) = R$ 11,66</li></ul><p>Desconto total: <strong>R$ 248,60</strong>, o que dá uma alíquota efetiva de 8,3%. Para pular as contas, use a calculadora de salário líquido.</p>
<h2>O INSS também incide sobre o 13º e as férias</h2><p>O 13º salário tem desconto de INSS calculado separadamente, na segunda parcela. Férias gozadas + 1/3 também têm desconto. Já as férias indenizadas na rescisão e o abono pecuniário são isentos.</p>`,
    faq: [['Qual o desconto máximo do INSS em 2026?', 'R$ 988,09, para salários a partir de R$ 8.475,55.'], ['Quem ganha um salário mínimo paga quanto de INSS?', '7,5% de R$ 1.621,00, ou seja, R$ 121,57 por mês.']]
  },
  {
    slug: 'tabela-imposto-de-renda-2026', titulo: 'Tabela do Imposto de Renda 2026: isenção até R$ 5 mil e como calcular',
    descricao: 'Tabela do IRRF 2026 com a nova isenção para quem ganha até R$ 5.000 (Lei 15.270/2025), redução até R$ 7.350, deduções e exemplos.',
    calculadora: 'salario-liquido', data: '2026-12-09',
    html: `<p>Em 2026 entrou em vigor a <strong>Lei 15.270/2025</strong>, que zerou o Imposto de Renda retido na fonte de quem ganha até R$ 5.000 por mês. A tabela progressiva continua existindo, mas agora o imposto calculado por ela recebe uma <strong>redução</strong>.</p>
<h2>Tabela progressiva mensal do IRRF</h2>
<table><thead><tr><th>Base de cálculo</th><th>Alíquota</th><th>Parcela a deduzir</th></tr></thead><tbody><tr><td>Até R$ 2.428,80</td><td>Isento</td><td>—</td></tr><tr><td>De R$ 2.428,81 a R$ 2.826,65</td><td>7,5%</td><td>R$ 182,16</td></tr><tr><td>De R$ 2.826,66 a R$ 3.751,05</td><td>15%</td><td>R$ 394,16</td></tr><tr><td>De R$ 3.751,06 a R$ 4.664,68</td><td>22,5%</td><td>R$ 675,49</td></tr><tr><td>Acima de R$ 4.664,68</td><td>27,5%</td><td>R$ 908,73</td></tr></tbody></table>
<h2>Redução do imposto em 2026</h2>
<ul><li><strong>Rendimento até R$ 5.000:</strong> redução de até R$ 312,89, que na prática zera o imposto.</li><li><strong>De R$ 5.000,01 a R$ 7.350:</strong> redução = R$ 978,62 − (0,133145 × rendimento mensal).</li><li><strong>Acima de R$ 7.350:</strong> sem redução. Vale a tabela normal.</li></ul>
<h2>Deduções permitidas</h2><p>Antes de aplicar a tabela, desconte do salário o INSS, <strong>R$ 189,59 por dependente</strong> e a pensão alimentícia judicial. Outra opção é usar o desconto simplificado de R$ 607,20, se ele for maior que as deduções.</p>
<h2>Exemplo</h2><p>Salário de R$ 6.300 sem dependentes: o INSS é R$ 683,51 e a base fica em R$ 5.616,49. Pela tabela, o imposto seria R$ 635,80. A redução é R$ 978,62 − 0,133145 × 6.300 = R$ 139,81. O imposto retido fica em cerca de <strong>R$ 496,00</strong>.</p>`,
    faq: [['Quem ganha até R$ 5 mil precisa declarar Imposto de Renda?', 'A isenção vale para o imposto retido mensalmente. A obrigação de entregar a declaração anual segue as regras da Receita Federal de cada ano.'], ['Quanto deduz cada dependente?', 'R$ 189,59 por mês.']]
  },
  {
    slug: 'salario-minimo-2026', titulo: 'Salário mínimo 2026: R$ 1.621 — valor por dia, por hora e o que muda',
    descricao: 'Salário mínimo 2026 é R$ 1.621,00. Veja o valor por dia e por hora, o líquido depois do INSS e os benefícios que mudam com o novo piso.',
    calculadora: 'salario-liquido', data: '2026-12-09',
    html: `<p>O salário mínimo nacional em 2026 é de <strong>R$ 1.621,00</strong>, em vigor desde 1º de janeiro.</p>
<h2>Valores derivados do salário mínimo</h2><table><tbody><tr><td>Por mês</td><td>R$ 1.621,00</td></tr><tr><td>Por dia (÷ 30)</td><td>R$ 54,03</td></tr><tr><td>Por hora (jornada de 220 h)</td><td>R$ 7,37</td></tr><tr><td>Desconto do INSS (7,5%)</td><td>R$ 121,57</td></tr><tr><td>Líquido aproximado</td><td>R$ 1.499,43</td></tr></tbody></table>
<h2>O que muda com o novo mínimo</h2><ul><li><strong>Seguro-desemprego:</strong> nenhuma parcela pode ser menor que R$ 1.621.</li><li><strong>Insalubridade:</strong> o adicional de 10%, 20% ou 40% é calculado, em regra, sobre o salário mínimo (R$ 162,10, R$ 324,20 e R$ 648,40).</li><li><strong>Aposentadorias e benefícios do INSS:</strong> o piso passa a R$ 1.621.</li><li><strong>Primeira faixa do INSS:</strong> vai até R$ 1.621,00, com alíquota de 7,5%.</li></ul>
<p>Os estados podem fixar pisos regionais maiores para algumas categorias, e as convenções coletivas também definem pisos salariais próprios.</p>`,
    faq: [['Qual o valor da hora do salário mínimo em 2026?', 'R$ 7,37, considerando uma jornada mensal de 220 horas.']]
  },
  {
    slug: 'direitos-demissao-sem-justa-causa', titulo: 'Demissão sem justa causa: todos os seus direitos em 2026',
    descricao: 'Fui demitido sem justa causa, o que recebo? Saldo de salário, aviso prévio, 13º, férias, multa de 40% do FGTS, saque do FGTS e seguro-desemprego.',
    calculadora: 'rescisao', data: '2026-12-09',
    html: `<p>A demissão sem justa causa é a forma de saída que garante <strong>mais direitos</strong> ao trabalhador. Veja tudo o que você deve receber.</p>
<h2>Verbas da rescisão</h2><ol><li><strong>Saldo de salário</strong> dos dias trabalhados no mês.</li><li><strong>Aviso prévio</strong> de 30 a 90 dias, trabalhado ou indenizado.</li><li><strong>13º proporcional</strong>, contando a projeção do aviso.</li><li><strong>Férias vencidas e proporcionais</strong>, com 1/3.</li><li><strong>Multa de 40%</strong> sobre os depósitos do FGTS.</li></ol>
<h2>FGTS e seguro-desemprego</h2><p>Você pode sacar todo o saldo do FGTS. A exceção é quem aderiu ao saque-aniversário: nesse caso só a multa fica liberada. Com pelo menos 12 meses de trabalho nos últimos 18 meses (na primeira solicitação), também tem direito ao <strong>seguro-desemprego</strong>, de 4 ou 5 parcelas.</p>
<h2>Prazos que você deve conhecer</h2><ul><li>A empresa paga a rescisão em até <strong>10 dias</strong> após o fim do contrato.</li><li>O seguro-desemprego é pedido de <strong>7 a 120 dias</strong> após a demissão.</li><li>Você tem até <strong>2 anos</strong> para entrar com ação trabalhista, cobrando os últimos 5 anos.</li></ul>`,
    faq: [['Demitido sem justa causa no contrato de experiência tem multa?', 'Se a empresa encerrar antes do prazo, deve pagar a indenização do art. 479 da CLT: metade dos salários que faltavam até o fim do contrato. O FGTS pode ser sacado com a multa de 40%.']]
  },
  {
    slug: 'direitos-pedido-de-demissao', titulo: 'Pedi demissão: o que eu recebo? Direitos e cálculo em 2026',
    descricao: 'Quem pede demissão recebe saldo de salário, 13º e férias proporcionais com 1/3. Veja o que você perde, como fica o aviso prévio e o FGTS.',
    calculadora: 'rescisao', data: '2026-12-09',
    html: `<p>Ao pedir demissão, você mantém parte dos direitos, mas abre mão de outros. Veja o resumo:</p>
<h2>O que você recebe</h2><ul><li>Saldo de salário</li><li>13º salário proporcional</li><li>Férias vencidas (se houver) e proporcionais, com 1/3</li></ul>
<h2>O que você não recebe</h2><ul><li>Multa de 40% do FGTS</li><li>Saque do FGTS: o saldo continua rendendo na conta</li><li>Seguro-desemprego</li></ul>
<h2>E o aviso prévio?</h2><p>Quem pede demissão deve cumprir <strong>30 dias</strong> de aviso. Se não cumprir e a empresa não dispensar, ela pode descontar o valor de um salário da rescisão (art. 487, §2º, da CLT). Vale negociar a dispensa do aviso por escrito.</p>
<h2>Vale mais a pena fazer acordo?</h2><p>No <strong>acordo</strong> (art. 484-A da CLT), você recebe metade do aviso indenizado, 20% de multa do FGTS e pode sacar 80% do saldo. A diferença para o pedido de demissão pode ser grande. Simule as duas situações na calculadora de rescisão.</p>`,
    faq: [['Quem pede demissão pode sacar o FGTS depois?', 'Sim, nas hipóteses previstas em lei, como aposentadoria, compra da casa própria ou após 3 anos ininterruptos fora do regime do FGTS. Também é possível pelo saque-aniversário.']]
  },
  {
    slug: 'seguro-desemprego-2026', titulo: 'Seguro-desemprego 2026: tabela, valor das parcelas e quem tem direito',
    descricao: 'Tabela do seguro-desemprego 2026: parcelas de R$ 1.621 a R$ 2.518,65, número de parcelas, carência e como pedir pelo app Carteira de Trabalho Digital.',
    calculadora: 'seguro-desemprego', data: '2026-12-09',
    html: `<p>O seguro-desemprego é uma assistência financeira temporária para quem foi demitido sem justa causa (Lei 7.998/1990). Em 2026, cada parcela vai de <strong>R$ 1.621,00 a R$ 2.518,65</strong>.</p>
<h2>Tabela 2026 (vigente desde 11/01/2026)</h2><table><thead><tr><th>Média salarial</th><th>Parcela</th></tr></thead><tbody><tr><td>Até R$ 2.222,17</td><td>Média × 0,8</td></tr><tr><td>R$ 2.222,18 a R$ 3.703,99</td><td>(Média − 2.222,17) × 0,5 + 1.777,74</td></tr><tr><td>Acima de R$ 3.703,99</td><td>R$ 2.518,65</td></tr></tbody></table>
<h2>Como pedir</h2><ol><li>Pegue o requerimento entregue pela empresa na rescisão.</li><li>Faça o pedido entre o 7º e o 120º dia após a demissão, pelo app <strong>Carteira de Trabalho Digital</strong>, pelo portal gov.br ou em uma unidade do SINE.</li><li>Acompanhe as parcelas pelo app. O pagamento é feito pela Caixa.</li></ol>`,
    faq: [['Posso receber seguro-desemprego trabalhando sem carteira?', 'Não. Ter outra fonte de renda suficiente ou um novo emprego suspende ou cancela o benefício, e os valores recebidos indevidamente podem ser cobrados.']]
  },
  {
    slug: 'prazo-pagamento-rescisao', titulo: 'Prazo para pagamento da rescisão: 10 dias e multa por atraso',
    descricao: 'A empresa tem 10 dias corridos para pagar a rescisão (art. 477 da CLT). Veja como contar o prazo, a multa de um salário e o que fazer se atrasar.',
    calculadora: 'rescisao', data: '2026-12-09',
    html: `<p>Desde a Reforma Trabalhista de 2017, o prazo é único: a empresa deve pagar as verbas rescisórias e entregar os documentos em até <strong>10 dias corridos</strong> contados do término do contrato (art. 477, §6º, da CLT). Isso vale para aviso trabalhado, indenizado ou dispensado.</p>
<h2>Multa por atraso</h2><p>Se a empresa atrasar, deve pagar ao trabalhador uma multa equivalente ao seu <strong>salário</strong> (art. 477, §8º). Se as verbas incontroversas não forem pagas na primeira audiência trabalhista, elas ainda ganham acréscimo de 50% (art. 467).</p>
<h2>Como contar os 10 dias</h2><p>Conte a partir do dia seguinte ao último dia do contrato. No aviso indenizado, o contrato termina na data da comunicação, para fins desse prazo. Em caso de dúvida, guarde comprovantes e procure o sindicato.</p>`,
    faq: [['A empresa pode parcelar a rescisão?', 'Não há previsão legal para parcelar as verbas rescisórias sem acordo homologado. O pagamento deve ser integral no prazo.']]
  },
  {
    slug: 'insalubridade-e-periculosidade-diferencas', titulo: 'Insalubridade x periculosidade: diferenças, leis e valores em 2026',
    descricao: 'Entenda a diferença entre insalubridade (10%, 20% e 40% — NR-15) e periculosidade (30% — NR-16), quem tem direito, base de cálculo e se pode acumular.',
    calculadora: 'insalubridade', data: '2026-12-09',
    html: `<p>Os dois adicionais compensam condições de trabalho especiais, mas têm regras diferentes.</p>
<table><thead><tr><th></th><th>Insalubridade</th><th>Periculosidade</th></tr></thead><tbody><tr><td>O que é</td><td>Exposição a agentes que <strong>prejudicam a saúde</strong> (ruído, calor, químicos, agentes biológicos)</td><td>Exposição a <strong>risco de vida</strong> (inflamáveis, explosivos, eletricidade, violência, motocicleta)</td></tr><tr><td>Lei</td><td>Arts. 189 a 192 da CLT e NR-15</td><td>Art. 193 da CLT e NR-16</td></tr><tr><td>Valor</td><td>10%, 20% ou 40%</td><td>30%</td></tr><tr><td>Base</td><td>Salário mínimo (R$ 1.621), salvo norma coletiva</td><td>Salário base, sem gratificações</td></tr><tr><td>EPI elimina?</td><td>Sim, se neutralizar o agente</td><td>Não. O risco continua existindo</td></tr></tbody></table>
<h2>Pode receber os dois?</h2><p>Não. O art. 193, §2º, da CLT determina que o empregado <strong>escolha</strong> o adicional mais vantajoso, e o TST confirmou esse entendimento em 2019.</p>
<h2>Como comprovar</h2><p>Os dois adicionais dependem de avaliação técnica (art. 195 da CLT), feita por engenheiro de segurança do trabalho ou médico do trabalho. Ela é registrada em laudo da empresa (LTCAT, PGR) ou feita em perícia judicial. Pedir o PPP e o laudo é o primeiro passo para conferir o seu caso.</p>`,
    faq: [['Quem recebe insalubridade tem aposentadoria especial?', 'Não automaticamente. A aposentadoria especial depende da comprovação da exposição pelo PPP e das regras do INSS.']]
  }
];
