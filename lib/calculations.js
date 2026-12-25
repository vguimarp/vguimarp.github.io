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

// Salário mínimo: R$ 1.621 (Decreto 12.797/2025) e R$ 1.743 a partir de 01/01/2027 (Decreto 13.219/2026).
export const SALARIO_MINIMO = { 2026: 1621, 2027: 1743 };
const refDate = ref => (ref && /^\d{4}-\d{2}-\d{2}$/.test(ref) ? new Date(`${ref}T12:00:00`) : new Date());
export const anoVigente = ref => (refDate(ref) >= new Date('2027-01-01T00:00:00') ? 2027 : 2026);
export const minimoVigente = ref => SALARIO_MINIMO[anoVigente(ref)];

export const money = number => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(number);
export const formatNumber = (number, digits = 2) => new Intl.NumberFormat('pt-BR', { maximumFractionDigits: digits }).format(number);


// Folha 2026 — INSS (Portaria Interministerial MPS/MF nº 13/2026) e IRRF (Lei nº 15.270/2025)
export const TABELA_INSS_ANO = 2026;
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
// Memória de cálculo do INSS: uma linha por faixa usada.
export const inssMemoria = base => {
  const linhas = []; let previous = 0;
  for (const [limit, rate] of INSS_2026) {
    if (base <= previous) break;
    const parte = Math.min(base, limit) - previous;
    linhas.push(`Faixa de ${money(previous === 0 ? 0 : previous + 0.01)} a ${money(limit)} — ${money(parte)} × ${formatNumber(rate * 100, 1)}%: ${money(parte * rate)}`);
    previous = limit;
  }
  if (base > INSS_2026.at(-1)[0]) linhas.push(`Acima do teto (${money(INSS_2026.at(-1)[0])}): sem desconto adicional`);
  return linhas;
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
// IRRF detalhado: aceita deduções legais extras (pensão judicial, previdência complementar).
export const irrfDetalhe2026 = (bruto, inss, dependentes = 0, extras = 0) => {
  const legais = inss + dependentes * 189.59 + extras;
  const simplificado = legais < 607.20;
  const deducoes = Math.max(legais, 607.20);
  const base = Math.max(bruto - deducoes, 0);
  const faixa = IRRF_2026.findIndex(([limit]) => base <= limit);
  const [, rate, ded] = IRRF_2026[faixa];
  const imposto = Math.round(Math.max(base * rate - ded, 0) * 100) / 100;
  let reducao = 0;
  if (bruto <= 5000) reducao = Math.min(imposto, 312.89);
  else if (bruto <= 7350) reducao = Math.min(imposto, Math.max(978.62 - 0.133145 * bruto, 0));
  reducao = Math.round(reducao * 100) / 100;
  return { legais, simplificado, deducoes, base, faixa, rate, ded, imposto, reducao, ir: Math.round(Math.max(imposto - reducao, 0) * 100) / 100 };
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
  'decimo-terceiro': ({ salario, variaveis, admissao, referencia, dependentes, primeira }) => {
    const sal = positive(salario, 'Salário bruto') + nonNegative(variaveis || 0, 'Média de variáveis');
    const dep = integer(dependentes || 0, 'Dependentes', 0, 20);
    const ref = referencia ? dateAtNoon(referencia) : new Date(new Date().getFullYear(), 11, 31, 12);
    const inicioAno = new Date(ref.getFullYear(), 0, 1, 12);
    const ini = admissao ? dateAtNoon(admissao) : inicioAno;
    if (ini > ref) throw new Error('A data de admissão deve ser antes da data de referência.');
    const avos = avosDecimo(ini < inicioAno ? inicioAno : ini, ref);
    const bruto = sal / 12 * avos;
    const adiant = primeira === 'nao' ? 0 : bruto / 2;
    const inss = inss2026(bruto);
    const ir = irrf2026(bruto, inss, dep);
    return [`Avos de 13º (meses com 15 dias ou mais): ${avos}/12`, `13º bruto: ${money(bruto)}`, primeira === 'nao' ? null : `1ª parcela (até 30/11, sem descontos): ${money(adiant)}`, `INSS: -${money(inss)}`, `IRRF: -${money(ir)}`, `${primeira === 'nao' ? 'Parcela única / 2ª parcela' : '2ª parcela (até 20/12)'}: ${money(bruto - adiant - inss - ir)}`, `13º líquido total: ${money(bruto - inss - ir)}`].filter(Boolean).join('\n');
  },
  'salario-liquido': ({ salario, dependentes, outros }) => {
    const sal = positive(salario, 'Salário bruto');
    const dep = integer(dependentes || 0, 'Dependentes', 0, 20);
    const desc = nonNegative(outros || 0, 'Outros descontos');
    const inss = inss2026(sal);
    const ir = irrf2026(sal, inss, dep);
    const deducoes = Math.max(inss + dep * 189.59, 607.20);
    const baseIr = Math.max(sal - deducoes, 0);
    return [`Salário bruto: ${money(sal)}`, `INSS: -${money(inss)}`, `IRRF: -${money(ir)}`, `Outros descontos: -${money(desc)}`, `Salário líquido: ${money(sal - inss - ir - desc)}`,
      `§ Memória de cálculo do INSS (tabela ${TABELA_INSS_ANO})`, ...inssMemoria(sal), `Alíquota efetiva do INSS: ${formatNumber(inss / sal * 100, 2)}%`,
      `§ Memória de cálculo do Imposto de Renda`, `Dedução usada (${inss + dep * 189.59 >= 607.20 ? `INSS${dep ? ` + ${dep} dependente(s) de R$ 189,59` : ''}` : 'desconto simplificado'}): ${money(deducoes)}`, `Base de cálculo do IR: ${money(baseIr)}`,
      sal <= 5000 ? `Regra da Lei 15.270/2025: Isento (salário até R$ 5.000)` : sal <= 7350 ? `Regra da Lei 15.270/2025: Redução parcial (salário entre R$ 5.000,01 e R$ 7.350)` : `Regra da Lei 15.270/2025: Sem redução (salário acima de R$ 7.350)`].join('\n');
  },
  irrf: ({ salario, dependentes, pensao, previdencia }) => {
    const sal = positive(salario, 'Salário bruto');
    const dep = integer(dependentes || 0, 'Dependentes', 0, 20);
    const pen = nonNegative(pensao || 0, 'Pensão alimentícia');
    const prev = nonNegative(previdencia || 0, 'Previdência complementar');
    const inss = inss2026(sal);
    const r = irrfDetalhe2026(sal, inss, dep, pen + prev);
    const faixas = ['isenta', '7,5%', '15%', '22,5%', '27,5%'];
    const regra = sal <= 5000 ? 'Isento pela Lei 15.270/2025 (rendimento até R$ 5.000)' : sal <= 7350 ? `Redução parcial da Lei 15.270/2025: R$ 978,62 − 0,133145 × ${money(sal)}` : 'Sem redução (rendimento acima de R$ 7.350)';
    return [`Salário bruto: ${money(sal)}`, `INSS: -${money(inss)}`, `Imposto de Renda retido (IRRF): -${money(r.ir)}`, `Alíquota efetiva do IR: ${formatNumber(r.ir / sal * 100, 2)}%`, `Salário após INSS e IR: ${money(sal - inss - r.ir - pen)}${pen ? ' (já descontada a pensão)' : ''}`,
      `§ Passo a passo do IRRF (tabela 2026)`,
      `Deduções legais (INSS${dep ? ` + ${dep} dependente(s) × R$ 189,59` : ''}${pen ? ' + pensão' : ''}${prev ? ' + previdência' : ''}): ${money(r.legais)}`,
      r.simplificado ? `Desconto simplificado de R$ 607,20 (maior que as deduções legais): usado` : `Desconto simplificado de R$ 607,20: não compensa, valem as deduções legais`,
      `Base de cálculo: ${money(sal)} − ${money(r.deducoes)} = ${money(r.base)}`,
      r.faixa === 0 ? `Faixa da tabela: isenta (base até R$ 2.428,80)` : `Faixa da tabela: ${faixas[r.faixa]}, parcela a deduzir ${money(r.ded)}`,
      `Imposto pela tabela progressiva: ${money(r.imposto)}`, `Redução: -${money(r.reducao)} — ${regra}`, `IRRF devido: ${money(r.ir)}`].join('\n');
  },
  inss: ({ salario }) => {
    const sal = positive(salario, 'Salário bruto');
    const inss = inss2026(sal);
    return [`Salário de contribuição: ${money(sal)}`, `Desconto do INSS: -${money(inss)}`, `Alíquota efetiva: ${formatNumber(inss / sal * 100, 2)}%`, `Salário após o INSS: ${money(sal - inss)}`, `§ Cálculo faixa por faixa (tabela ${TABELA_INSS_ANO})`, ...inssMemoria(sal)].join('\n');
  },
  ferias: ({ salario, variaveis, dias, faltas, vender, dependentes, admissao, referencia }) => {
    const sal = positive(salario, 'Salário bruto') + nonNegative(variaveis || 0, 'Média de variáveis');
    const f = integer(faltas || 0, 'Faltas injustificadas', 0, 365);
    const direito = f <= 5 ? 30 : f <= 14 ? 24 : f <= 23 ? 18 : f <= 32 ? 12 : 0;
    if (!direito) return 'Com mais de 32 faltas injustificadas no período aquisitivo, o empregado perde o direito às férias (art. 130 da CLT).';
    const v = integer(vender || 0, 'Dias vendidos (abono)', 0, Math.floor(direito / 3));
    const d = dias ? integer(dias, 'Dias de férias', 5, direito) : direito - v;
    if (d + v > direito) throw new Error(`Você tem direito a ${direito} dias: dias de férias + dias vendidos não podem passar disso.`);
    const dep = integer(dependentes || 0, 'Dependentes', 0, 20);
    const ferias = sal / 30 * d, terco = ferias / 3, bruto = ferias + terco;
    const inss = inss2026(bruto), ir = irrf2026(bruto, inss, dep);
    const abono = sal / 30 * v * 4 / 3;
    const linhas = [`Dias de direito (${f} faltas): ${direito}`, `Férias (${d} dias): ${money(ferias)}`, `1/3 constitucional: ${money(terco)}`, v ? `Abono pecuniário (${v} dias + 1/3, sem INSS/IR): ${money(abono)}` : null, `INSS: -${money(inss)}`, `IRRF: -${money(ir)}`, `Total líquido a receber: ${money(bruto - inss - ir + abono)}`];
    if (admissao && referencia) {
      const ini = dateAtNoon(admissao), ref = dateAtNoon(referencia);
      if (ref > ini) { const avos = avosFerias(ini, ref); linhas.push(`§ Férias proporcionais acumuladas`, `Avos no período aquisitivo atual: ${avos}/12`, `Férias proporcionais + 1/3 (valor bruto): ${money(sal / 12 * avos * 4 / 3)}`); }
    }
    return linhas.filter(Boolean).join('\n');
  },
  rescisao: ({ salario, variaveis, adicional, admissao, demissao, motivo, aviso, fimExperiencia, vencidas, dataBase, saldoFgts, dependentes }) => {
    const base = positive(salario, 'Último salário bruto');
    const add = { insal10: 162.1, insal20: 324.2, insal40: 648.4, peric: base * 0.3 }[adicional] || 0;
    const sal = base + nonNegative(variaveis || 0, 'Média de variáveis') + add;
    const ini = dateAtNoon(admissao), fim = dateAtNoon(demissao);
    if (fim <= ini) throw new Error('A data de saída deve ser depois da data de admissão.');
    const dep = integer(dependentes || 0, 'Dependentes', 0, 20);
    const m = motivo || 'sem_justa';
    const empresa = m === 'sem_justa' || m === 'indireta';
    const anos = anosCompletos(ini, fim);
    const diasAvisoLei = Math.min(30 + 3 * anos, 90);
    let diasAviso = 0, descontoAviso = 0;
    if (empresa && aviso !== 'trabalhado') diasAviso = diasAvisoLei;
    if (m === 'acordo' && aviso !== 'trabalhado') diasAviso = Math.floor(diasAvisoLei / 2);
    if (m === 'pedido' && aviso === 'nao_cumprido') descontoAviso = base;
    const projetada = new Date(fim); projetada.setDate(projetada.getDate() + diasAviso);
    const diasMes = Math.min(fim.getDate(), 30);
    const saldo = sal / 30 * diasMes;
    const avisoValor = sal / 30 * diasAviso;
    const justa = m === 'justa';
    // 13º: separa o ano da saída e, se o aviso projetado passar de 31/12, o ano seguinte.
    const anoSaida = fim.getFullYear(), fimAno = new Date(anoSaida, 11, 31, 12);
    const cruzaAno = projetada > fimAno;
    const pago13 = fim.getMonth() === 11 && fim.getDate() > 20; // 13º do ano já quitado até 20/12
    const avos13Ano = justa || pago13 ? 0 : avosDecimo(ini, cruzaAno ? fimAno : projetada);
    const avos13Prox = !justa && cruzaAno ? avosDecimo(ini, projetada) : 0;
    const avos13 = avos13Ano + avos13Prox;
    const decimo = sal / 12 * avos13;
    const adiant13 = !justa && !pago13 && fim.getMonth() === 11 ? sal / 12 * avos13Ano / 2 : 0; // 1ª parcela paga até 30/11
    // Se o aviso projetado completa mais um ano de casa, o período que fechou vale 12/12 e o novo começa a contar.
    const avosFer = justa ? 0 : avosFerias(ini, projetada) + 12 * (anosCompletos(ini, projetada) - anos);
    const feriasProp = sal / 12 * avosFer;
    const feriasVenc = { '1': sal, dobro: sal * 2, '2': sal * 3 }[vencidas] || 0;
    const terco = (feriasProp + feriasVenc) / 3;
    let art479 = 0, art480 = 0;
    if ((m === 'exp_empresa' || m === 'exp_empregado') && fimExperiencia) {
      const restantes = Math.max(Math.round((dateAtNoon(fimExperiencia) - fim) / 86400000), 0);
      if (m === 'exp_empresa') art479 = sal / 30 * restantes / 2; else art480 = sal / 30 * restantes / 2;
    }
    const lei7238 = empresa && dataBase === 'sim' ? sal : 0;
    const mesesCasa = mesesEntre(ini, fim);
    const fgtsDepositos = saldoFgts ? nonNegative(saldoFgts, 'Saldo do FGTS') : sal * 0.08 * mesesCasa * 13 / 12;
    const fgtsRescisao = (saldo + decimo + avisoValor) * 0.08;
    const pct = (empresa || m === 'exp_empresa') ? 0.4 : m === 'acordo' ? 0.2 : 0;
    const multa = (fgtsDepositos + fgtsRescisao) * pct;
    const saque = (empresa || m === 'exp_empresa' || m === 'exp_termino' || m === 'falecimento') ? fgtsDepositos + fgtsRescisao + multa : m === 'acordo' ? (fgtsDepositos + fgtsRescisao) * 0.8 + multa : 0;
    const inssSaldo = inss2026(saldo), inss13 = inss2026(decimo);
    const irSaldo = irrf2026(saldo, inssSaldo, dep), ir13 = irrf2026(decimo, inss13, dep);
    const bruto = saldo + avisoValor + decimo + feriasProp + feriasVenc + terco + art479 + lei7238;
    const descontos = inssSaldo + inss13 + irSaldo + ir13 + descontoAviso + adiant13;
    return [
      `§ Verbas rescisórias`,
      `Tempo de casa: ${anos} ano(s) e ${mesesCasa % 12} mês(es)`,
      sal !== base ? `Remuneração considerada (salário + médias + adicional): ${money(sal)}` : null,
      `Saldo de salário (${diasMes} dias): ${money(saldo)}`,
      diasAviso ? `Aviso prévio indenizado (${diasAviso} dias): ${money(avisoValor)}` : null,
      diasAviso ? `Data projetada do fim do contrato: ${projetada.toLocaleDateString('pt-BR')}` : null,
      justa ? null : cruzaAno || pago13 ? null : `13º proporcional (${avos13}/12): ${money(decimo)}`,
      !justa && cruzaAno && avos13Ano ? `13º de ${anoSaida} (${avos13Ano}/12): ${money(sal / 12 * avos13Ano)}` : null,
      !justa && pago13 ? `13º de ${anoSaida}: já pago até 20/12 (não entra na rescisão)` : null,
      !justa && cruzaAno ? `13º de ${anoSaida + 1} pela projeção do aviso (${avos13Prox}/12): ${money(sal / 12 * avos13Prox)}` : null,
      justa ? null : `Férias proporcionais (${avosFer}/12): ${money(feriasProp)}`,
      feriasVenc ? `Férias vencidas${vencidas === '1' ? '' : ' (com dobra)'}: ${money(feriasVenc)}` : null,
      terco ? `1/3 sobre férias: ${money(terco)}` : null,
      art479 ? `Indenização do art. 479 (metade dos dias restantes da experiência): ${money(art479)}` : null,
      lei7238 ? `Indenização adicional (Lei 7.238/84, saída nos 30 dias antes da data-base): ${money(lei7238)}` : null,
      `Total bruto: ${money(bruto)}`,
      `INSS: -${money(inssSaldo + inss13)}`,
      `IRRF: -${money(irSaldo + ir13)}`,
      descontoAviso ? `Desconto do aviso prévio não cumprido: -${money(descontoAviso)}` : null,
      adiant13 ? `1ª parcela do 13º já recebida em novembro (estimada): -${money(adiant13)}` : null,
      `Total líquido estimado: ${money(bruto - descontos)}`,
      art480 ? `Atenção (art. 480): a empresa pode descontar até ${money(art480)}, limitado ao prejuízo comprovado` : null,
      `§ FGTS`,
      `Depósitos do contrato${saldoFgts ? ' (informado)' : ' (estimado)'}: ${money(fgtsDepositos)}`,
      `FGTS sobre saldo, 13º e aviso (8%): ${money(fgtsRescisao)}`,
      pct ? `Multa rescisória (${pct * 100}%): ${money(multa)}` : `Multa do FGTS: sem direito neste tipo de saída`,
      saque ? `Total de FGTS para saque${m === 'acordo' ? ' (80% do saldo + multa)' : ''}: ${money(saque)}` : `Saque do FGTS: não liberado (o saldo continua na conta)`,
      `§ Seguro-desemprego`,
      empresa ? `Situação: pode ter direito (veja a calculadora de seguro-desemprego)` : `Situação: sem direito neste tipo de saída`
    ].filter(Boolean).join('\n');
  },
  // Empregada doméstica (LC 150/2015): mesmas verbas da CLT, mas o FGTS tem 8% + 3,2% (indenização compensatória) e não há multa de 40% paga na rescisão.
  'rescisao-domestica': ({ salario, admissao, demissao, motivo, aviso, vencidas, saldoFgts, dependentes, ref }) => {
    const m = { sem_justa: 'sem_justa', pedido: 'pedido', justa: 'justa', indireta: 'indireta', falecimento: 'falecimento' }[motivo] || 'sem_justa';
    const base = calculators.rescisao({ salario, admissao, demissao, motivo: m, aviso, vencidas, adicional: 'nenhum', dataBase: 'nao', dependentes });
    const verbas = base.split('\n§ FGTS')[0];
    const sal = positive(salario, 'Último salário');
    const meses = mesesEntre(dateAtNoon(admissao), dateAtNoon(demissao));
    const fgts8 = saldoFgts ? nonNegative(saldoFgts, 'Saldo do FGTS') : sal * 0.08 * meses * (1 + 1 / 12 + 1 / 36);
    const fundo = sal * 0.032 * meses * (1 + 1 / 12 + 1 / 36);
    const empregadora = m === 'sem_justa' || m === 'indireta';
    const saca = empregadora || m === 'falecimento';
    const piso = minimoVigente(ref);
    return [verbas,
      `§ FGTS da doméstica (LC 150/2015)`,
      `Depósitos de 8%${saldoFgts ? ' (informado)' : ' (estimado)'}: ${money(fgts8)}`,
      `Indenização compensatória de 3,2% (estimada): ${money(fundo)}`,
      empregadora ? `Destino dos 3,2%: Liberados para a empregada (substituem a multa de 40%)` : `Destino dos 3,2%: Voltam para o empregador (art. 22, §2º, da LC 150/2015)`,
      empregadora ? `Total de FGTS para saque: ${money(fgts8 + fundo)}` : saca ? `FGTS de 8% liberado aos dependentes ou herdeiros: ${money(fgts8)}` : `Saque do FGTS: não liberado (o saldo de 8% continua na conta)`,
      `§ Seguro-desemprego doméstico`,
      empregadora ? `Situação: ${meses >= 15 ? `pode ter direito a 3 parcelas de ${money(piso)}` : 'exige 15 meses de trabalho nos últimos 24 meses'}` : `Situação: sem direito neste tipo de saída`
    ].join('\n');
  },
  // Salário bruto necessário para chegar a um líquido desejado (busca binária sobre INSS e IR).
  'salario-bruto': ({ liquido, dependentes, outros }) => {
    const alvo = positive(liquido, 'Salário líquido desejado');
    const dep = integer(dependentes || 0, 'Dependentes', 0, 20);
    const desc = nonNegative(outros || 0, 'Outros descontos');
    const liq = b => b - inss2026(b) - irrf2026(b, inss2026(b), dep) - desc;
    let lo = alvo, hi = alvo * 2 + 5000;
    for (let i = 0; i < 80; i += 1) { const mid = (lo + hi) / 2; if (liq(mid) < alvo) lo = mid; else hi = mid; }
    const bruto = Math.ceil(hi * 100) / 100;
    const inss = inss2026(bruto), ir = irrf2026(bruto, inss, dep);
    return [`Salário bruto necessário: ${money(bruto)}`, `INSS: -${money(inss)}`, `IRRF: -${money(ir)}`, desc ? `Outros descontos: -${money(desc)}` : null, `Salário líquido resultante: ${money(bruto - inss - ir - desc)}`, `Custo dos descontos sobre o bruto: ${formatNumber((inss + ir) / bruto * 100, 2)}%`].filter(Boolean).join('\n');
  },
  'valor-dia-hora': ({ base, salario, divisor, dias, horas }) => {
    const pisos = { '2027': 1743, '2026': 1621 };
    const sal = base === 'outro' ? positive(salario, 'Salário mensal') : (pisos[base] || 1743);
    const div = { '210': 210, '220': 220, '200': 200 }[String(divisor || '210')] || 210;
    const vd = sal / 30, vh = sal / div;
    const d = dias ? nonNegative(dias, 'Dias trabalhados') : 0;
    const h = horas ? nonNegative(horas, 'Horas trabalhadas') : 0;
    const origem = base === 'outro' ? '' : ` (salário mínimo ${base === '2026' ? '2026' : '2027'})`;
    return [`Salário mensal${origem}: ${money(sal)}`, `Valor do dia (salário ÷ 30): ${money(vd)}`, `Valor da hora (salário ÷ ${div}): ${money(vh)}`, `Hora extra 50%: ${money(vh * 1.5)}`, `Hora extra 100%: ${money(vh * 2)}`, d ? `Total por ${formatNumber(d)} dias: ${money(vd * d)}` : null, h ? `Total por ${formatNumber(h)} horas: ${money(vh * h)}` : null].filter(Boolean).join('\n');
  },
  'horas-extras': ({ salario, jornada, horas50, horas100, diasUteis, domingos }) => {
    const sal = positive(salario, 'Salário bruto');
    const j = positive(jornada || 210, 'Jornada mensal (horas)');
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
    const estimado = saldo ? nonNegative(saldo, 'Saldo atual') : deposito * m * (1 + 1 / 12 + 1 / 36);
    const pct = motivo === 'sem_justa' ? 0.4 : motivo === 'acordo' ? 0.2 : 0;
    return [`Depósito mensal (8%): ${money(deposito)}`, `Saldo ${saldo ? 'informado' : 'estimado (inclui 13º e 1/3 de férias, sem juros)'}: ${money(estimado)}`, `Multa rescisória (${pct * 100}%): ${money(estimado * pct)}`, `Valor que pode sacar na saída: ${money(motivo === 'sem_justa' ? estimado * 1.4 : motivo === 'acordo' ? estimado * 0.8 + estimado * 0.2 : 0)}`].join('\n');
  },
  'seguro-desemprego': ({ salario1, salario2, salario3, meses, solicitacao, ref }) => {
    const s = [salario1, salario2, salario3].map((v, i) => positive(v, `Salário ${i + 1}`));
    const media = (s[0] + s[1] + s[2]) / 3;
    const n = integer(meses, 'Meses trabalhados nos últimos 36 meses', 0, 36);
    const vez = integer(solicitacao || 1, 'Número da solicitação', 1, 3);
    const minimo = vez === 1 ? 12 : vez === 2 ? 9 : 6;
    if (n < minimo) return `Média salarial: ${money(media)}\nSem direito: na ${vez}ª solicitação são exigidos pelo menos ${minimo} meses trabalhados.`;
    let parcela = media <= 2222.17 ? media * 0.8 : media <= 3703.99 ? (media - 2222.17) * 0.5 + 1777.74 : 2518.65;
    const piso = minimoVigente(ref);
    parcela = Math.min(Math.max(parcela, piso), Math.max(2518.65, piso));
    const qtd = n >= 24 ? 5 : n >= 12 ? 4 : 3;
    return [`Média dos 3 últimos salários: ${money(media)}`, `Valor de cada parcela: ${money(parcela)}`, `Número de parcelas: ${qtd}`, `Total a receber: ${money(parcela * qtd)}`, `Base: tabela vigente desde 11/01/2026 e piso de ${money(piso)} (salário mínimo ${anoVigente(ref)})${anoVigente(ref) === 2027 ? '. A tabela de 2027 é divulgada pelo Ministério do Trabalho em janeiro' : ''}`].join('\n');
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
    const vh = sal / positive(jornada || 210, 'Jornada mensal');
    const h = nonNegative(horas, 'Horas noturnas no mês');
    const fictas = h * 60 / 52.5;
    const adicional = vh * 0.2 * fictas;
    return [`Valor da hora normal: ${money(vh)}`, `Horas noturnas reduzidas (52min30s): ${formatNumber(fictas)} h`, `Adicional noturno (20%): ${money(adicional)}`].join('\n');
  },
  insalubridade: ({ grau, base, salario, ref }) => {
    const pct = { minimo: 0.1, medio: 0.2, maximo: 0.4 }[grau];
    if (!pct) throw new Error('Escolha o grau de insalubridade.');
    const b = base === 'salario' ? positive(salario, 'Salário base') : minimoVigente(ref);
    const valor = b * pct;
    const linhas = [`Base de cálculo: ${money(b)}${base === 'salario' ? ' (salário, por norma coletiva ou contrato)' : ` (salário mínimo ${anoVigente(ref)})`}`, `Grau ${grau === 'minimo' ? 'mínimo' : grau === 'medio' ? 'médio' : 'máximo'}: ${pct * 100}%`, `Adicional de insalubridade mensal: ${money(valor)}`];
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
  const out = calculator(values);
  // Enquanto a portaria do INSS de 2027 não sai, avisa que o desconto usa a tabela de 2026.
  if (TABELA_INSS_ANO < anoVigente(values?.ref) && ['rescisao', 'rescisao-domestica', 'ferias', 'decimo-terceiro', 'salario-liquido', 'inss', 'irrf', 'salario-bruto'].includes(slug)) return `${out}\nObservação: Desconto do INSS pela tabela de ${TABELA_INSS_ANO}; a tabela de ${anoVigente(values?.ref)} ainda não foi publicada`;
  return out;
}
