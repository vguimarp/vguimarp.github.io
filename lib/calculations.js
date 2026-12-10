const finite = (value, label = 'valor') => {
  const number = Number(value);
  if (!Number.isFinite(number)) throw new Error(`Informe ${label} válido.`);
  return number;
};

const positive = (value, label) => {
  const number = finite(value, label);
  if (number <= 0) throw new Error(`${label} deve ser maior que zero.`);
  return number;
};

const nonNegative = (value, label) => {
  const number = finite(value, label);
  if (number < 0) throw new Error(`${label} não pode ser negativo.`);
  return number;
};

const integer = (value, label, min = 0, max = Number.MAX_SAFE_INTEGER) => {
  const number = finite(value, label);
  if (!Number.isInteger(number) || number < min || number > max) {
    throw new Error(`${label} deve ser um número inteiro entre ${min} e ${max}.`);
  }
  return number;
};

const dateAtNoon = value => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) throw new Error('Informe uma data válida.');
  const date = new Date(`${value}T12:00:00`);
  if (Number.isNaN(date.getTime())) throw new Error('Informe uma data válida.');
  return date;
};

export const money = number => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(number);
export const formatNumber = (number, digits = 2) => new Intl.NumberFormat('pt-BR', { maximumFractionDigits: digits }).format(number);


// Folha 2026 — INSS (Portaria Interministerial MPS/MF nº 13/2026) e IRRF (Lei nº 15.270/2025)
const INSS_2026 = [[1621.00, .075], [2902.84, .09], [4354.27, .12], [8475.55, .14]];
export const inss2026 = base => {
  let total = 0, previous = 0;
  for (const [limit, rate] of INSS_2026) {
    if (base <= previous) break;
    total += (Math.min(base, limit) - previous) * rate;
    previous = limit;
  }
  return Math.round(total * 100) / 100;
};
const IRRF_2026 = [[2428.80, 0, 0], [2826.65, .075, 182.16], [3751.05, .15, 394.16], [4664.68, .225, 675.49], [Infinity, .275, 908.73]];
export const irrf2026 = (bruto, inss, dependentes = 0) => {
  const deducoes = Math.max(inss + dependentes * 189.59, 607.20);
  const base = Math.max(bruto - deducoes, 0);
  const [, rate, ded] = IRRF_2026.find(([limit]) => base <= limit);
  const imposto = Math.max(base * rate - ded, 0);
  let reducao = 0;
  if (bruto <= 5000) reducao = Math.min(imposto, 312.89);
  else if (bruto <= 7350) reducao = Math.max(978.62 - 0.133145 * bruto, 0);
  return Math.round(Math.max(imposto - reducao, 0) * 100) / 100;
};


const anosCompletos = (ini, fim) => {
  let anos = fim.getFullYear() - ini.getFullYear();
  if (fim.getMonth() < ini.getMonth() || (fim.getMonth() === ini.getMonth() && fim.getDate() < ini.getDate())) anos -= 1;
  return Math.max(anos, 0);
};
const mesesEntre = (ini, fim) => {
  let meses = (fim.getFullYear() - ini.getFullYear()) * 12 + fim.getMonth() - ini.getMonth();
  if (fim.getDate() < ini.getDate()) meses -= 1;
  return Math.max(meses, 0);
};
// 13º: conta mês do ano com 15 dias ou mais trabalhados
export const avosDecimo = (ini, fim) => {
  let avos = 0;
  for (let mes = 0; mes <= fim.getMonth(); mes += 1) {
    const inicioMes = new Date(fim.getFullYear(), mes, 1, 12), fimMes = new Date(fim.getFullYear(), mes + 1, 0, 12);
    const a = ini > inicioMes ? ini : inicioMes, b = fim < fimMes ? fim : fimMes;
    if (b >= a && Math.round((b - a) / 86400000) + 1 >= 15) avos += 1;
  }
  return avos;
};
// Férias: meses do período aquisitivo atual; fração de 15 dias ou mais conta como mês
export const avosFerias = (ini, fim) => {
  const anos = anosCompletos(ini, fim);
  const inicio = new Date(ini); inicio.setFullYear(ini.getFullYear() + anos);
  let meses = mesesEntre(inicio, fim);
  const marco = new Date(inicio); marco.setMonth(inicio.getMonth() + meses);
  if (Math.round((fim - marco) / 86400000) + 1 >= 15) meses += 1;
  return Math.min(meses, 12);
};

export const calculators = {
  porcentagem: ({ valor, taxa }) => {
    const base = finite(valor, 'valor');
    const percent = finite(taxa, 'porcentagem');
    return `${formatNumber(base * percent / 100)} corresponde a ${formatNumber(percent)}% de ${formatNumber(base)}.`;
  },
  desconto: ({ preco, desconto }) => {
    const price = nonNegative(preco, 'Preço');
    const rate = finite(desconto, 'desconto');
    if (rate < 0 || rate > 100) throw new Error('O desconto deve estar entre 0% e 100%.');
    return `Preço final: ${money(price * (1 - rate / 100))}\nEconomia: ${money(price * rate / 100)}`;
  },
  'variacao-percentual': ({ inicial, final }) => {
    const start = finite(inicial, 'valor inicial');
    const end = finite(final, 'valor final');
    if (start === 0) throw new Error('O valor inicial não pode ser zero.');
    const result = (end - start) / Math.abs(start) * 100;
    return `Variação: ${formatNumber(result)}% (${result >= 0 ? 'aumento' : 'redução'}).`;
  },
  'regra-de-tres': ({ a, b, c }) => {
    const first = finite(a, 'primeiro valor');
    if (first === 0) throw new Error('O primeiro valor não pode ser zero.');
    return `Resultado: ${formatNumber(finite(b, 'segundo valor') * finite(c, 'terceiro valor') / first, 6)}`;
  },
  'juros-simples': ({ capital, taxa, meses }) => {
    const principal = nonNegative(capital, 'Capital');
    const rate = nonNegative(taxa, 'Taxa');
    const periods = integer(meses, 'Meses', 0, 1200);
    const interest = principal * rate / 100 * periods;
    return `Montante: ${money(principal + interest)}\nJuros: ${money(interest)}\nFórmula: M = C × (1 + i × n).`;
  },
  'juros-compostos': ({ capital, taxa, meses }) => {
    const principal = nonNegative(capital, 'Capital');
    const rate = nonNegative(taxa, 'Taxa');
    const periods = integer(meses, 'Meses', 0, 1200);
    const total = principal * (1 + rate / 100) ** periods;
    return `Montante: ${money(total)}\nJuros: ${money(total - principal)}\nFórmula: M = C × (1 + i)ⁿ.`;
  },
  parcelas: ({ valor, taxa, meses }) => {
    const principal = nonNegative(valor, 'Valor financiado');
    const rate = nonNegative(taxa, 'Taxa') / 100;
    const periods = integer(meses, 'Parcelas', 1, 600);
    const installment = rate === 0 ? principal / periods : principal * rate / (1 - (1 + rate) ** -periods);
    return `Parcela aproximada: ${money(installment)}\nTotal pago: ${money(installment * periods)}\nJuros totais: ${money(installment * periods - principal)}\nNão inclui IOF, seguros ou tarifas.`;
  },
  combustivel: ({ km, consumo, litro }) => {
    const distance = nonNegative(km, 'Distância');
    const efficiency = positive(consumo, 'Consumo');
    const price = nonNegative(litro, 'Preço do litro');
    return `Combustível necessário: ${formatNumber(distance / efficiency)} litros\nCusto estimado: ${money(distance / efficiency * price)}`;
  },
  idade: ({ nascimento, referencia }) => {
    const birth = dateAtNoon(nascimento);
    const today = referencia ? dateAtNoon(referencia) : new Date();
    if (birth > today) throw new Error('A data de nascimento não pode estar no futuro.');
    let years = today.getFullYear() - birth.getFullYear();
    let months = today.getMonth() - birth.getMonth();
    let days = today.getDate() - birth.getDate();
    if (days < 0) { months -= 1; days += new Date(today.getFullYear(), today.getMonth(), 0).getDate(); }
    if (months < 0) { years -= 1; months += 12; }
    return `${years} anos, ${months} meses e ${days} dias.`;
  },
  'dias-entre-datas': ({ inicio, fim }) => {
    const start = dateAtNoon(inicio);
    const end = dateAtNoon(fim);
    return `${formatNumber(Math.abs(Math.round((end - start) / 86400000)), 0)} dias de diferença.`;
  },
  imc: ({ peso, altura }) => {
    const bmi = positive(peso, 'Peso') / (positive(altura, 'Altura') / 100) ** 2;
    const classification = bmi < 18.5 ? 'abaixo do peso' : bmi < 25 ? 'faixa adequada' : bmi < 30 ? 'sobrepeso' : bmi < 35 ? 'obesidade grau I' : bmi < 40 ? 'obesidade grau II' : 'obesidade grau III';
    return `IMC: ${formatNumber(bmi)} — ${classification}.\nTriagem para adultos; não é diagnóstico.`;
  },
  palavras: ({ texto = '' }) => {
    const trimmed = texto.trim();
    return `Palavras: ${trimmed ? trimmed.split(/\s+/u).length : 0}\nCaracteres: ${texto.length}\nCaracteres sem espaços: ${texto.replace(/\s/gu, '').length}\nLinhas: ${texto ? texto.split(/\r\n|\n|\r/u).length : 0}`;
  },
  'transformar-texto': ({ texto = '', modo }) => modo === 'upper' ? texto.toLocaleUpperCase('pt-BR') : modo === 'lower' ? texto.toLocaleLowerCase('pt-BR') : texto.toLocaleLowerCase('pt-BR').replace(/(^|\s)\p{L}/gu, match => match.toLocaleUpperCase('pt-BR')),
  'remover-espacos': ({ texto = '' }) => texto.replace(/[ \t]+/gu, ' ').replace(/ *\n */gu, '\n').trim(),
  'ordenar-linhas': ({ texto = '', ordem }) => texto.split(/\r?\n/u).filter(line => line.trim()).sort((a, b) => a.localeCompare(b, 'pt-BR', { numeric: true }) * (ordem === 'desc' ? -1 : 1)).join('\n'),
  'comparar-textos': ({ textoA = '', textoB = '' }) => textoA === textoB ? 'Os textos são idênticos.' : `Os textos são diferentes.\nTamanho A: ${textoA.length}\nTamanho B: ${textoB.length}`,
  senha: ({ tamanho, simbolos }) => {
    const length = integer(tamanho, 'Tamanho', 12, 64);
    const chars = `ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789${simbolos === 'sim' ? '!@#$%&*?-_' : ''}`;
    const values = new Uint32Array(length);
    globalThis.crypto.getRandomValues(values);
    return Array.from(values, value => chars[value % chars.length]).join('');
  },
  comprimento: ({ valor, origem, destino }) => convert(valor, origem, destino, { mm: .001, cm: .01, m: 1, km: 1000, in: .0254, ft: .3048 }),
  massa: ({ valor, origem, destino }) => convert(valor, origem, destino, { mg: .000001, g: .001, kg: 1, t: 1000, lb: .45359237 }),
  temperatura: ({ valor, origem, destino }) => {
    const value = finite(valor, 'valor');
    const celsius = origem === 'c' ? value : origem === 'f' ? (value - 32) * 5 / 9 : value - 273.15;
    const result = destino === 'c' ? celsius : destino === 'f' ? celsius * 9 / 5 + 32 : celsius + 273.15;
    if (result < (destino === 'k' ? 0 : destino === 'c' ? -273.15 : -459.67)) throw new Error('Temperatura abaixo do zero absoluto.');
    return `${formatNumber(result, 6)} °${destino.toUpperCase()}`;
  },
  area: ({ valor, origem, destino }) => convert(valor, origem, destino, { cm2: .0001, m2: 1, ha: 10000, km2: 1000000 }),
  volume: ({ valor, origem, destino }) => convert(valor, origem, destino, { ml: .001, l: 1, m3: 1000 }),
  tempo: ({ valor, origem, destino }) => convert(valor, origem, destino, { s: 1, min: 60, h: 3600, d: 86400 }),
  json: ({ texto = '', modo }) => {
    let parsed;
    try { parsed = JSON.parse(texto); } catch (error) { throw new Error(`JSON inválido: ${error.message}`); }
    return modo === 'min' ? JSON.stringify(parsed) : JSON.stringify(parsed, null, 2);
  },
  base64: ({ texto = '', modo }) => {
    try {
      return modo === 'encode' ? btoa(unescape(encodeURIComponent(texto))) : decodeURIComponent(escape(atob(texto)));
    } catch { throw new Error('Conteúdo Base64 inválido.'); }
  },
  url: ({ texto = '', modo }) => {
    try { return modo === 'encode' ? encodeURIComponent(texto) : decodeURIComponent(texto); }
    catch { throw new Error('Texto codificado inválido.'); }
  },
  'decimo-terceiro': ({ salario, meses, dependentes }) => {
    const sal = positive(salario, 'Salário bruto');
    const m = integer(meses, 'Meses trabalhados no ano', 1, 12);
    const dep = integer(dependentes || 0, 'Dependentes', 0, 20);
    const bruto = sal / 12 * m;
    const primeira = bruto / 2;
    const inss = inss2026(bruto);
    const ir = irrf2026(bruto, inss, dep);
    const segunda = bruto - primeira - inss - ir;
    return `13º bruto: ${money(bruto)}\n1ª parcela (até 30/11, sem descontos): ${money(primeira)}\n2ª parcela (até 20/12): ${money(segunda)}\n  INSS: -${money(inss)}\n  IRRF: -${money(ir)}\n13º líquido total: ${money(primeira + segunda)}`;
  },
  'salario-liquido': ({ salario, dependentes, outros }) => {
    const sal = positive(salario, 'Salário bruto');
    const dep = integer(dependentes || 0, 'Dependentes', 0, 20);
    const desc = nonNegative(outros || 0, 'Outros descontos');
    const inss = inss2026(sal);
    const ir = irrf2026(sal, inss, dep);
    return `Salário bruto: ${money(sal)}\nINSS: -${money(inss)}\nIRRF: -${money(ir)}\nOutros descontos: -${money(desc)}\nSalário líquido: ${money(sal - inss - ir - desc)}`;
  },
  ferias: ({ salario, dias, vender, dependentes }) => {
    const sal = positive(salario, 'Salário bruto');
    const d = integer(dias, 'Dias de férias', 5, 30);
    const v = integer(vender || 0, 'Dias vendidos (abono)', 0, 10);
    if (d + v > 30) throw new Error('Dias de férias + dias vendidos não podem passar de 30.');
    const dep = integer(dependentes || 0, 'Dependentes', 0, 20);
    const ferias = sal / 30 * d, terco = ferias / 3;
    const bruto = ferias + terco;
    const inss = inss2026(bruto);
    const ir = irrf2026(bruto, inss, dep);
    const abono = sal / 30 * v * 4 / 3;
    return `Férias (${d} dias): ${money(ferias)}\n1/3 constitucional: ${money(terco)}\nINSS: -${money(inss)}\nIRRF: -${money(ir)}\nAbono pecuniário (${v} dias + 1/3, sem INSS/IR): ${money(abono)}\nTotal líquido a receber: ${money(bruto - inss - ir + abono)}`;
  },
  rescisao: ({ salario, admissao, demissao, motivo, aviso, vencidas, saldoFgts, dependentes }) => {
    const sal = positive(salario, 'Último salário bruto');
    const ini = dateAtNoon(admissao), fim = dateAtNoon(demissao);
    if (fim <= ini) throw new Error('A data de saída deve ser depois da data de admissão.');
    const dep = integer(dependentes || 0, 'Dependentes', 0, 20);
    const anos = anosCompletos(ini, fim);
    const diasAvisoLei = Math.min(30 + 3 * anos, 90);
    const m = motivo || 'sem_justa';
    let diasAvisoIndenizado = 0, descontoAviso = 0;
    if (m === 'sem_justa' && aviso === 'indenizado') diasAvisoIndenizado = diasAvisoLei;
    if (m === 'acordo' && aviso === 'indenizado') diasAvisoIndenizado = Math.floor(diasAvisoLei / 2);
    if (m === 'pedido' && aviso === 'nao_cumprido') descontoAviso = sal;
    const projetada = new Date(fim); projetada.setDate(projetada.getDate() + diasAvisoIndenizado);
    const diasMes = Math.min(fim.getDate(), 30);
    const saldo = sal / 30 * diasMes;
    const avisoValor = sal / 30 * diasAvisoIndenizado;
    const justa = m === 'justa';
    const avos13 = justa ? 0 : avosDecimo(ini, projetada);
    const decimo = sal / 12 * avos13;
    const avosFer = justa ? 0 : avosFerias(ini, projetada);
    const feriasProp = sal / 12 * avosFer;
    const feriasVenc = vencidas === 'sim' ? sal : 0;
    const terco = (feriasProp + feriasVenc) / 3;
    const mesesCasa = mesesEntre(ini, fim);
    const fgtsBase = saldoFgts ? nonNegative(saldoFgts, 'Saldo do FGTS') : sal * 0.08 * mesesCasa;
    const multaPct = m === 'sem_justa' ? 0.4 : m === 'acordo' ? 0.2 : 0;
    const multa = fgtsBase * multaPct;
    const inssSaldo = inss2026(saldo), inss13 = inss2026(decimo);
    const irSaldo = irrf2026(saldo, inssSaldo, dep), ir13 = irrf2026(decimo, inss13, dep);
    const bruto = saldo + avisoValor + decimo + feriasProp + feriasVenc + terco;
    const descontos = inssSaldo + inss13 + irSaldo + ir13 + descontoAviso;
    const linhas = [
      `Tempo de casa: ${anos} ano(s) e ${mesesCasa % 12} mês(es)`,
      `Saldo de salário (${diasMes} dias): ${money(saldo)}`,
      diasAvisoIndenizado ? `Aviso prévio indenizado (${diasAvisoIndenizado} dias): ${money(avisoValor)}` : null,
      justa ? null : `13º proporcional (${avos13}/12): ${money(decimo)}`,
      justa ? null : `Férias proporcionais (${avosFer}/12): ${money(feriasProp)}`,
      feriasVenc ? `Férias vencidas: ${money(feriasVenc)}` : null,
      terco ? `1/3 sobre férias: ${money(terco)}` : null,
      `Total bruto: ${money(bruto)}`,
      `INSS: -${money(inssSaldo + inss13)}`,
      `IRRF: -${money(irSaldo + ir13)}`,
      descontoAviso ? `Desconto do aviso não cumprido: -${money(descontoAviso)}` : null,
      `Total líquido estimado: ${money(bruto - descontos)}`,
      multaPct ? `Multa do FGTS (${multaPct * 100}%) depositada na conta FGTS: ${money(multa)}` : `Multa do FGTS: não tem direito neste tipo de saída`,
      m === 'sem_justa' ? `Saque do FGTS: pode sacar o saldo total${saldoFgts ? '' : ' (saldo estimado ' + money(fgtsBase) + ')'}` : m === 'acordo' ? `Saque do FGTS: até 80% do saldo` : `Saque do FGTS: não liberado`,
      m === 'sem_justa' ? `Seguro-desemprego: pode ter direito (confira a calculadora)` : `Seguro-desemprego: sem direito neste tipo de saída`
    ];
    return linhas.filter(Boolean).join('\n');
  },
  'horas-extras': ({ salario, jornada, horas50, horas100, diasUteis, domingos }) => {
    const sal = positive(salario, 'Salário bruto');
    const j = positive(jornada || 220, 'Jornada mensal (horas)');
    const h50 = nonNegative(horas50 || 0, 'Horas extras a 50%');
    const h100 = nonNegative(horas100 || 0, 'Horas extras a 100%');
    const vh = sal / j;
    const v50 = vh * 1.5 * h50, v100 = vh * 2 * h100;
    let dsr = 0;
    if (diasUteis && domingos) dsr = (v50 + v100) / positive(diasUteis, 'Dias úteis') * nonNegative(domingos, 'Domingos e feriados');
    return [`Valor da hora normal: ${money(vh)}`, `Hora extra 50%: ${money(vh * 1.5)} × ${formatNumber(h50)} h = ${money(v50)}`, `Hora extra 100%: ${money(vh * 2)} × ${formatNumber(h100)} h = ${money(v100)}`, dsr ? `Reflexo no DSR: ${money(dsr)}` : null, `Total de horas extras: ${money(v50 + v100 + dsr)}`].filter(Boolean).join('\n');
  },
  fgts: ({ salario, meses, saldo, motivo }) => {
    const sal = positive(salario, 'Salário bruto');
    const m = integer(meses, 'Meses trabalhados', 1, 600);
    const deposito = sal * 0.08;
    const estimado = saldo ? nonNegative(saldo, 'Saldo atual') : deposito * m + deposito * m / 12;
    const pct = motivo === 'sem_justa' ? 0.4 : motivo === 'acordo' ? 0.2 : 0;
    return [`Depósito mensal (8%): ${money(deposito)}`, `Saldo ${saldo ? 'informado' : 'estimado (inclui 13º, sem juros)'}: ${money(estimado)}`, `Multa rescisória (${pct * 100}%): ${money(estimado * pct)}`, `Valor que pode sacar na saída: ${money(motivo === 'sem_justa' ? estimado * 1.4 : motivo === 'acordo' ? estimado * 0.8 + estimado * 0.2 : 0)}`].join('\n');
  },
  'seguro-desemprego': ({ salario1, salario2, salario3, meses, solicitacao }) => {
    const s = [salario1, salario2, salario3].map((v, i) => positive(v, `Salário ${i + 1}`));
    const media = (s[0] + s[1] + s[2]) / 3;
    const n = integer(meses, 'Meses trabalhados nos últimos 36 meses', 0, 36);
    const vez = integer(solicitacao || 1, 'Número da solicitação', 1, 3);
    const minimo = vez === 1 ? 12 : vez === 2 ? 9 : 6;
    if (n < minimo) return `Média salarial: ${money(media)}\nSem direito: na ${vez}ª solicitação são exigidos pelo menos ${minimo} meses trabalhados.`;
    let parcela = media <= 2222.17 ? media * 0.8 : media <= 3703.99 ? (media - 2222.17) * 0.5 + 1777.74 : 2518.65;
    parcela = Math.max(parcela, 1621);
    const qtd = n >= 24 ? 5 : n >= 12 ? 4 : 3;
    return [`Média dos 3 últimos salários: ${money(media)}`, `Valor de cada parcela: ${money(parcela)}`, `Número de parcelas: ${qtd}`, `Total a receber: ${money(parcela * qtd)}`].join('\n');
  },
  'aviso-previo': ({ admissao, demissao, salario }) => {
    const ini = dateAtNoon(admissao), fim = dateAtNoon(demissao);
    if (fim <= ini) throw new Error('A data de saída deve ser depois da data de admissão.');
    const anos = anosCompletos(ini, fim);
    const dias = Math.min(30 + 3 * anos, 90);
    const termino = new Date(fim); termino.setDate(termino.getDate() + dias);
    const linhas = [`Anos completos de empresa: ${anos}`, `Dias de aviso prévio: ${dias}`, `Data projetada do fim do contrato: ${termino.toLocaleDateString('pt-BR')}`];
    if (salario) linhas.push(`Valor do aviso indenizado: ${money(positive(salario, 'Salário') / 30 * dias)}`);
    return linhas.join('\n');
  },
  'adicional-noturno': ({ salario, jornada, horas }) => {
    const sal = positive(salario, 'Salário bruto');
    const vh = sal / positive(jornada || 220, 'Jornada mensal');
    const h = nonNegative(horas, 'Horas noturnas no mês');
    const fictas = h * 60 / 52.5;
    const adicional = vh * 0.2 * fictas;
    return [`Valor da hora normal: ${money(vh)}`, `Horas noturnas reduzidas (52min30s): ${formatNumber(fictas)} h`, `Adicional noturno (20%): ${money(adicional)}`].join('\n');
  },
  insalubridade: ({ grau, base, salario }) => {
    const pct = { minimo: 0.1, medio: 0.2, maximo: 0.4 }[grau];
    if (!pct) throw new Error('Escolha o grau de insalubridade.');
    const b = base === 'salario' ? positive(salario, 'Salário base') : 1621;
    const valor = b * pct;
    const linhas = [`Base de cálculo: ${money(b)}${base === 'salario' ? ' (salário, por norma coletiva ou contrato)' : ' (salário mínimo 2026)'}`, `Grau ${grau === 'minimo' ? 'mínimo' : grau === 'medio' ? 'médio' : 'máximo'}: ${pct * 100}%`, `Adicional de insalubridade mensal: ${money(valor)}`];
    if (salario) linhas.push(`Salário + adicional: ${money(positive(salario, 'Salário base') + valor)}`);
    return linhas.join('\n');
  },
  periculosidade: ({ salario }) => {
    const sal = positive(salario, 'Salário base');
    return [`Salário base: ${money(sal)}`, `Adicional de periculosidade (30%): ${money(sal * 0.3)}`, `Salário + adicional: ${money(sal * 1.3)}`].join('\n');
  },
  uuid: () => globalThis.crypto.randomUUID()
};

function convert(value, from, to, scales) {
  const number = finite(value, 'valor');
  if (!(from in scales) || !(to in scales)) throw new Error('Unidade inválida.');
  return `${formatNumber(number * scales[from] / scales[to], 8)} ${to}`;
}

export function calculate(slug, values) {
  const calculator = calculators[slug];
  if (!calculator) throw new Error('Ferramenta não encontrada.');
  return calculator(values);
}
