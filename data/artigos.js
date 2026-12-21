// Artigos do blog — cada um mira uma busca comum no Google.
const brl = v => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const tabela13 = `<table><thead><tr><th>Meses trabalhados</th><th>Salário R$ 1.621</th><th>Salário R$ 2.000</th><th>Salário R$ 3.000</th></tr></thead><tbody>${Array.from({ length: 12 }, (_, i) => i + 1).map(m => `<tr><td>${m} ${m === 1 ? 'mês' : 'meses'}</td>${[1621, 2000, 3000].map(sal => `<td>${brl(sal / 12 * m)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;

const tabelaAbono = `<table><thead><tr><th>Meses trabalhados em 2025</th><th>Valor aproximado do abono</th></tr></thead><tbody>${Array.from({ length: 12 }, (_, i) => i + 1).map(m => `<tr><td>${m} ${m === 1 ? 'mês' : 'meses'}</td><td>${brl(1743 / 12 * m)}</td></tr>`).join('')}</tbody></table>`;
const tabelaFeriado = [1743, 2100, 3000, 4500].map(sal => `<tr><td>${brl(sal)}</td><td>${brl(sal / 30)}</td><td>${brl(sal / 30 * 2)}</td></tr>`).join('');

// Calendário 2027: feriados nacionais e 5º dia útil (calculados, não digitados à mão).
const pascoa = ano => { const a = ano % 19, b = Math.floor(ano / 100), c = ano % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451), mes = Math.floor((h + l - 7 * m + 114) / 31), dia = ((h + l - 7 * m + 114) % 31) + 1; return new Date(Date.UTC(ano, mes - 1, dia)); };
const addDias = (d, n) => new Date(d.getTime() + n * 864e5);
const iso = d => d.toISOString().slice(0, 10);
const DIAS = ['domingo', 'segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado'];
const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const fmt = d => `${String(d.getUTCDate()).padStart(2, '0')}/${String(d.getUTCMonth() + 1).padStart(2, '0')}`;
const P27 = pascoa(2027);
const feriados2027 = [['2027-01-01', 'Confraternização Universal'], [iso(addDias(P27, -2)), 'Paixão de Cristo (Sexta-feira Santa)'], ['2027-04-21', 'Tiradentes'], ['2027-05-01', 'Dia do Trabalho'], ['2027-09-07', 'Independência do Brasil'], ['2027-10-12', 'Nossa Senhora Aparecida'], ['2027-11-02', 'Finados'], ['2027-11-15', 'Proclamação da República'], ['2027-11-20', 'Dia Nacional de Zumbi e da Consciência Negra'], ['2027-12-25', 'Natal']].map(([d, n]) => [new Date(`${d}T00:00:00Z`), n]);
const facultativos2027 = [[addDias(P27, -48), 'Carnaval (segunda-feira)'], [addDias(P27, -47), 'Carnaval (terça-feira)'], [addDias(P27, -46), 'Quarta-feira de Cinzas (até as 14h, no serviço público)'], [addDias(P27, 60), 'Corpus Christi']];
const feriadoSet = new Set([...feriados2027.map(([d]) => iso(d)), '2028-01-01']);
const quintoDiaUtil = (ano, mes) => { let d = new Date(Date.UTC(ano, mes, 1)), n = 0; for (;;) { if (d.getUTCDay() !== 0 && !feriadoSet.has(iso(d))) n += 1; if (n === 5) return d; d = addDias(d, 1); } };
const prolongado = d => { const w = d.getUTCDay(); return w === 1 || w === 5 ? 'Fim de semana prolongado' : w === 2 || w === 4 ? 'Possível emenda (ponte)' : w === 0 || w === 6 ? 'Cai no fim de semana' : 'Meio da semana'; };
const tabelaFeriados = `<table><thead><tr><th>Data</th><th>Dia da semana</th><th>Feriado nacional</th><th>Folga</th></tr></thead><tbody>${feriados2027.map(([d, n]) => `<tr><td>${fmt(d)}</td><td>${DIAS[d.getUTCDay()]}</td><td>${n}</td><td>${prolongado(d)}</td></tr>`).join('')}</tbody></table>`;
const tabelaFacultativos = `<table><thead><tr><th>Data</th><th>Dia da semana</th><th>Ponto facultativo</th></tr></thead><tbody>${facultativos2027.map(([d, n]) => `<tr><td>${fmt(d)}</td><td>${DIAS[d.getUTCDay()]}</td><td>${n}</td></tr>`).join('')}</tbody></table>`;
const tabelaQuinto = `<table><thead><tr><th>Salário referente a</th><th>Pago até (5º dia útil)</th><th>Dia da semana</th></tr></thead><tbody>${Array.from({ length: 12 }, (_, i) => { const d = quintoDiaUtil(i === 11 ? 2028 : 2027, (i + 1) % 12); return `<tr><td>${MESES[i]} de 2027</td><td>${String(d.getUTCDate()).padStart(2, '0')}/${String(d.getUTCMonth() + 1).padStart(2, '0')}/${d.getUTCFullYear()}</td><td>${DIAS[d.getUTCDay()]}</td></tr>`; }).join('')}</tbody></table>`;
const dez2026 = quintoDiaUtil(2027, 0);

export const artigos = [
  {
    slug: 'feriados-2027', titulo: 'Feriados 2027: calendário completo, feriados prolongados e quem trabalha recebe em dobro?',
    descricao: 'Lista dos 10 feriados nacionais de 2027 com o dia da semana, os feriadões, Carnaval e Corpus Christi (pontos facultativos) e o que a CLT diz sobre trabalhar no feriado.',
    calculadora: 'horas-extras', data: '2026-12-21',
    html: `<p>Em 2027 o Brasil tem <strong>10 feriados nacionais</strong> previstos em lei. Três caem no sábado (Dia do Trabalho, Consciência Negra e Natal). Ano-Novo, Sexta-feira Santa e Proclamação da República emendam com o fim de semana, e Independência, Nossa Senhora Aparecida e Finados caem numa terça-feira, o que favorece a emenda.</p>
<h2>Feriados nacionais de 2027</h2>${tabelaFeriados}
<p>As datas seguem as Leis 662/1949, 6.802/1980, 9.093/1995 e 14.759/2023 (Consciência Negra). A data da Sexta-feira Santa muda a cada ano porque depende da Páscoa, que em 2027 cai em 28 de março.</p>
<h2>Carnaval e Corpus Christi são feriado?</h2><p>Não em todo o país. Carnaval e Corpus Christi são <strong>pontos facultativos</strong> no serviço público federal. Na empresa privada, só há folga se houver lei estadual ou municipal que torne a data feriado, previsão em convenção coletiva ou liberação do empregador.</p>${tabelaFacultativos}
<p>O governo federal publica a lista oficial de feriados e pontos facultativos de 2027 em portaria do Ministério da Gestão, normalmente no fim de dezembro. Estados e municípios têm feriados próprios, como 9 de julho em São Paulo e 20 de janeiro (São Sebastião) no Rio de Janeiro.</p>
<h2>Trabalhar no feriado: o que diz a lei</h2><p>No feriado, o empregado tem direito ao descanso remunerado (Lei 605/1949). Se precisar trabalhar, a empresa deve dar outra folga ou pagar o dia <strong>em dobro</strong> (Súmula 146 do TST). No comércio, o trabalho em feriados depende de convenção coletiva (Lei 10.101/2000, art. 6º-A). Veja exemplos de cálculo em <a href="/artigos/trabalhar-feriado-natal-ano-novo-paga-dobro/">Trabalhar no feriado paga em dobro?</a></p>
<h2>Emenda de feriado (ponte) é obrigatória?</h2><p>Não. A empresa pode liberar a segunda ou a sexta-feira entre o feriado e o fim de semana, mas não é obrigada. Quando libera, pode pedir a compensação das horas, desde que isso esteja combinado por escrito, em geral em banco de horas ou acordo de compensação.</p>
<h2>Feriado e o pagamento do salário</h2><p>Feriados não são dias úteis e empurram o prazo do salário. Confira as datas em <a href="/artigos/quinto-dia-util-2027/">Quinto dia útil 2027</a>.</p>`,
    faq: [['Quantos feriados nacionais tem 2027?', 'Dez: 1º/01, 26/03 (Sexta-feira Santa), 21/04, 1º/05, 07/09, 12/10, 02/11, 15/11, 20/11 e 25/12.'], ['Quando é o Carnaval de 2027?', 'Segunda e terça-feira, 8 e 9 de fevereiro de 2027. É ponto facultativo, não feriado nacional.'], ['Quais feriados de 2027 caem no fim de semana?', 'Dia do Trabalho (1º/05), Consciência Negra (20/11) e Natal (25/12) caem no sábado.'], ['Quem trabalha no feriado recebe em dobro?', 'Sim, se a empresa não der outra folga no lugar (Súmula 146 do TST).']]
  },
  {
    slug: 'quinto-dia-util-2027', titulo: 'Quinto dia útil 2027: tabela com a data do pagamento do salário em cada mês',
    descricao: 'Veja até quando o salário deve ser pago em cada mês de 2027 (5º dia útil), por que o sábado conta, o que fazer se o salário atrasar e a multa por atraso.',
    calculadora: 'salario-liquido', data: '2026-12-21',
    html: `<p>Quem recebe salário por mês deve ser pago <strong>até o 5º dia útil do mês seguinte</strong> ao trabalhado (art. 459, §1º, da CLT). O salário de dezembro de 2026 deve cair até <strong>07/01/2027</strong>, porque 1º de janeiro é feriado.</p>
<h2>Calendário do quinto dia útil em 2027</h2>${tabelaQuinto}
<p>Na contagem, o <strong>sábado conta como dia útil</strong>; domingos e feriados nacionais, não. Feriados estaduais e municipais podem empurrar a data na sua cidade. Se a empresa paga por depósito e o prazo cai no sábado, ela deve garantir que o dinheiro esteja disponível até esse dia; na prática, muitas antecipam para a sexta-feira.</p>
<h2>Como contar o quinto dia útil</h2><ol><li>Comece no dia 1º do mês seguinte ao trabalhado.</li><li>Pule domingos e feriados.</li><li>Conte segunda a sábado até chegar ao quinto dia.</li></ol><p>Exemplo: em maio de 2027, o dia 1º é feriado (sábado) e o dia 2 é domingo. Contando de 3 a 7 de maio, o 5º dia útil é <strong>sexta-feira, 07/05</strong>.</p>
<h2>O que vale pela convenção ou pelo contrato</h2><p>O 5º dia útil é o prazo máximo. Convenções coletivas e contratos podem fixar uma data anterior, e o adiantamento quinzenal (vale) só existe se estiver previsto. Para quem recebe por semana ou quinzena, o pagamento deve sair até o 5º dia após o vencimento.</p>
<h2>Salário atrasado: o que fazer</h2><ul><li>Atrasos podem gerar multa prevista na convenção coletiva e correção do valor.</li><li>Atraso repetido (mora salarial) é motivo de <a href="/artigos/rescisao-indireta/">rescisão indireta</a>, com os mesmos direitos da demissão sem justa causa.</li><li>Você pode denunciar no canal do Ministério do Trabalho (gov.br) ou procurar o sindicato.</li></ul>
<p>Quer saber quanto cai na conta? Use a <a href="/calculadora-salario-liquido/">calculadora de salário líquido</a>. Veja também os <a href="/artigos/feriados-2027/">feriados de 2027</a>.</p>`,
    faq: [['Quando cai o quinto dia útil de janeiro de 2027?', 'O salário de dezembro de 2026 deve ser pago até quinta-feira, 07/01/2027, porque 1º de janeiro é feriado.'], ['Sábado conta como dia útil para o pagamento do salário?', 'Sim. Na contagem do 5º dia útil o sábado conta; só domingos e feriados ficam de fora.'], ['O que acontece se a empresa atrasar o salário?', 'O valor deve ser corrigido, pode haver multa da convenção coletiva e, se o atraso for repetido, o empregado pode pedir a rescisão indireta.']]
  },
  {
    slug: 'abono-salarial-pis-pasep-2027', titulo: 'Abono salarial PIS/Pasep 2027: calendário, quem tem direito e valor',
    descricao: 'Abono do PIS/Pasep 2027 (ano-base 2025): pagamento a partir de 15/02 pelo mês de nascimento, renda média de até R$ 2.874, tabela de valores por meses trabalhados e como consultar.',
    calculadora: null, data: '2026-12-20',
    html: `<p>O abono salarial do PIS/Pasep de 2027 é pago a quem trabalhou com carteira assinada (ou como servidor) em <strong>2025</strong>, o chamado ano-base. O governo prevê pagar cerca de 25,4 milhões de trabalhadores, com os primeiros depósitos em <strong>15 de fevereiro de 2027</strong>. A consulta é liberada a partir de <strong>5 de fevereiro de 2027</strong>.</p>
<h2>Calendário do abono 2027 (pelo mês de nascimento)</h2><table><thead><tr><th>Nascidos em</th><th>Pagamento</th></tr></thead><tbody><tr><td>Janeiro</td><td>15/02/2027</td></tr><tr><td>Fevereiro</td><td>15/03/2027</td></tr><tr><td>Março e abril</td><td>15/04/2027</td></tr><tr><td>Maio e junho</td><td>17/05/2027</td></tr><tr><td>Julho e agosto</td><td>15/06/2027</td></tr><tr><td>Setembro e outubro</td><td>15/07/2027</td></tr><tr><td>Novembro e dezembro</td><td>16/08/2027</td></tr></tbody></table>
<p>O dinheiro fica disponível até o fim do calendário bancário de 2027. Quem não sacar no prazo pode pedir o valor depois, em até cinco anos, pelos canais do Ministério do Trabalho.</p>
<h2>Quem tem direito ao abono 2027</h2><ul><li>Trabalhou pelo menos <strong>30 dias em 2025</strong>, seguidos ou não, para empregador contribuinte do PIS/Pasep (empresas e órgãos públicos).</li><li>Recebeu remuneração média de até <strong>R$ 2.874,00 por mês</strong> em 2025.</li><li>Está cadastrado no PIS/Pasep há pelo menos <strong>cinco anos</strong>.</li><li>Teve os dados informados corretamente pelo empregador no eSocial.</li></ul>
<p>O limite de renda deixou de ser de dois salários mínimos: desde a Emenda Constitucional 135/2024, ele é corrigido pela inflação (INPC) e, por isso, fica cada ano mais baixo em comparação com o mínimo. Empregados domésticos não recebem o abono, porque o empregador pessoa física não contribui para o PIS.</p>
<h2>Valor do abono por meses trabalhados</h2><p>O abono vale até um salário mínimo, pago na proporção dos meses trabalhados em 2025: <strong>1/12 por mês</strong>. Mês com 15 dias ou mais de trabalho conta como mês inteiro. Como o pagamento é feito em 2027, a base é o mínimo de 2027, de R$ 1.743 (valor confirmado pelo governo; o decreto ainda será publicado).</p>${tabelaAbono}
<p>Valores aproximados; os centavos podem ser arredondados no pagamento. Veja o novo piso em <a href="/artigos/salario-minimo-2027/">Salário mínimo 2027</a>.</p>
<h2>Como consultar e receber</h2><ol><li>A partir de 5/2/2027, abra o app <strong>Carteira de Trabalho Digital</strong> ou o portal gov.br e procure “Abono Salarial”.</li><li><strong>PIS</strong> (setor privado): pago pela Caixa, em conta corrente, poupança, conta digital ou poupança social digital (Caixa Tem). Sem conta, o saque é feito em agências, lotéricas, caixas eletrônicos e correspondentes Caixa Aqui.</li><li><strong>Pasep</strong> (servidores e empregados públicos): pago pelo Banco do Brasil, com crédito em conta, TED ou Pix.</li></ol>
<h2>Não apareceu o abono? O que fazer</h2><p>Em geral, o motivo é erro ou atraso do empregador no eSocial ou renda média acima do limite. Primeiro, confira o vínculo de 2025 na Carteira de Trabalho Digital. Se faltar algo, peça a correção à empresa e abra um recurso pelo app ou pelo telefone 158 do Ministério do Trabalho.</p>
<p>Foi demitido? O abono não depende de estar empregado hoje e pode ser recebido junto com o seguro-desemprego. Veja também <a href="/artigos/seguro-desemprego-2026/">Seguro-desemprego: tabela e parcelas</a>.</p>`,
    faq: [['Quando começa o pagamento do PIS 2027?', 'Em 15 de fevereiro de 2027, para os nascidos em janeiro. Os últimos, nascidos em novembro e dezembro, recebem em 16 de agosto de 2027.'], ['Quem trabalhou em 2026 recebe o abono em 2027?', 'Não. O abono de 2027 usa o ano-base 2025. O trabalho de 2026 conta para o abono pago em 2028.'], ['Qual o valor do PIS 2027 com 6 meses trabalhados?', 'Cerca de R$ 871,50 (6/12 de R$ 1.743), considerando o salário mínimo de 2027 anunciado pelo governo.'], ['Qual o limite de salário para receber o abono 2027?', 'Remuneração média mensal de até R$ 2.874,00 em 2025.'], ['Doméstica tem direito ao PIS?', 'Não ao abono salarial, porque o empregador doméstico (pessoa física) não contribui para o PIS.']]
  },
  {
    slug: 'trabalhar-feriado-natal-ano-novo-paga-dobro', titulo: 'Trabalhar no feriado de Natal e Ano-Novo paga em dobro? Direitos e cálculo',
    descricao: 'Quem trabalha em 25/12 ou 1º/01 sem folga compensatória recebe o dia em dobro. Veja se 24 e 31 de dezembro são feriados, a regra do comércio, exemplos de cálculo e o que diz a CLT.',
    calculadora: 'horas-extras', data: '2026-12-20',
    html: `<p>O Natal (<strong>25 de dezembro</strong>) e a Confraternização Universal (<strong>1º de janeiro</strong>) são feriados nacionais. Nesses dias, o empregado tem direito ao descanso remunerado (Lei 605/1949). Se a empresa precisar que ele trabalhe, tem duas opções: <strong>dar outra folga</strong> no lugar ou <strong>pagar o dia em dobro</strong>.</p>
<h2>24 e 31 de dezembro são feriados?</h2><p>Não. As vésperas de Natal e de Ano-Novo são dias úteis normais para quem trabalha no setor privado. O “ponto facultativo” que costuma ser anunciado vale para servidores públicos. Na empresa privada, folga ou meio expediente nesses dias só existe se houver acordo, convenção coletiva ou liberação do empregador. Se a empresa liberar e depois exigir compensação, isso precisa estar combinado, por exemplo em banco de horas.</p>
<h2>Como funciona o pagamento em dobro</h2><p>Segundo a Súmula 146 do TST, o trabalho em feriado <strong>não compensado</strong> com outra folga é pago em dobro, sem prejuízo da remuneração do próprio feriado. Para quem recebe salário mensal, o feriado já está pago dentro do salário; o trabalho no dia gera um valor extra de <strong>duas vezes o valor do dia</strong>.</p>
<table><thead><tr><th>Salário mensal</th><th>Valor do dia (÷ 30)</th><th>Extra por trabalhar no feriado sem folga</th></tr></thead><tbody>${tabelaFeriado}</tbody></table>
<p>Se a jornada no feriado passar do horário normal, as horas a mais são extras e também devem ser pagas. O valor da hora, desde 16/12/2026, é o salário dividido por 210 (jornada de 42 horas). Calcule em <a href="/calculadora-valor-dia-hora-trabalhada/">valor do dia e da hora</a> e veja a regra em <a href="/artigos/jornada-42-horas-divisor-210/">Jornada de 42 horas e divisor 210</a>.</p>
<h2>Quem pode trabalhar nos feriados</h2><ul><li><strong>Atividades essenciais e contínuas</strong> (hospitais, segurança, transporte, hotéis, restaurantes, entre outras) podem funcionar, com folga compensatória ou pagamento em dobro.</li><li><strong>Comércio em geral:</strong> o trabalho em feriados depende de autorização em convenção coletiva e de respeito à lei municipal (Lei 10.101/2000, art. 6º-A). Sem convenção que autorize, a loja não pode exigir o trabalho.</li><li><strong>Escala 12x36:</strong> o feriado trabalhado já é considerado compensado pela própria escala (art. 59-A da CLT), salvo regra diferente na convenção coletiva.</li></ul>
<h2>A empresa pode dar folga em outro dia?</h2><p>Sim. Se o feriado trabalhado for compensado com outro dia de folga, em geral na mesma semana, não há pagamento em dobro. A convenção coletiva da sua categoria pode prever regras melhores, como adicional de 100% mais folga, ou cesta e vale extras nessas datas. Confira com o sindicato.</p>
<h2>E as férias coletivas de fim de ano?</h2><p>Muitas empresas param entre o Natal e o Ano-Novo com férias coletivas. Elas precisam ter no mínimo 10 dias corridos e ser comunicadas com 15 dias de antecedência ao trabalhador, ao sindicato e ao Ministério do Trabalho (arts. 139 a 141 da CLT). O período é pago com o terço constitucional. Simule na <a href="/calculadora-ferias/">calculadora de férias</a>.</p>`,
    faq: [['Trabalhar no dia 25 de dezembro paga em dobro?', 'Sim, se a empresa não der outra folga no lugar. O dia trabalhado é pago em dobro, além do feriado que já está no salário mensal (Súmula 146 do TST).'], ['Dia 31 de dezembro é feriado?', 'Não. É dia útil para o setor privado. Só há folga se a empresa liberar ou se a convenção coletiva previr.'], ['Quanto recebo por trabalhar no Ano-Novo ganhando R$ 2.100?', 'O dia vale R$ 70 (R$ 2.100 ÷ 30). Sem folga compensatória, o extra na folha é de R$ 140, em valores brutos.'], ['O comércio pode abrir no feriado?', 'Só se houver autorização em convenção coletiva e a lei municipal permitir (Lei 10.101/2000, art. 6º-A).']]
  },
  {
    slug: 'quanto-recebo-de-13-salario', titulo: 'Quanto recebo de 13º com 3, 4, 6 ou 8 meses de trabalho? Tabela 2026',
    descricao: 'Veja quanto você recebe de 13º salário proporcional com 1 a 12 meses de trabalho, a regra dos 15 dias e como calcular pela data de admissão.',
    calculadora: 'decimo-terceiro', data: '2026-12-10',
    html: `<p>O 13º proporcional vale <strong>1/12 do salário para cada mês trabalhado</strong> no ano. Se você trabalhou <strong>15 dias ou mais</strong> em um mês, ele conta como mês inteiro (Lei 4.090/1962). Com menos de 15 dias, o mês não conta.</p>
<h2>Tabela do 13º proporcional (valores brutos)</h2>${tabela13}
<p>Os valores são brutos. O INSS e o IR são descontados na 2ª parcela. Médias de horas extras, adicional noturno e comissões aumentam o valor.</p>
<h2>Como saber quantos meses contam</h2><p>Exemplo: admitido em <strong>10 de abril</strong>. Em abril foram 21 dias trabalhados, então o mês conta. De abril a dezembro são <strong>9/12</strong>. Se a admissão fosse em 20 de abril, seriam só 11 dias em abril, e o total cairia para 8/12.</p><p>Na calculadora, basta informar a data de admissão: ela conta os avos sozinha.</p>`,
    faq: [['Quanto recebo de 13º com 6 meses de trabalho?', 'Metade do salário (6/12), em valores brutos. Com salário de R$ 2.000, são R$ 1.000 antes dos descontos de INSS e IR.'], ['Quem trabalhou 14 dias no mês ganha 1/12?', 'Não. É preciso ter trabalhado 15 dias ou mais no mês para contar 1/12.']]
  },
  {
    slug: 'multa-40-fgts-como-calcular', titulo: 'Multa de 40% do FGTS: como calcular (com exemplo) e quem tem direito em 2026',
    descricao: 'Aprenda a calcular a multa de 40% do FGTS, quem recebe (sem justa causa, rescisão indireta, experiência antecipada), a multa de 20% no acordo e como sacar.',
    calculadora: 'fgts', data: '2026-12-10',
    html: `<p>A multa rescisória do FGTS é paga pela empresa quando ela demite sem justa causa (art. 18, §1º, da Lei 8.036/1990). Ela vale <strong>40% de todos os depósitos</strong> feitos durante o contrato, com correção. O valor conta mesmo que você já tenha sacado parte do saldo, por exemplo no saque-aniversário.</p>
<h2>Como calcular</h2><ol><li>Some todos os depósitos do contrato (consulte o extrato no app FGTS).</li><li>Some os depósitos do mês da rescisão: 8% sobre saldo de salário, 13º e aviso prévio indenizado.</li><li>Multiplique o total por 0,40 (ou por 0,20 no acordo).</li></ol><p>Exemplo: R$ 10.000 em depósitos → multa de <strong>R$ 4.000</strong>.</p>
<h2>Quem tem direito</h2><table><thead><tr><th>Situação</th><th>Multa</th></tr></thead><tbody><tr><td>Demissão sem justa causa</td><td>40%</td></tr><tr><td>Rescisão indireta</td><td>40%</td></tr><tr><td>Experiência encerrada antes pela empresa</td><td>40%</td></tr><tr><td>Acordo (art. 484-A)</td><td>20%</td></tr><tr><td>Pedido de demissão, justa causa, fim normal da experiência</td><td>Não tem</td></tr></tbody></table>
<h2>Quando a multa cai</h2><p>A empresa deve depositar a multa na sua conta do FGTS junto com o pagamento da rescisão, em até 10 dias após o fim do contrato. Depois que a empresa informa a demissão, o saque é pedido pelo aplicativo <strong>FGTS</strong>, com transferência para a sua conta bancária.</p>`,
    faq: [['A multa de 40% é sobre o saldo que tenho hoje?', 'Não. É sobre todos os depósitos do contrato, corrigidos, mesmo os que você já sacou.'], ['Quem tem saque-aniversário recebe a multa?', 'Sim. A multa de 40% é liberada. Só o saldo da conta fica bloqueado.']]
  },
  {
    slug: 'rescisao-contrato-de-experiencia', titulo: 'Rescisão do contrato de experiência: o que recebo em cada caso',
    descricao: 'Fim do contrato de experiência ou rescisão antecipada pela empresa ou pelo empregado: veja as verbas, a indenização dos arts. 479 e 480 da CLT e o FGTS.',
    calculadora: 'rescisao', data: '2026-12-10',
    html: `<p>O contrato de experiência dura no máximo <strong>90 dias</strong>, e pode ser prorrogado uma única vez dentro desse limite (art. 445 da CLT). As verbas mudam conforme a forma de encerramento.</p>
<h2>1. Fim normal do contrato</h2><p>Você recebe saldo de salário, 13º proporcional e férias proporcionais + 1/3, e pode sacar o FGTS. Não há aviso prévio nem multa de 40%.</p>
<h2>2. Empresa encerra antes do prazo (art. 479)</h2><p>Além das verbas acima, a empresa paga uma <strong>indenização de metade dos salários</strong> que você receberia até o fim do contrato, mais a multa de 40% do FGTS. Se o contrato tiver cláusula de rescisão antecipada (art. 481), aplicam-se as regras do aviso prévio.</p>
<h2>3. Empregado sai antes do prazo (art. 480)</h2><p>Você recebe saldo de salário, 13º e férias proporcionais. A empresa pode descontar os prejuízos que comprovar, até o valor que ela pagaria no art. 479, ou seja, metade dos dias restantes. O FGTS não pode ser sacado.</p>`,
    faq: [['Quem sai na experiência tem direito a seguro-desemprego?', 'Só se tiver sido dispensado pela empresa e cumprir a carência mínima de meses trabalhados (12 meses na 1ª solicitação). Isso normalmente exige empregos anteriores.']]
  },
  {
    slug: 'pedido-de-demissao-sem-aviso-previo', titulo: 'Pedi demissão e não vou cumprir o aviso prévio: quanto é descontado em 2026?',
    descricao: 'Pediu demissão e não vai cumprir o aviso? Veja o desconto de até um salário (art. 487 da CLT), como pedir dispensa e o que você ainda recebe.',
    calculadora: 'rescisao', data: '2026-12-10',
    html: `<p>Quem pede demissão deve cumprir <strong>30 dias</strong> de aviso prévio. Se não cumprir e a empresa não dispensar, ela pode <strong>descontar um salário</strong> das verbas rescisórias (art. 487, §2º, da CLT).</p>
<h2>O que você recebe mesmo sem cumprir o aviso</h2><ul><li>Saldo de salário</li><li>13º proporcional</li><li>Férias vencidas e proporcionais + 1/3</li></ul><p>Se o total das verbas for menor que o desconto, a rescisão pode zerar. O desconto, porém, não gera dívida acima do que você tem a receber.</p>
<h2>Como evitar o desconto</h2><ul><li>Peça à empresa a <strong>dispensa do aviso por escrito</strong>.</li><li>Se já tem outro emprego, informe a data de início. Muitas empresas aceitam liberar.</li><li>Cumpra parte do aviso. O desconto passa a ser apenas dos dias que faltaram.</li></ul>`,
    faq: [['Na experiência, quem pede demissão cumpre aviso?', 'Não há aviso no contrato de experiência sem cláusula assecuratória. Nesse caso vale a regra do art. 480 (indenização por prejuízo, limitada à metade dos dias restantes).']]
  },
  {
    slug: 'ferias-vendendo-10-dias', titulo: 'Férias vendendo 10 dias: como calcular o abono pecuniário em 2026',
    descricao: 'Vender 10 dias de férias vale a pena? Veja como calcular o abono pecuniário com 1/3, por que ele não tem INSS nem IR, e o prazo para pedir.',
    calculadora: 'ferias', data: '2026-12-10',
    html: `<p>O empregado pode converter <strong>1/3 das férias</strong> (até 10 dias, para quem tem 30) em dinheiro. É o <strong>abono pecuniário</strong> do art. 143 da CLT. O pedido deve ser feito até 15 dias antes do fim do período aquisitivo, e a empresa não pode recusar.</p>
<h2>Exemplo com salário de R$ 3.000</h2><table><tbody><tr><td>20 dias de férias</td><td>R$ 2.000,00</td></tr><tr><td>1/3 sobre os 20 dias</td><td>R$ 666,67</td></tr><tr><td>10 dias vendidos</td><td>R$ 1.000,00</td></tr><tr><td>1/3 sobre os 10 dias</td><td>R$ 333,33</td></tr><tr><td>Total bruto</td><td>R$ 4.000,00</td></tr></tbody></table>
<p>Só os 20 dias + 1/3 têm desconto de INSS e IR. O abono e o seu terço são <strong>isentos</strong>, por isso vender dias aumenta o valor líquido. Além disso, você trabalha os 10 dias vendidos e recebe o salário normal por eles.</p>`,
    faq: [['A empresa pode obrigar a vender férias?', 'Não. O abono é uma escolha do empregado. Nas férias coletivas, a venda depende de acordo coletivo.']]
  },
  {
    slug: 'rescisao-indireta', titulo: 'Rescisão indireta: quando o trabalhador pode "demitir" a empresa',
    descricao: 'Rescisão indireta (art. 483 da CLT): motivos como atraso de salário e FGTS não depositado, como pedir e quais verbas recebe, iguais às da demissão sem justa causa.',
    calculadora: 'rescisao', data: '2026-12-10',
    html: `<p>A rescisão indireta é a "justa causa do empregador". Quando a empresa comete uma falta grave, o trabalhador pode encerrar o contrato e receber <strong>todos os direitos da demissão sem justa causa</strong> (art. 483 da CLT).</p>
<h2>Motivos mais comuns</h2><ul><li>Atrasar salários repetidamente ou não depositar o FGTS.</li><li>Exigir serviços além das forças do empregado, proibidos por lei ou alheios ao contrato.</li><li>Tratar o empregado com rigor excessivo ou assédio.</li><li>Expor o empregado a perigo manifesto de mal considerável.</li><li>Reduzir o trabalho por peça ou tarefa de forma que afete muito o salário.</li></ul>
<h2>Como pedir</h2><p>Em geral, a rescisão indireta é reconhecida em uma <strong>ação na Justiça do Trabalho</strong>. Reúna provas (extrato do FGTS, comprovantes de atraso, mensagens, testemunhas) e procure um advogado ou o sindicato. Nos casos de atraso de salário e falta de depósito do FGTS, o empregado pode se afastar enquanto o processo corre (art. 483, §3º).</p>
<h2>O que recebe</h2><p>Saldo de salário, aviso prévio proporcional indenizado, 13º e férias proporcionais + 1/3, multa de 40% do FGTS, saque do FGTS e seguro-desemprego, se cumprir os requisitos.</p>`,
    faq: [['Posso parar de trabalhar antes da decisão do juiz?', 'Nas hipóteses de atraso salarial e de falta de depósito do FGTS, a lei permite. Nos outros casos, o risco é o juiz não reconhecer a falta e converter em pedido de demissão. Consulte um advogado antes.']]
  },
  {
    slug: 'insalubridade-sobre-salario-minimo', titulo: 'Insalubridade é sobre o salário mínimo? Base de cálculo, porcentagem e reflexos',
    descricao: 'A insalubridade é calculada sobre o salário mínimo (R$ 1.621 em 2026) ou sobre o salário? Veja a regra, a Súmula Vinculante 4, os graus e se entra nas férias e no 13º.',
    calculadora: 'insalubridade', data: '2026-12-10',
    html: `<p><strong>Em regra, sim:</strong> o adicional de insalubridade é calculado sobre o <strong>salário mínimo</strong>, como diz o art. 192 da CLT. Em 2026 isso dá R$ 162,10 (grau mínimo, 10%), R$ 324,20 (grau médio, 20%) ou R$ 648,40 (grau máximo, 40%).</p>
<h2>E a Súmula Vinculante 4?</h2><p>O STF decidiu que o salário mínimo não pode ser usado como indexador de vantagens. Mas também proibiu o Judiciário de trocar a base por conta própria. Enquanto não houver nova lei ou norma coletiva, continua valendo o salário mínimo.</p>
<h2>Quando a base é maior</h2><p>Se a <strong>convenção ou o acordo coletivo</strong> da categoria, ou o seu contrato, preverem o cálculo sobre o salário base ou um piso maior, essa regra mais favorável prevalece. Confira a convenção do seu sindicato.</p>
<h2>A insalubridade entra nas férias e no 13º?</h2><p>Sim. Pago com habitualidade, o adicional integra a remuneração para férias + 1/3, 13º salário, FGTS, aviso prévio e base das horas extras (Súmula 139 do TST).</p>`,
    faq: [['Insalubridade tem desconto de INSS?', 'Sim. O adicional é parte do salário e tem desconto de INSS e de IR, além de gerar depósito de FGTS.']]
  },
  {
    slug: 'tabela-inss-2026', titulo: 'Tabela INSS 2026: alíquotas, faixas e como calcular o desconto',
    descricao: 'Tabela do INSS 2026 para empregados: alíquotas de 7,5% a 14%, teto de R$ 8.475,55, desconto máximo de R$ 988,09 e exemplo de cálculo.',
    calculadora: 'inss', data: '2026-12-09',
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
    slug: 'salario-minimo-2027', titulo: 'Salário mínimo 2027: R$ 1.743 — valor por dia, por hora e quando começa',
    descricao: 'O salário mínimo de 2027 será de R$ 1.743, alta de R$ 122 (7,52%). Veja o valor por dia, por hora com o divisor 210, a insalubridade e quando o novo valor cai na conta.',
    calculadora: 'valor-dia-hora', data: '2026-12-21',
    html: `<p>O governo federal confirmou que o salário mínimo nacional será de <strong>R$ 1.743,00</strong> a partir de 1º de janeiro de 2027. São R$ 122 a mais que os R$ 1.621 de 2026, um reajuste de cerca de 7,52%: a inflação medida pelo INPC mais um ganho real de 2,5%, ligado ao crescimento do PIB de 2025.</p>
<p><strong>Atenção:</strong> o valor é oficializado por decreto presidencial. Segundo o Ministério do Planejamento, a publicação deve ocorrer por volta de 23 de dezembro de 2026, como no ano anterior. Esta página será revisada quando o decreto sair no Diário Oficial.</p>
<h2>Valores derivados do salário mínimo de 2027</h2><table><tbody><tr><td>Por mês</td><td>R$ 1.743,00</td></tr><tr><td>Por dia (÷ 30)</td><td>R$ 58,10</td></tr><tr><td>Por hora, divisor 210 (jornada de 42 h)</td><td>R$ 8,30</td></tr><tr><td>Por hora, divisor 200 (a partir de 16/12/2027)</td><td>R$ 8,72</td></tr></tbody></table>
<h2>Quando o novo valor chega ao bolso</h2><p>O novo piso vale para o trabalho feito a partir de 1º de janeiro de 2027. Quem recebe por mês vê o aumento no salário de janeiro, pago até o 5º dia útil de fevereiro.</p>
<h2>O que muda com o mínimo de 2027</h2><ul><li><strong>Insalubridade:</strong> calculada em regra sobre o salário mínimo, passa a R$ 174,30 (grau mínimo, 10%), R$ 348,60 (médio, 20%) e R$ 697,20 (máximo, 40%).</li><li><strong>Seguro-desemprego:</strong> nenhuma parcela pode ser menor que o salário mínimo.</li><li><strong>Aposentadorias e benefícios do INSS:</strong> o piso acompanha o novo mínimo.</li><li><strong>Abono salarial PIS/Pasep:</strong> pago em 2027 com base no novo mínimo, até R$ 1.743. Veja o <a href="/artigos/abono-salarial-pis-pasep-2027/">calendário do abono 2027</a>.</li><li><strong>Tabelas do INSS e do IR:</strong> as faixas de 2027 dependem de atos próprios do governo. Até lá, as calculadoras deste site usam as tabelas de 2026.</li></ul>
<h2>Jornada menor, hora mais cara</h2><p>Além do novo piso, desde 16/12/2026 a jornada máxima caiu de 44 para 42 horas semanais e o divisor da hora passou de 220 para 210. Por isso a hora do salário mínimo sobe mais que o próprio salário. Entenda em <a href="/artigos/jornada-42-horas-divisor-210/">Jornada de 42 horas e divisor 210</a>.</p>
<p>Estados podem ter pisos regionais maiores, e convenções coletivas definem pisos por categoria.</p>`,
    faq: [['Qual será o salário mínimo em 2027?', 'R$ 1.743,00, a partir de 1º de janeiro de 2027, conforme confirmado pelo governo federal.'], ['Quanto é o dia de trabalho com o mínimo de 2027?', 'R$ 58,10 (R$ 1.743 ÷ 30).'], ['Quanto vale a hora do salário mínimo em 2027?', 'R$ 8,30 com o divisor 210. A partir de 16/12/2027, com a jornada de 40 horas, R$ 8,72.'], ['Quando recebo o salário mínimo novo?', 'No pagamento do salário de janeiro de 2027, feito até o 5º dia útil de fevereiro.']]
  },
  {
    slug: 'fim-da-escala-6x1-escala-5x2', titulo: 'Fim da escala 6x1: o que muda com a escala 5x2 e a jornada de 42 horas',
    descricao: 'A escala 6x1 acabou? Desde 16/12/2026 a jornada máxima é de 42 horas, com dois dias de descanso e sem redução de salário. Veja o que muda na folga, na hora extra e em 2027.',
    calculadora: 'horas-extras', data: '2026-12-20',
    html: `<p>A Emenda Constitucional 141/2026, promulgada em outubro, mudou a jornada de trabalho no Brasil. Desde <strong>16 de dezembro de 2026</strong>, a jornada máxima é de <strong>42 horas por semana</strong>, com <strong>dois dias de descanso semanal remunerado</strong>. Na prática, é o fim da escala 6x1 (seis dias de trabalho para um de folga) como regra geral.</p>
<h2>O que muda, ponto a ponto</h2><table><thead><tr><th></th><th>Antes</th><th>Desde 16/12/2026</th><th>A partir de 16/12/2027</th></tr></thead><tbody><tr><td>Jornada máxima semanal</td><td>44 horas</td><td>42 horas</td><td>40 horas</td></tr><tr><td>Descanso semanal</td><td>1 dia</td><td>2 dias</td><td>2 dias</td></tr><tr><td>Divisor da hora</td><td>220</td><td>210</td><td>200</td></tr><tr><td>Salário mensal</td><td colspan="3">Não pode ser reduzido</td></tr></tbody></table>
<h2>Meu salário vai diminuir?</h2><p>Não. A emenda proíbe reduzir o salário por causa da jornada menor, inclusive os pisos salariais. O que muda é o <strong>valor da hora</strong>: como o mesmo salário é dividido por menos horas, cada hora fica mais cara. Isso aumenta o valor da hora extra e do adicional noturno. Calcule o seu na <a href="/calculadora-valor-dia-hora-trabalhada/">calculadora do valor do dia e da hora</a>.</p>
<h2>E a hora extra?</h2><p>Continua permitida, dentro dos limites da CLT, com adicional mínimo de 50%. Com o divisor 210, a hora extra fica cerca de 4,76% mais cara que antes. Veja exemplos em <a href="/artigos/jornada-42-horas-divisor-210/">Jornada de 42 horas e divisor 210</a>.</p>
<h2>Quem trabalha em escala 12x36 ou turnos</h2><p>Escalas especiais, como a 12x36, e turnos ininterruptos de revezamento têm regras próprias na regulamentação da emenda. Se a sua convenção coletiva ou o seu contrato já prevê jornada menor ou condição mais favorável, ela continua valendo.</p>
<h2>A empresa não mudou minha escala. E agora?</h2><p>Nos primeiros 90 dias de cada nova obrigação, a fiscalização do trabalho faz, em regra, uma visita de orientação antes de multar. Converse com o RH ou o sindicato da categoria. Horas além do novo limite devem ser pagas como extras.</p>`,
    faq: [['A escala 6x1 foi proibida?', 'A emenda garante dois dias de descanso semanal remunerado e reduz a jornada máxima para 42 horas desde 16/12/2026, o que acaba com a 6x1 como regra geral. Regimes especiais têm regras próprias.'], ['Quando a jornada cai para 40 horas?', 'Em 16 de dezembro de 2027.'], ['O salário pode ser reduzido por causa da jornada menor?', 'Não. A emenda proíbe a redução do salário.'], ['Como fica o valor da minha hora?', 'Salário mensal ÷ 210 desde 16/12/2026. Por exemplo, R$ 2.100 ÷ 210 = R$ 10,00 por hora.']]
  },
  {
    slug: 'jornada-42-horas-divisor-210', titulo: 'Jornada de 42 horas e divisor 210: o que muda na hora extra e no salário',
    descricao: 'Desde 16/12/2026 a jornada máxima é de 42 horas semanais e o divisor da hora passou de 220 para 210. Veja quanto sobe a hora extra, exemplos de cálculo e o que vem em 2027.',
    calculadora: 'horas-extras', data: '2026-12-20',
    html: `<p>A Emenda Constitucional 141/2026 reduziu a jornada máxima de trabalho sem reduzir o salário. A mudança acontece em duas etapas:</p>
<table><thead><tr><th>Período</th><th>Jornada máxima</th><th>Divisor da hora</th></tr></thead><tbody><tr><td>Até 15/12/2026</td><td>44 horas semanais</td><td>220</td></tr><tr><td>16/12/2026 a 15/12/2027</td><td>42 horas semanais</td><td>210</td></tr><tr><td>A partir de 16/12/2027</td><td>40 horas semanais</td><td>200</td></tr></tbody></table>
<p>A emenda também garante dois dias de descanso semanal remunerado, o que substitui a antiga escala 6x1. Veja tudo o que muda em <a href="/artigos/fim-da-escala-6x1-escala-5x2/">Fim da escala 6x1</a>.</p>
<h2>O que é o divisor e por que ele importa</h2><p>O divisor é o número pelo qual se divide o salário mensal para chegar ao valor da hora. Ele é a base da hora extra, do adicional noturno e do desconto de horas não trabalhadas. Com o divisor menor, a mesma remuneração rende uma hora mais cara: a hora extra sobe cerca de <strong>4,76%</strong> na primeira etapa.</p>
<h2>Exemplo de hora extra</h2><table><thead><tr><th>Salário de R$ 3.000</th><th>Divisor 220</th><th>Divisor 210</th></tr></thead><tbody><tr><td>Valor da hora</td><td>R$ 13,64</td><td>R$ 14,29</td></tr><tr><td>Hora extra 50%</td><td>R$ 20,45</td><td>R$ 21,43</td></tr><tr><td>20 horas extras a 50%</td><td>R$ 409,09</td><td>R$ 428,57</td></tr></tbody></table>
<h2>Vale para todo mundo?</h2><p>Se lei, convenção ou acordo coletivo já prevê um divisor menor, ou se o seu contrato tem jornada menor que a máxima, continua valendo o divisor mais favorável ao empregado. Escalas especiais, como a 12x36, e turnos de revezamento têm regras próprias no decreto que regulamentou a emenda.</p>
<h2>Dezembro de 2026 tem duas regras</h2><p>Até 15/12/2026 valia o limite de 44 horas; a partir de 16/12, o de 42 horas. Na folha de dezembro, horas extras feitas antes e depois dessa data podem ter valores de hora diferentes.</p>`,
    faq: [['Qual é o divisor da hora em 2027?', '210 até 15/12/2027, por causa da jornada de 42 horas. A partir de 16/12/2027, com a jornada de 40 horas, o divisor passa a 200.'], ['O salário diminui com a jornada menor?', 'Não. A emenda proíbe a redução do salário. O que muda é o valor da hora, que fica maior.'], ['Quanto sobe a hora extra com o divisor 210?', 'Cerca de 4,76% em relação ao divisor 220, mantidos o salário e o percentual do adicional.']]
  },
  {
    slug: 'salario-minimo-2026', titulo: 'Salário mínimo 2026: R$ 1.621 — valor do dia (R$ 54,04), da hora e 40%',
    descricao: 'Salário mínimo 2026: R$ 1.621. O dia trabalhado vale R$ 54,04 e a hora R$ 7,37 (R$ 7,72 desde 16/12 com o divisor 210). Veja 40%, 20% e 10% do mínimo e o líquido.',
    calculadora: 'salario-liquido', data: '2026-12-09',
    html: `<p>O salário mínimo nacional em 2026 é de <strong>R$ 1.621,00</strong>, em vigor desde 1º de janeiro.</p>
<h2>Valores derivados do salário mínimo</h2><table><tbody><tr><td>Por mês</td><td>R$ 1.621,00</td></tr><tr><td>Por dia (valor oficial do decreto)</td><td>R$ 54,04</td></tr><tr><td>Por hora, divisor 220 (até 15/12/2026)</td><td>R$ 7,37</td></tr><tr><td>Por hora, divisor 210 (desde 16/12/2026)</td><td>R$ 7,72</td></tr><tr><td>Desconto do INSS (7,5%)</td><td>R$ 121,57</td></tr><tr><td>Líquido aproximado</td><td>R$ 1.499,43</td></tr></tbody></table>
<h2>O que muda com o novo mínimo</h2><ul><li><strong>Seguro-desemprego:</strong> nenhuma parcela pode ser menor que R$ 1.621.</li><li><strong>Insalubridade:</strong> o adicional de 10%, 20% ou 40% é calculado, em regra, sobre o salário mínimo (R$ 162,10, R$ 324,20 e R$ 648,40).</li><li><strong>Aposentadorias e benefícios do INSS:</strong> o piso passa a R$ 1.621.</li><li><strong>Primeira faixa do INSS:</strong> vai até R$ 1.621,00, com alíquota de 7,5%.</li></ul>
<p>Os estados podem fixar pisos regionais maiores para algumas categorias, e as convenções coletivas também definem pisos salariais próprios.</p><p><strong>Em 2027 o salário mínimo passa a R$ 1.743.</strong> Veja os novos valores em <a href="/artigos/salario-minimo-2027/">Salário mínimo 2027</a>.</p>`,
    faq: [['Quanto é 40% do salário mínimo de 2026?', 'R$ 648,40. 20% são R$ 324,20 e 10% são R$ 162,10 — os valores da insalubridade em grau máximo, médio e mínimo.'], ['Qual o valor do dia trabalhado com o salário mínimo de 2026?', 'R$ 54,04, valor fixado no Decreto 12.797/2025.'], ['Qual o valor da hora do salário mínimo em 2026?', 'R$ 7,37 com o divisor 220, que valeu até 15/12/2026. Desde 16/12/2026, com a jornada de 42 horas e o divisor 210, a hora passou a R$ 7,72.']]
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
    slug: 'direitos-pedido-de-demissao', titulo: 'Ao pedir demissão, quais são os direitos do empregado em 2026? Lista e cálculo',
    descricao: 'Pediu demissão? Você recebe saldo de salário, 13º e férias proporcionais com 1/3, mas perde a multa de 40% e o seguro-desemprego. Veja a lista completa e calcule grátis.',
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
