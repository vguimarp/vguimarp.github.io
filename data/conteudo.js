// Conteúdo editorial das calculadoras trabalhistas (SEO). Atualizado para 2026.
// Cada entrada: intro, secoes [{h, html}], faq [[pergunta, resposta]], artigos (slugs relacionados).

import { calculate } from '../lib/calculations.js';
const tabelaBruto = [2000, 2500, 3000, 3500, 4000, 4500, 5000, 6000, 7000, 8000, 10000].map(l => { const b = calculate('salario-bruto', { liquido: l, ref: '2026-12-20' }).match(/necessário: (R\$\s[\d.,]+)/)[1]; return `<tr><td>${l.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</td><td>${b}</td></tr>`; }).join('');

export const conteudo = {
  rescisao: {
    intro: 'Foi demitido, pediu demissão ou fez acordo? Informe o salário, as datas e o motivo da saída para ver uma estimativa de cada verba da rescisão: saldo de salário, aviso prévio, 13º, férias, FGTS e descontos.',
    secoes: [
      { h: 'O que entra no cálculo da rescisão', html: `<p>As <strong>verbas rescisórias</strong> são os valores que a empresa paga quando o contrato termina. Os principais são:</p><ul><li><strong>Saldo de salário:</strong> os dias trabalhados no mês da saída (salário ÷ 30 × dias).</li><li><strong>Aviso prévio indenizado:</strong> quando a empresa dispensa o cumprimento do aviso. São 30 dias + 3 por ano completo, até 90 dias (Lei 12.506/2011).</li><li><strong>13º salário proporcional:</strong> 1/12 do salário por mês trabalhado no ano. Mês com 15 dias ou mais conta inteiro.</li><li><strong>Férias proporcionais + 1/3:</strong> 1/12 por mês do período aquisitivo em andamento, com o terço constitucional.</li><li><strong>Férias vencidas + 1/3:</strong> se você completou 12 meses e não tirou férias.</li><li><strong>Multa de 40% do FGTS:</strong> depositada na sua conta do FGTS na demissão sem justa causa.</li></ul><p>O aviso prévio indenizado conta como tempo de serviço (art. 487, §1º, da CLT). Por isso ele pode aumentar os avos de 13º e de férias. A calculadora já faz essa projeção.</p><p>Trabalha em casa de família? A rescisão de empregada doméstica tem FGTS e seguro-desemprego diferentes: use a <a href="/calculadora-rescisao-empregada-domestica/">calculadora de rescisão de doméstica</a>.</p>` },
      { h: 'O que cada tipo de demissão recebe', html: `<table><thead><tr><th>Verba</th><th>Sem justa causa</th><th>Pedido de demissão</th><th>Acordo (art. 484-A)</th><th>Justa causa</th></tr></thead><tbody><tr><td>Saldo de salário</td><td>Sim</td><td>Sim</td><td>Sim</td><td>Sim</td></tr><tr><td>Aviso prévio</td><td>Indenizado ou trabalhado</td><td>Cumpre ou tem desconto</td><td>Metade, se indenizado</td><td>Não</td></tr><tr><td>13º proporcional</td><td>Sim</td><td>Sim</td><td>Sim</td><td>Não</td></tr><tr><td>Férias proporcionais + 1/3</td><td>Sim</td><td>Sim</td><td>Sim</td><td>Não</td></tr><tr><td>Férias vencidas + 1/3</td><td>Sim</td><td>Sim</td><td>Sim</td><td>Sim</td></tr><tr><td>Multa do FGTS</td><td>40%</td><td>Não</td><td>20%</td><td>Não</td></tr><tr><td>Saque do FGTS</td><td>Total</td><td>Não</td><td>Até 80%</td><td>Não</td></tr><tr><td>Seguro-desemprego</td><td>Sim, se cumprir os requisitos</td><td>Não</td><td>Não</td><td>Não</td></tr></tbody></table><p>A <strong>rescisão indireta</strong> (falta grave da empresa, art. 483) dá os mesmos direitos da demissão sem justa causa. No <strong>contrato de experiência</strong>, o fim normal libera o FGTS sem multa. Se a empresa encerrar antes do prazo, paga metade dos dias restantes (art. 479) e a multa de 40%. No <strong>falecimento</strong>, os herdeiros recebem saldo de salário, 13º, férias com 1/3 e o FGTS.</p><p>Se a demissão sem justa causa acontecer nos <strong>30 dias anteriores à data-base</strong> da categoria, o trabalhador recebe uma indenização adicional de um salário (art. 9º da Lei 7.238/1984).</p>` },
      { h: 'Como calcular a rescisão: exemplo', html: `<p>Trabalhador com salário de <strong>R$ 3.000</strong>, admitido em 10/03/2023 e demitido sem justa causa em 20/11/2026, com aviso indenizado:</p><ul><li>Saldo de salário: 20 dias = R$ 2.000,00</li><li>Aviso prévio: 3 anos completos → 39 dias = R$ 3.900,00</li><li>Com a projeção do aviso, o contrato termina em 29/12/2026: 13º de 12/12 = R$ 3.000,00</li><li>Férias proporcionais: 10/12 = R$ 2.500,00 + 1/3 = R$ 833,33</li><li>INSS sobre saldo de salário e 13º (calculados separadamente): R$ 404,29</li></ul><p>Total líquido aproximado: <strong>R$ 11.829,04</strong>, além da multa de 40% sobre o saldo do FGTS. Aviso prévio indenizado e férias indenizadas não têm desconto de INSS nem de Imposto de Renda.</p>` },
      { h: 'Prazo para a empresa pagar a rescisão', html: `<p>Desde a Reforma Trabalhista (Lei 13.467/2017), a empresa tem <strong>10 dias corridos</strong> a partir do fim do contrato para pagar as verbas e entregar os documentos (art. 477, §6º, da CLT). Esse prazo vale para qualquer tipo de aviso. Se atrasar, a empresa deve pagar uma multa no valor de <strong>um salário</strong> ao trabalhador (art. 477, §8º).</p><p>Confira o Termo de Rescisão (TRCT) e o extrato do FGTS. Se encontrar diferença, procure o sindicato da categoria, um advogado trabalhista ou a Justiça do Trabalho. O prazo para reclamar é de até 2 anos após a saída.</p>` }
    ],
    faq: [
      ['Quem pede demissão recebe a multa de 40% do FGTS?', 'Não. No pedido de demissão não há multa e o saldo do FGTS fica retido. Você recebe saldo de salário, 13º proporcional, férias proporcionais e vencidas com 1/3.'],
      ['Quanto tempo a empresa tem para pagar a rescisão?', 'Até 10 dias corridos após o término do contrato (art. 477, §6º, da CLT). Se atrasar, ela deve uma multa equivalente a um salário.'],
      ['O valor da calculadora é exato?', 'É uma estimativa com as regras gerais da CLT e as tabelas de 2026. Médias de horas extras, comissões, adicionais, faltas e convenções coletivas podem mudar o valor final.'],
      ['Aviso prévio indenizado tem desconto de INSS?', 'Pela posição predominante na Justiça (STJ), o aviso prévio indenizado não sofre desconto de INSS. Ele também é isento de Imposto de Renda.'],
      ['Quem tem saque-aniversário pode sacar o FGTS na demissão?', 'Quem optou pelo saque-aniversário recebe a multa de 40%, mas o saldo da conta fica bloqueado. A exceção é o valor que não estiver dado em garantia de antecipação.']
    ],
    artigos: ['direitos-demissao-sem-justa-causa', 'direitos-pedido-de-demissao', 'rescisao-contrato-de-experiencia', 'pedido-de-demissao-sem-aviso-previo', 'rescisao-indireta', 'multa-40-fgts-como-calcular', 'prazo-pagamento-rescisao']
  },

  ferias: {
    intro: 'Calcule o valor líquido das suas férias com 1/3, venda de até 10 dias (abono), redução por faltas e médias de horas extras. Informe as datas para ver também as férias proporcionais acumuladas.',
    secoes: [
      { h: 'Como funcionam as férias na CLT', html: `<p>A cada 12 meses de trabalho (o <strong>período aquisitivo</strong>), o empregado ganha direito a 30 dias de férias (art. 130 da CLT). A empresa tem os 12 meses seguintes (o <strong>período concessivo</strong>) para concedê-las. Se não conceder, deve pagar as férias <strong>em dobro</strong> (art. 137).</p><p>As férias podem ser divididas em até <strong>3 períodos</strong>. Um deles precisa ter pelo menos 14 dias corridos, e os outros pelo menos 5 dias cada (art. 134, §1º). O pagamento deve ser feito até <strong>2 dias antes</strong> do início (art. 145).</p>` },
      { h: 'Como calcular as férias', html: `<ol><li>Divida o salário por 30 e multiplique pelos dias de férias.</li><li>Some <strong>1/3</strong> desse valor (art. 7º, XVII, da Constituição).</li><li>Desconte o INSS e o Imposto de Renda sobre férias + 1/3.</li><li>Se vender dias (abono pecuniário, art. 143), some o valor deles com 1/3. O abono é isento de INSS e de IR.</li></ol><p>Exemplo: salário de R$ 3.000 e 30 dias de férias = R$ 3.000 + R$ 1.000 (1/3) = R$ 4.000 brutos.</p>` },
      { h: 'Faltas diminuem as férias', html: `<table><thead><tr><th>Faltas injustificadas no período aquisitivo</th><th>Dias de férias</th></tr></thead><tbody><tr><td>Até 5</td><td>30 dias</td></tr><tr><td>6 a 14</td><td>24 dias</td></tr><tr><td>15 a 23</td><td>18 dias</td></tr><tr><td>24 a 32</td><td>12 dias</td></tr><tr><td>Mais de 32</td><td>Perde o direito</td></tr></tbody></table><p>Fonte: art. 130 da CLT.</p>` }
    ],
    faq: [
      ['Posso vender 10 dias de férias?', 'Sim. O empregado pode converter 1/3 das férias (até 10 dias) em abono pecuniário, se pedir até 15 dias antes do fim do período aquisitivo (art. 143 da CLT).'],
      ['Quando a empresa deve pagar as férias?', 'Até 2 dias antes do início das férias (art. 145 da CLT). O atraso pode gerar pagamento em dobro, conforme entendimento da Justiça do Trabalho.'],
      ['O 1/3 de férias tem desconto?', 'Sim. Férias gozadas + 1/3 têm desconto de INSS e IR. Já o abono pecuniário (dias vendidos) e as férias indenizadas na rescisão são isentos.']
    ],
    artigos: ['ferias-vendendo-10-dias', 'tabela-inss-2026', 'tabela-imposto-de-renda-2026', 'trabalhar-feriado-natal-ano-novo-paga-dobro']
  },

  'decimo-terceiro': {
    intro: 'Informe o salário e a data de admissão: a calculadora conta os avos do 13º pela regra dos 15 dias e mostra a 1ª e a 2ª parcela já com os descontos de INSS e IR de 2026.',
    secoes: [
      { h: 'Datas de pagamento do 13º salário', html: `<p>O 13º é garantido pela Lei 4.090/1962 e pago em duas parcelas (Lei 4.749/1965):</p><ul><li><strong>1ª parcela:</strong> até <strong>30 de novembro</strong>. Equivale à metade do salário, sem descontos. Também pode ser paga junto com as férias, se o empregado pedir em janeiro.</li><li><strong>2ª parcela:</strong> até <strong>20 de dezembro</strong>. É a outra metade, com o desconto do INSS e do IR calculados sobre o 13º inteiro.</li></ul>` },
      { h: 'Como calcular o 13º proporcional', html: `<p>Divida o salário por 12 e multiplique pelos meses trabalhados no ano. O mês em que você trabalhou <strong>15 dias ou mais</strong> conta como mês inteiro. Médias de horas extras, adicional noturno e comissões também entram no 13º.</p><p>Exemplo: quem ganha R$ 2.400 e foi admitido em 10 de abril trabalhou 9 meses (abril conta, pois teve mais de 15 dias). O 13º bruto é R$ 2.400 ÷ 12 × 9 = <strong>R$ 1.800</strong>.</p>` },
      { h: 'Descontos do 13º', html: `<p>O INSS e o Imposto de Renda do 13º são calculados <strong>separadamente</strong> do salário do mês, com as mesmas tabelas. Em 2026, com a nova regra do IR, quem tem 13º de até R$ 5.000 fica isento do imposto.</p>` }
    ],
    faq: [
      ['Quem pediu demissão recebe 13º?', 'Sim. O 13º proporcional é devido no pedido de demissão, na demissão sem justa causa e no acordo. Só quem é demitido por justa causa perde o 13º proporcional.'],
      ['Afastamento pelo INSS desconta do 13º?', 'Os meses de auxílio por incapacidade a partir do 16º dia são pagos pelo INSS como abono anual. Por isso a empresa paga o 13º proporcional ao período em que você trabalhou.'],
      ['A 1ª parcela tem desconto?', 'Não. A primeira parcela é paga sem descontos. INSS e IR são descontados na segunda parcela.']
    ],
    artigos: ['quanto-recebo-de-13-salario', 'tabela-inss-2026', 'tabela-imposto-de-renda-2026']
  },

  'rescisao-domestica': {
    intro: 'Calcule a rescisão da empregada doméstica (ou do caseiro, cuidador, motorista particular) com as regras da Lei Complementar 150/2015: verbas, FGTS de 8% + 3,2% e seguro-desemprego.',
    secoes: [
      { h: 'Quais verbas a empregada doméstica recebe', html: `<p>A doméstica com carteira assinada tem as mesmas verbas rescisórias do trabalhador da CLT: <strong>saldo de salário, aviso prévio proporcional (30 a 90 dias), 13º proporcional, férias vencidas e proporcionais com 1/3</strong>. A diferença está no FGTS e no seguro-desemprego.</p><table><thead><tr><th>Verba</th><th>Sem justa causa</th><th>Pedido de demissão</th><th>Justa causa</th></tr></thead><tbody><tr><td>Saldo de salário</td><td>Sim</td><td>Sim</td><td>Sim</td></tr><tr><td>Aviso prévio indenizado</td><td>Sim</td><td>Não (pode ser descontado se não cumprir)</td><td>Não</td></tr><tr><td>13º proporcional</td><td>Sim</td><td>Sim</td><td>Não</td></tr><tr><td>Férias proporcionais + 1/3</td><td>Sim</td><td>Sim</td><td>Não</td></tr><tr><td>Férias vencidas + 1/3</td><td>Sim</td><td>Sim</td><td>Sim</td></tr><tr><td>Saque do FGTS (8%)</td><td>Sim</td><td>Não</td><td>Não</td></tr><tr><td>Indenização de 3,2%</td><td>Sim</td><td>Volta ao empregador</td><td>Volta ao empregador</td></tr><tr><td>Seguro-desemprego</td><td>Sim (3 parcelas)</td><td>Não</td><td>Não</td></tr></tbody></table>` },
      { h: 'FGTS da doméstica: 8% + 3,2% no lugar da multa de 40%', html: `<p>No emprego doméstico o patrão não paga a multa de 40% na hora da dispensa. Em vez disso, deposita todo mês, pelo DAE do eSocial, <strong>8% de FGTS</strong> e mais <strong>3,2% de indenização compensatória</strong> (art. 22 da LC 150/2015). Na dispensa sem justa causa ou na rescisão indireta, a empregada saca os dois valores. No pedido de demissão, na justa causa, na aposentadoria ou no falecimento, os 3,2% voltam para o empregador.</p>` },
      { h: 'Seguro-desemprego da doméstica', html: `<p>A doméstica dispensada sem justa causa recebe até <strong>3 parcelas de um salário mínimo</strong> (art. 26 da LC 150/2015). É preciso ter trabalhado como doméstica por pelo menos 15 meses nos últimos 24 meses. O pedido é feito do 7º ao 90º dia após a dispensa, pelo app Carteira de Trabalho Digital ou no SINE. Em 2027 o valor da parcela passa a R$ 1.743.</p>` },
      { h: 'Exemplo resolvido', html: `<p>Salário de R$ 1.800, admissão em 01/02/2023 e dispensa sem justa causa em 20/11/2026, com aviso indenizado:</p><ul><li>Saldo de salário (20 dias): R$ 1.200,00</li><li>Aviso prévio de 39 dias (30 + 3 × 3 anos): R$ 2.340,00, com projeção até 29/12/2026</li><li>13º de 2026 (12/12, pela projeção do aviso): R$ 1.800,00</li><li>Férias proporcionais (11/12) + 1/3: R$ 2.200,00</li><li>Total bruto: R$ 7.540,00; INSS de R$ 227,69; líquido estimado de <strong>R$ 7.312,31</strong></li><li>FGTS para saque (8% + 3,2%, estimados): cerca de R$ 10.080, além de 3 parcelas do seguro-desemprego</li></ul>` },
      { h: 'Quem é empregada doméstica', html: `<p>É quem trabalha para pessoa ou família, no âmbito da residência, sem fins lucrativos, <strong>por mais de 2 dias por semana</strong> (art. 1º da LC 150/2015). Inclui cozinheira, babá, cuidadora de idosos, caseiro, jardineiro e motorista particular. A diarista que vai até 2 dias por semana na mesma casa não tem vínculo e não recebe rescisão.</p>` }
    ],
    faq: [['Empregada doméstica tem multa de 40% do FGTS?', 'Não na rescisão. O empregador deposita 3,2% todo mês como indenização compensatória, e esse valor é liberado na dispensa sem justa causa.'], ['Quantas parcelas de seguro-desemprego a doméstica recebe?', 'Até 3 parcelas de um salário mínimo, se tiver 15 meses de trabalho doméstico nos últimos 24 meses.'], ['Doméstica que pede demissão recebe o quê?', 'Saldo de salário, 13º proporcional e férias vencidas e proporcionais com 1/3. Não saca o FGTS e os 3,2% voltam para o empregador.'], ['Qual o prazo para pagar a rescisão da doméstica?', 'Até 10 dias após o fim do contrato, como na CLT.']],
    artigos: ['prazo-pagamento-rescisao', 'direitos-pedido-de-demissao', 'abono-salarial-pis-pasep-2027']
  },

  'salario-bruto': {
    intro: 'Sabe quanto quer receber na conta? Informe o salário líquido e a calculadora encontra o salário bruto que gera esse valor depois do INSS e do Imposto de Renda.',
    secoes: [
      { h: 'Como funciona o cálculo reverso', html: `<p>O INSS é progressivo e o Imposto de Renda tem isenção até R$ 5.000 e redução até R$ 7.350 (Lei 15.270/2025). Por isso não dá para simplesmente somar uma porcentagem ao líquido. A calculadora testa salários brutos até encontrar o que, depois dos descontos, resulta exatamente no líquido que você informou.</p>` },
      { h: 'Exemplos: bruto necessário para cada líquido (sem dependentes)', html: `<table><thead><tr><th>Líquido desejado</th><th>Salário bruto necessário</th></tr></thead><tbody>${tabelaBruto}</tbody></table><p>Valores pela tabela do INSS de 2026 e pelo IR da Lei 15.270/2025.</p>` },
      { h: 'Use na negociação de salário', html: `<p>Em propostas de emprego o valor costuma ser informado em bruto. Antes de aceitar, compare o líquido com o que você recebe hoje e lembre que o vale-transporte pode descontar até 6% do salário. Para comparar com o líquido, use a <a href="/calculadora-salario-liquido/">calculadora de salário líquido</a>.</p>` }
    ],
    faq: [['Quanto preciso ganhar de bruto para receber R$ 3.000 líquidos?', 'R$ 3.282,50 de salário bruto, sem dependentes, pela tabela do INSS de 2026.'], ['Por que o bruto sobe mais rápido acima de R$ 5.000?', 'Porque acima de R$ 5.000 começa a incidir Imposto de Renda, com redução parcial até R$ 7.350.']],
    artigos: ['tabela-imposto-de-renda-2026', 'tabela-inss-2026', 'quinto-dia-util-2027']
  },


  irrf: {
    intro: 'Informe o salário bruto para ver quanto de Imposto de Renda é retido na fonte (IRRF), com a isenção até R$ 5.000, a redução até R$ 7.350 e cada passo da conta: deduções, base, faixa e imposto final.',
    secoes: [
      { h: 'Como o IRRF é calculado no salário, passo a passo', html: `<ol><li><strong>Desconte o INSS</strong> do salário bruto, pela tabela progressiva (7,5% a 14%).</li><li><strong>Some as deduções legais:</strong> INSS, R$ 189,59 por dependente, pensão alimentícia judicial e contribuição à previdência complementar (PGBL ou fundo de pensão) descontada em folha.</li><li><strong>Compare com o desconto simplificado</strong> de R$ 607,20. A fonte usa o que for maior e mais vantajoso para você.</li><li><strong>Aplique a tabela progressiva</strong> à base: alíquota da faixa menos a parcela a deduzir.</li><li><strong>Aplique a redução da Lei 15.270/2025:</strong> até R$ 312,89 para quem ganha até R$ 5.000 (zera o imposto) e R$ 978,62 − 0,133145 × salário bruto entre R$ 5.000,01 e R$ 7.350.</li></ol>` },
      { h: 'Tabela do IRRF 2026 e redução', html: `<table><thead><tr><th>Base de cálculo</th><th>Alíquota</th><th>Parcela a deduzir</th></tr></thead><tbody><tr><td>Até R$ 2.428,80</td><td>Isento</td><td>—</td></tr><tr><td>De R$ 2.428,81 a R$ 2.826,65</td><td>7,5%</td><td>R$ 182,16</td></tr><tr><td>De R$ 2.826,66 a R$ 3.751,05</td><td>15%</td><td>R$ 394,16</td></tr><tr><td>De R$ 3.751,06 a R$ 4.664,68</td><td>22,5%</td><td>R$ 675,49</td></tr><tr><td>Acima de R$ 4.664,68</td><td>27,5%</td><td>R$ 908,73</td></tr></tbody></table><p>A redução é calculada sobre o <strong>salário bruto</strong> (rendimento tributável do mês), não sobre a base. Por isso quem ganha R$ 5.000 não paga nada, mesmo com base de R$ 4.392,80 na faixa de 27,5%. Veja a explicação completa em <a href="/artigos/tabela-imposto-de-renda-2026/">Tabela do Imposto de Renda 2026</a>.</p>` },
      { h: 'Quanto desconta de Imposto de Renda: exemplos', html: `<table><thead><tr><th>Salário bruto</th><th>INSS</th><th>Imposto pela tabela</th><th>Redução</th><th>IRRF</th></tr></thead><tbody><tr><td>R$ 4.000,00</td><td>R$ 368,60</td><td>R$ 114,76</td><td>R$ 114,76</td><td>R$ 0,00</td></tr><tr><td>R$ 5.000,00</td><td>R$ 501,51</td><td>R$ 312,89</td><td>R$ 312,89</td><td>R$ 0,00</td></tr><tr><td>R$ 5.500,00</td><td>R$ 571,51</td><td>R$ 436,79</td><td>R$ 246,32</td><td>R$ 190,47</td></tr><tr><td>R$ 6.000,00</td><td>R$ 641,51</td><td>R$ 564,85</td><td>R$ 179,75</td><td>R$ 385,10</td></tr><tr><td>R$ 7.000,00</td><td>R$ 781,51</td><td>R$ 801,35</td><td>R$ 46,60</td><td>R$ 754,75</td></tr><tr><td>R$ 8.000,00</td><td>R$ 921,51</td><td>R$ 1.037,85</td><td>—</td><td>R$ 1.037,85</td></tr><tr><td>R$ 10.000,00</td><td>R$ 988,09</td><td>R$ 1.569,55</td><td>—</td><td>R$ 1.569,55</td></tr></tbody></table><p>Sem dependentes, pensão ou previdência complementar. Com dois dependentes, o IR de quem ganha R$ 7.000 cai de R$ 754,75 para R$ 650,48.</p>` },
      { h: '13º, férias e rescisão: o IR é separado', html: `<ul><li><strong>13º salário:</strong> tem tributação exclusiva, calculada à parte na 2ª parcela, sem somar ao salário de dezembro. Veja na <a href="/calculadora-13-salario/">calculadora do 13º</a>.</li><li><strong>Férias:</strong> o valor das férias com 1/3 é tributado no mês em que é pago, separado do salário. O abono de férias (venda de 10 dias) é isento. Use a <a href="/calculadora-ferias/">calculadora de férias</a>.</li><li><strong>Rescisão:</strong> aviso prévio indenizado, férias indenizadas e multa do FGTS não pagam IR. Veja na <a href="/calculadora-rescisao/">calculadora de rescisão</a>.</li><li><strong>Vale-transporte e vale-refeição</strong> não entram na base do imposto.</li></ul>` },
      { h: 'E em 2027?', html: `<p>A isenção até R$ 5.000 e a redução até R$ 7.350 da Lei 15.270/2025 continuam valendo em 2027. Mudanças na tabela progressiva dependem de nova lei ou medida provisória; até lá, a tabela acima segue em vigor. O INSS de 2027, que entra na base do IR, depende da portaria publicada em janeiro: até sair, esta calculadora usa a tabela de 2026 e avisa no resultado.</p><p>A retenção mensal não substitui a declaração anual. Quem teve mais de um emprego no ano pode ter imposto a pagar ou a restituir na declaração.</p>` }
    ],
    faq: [['Quem ganha até R$ 5 mil paga Imposto de Renda no salário?', 'Não. Desde janeiro de 2026, a redução da Lei 15.270/2025 zera o imposto retido de quem recebe até R$ 5.000 por mês.'], ['Quanto paga de IR quem ganha R$ 6.000?', 'Sem dependentes, cerca de R$ 385,10 por mês em 2026: imposto de R$ 564,85 pela tabela menos a redução de R$ 179,75.'], ['A partir de quanto o salário não tem mais redução do IR?', 'Acima de R$ 7.350 por mês a redução é zero e vale só a tabela progressiva.'], ['Quanto deduz cada dependente no Imposto de Renda?', 'R$ 189,59 por mês na base do IRRF.'], ['Pensão alimentícia reduz o Imposto de Renda?', 'Sim, quando fixada por decisão judicial ou escritura pública. O valor pago sai da base de cálculo do imposto.']],
    artigos: ['tabela-imposto-de-renda-2026', 'tabela-inss-2026', 'salario-minimo-2027']
  },
  inss: {
    intro: 'Digite o salário bruto para ver quanto o INSS desconta, com a conta de cada faixa da tabela progressiva e a alíquota que você paga de verdade.',
    secoes: [
      { h: 'Tabela do INSS 2026 para empregados', html: `<table><thead><tr><th>Faixa de salário</th><th>Alíquota</th></tr></thead><tbody><tr><td>Até R$ 1.621,00</td><td>7,5%</td></tr><tr><td>De R$ 1.621,01 a R$ 2.902,84</td><td>9%</td></tr><tr><td>De R$ 2.902,85 a R$ 4.354,27</td><td>12%</td></tr><tr><td>De R$ 4.354,28 a R$ 8.475,55</td><td>14%</td></tr></tbody></table><p>Vale para empregados com carteira, domésticos e trabalhadores avulsos (Portaria Interministerial MPS/MF nº 13/2026). Acima do teto de R$ 8.475,55 o desconto não aumenta: fica em R$ 988,09.</p>` },
      { h: 'Exemplo resolvido: salário de R$ 3.000', html: `<p>O INSS é <strong>progressivo</strong>: cada alíquota vale só para a parte do salário dentro da faixa.</p><ol><li>Primeira faixa: R$ 1.621,00 × 7,5% = <strong>R$ 121,57</strong></li><li>Segunda faixa: (R$ 2.902,84 − R$ 1.621,00) × 9% = <strong>R$ 115,37</strong></li><li>Terceira faixa: (R$ 3.000,00 − R$ 2.902,84) × 12% = <strong>R$ 11,66</strong></li><li>Total: <strong>R$ 248,60</strong>, ou 8,29% do salário (alíquota efetiva).</li></ol><p>Por isso é errado multiplicar o salário inteiro por 12%: o desconto seria R$ 360, mais que o devido.</p>` },
      { h: 'O que entra na base do INSS', html: `<ul><li><strong>Entram:</strong> salário, horas extras, adicional noturno, insalubridade, periculosidade, comissões, DSR sobre variáveis, férias gozadas com 1/3 e 13º (calculado separado).</li><li><strong>Não entram:</strong> vale-transporte, vale-refeição e alimentação, abono de férias (venda de 10 dias), férias indenizadas na rescisão e o aviso prévio indenizado, conforme a jurisprudência do STJ e o entendimento da Receita.</li></ul><p>O desconto do INSS também reduz a base do Imposto de Renda. Para ver o líquido completo, use a <a href="/calculadora-salario-liquido/">calculadora de salário líquido</a>.</p>` },
      { h: 'E a tabela do INSS de 2027?', html: `<p>A tabela muda todo ano em janeiro, por portaria dos Ministérios da Previdência e da Fazenda: a primeira faixa acompanha o novo salário mínimo (R$ 1.743 em 2027) e as demais são corrigidas pela inflação (INPC). Até a publicação, esta calculadora usa a tabela de 2026 e avisa no resultado.</p>` }
    ],
    faq: [['Quanto desconta de INSS quem ganha um salário mínimo?', 'Em 2026, 7,5% de R$ 1.621,00: R$ 121,57.'], ['Qual o desconto máximo do INSS em 2026?', 'R$ 988,09, para salários a partir do teto de R$ 8.475,55.'], ['O INSS é calculado sobre o salário inteiro na alíquota da faixa?', 'Não. Cada alíquota incide só sobre a parte do salário dentro da faixa. Por isso a alíquota efetiva é menor que a nominal.'], ['Vale-transporte entra no cálculo do INSS?', 'Não. O vale-transporte não é salário e não tem desconto de INSS. O desconto de até 6% do VT é outro, feito pela empresa.']],
    artigos: ['tabela-inss-2026', 'tabela-imposto-de-renda-2026', 'quinto-dia-util-2027']
  },

  'salario-liquido': {
    intro: 'Informe seu salário bruto para ver o salário líquido de 2026, já com a nova regra do Imposto de Renda: isenção para quem ganha até R$ 5.000 e redução do imposto até R$ 7.350.',
    secoes: [
      { h: 'Como chegar ao salário líquido', html: `<ol><li><strong>INSS:</strong> aplique as alíquotas progressivas de 7,5% a 14%, faixa por faixa. O desconto máximo em 2026 é R$ 988,09.</li><li><strong>Base do IR:</strong> salário − INSS − R$ 189,59 por dependente. Também é possível usar o desconto simplificado de R$ 607,20, se for mais vantajoso.</li><li><strong>IRRF:</strong> aplique a tabela progressiva e, em seguida, a redução da Lei 15.270/2025. Veja a conta detalhada, com pensão e previdência, na <a href="/calculadora-imposto-de-renda-salario/">calculadora de Imposto de Renda</a>.</li><li><strong>Outros descontos:</strong> vale-transporte (até 6% do salário), plano de saúde, pensão etc.</li></ol>` },
      { h: 'Exemplos de salário líquido em 2026', html: `<table><thead><tr><th>Salário bruto</th><th>INSS</th><th>IRRF</th><th>Líquido*</th></tr></thead><tbody><tr><td>R$ 1.621,00</td><td>R$ 121,57</td><td>R$ 0,00</td><td>R$ 1.499,43</td></tr><tr><td>R$ 3.000,00</td><td>R$ 248,60</td><td>R$ 0,00</td><td>R$ 2.751,40</td></tr><tr><td>R$ 5.000,00</td><td>R$ 501,51</td><td>R$ 0,00</td><td>R$ 4.498,49</td></tr></tbody></table><p>*Sem dependentes e sem outros descontos.</p>` }
    ],
    faq: [
      ['Quem ganha R$ 5 mil paga Imposto de Renda em 2026?', 'Não. Com a Lei 15.270/2025, quem recebe até R$ 5.000 por mês tem uma redução que zera o imposto retido. Entre R$ 5.000,01 e R$ 7.350 a redução é parcial.'],
      ['Qual o desconto máximo do INSS em 2026?', 'R$ 988,09, para quem ganha a partir do teto de R$ 8.475,55.']
    ],
    artigos: ['tabela-inss-2026', 'tabela-imposto-de-renda-2026', 'salario-minimo-2026']
  },

  'valor-dia-hora': {
    intro: 'Calcule quanto vale um dia e uma hora de trabalho pelo salário mínimo de 2027 (R$ 1.743), pelo de 2026 ou pelo seu salário, com o divisor da nova jornada de 42 horas.',
    secoes: [
      { h: 'Como se calcula o valor do dia e da hora', html: `<p><strong>Valor do dia</strong> = salário mensal ÷ 30. A CLT considera o mês com 30 dias para o mensalista (art. 64), inclusive no saldo de salário da rescisão.</p><p><strong>Valor da hora</strong> = salário mensal ÷ divisor. Com a Emenda Constitucional 141/2026, a jornada máxima caiu de 44 para 42 horas semanais em 16/12/2026, e o divisor passou de 220 para <strong>210</strong>. Em 16/12/2027 a jornada cai para 40 horas e o divisor para 200.</p>` },
      { h: 'Valores com o salário mínimo', html: `<table><thead><tr><th></th><th>2026 (R$ 1.621)</th><th>2027 (R$ 1.743)</th></tr></thead><tbody><tr><td>Por dia</td><td>R$ 54,04 (decreto)</td><td>R$ 58,10</td></tr><tr><td>Por hora, divisor 220 (até 15/12/2026)</td><td>R$ 7,37</td><td>—</td></tr><tr><td>Por hora, divisor 210 (42 h)</td><td>R$ 7,72</td><td>R$ 8,30</td></tr><tr><td>Por hora, divisor 200 (40 h, a partir de 16/12/2027)</td><td>—</td><td>R$ 8,72</td></tr></tbody></table><p>O salário mínimo de R$ 1.743 vale a partir de 1º de janeiro de 2027, conforme confirmado pelo governo federal. O decreto que oficializa o valor estava previsto para antes do Natal de 2026.</p>` }
    ],
    faq: [
      ['Qual o valor do dia de trabalho com o salário mínimo de 2027?', 'R$ 58,10 (R$ 1.743 ÷ 30).'],
      ['Qual o valor da hora do salário mínimo em 2027?', 'R$ 8,30 com o divisor 210 da jornada de 42 horas. A partir de 16/12/2027, com a jornada de 40 horas, sobe para R$ 8,72.'],
      ['A diária de um trabalhador avulso é calculada assim?', 'Não necessariamente. Diaristas e autônomos combinam o próprio valor. A conta salário ÷ 30 serve para quem tem salário mensal, por exemplo no desconto de faltas e no saldo de salário.']
    ],
    artigos: ['salario-minimo-2027', 'jornada-42-horas-divisor-210', 'trabalhar-feriado-natal-ano-novo-paga-dobro']
  },

  'horas-extras': {
    intro: 'Calcule o valor das horas extras a 50% (dias úteis) e a 100% (domingos e feriados), e o reflexo no descanso semanal remunerado (DSR).',
    secoes: [
      { h: 'O que diz a lei sobre horas extras', html: `<ul><li>A Constituição garante adicional de <strong>no mínimo 50%</strong> sobre a hora normal (art. 7º, XVI).</li><li>O limite é de <strong>2 horas extras por dia</strong> (art. 59 da CLT).</li><li>O trabalho em domingos e feriados sem folga compensatória é pago em <strong>dobro (100%)</strong>, conforme a Lei 605/1949 e a Súmula 146 do TST.</li><li>As horas extras habituais refletem no DSR (Súmula 172 do TST), nas férias, no 13º, no FGTS e no aviso prévio.</li><li>A convenção coletiva da sua categoria pode prever percentuais maiores.</li></ul>` },
      { h: 'Fórmula da hora extra', html: `<p><strong>Valor da hora</strong> = salário ÷ divisor da jornada. Desde 16/12/2026 a jornada máxima é de 42 h semanais e o divisor é <strong>210</strong> (até 15/12/2026 era 220; a partir de 16/12/2027 será 200), conforme a EC 141/2026 e o decreto que a regulamentou.<br><strong>Hora extra 50%</strong> = valor da hora × 1,5.<br><strong>DSR</strong> = (total de horas extras ÷ dias úteis) × domingos e feriados.</p><p>Exemplo: salário de R$ 2.100 ÷ 210 = R$ 10,00 por hora. A hora extra a 50% vale R$ 15,00. Dez horas extras somam R$ 150,00, mais o reflexo no DSR. Se a sua convenção coletiva ou o seu contrato prevê um divisor menor, vale o mais favorável a você.</p>` }
    ],
    faq: [
      ['Banco de horas pode substituir o pagamento?', 'Sim, se houver acordo individual escrito (compensação em até 6 meses) ou acordo/convenção coletiva (até 1 ano). Horas não compensadas devem ser pagas como extras na rescisão.'],
      ['Cargo de confiança recebe hora extra?', 'Gerentes com poder de gestão e gratificação de pelo menos 40% ficam fora do controle de jornada (art. 62, II, da CLT) e, em regra, não recebem horas extras.']
    ],
    artigos: ['jornada-42-horas-divisor-210', 'direitos-demissao-sem-justa-causa', 'trabalhar-feriado-natal-ano-novo-paga-dobro']
  },

  fgts: {
    intro: 'Estime o saldo do FGTS, o depósito mensal de 8% e quanto você pode sacar na saída, incluindo a multa de 40% na demissão sem justa causa.',
    secoes: [
      { h: 'Como funciona o FGTS', html: `<p>O Fundo de Garantia do Tempo de Serviço (Lei 8.036/1990) é um depósito mensal de <strong>8% do salário</strong> feito pela empresa em uma conta na Caixa em nome do trabalhador. Para aprendizes, o depósito é de 2%. O valor não é descontado do salário. O 13º e as férias também têm depósito de FGTS.</p>` },
      { h: 'Quando é possível sacar o FGTS', html: `<ul><li>Demissão sem justa causa: saldo total + multa de 40%.</li><li>Acordo (art. 484-A da CLT): até 80% do saldo + multa de 20%.</li><li>Aposentadoria, compra da casa própria, doenças graves, calamidade e saque-aniversário.</li><li>Pedido de demissão e justa causa: o saldo fica na conta e não pode ser sacado.</li></ul><p>Confira o saldo real no aplicativo <strong>FGTS</strong> da Caixa e use esse valor na calculadora para ter um resultado preciso.</p>` }
    ],
    faq: [
      ['A multa de 40% é sobre o saldo atual?', 'A multa é calculada sobre todos os depósitos feitos durante o contrato, com correção, mesmo que você já tenha sacado parte do saldo.'],
      ['A empresa não depositou meu FGTS. O que fazer?', 'Consulte o extrato no app FGTS. Se faltarem depósitos, você pode denunciar ao Ministério do Trabalho ou cobrar na Justiça do Trabalho, inclusive com o contrato ainda em vigor.']
    ],
    artigos: ['multa-40-fgts-como-calcular', 'direitos-demissao-sem-justa-causa', 'prazo-pagamento-rescisao']
  },

  'seguro-desemprego': {
    intro: 'Informe seus três últimos salários e o tempo trabalhado para saber o valor de cada parcela e quantas parcelas do seguro-desemprego você vai receber em 2026.',
    secoes: [
      { h: 'Tabela do seguro-desemprego 2026', html: `<table><thead><tr><th>Média dos 3 últimos salários</th><th>Valor da parcela</th></tr></thead><tbody><tr><td>Até R$ 2.222,17</td><td>Média × 0,8</td></tr><tr><td>De R$ 2.222,18 a R$ 3.703,99</td><td>(Média − R$ 2.222,17) × 0,5 + R$ 1.777,74</td></tr><tr><td>Acima de R$ 3.703,99</td><td>R$ 2.518,65 (teto)</td></tr></tbody></table><p>Nenhuma parcela pode ser menor que o salário mínimo de R$ 1.621,00. A tabela foi divulgada pelo Ministério do Trabalho e vale desde 11/01/2026.</p>` },
      { h: 'Quantas parcelas e quem tem direito', html: `<table><thead><tr><th>Solicitação</th><th>Carência mínima</th><th>Parcelas</th></tr></thead><tbody><tr><td>1ª vez</td><td>12 meses nos últimos 18</td><td>4 parcelas (12 a 23 meses) ou 5 (24 meses ou mais)</td></tr><tr><td>2ª vez</td><td>9 meses nos últimos 12</td><td>3 (9 a 11 meses), 4 (12 a 23) ou 5 (24 ou mais)</td></tr><tr><td>3ª vez em diante</td><td>6 meses</td><td>3 (6 a 11 meses), 4 (12 a 23) ou 5 (24 ou mais)</td></tr></tbody></table><p>Tem direito quem foi <strong>demitido sem justa causa</strong> (ou teve rescisão indireta), não tem renda própria suficiente e não recebe outro benefício do INSS, exceto pensão por morte e auxílio-acidente (Lei 7.998/1990). O pedido é feito de <strong>7 a 120 dias</strong> após a demissão, pelo app Carteira de Trabalho Digital ou pelo gov.br.</p>` }
    ],
    faq: [
      ['Quem faz acordo com a empresa recebe seguro-desemprego?', 'Não. Na rescisão por acordo (art. 484-A da CLT), o trabalhador não tem direito ao seguro-desemprego.'],
      ['Qual o valor máximo do seguro-desemprego em 2026?', 'R$ 2.518,65 por parcela, para quem teve média salarial acima de R$ 3.703,99.']
    ],
    artigos: ['seguro-desemprego-2026', 'direitos-demissao-sem-justa-causa', 'abono-salarial-pis-pasep-2027']
  },

  'aviso-previo': {
    intro: 'Descubra quantos dias de aviso prévio você tem pela Lei 12.506/2011, a data projetada do fim do contrato e o valor do aviso indenizado.',
    secoes: [
      { h: 'Tabela do aviso prévio proporcional', html: `<table><thead><tr><th>Tempo de empresa</th><th>Dias de aviso</th></tr></thead><tbody><tr><td>Menos de 1 ano</td><td>30</td></tr><tr><td>1 ano</td><td>33</td></tr><tr><td>2 anos</td><td>36</td></tr><tr><td>5 anos</td><td>45</td></tr><tr><td>10 anos</td><td>60</td></tr><tr><td>15 anos</td><td>75</td></tr><tr><td>20 anos ou mais</td><td>90</td></tr></tbody></table><p>A regra é de 30 dias + 3 dias por ano completo, até o máximo de 90 dias.</p>` },
      { h: 'Aviso trabalhado e aviso indenizado', html: `<p>No <strong>aviso trabalhado</strong> dado pela empresa, o empregado escolhe entre sair 2 horas mais cedo todos os dias ou faltar 7 dias corridos no final do aviso, sem desconto (art. 488 da CLT). No <strong>aviso indenizado</strong>, a empresa paga os dias sem que você trabalhe, e esse período conta como tempo de serviço.</p><p>Segundo o entendimento do TST, a proporcionalidade é um direito do trabalhador. Quando é o empregado que pede demissão, o aviso que ele deve cumprir é de 30 dias.</p>` }
    ],
    faq: [
      ['Se eu pedir demissão, preciso cumprir 90 dias?', 'Não. Para quem pede demissão, o aviso é de 30 dias. Se não cumprir, a empresa pode descontar o valor de um salário (art. 487, §2º, da CLT).'],
      ['A empresa pode me dispensar do aviso?', 'Sim. Quando a empresa dispensa, o aviso vira indenizado e é pago na rescisão.']
    ],
    artigos: ['direitos-demissao-sem-justa-causa', 'direitos-pedido-de-demissao']
  },

  'adicional-noturno': {
    intro: 'Calcule o adicional noturno de 20% com a hora noturna reduzida de 52 minutos e 30 segundos, como manda a CLT para o trabalhador urbano.',
    secoes: [
      { h: 'Regras do adicional noturno', html: `<ul><li><strong>Urbano:</strong> o trabalho das 22h às 5h tem adicional de <strong>20%</strong> e hora reduzida de 52min30s (art. 73 da CLT). Assim, 7 horas de relógio equivalem a 8 horas noturnas.</li><li><strong>Rural:</strong> adicional de <strong>25%</strong>, das 21h às 5h na lavoura e das 20h às 4h na pecuária (Lei 5.889/1973). Não há hora reduzida.</li><li>Se a jornada noturna continuar depois das 5h, as horas seguintes também recebem o adicional (Súmula 60 do TST).</li><li>O adicional pago com habitualidade entra no cálculo de férias, 13º, FGTS e aviso prévio.</li></ul>` }
    ],
    faq: [
      ['Doméstica recebe adicional noturno?', 'Sim. A Lei Complementar 150/2015 garante adicional de 20% e hora reduzida para o trabalho doméstico entre 22h e 5h.']
    ],
    artigos: ['insalubridade-e-periculosidade-diferencas']
  },

  insalubridade: {
    intro: 'Calcule o adicional de insalubridade de 10%, 20% ou 40% sobre o salário mínimo de 2026 (R$ 1.621,00), ou sobre o salário base quando a convenção coletiva prever.',
    secoes: [
      { h: 'O que é insalubridade', html: `<p><strong>Atividade insalubre</strong> é aquela que expõe o trabalhador a agentes nocivos à saúde acima dos limites de tolerância (art. 189 da CLT). A lista dos agentes e dos limites está na <strong>Norma Regulamentadora 15 (NR-15)</strong> do Ministério do Trabalho. Exemplos:</p><ul><li><strong>Agentes físicos:</strong> ruído, calor, frio, umidade, vibração e radiações.</li><li><strong>Agentes químicos:</strong> poeiras minerais, solventes, fumos metálicos, hidrocarbonetos, entre outros.</li><li><strong>Agentes biológicos:</strong> contato com pacientes em isolamento, lixo urbano, esgoto e laboratórios.</li></ul>` },
      { h: 'Graus e valores em 2026', html: `<table><thead><tr><th>Grau</th><th>Percentual</th><th>Valor sobre o salário mínimo de R$ 1.621</th></tr></thead><tbody><tr><td>Mínimo</td><td>10%</td><td>R$ 162,10</td></tr><tr><td>Médio</td><td>20%</td><td>R$ 324,20</td></tr><tr><td>Máximo</td><td>40%</td><td>R$ 648,40</td></tr></tbody></table><p>O art. 192 da CLT usa o salário mínimo como base. O STF (Súmula Vinculante 4) proibiu que o salário mínimo seja usado como indexador, mas também impediu que o Judiciário escolha outra base. Por isso, na prática, o salário mínimo continua sendo usado, exceto quando a convenção coletiva ou o contrato preveem uma base maior.</p>` },
      { h: 'Quem define se há insalubridade', html: `<p>A caracterização exige <strong>avaliação técnica</strong> feita por engenheiro de segurança do trabalho ou médico do trabalho (art. 195 da CLT). Essa avaliação é registrada em laudo, como o LTCAT, ou feita em perícia judicial. Quando o EPI fornecido elimina o agente nocivo, o adicional deixa de ser devido (art. 191 da CLT e Súmula 80 do TST). O EPI precisa ter Certificado de Aprovação, ser trocado e ter o uso fiscalizado.</p>` }
    ],
    faq: [
      ['Posso receber insalubridade e periculosidade juntas?', 'Não. O art. 193, §2º, da CLT manda o trabalhador escolher o adicional mais vantajoso, e o TST confirmou esse entendimento em 2019 (tema repetitivo).'],
      ['Insalubridade entra no cálculo de férias e 13º?', 'Sim. O adicional pago com habitualidade integra a remuneração para férias, 13º, FGTS, horas extras e aviso prévio.'],
      ['Insalubridade dá direito à aposentadoria especial?', 'São coisas diferentes. A aposentadoria especial depende da exposição comprovada no PPP e de regras próprias do INSS. Receber o adicional não garante aposentadoria especial.']
    ],
    artigos: ['insalubridade-sobre-salario-minimo', 'insalubridade-e-periculosidade-diferencas']
  },

  periculosidade: {
    intro: 'Calcule o adicional de periculosidade de 30% sobre o salário base, garantido pelo art. 193 da CLT a quem trabalha exposto a risco acentuado.',
    secoes: [
      { h: 'Quem tem direito à periculosidade', html: `<p>São consideradas perigosas as atividades com exposição permanente a (art. 193 da CLT e <strong>NR-16</strong>):</p><ul><li><strong>Inflamáveis e explosivos:</strong> frentistas, abastecimento, armazenamento de combustíveis e paióis.</li><li><strong>Energia elétrica:</strong> trabalho em sistemas elétricos de potência e próximo a instalações energizadas.</li><li><strong>Roubos e violência física:</strong> vigilantes e profissionais de segurança pessoal ou patrimonial.</li><li><strong>Motocicleta:</strong> motoboys e quem usa moto em vias públicas para trabalhar (Lei 12.997/2014).</li><li><strong>Radiações ionizantes</strong> e substâncias radioativas, conforme portaria do Ministério do Trabalho.</li></ul>` },
      { h: 'Como calcular o adicional', html: `<p>O adicional é de <strong>30% sobre o salário base</strong>, sem incluir gratificações, prêmios ou participação nos lucros (art. 193, §1º). Exemplo: salário base de R$ 3.000 gera adicional de R$ 900, e a remuneração passa a R$ 3.900.</p><p>Assim como na insalubridade, a caracterização depende de perícia ou de laudo técnico. O adicional pago com habitualidade reflete nas férias, no 13º, no FGTS e nas horas extras.</p>` }
    ],
    faq: [
      ['Exposição eventual dá direito à periculosidade?', 'A Súmula 364 do TST garante o adicional para exposição permanente ou intermitente. Contato apenas eventual ou por tempo extremamente reduzido não dá direito.'],
      ['Motoboy tem direito a 30%?', 'Sim. O §4º do art. 193 da CLT incluiu as atividades de trabalhador em motocicleta entre as perigosas.']
    ],
    artigos: ['insalubridade-e-periculosidade-diferencas']
  }
};
