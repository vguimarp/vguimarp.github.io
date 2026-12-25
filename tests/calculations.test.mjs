import test from 'node:test';
import assert from 'node:assert/strict';
import { calculate, calculators } from '../lib/calculations.js';

test('todas as ferramentas publicadas têm cálculo', async () => {
  const { tools } = await import('../data/tools.js');
  assert.equal(tools.length, 43);
  for (const tool of tools) assert.equal(typeof calculators[tool.slug], 'function', tool.slug);
});

test('porcentagem, desconto e variação percentual', () => {
  assert.match(calculate('porcentagem',{valor:200,taxa:15}), /30/);
  assert.match(calculate('desconto',{preco:100,desconto:20}), /80,00/);
  assert.match(calculate('variacao-percentual',{inicial:100,final:120}), /20%/);
  assert.throws(()=>calculate('variacao-percentual',{inicial:0,final:10}),/não pode ser zero/);
});

test('juros compostos confere com exemplo independente do BCB', () => {
  const result = calculate('juros-compostos',{capital:1000,taxa:5,meses:6});
  assert.match(result,/1\.340,10/);
});

test('Price sem juros divide o principal', () => {
  const result = calculate('parcelas',{valor:1200,taxa:0,meses:12});
  assert.match(result,/100,00/);
});

test('combustível valida divisão por zero', () => {
  assert.match(calculate('combustivel',{km:300,consumo:12,litro:6}),/150,00/);
  assert.throws(()=>calculate('combustivel',{km:300,consumo:0,litro:6}),/maior que zero/);
});

test('idade e diferença de datas são determinísticas', () => {
  assert.equal(calculate('idade',{nascimento:'2000-01-10',referencia:'2026-03-15'}),'26 anos, 2 meses e 5 dias.');
  assert.match(calculate('dias-entre-datas',{inicio:'2026-01-01',fim:'2026-01-31'}),/^30 dias/);
});

test('IMC usa peso dividido pela altura ao quadrado', () => {
  assert.match(calculate('imc',{peso:90,altura:170}),/31,14/);
});

test('texto, JSON e URLs tratam sucesso e erro', () => {
  assert.match(calculate('palavras',{texto:'olá mundo\nsegunda linha'}),/Palavras: 4/);
  assert.equal(calculate('remover-espacos',{texto:'  a   b  '}),'a b');
  assert.equal(calculate('url',{texto:'a b&c',modo:'encode'}),'a%20b%26c');
  assert.equal(calculate('json',{texto:'{"b":2}',modo:'min'}),'{"b":2}');
  assert.throws(()=>calculate('json',{texto:'{',modo:'format'}),/JSON inválido/);
});

test('conversores usam fatores exatos conhecidos', () => {
  assert.match(calculate('comprimento',{valor:1,origem:'km',destino:'m'}),/^1\.000 m$/);
  assert.match(calculate('massa',{valor:1,origem:'lb',destino:'kg'}),/^0,45359237 kg$/);
  assert.match(calculate('temperatura',{valor:32,origem:'f',destino:'c'}),/^0 °C$/);
  assert.match(calculate('area',{valor:1,origem:'ha',destino:'m2'}),/^10\.000 m2$/);
  assert.match(calculate('volume',{valor:1,origem:'m3',destino:'l'}),/^1\.000 l$/);
  assert.match(calculate('tempo',{valor:1,origem:'d',destino:'h'}),/^24 h$/);
});

test('senha e UUID usam aleatoriedade criptográfica', () => {
  const password = calculate('senha',{tamanho:16,simbolos:'sim'});
  assert.equal(password.length,16);
  assert.match(calculate('uuid',{}),/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i);
});

test('folha 2026: INSS e IRRF conferem com exemplos publicados', async () => {
  const { inss2026, irrf2026 } = await import('../lib/calculations.js');
  assert.equal(inss2026(1621), 121.57);
  assert.equal(inss2026(20000), 988.09);
  assert.equal(irrf2026(4000, inss2026(4000)), 0);
  const inss = inss2026(6300);
  assert.ok(Math.abs(irrf2026(6300, inss) - 496.60) < 1);
});

test('13º, salário líquido e férias', () => {
  assert.match(calculate('decimo-terceiro',{salario:3000,referencia:'2026-12-31'}),/1ª parcela.*1\.500,00/);
  assert.match(calculate('salario-liquido',{salario:3000}),/IRRF: -R\$\s0,00/);
  assert.throws(()=>calculate('ferias',{salario:3000,dias:30,vender:10}),/não podem passar disso/);
});

test('rescisão sem justa causa com aviso indenizado projeta avos', () => {
  const r = calculate('rescisao',{salario:3000,admissao:'2023-03-10',demissao:'2026-11-20',motivo:'sem_justa',aviso:'indenizado',vencidas:'nao'});
  assert.match(r,/Aviso prévio indenizado \(39 dias\): R\$\s3\.900,00/);
  assert.match(r,/13º proporcional \(12\/12\)/);
  assert.match(r,/Férias proporcionais \(10\/12\)/);
  assert.match(r,/Total líquido estimado: R\$\s11\.829,04/);
  const j = calculate('rescisao',{salario:3000,admissao:'2023-03-10',demissao:'2026-11-20',motivo:'justa',aviso:'trabalhado',vencidas:'1'});
  assert.doesNotMatch(j,/13º proporcional/);
  assert.match(j,/Férias vencidas: R\$\s3\.000,00/);
  assert.match(calculate('rescisao',{salario:2000,admissao:'2026-09-01',demissao:'2026-10-15',motivo:'exp_empresa',fimExperiencia:'2026-11-29',vencidas:'0'}),/art\. 479[^\n]*1\.500,00/);
  assert.match(calculate('decimo-terceiro',{salario:2400,admissao:'2026-04-10',referencia:'2026-12-31'}),/9\/12[\s\S]*1\.800,00/);
  assert.match(calculate('ferias',{salario:3000,faltas:8}),/Dias de direito \(8 faltas\): 24/);
});

test('seguro-desemprego 2026, insalubridade e periculosidade', () => {
  assert.match(calculate('seguro-desemprego',{salario1:3000,salario2:3000,salario3:3000,meses:20,solicitacao:1,ref:'2026-12-20'}),/2\.166,65[\s\S]*Número de parcelas: 4/);
  assert.match(calculate('seguro-desemprego',{salario1:9000,salario2:9000,salario3:9000,meses:30,solicitacao:1,ref:'2026-12-20'}),/2\.518,65/);
  assert.match(calculate('seguro-desemprego',{salario1:1621,salario2:1621,salario3:1621,meses:12,solicitacao:1,ref:'2026-12-20'}),/1\.621,00/);
  assert.match(calculate('insalubridade',{grau:'maximo',base:'minimo',ref:'2026-12-20'}),/648,40/);
  assert.match(calculate('periculosidade',{salario:3000}),/900,00/);
  assert.match(calculate('aviso-previo',{admissao:'2000-01-01',demissao:'2026-12-01'}),/Dias de aviso prévio: 90/);
});

test('valor do dia e da hora: mínimo 2027 e divisor 210', () => {
  const r = calculate('valor-dia-hora',{base:'2027',divisor:'210',dias:3});
  assert.match(r,/Valor do dia \(salário ÷ 30\): R\$\s58,10/);
  assert.match(r,/Valor da hora \(salário ÷ 210\): R\$\s8,30/);
  assert.match(r,/Total por 3 dias: R\$\s174,30/);
  assert.match(calculate('valor-dia-hora',{base:'2027',divisor:'200'}),/8,72/);
  assert.match(calculate('valor-dia-hora',{base:'2026',divisor:'220'}),/7,37/);
  assert.match(calculate('valor-dia-hora',{base:'outro',salario:2100,divisor:'210'}),/Valor da hora \(salário ÷ 210\): R\$\s10,00/);
  assert.match(calculate('horas-extras',{salario:2100,horas50:10}),/Valor da hora normal: R\$\s10,00/);
});

test('salário mínimo 2027 a partir de 01/01/2027 (seguro-desemprego e insalubridade)', () => {
  assert.match(calculate('seguro-desemprego',{salario1:1621,salario2:1621,salario3:1621,meses:12,solicitacao:1,ref:'2027-01-02'}),/Valor de cada parcela: R\$\s1\.743,00/);
  assert.match(calculate('insalubridade',{grau:'maximo',base:'minimo',ref:'2027-01-01'}),/697,20/);
  assert.match(calculate('insalubridade',{grau:'minimo',base:'minimo',ref:'2026-12-31'}),/162,10/);
});

test('calculadora de INSS com memória de cálculo', () => {
  const r = calculate('inss', { salario: 3000, ref: '2026-12-20' });
  assert.match(r, /Desconto do INSS: -R\$\s248,60/);
  assert.match(r, /× 12%: R\$\s11,66/);
  assert.match(calculate('salario-liquido', { salario: 3000, ref: '2026-12-20' }), /Base de cálculo do IR/);
});

test('rescisão em dezembro: 13º do ano + projeção do aviso no ano seguinte, menos a 1ª parcela', () => {
  const base = { salario: 2500, admissao: '2024-03-10', motivo: 'sem_justa', aviso: 'indenizado', vencidas: '0', adicional: 'nenhum', dataBase: 'nao' };
  const r = calculate('rescisao', { ...base, demissao: '2026-12-15' });
  assert.match(r, /13º de 2026 \(12\/12\): R\$\s2\.500,00/);
  assert.match(r, /13º de 2027 pela projeção do aviso \(1\/12\): R\$\s208,33/);
  assert.match(r, /1ª parcela do 13º já recebida em novembro \(estimada\): -R\$\s1\.250,00/);
  assert.match(calculate('rescisao', { ...base, demissao: '2026-12-22', aviso: 'trabalhado' }), /13º de 2026: já pago até 20\/12/);
});

test('rescisão de doméstica (LC 150) e salário bruto reverso', () => {
  const base = { salario: 1800, admissao: '2023-02-01', demissao: '2026-11-20', aviso: 'indenizado', vencidas: '0', ref: '2026-12-20' };
  const sj = calculate('rescisao-domestica', { ...base, motivo: 'sem_justa' });
  assert.match(sj, /Liberados para a empregada/);
  assert.match(sj, /3 parcelas de R\$\s1\.621,00/);
  assert.doesNotMatch(sj, /Multa rescisória \(40%\)/);
  assert.match(calculate('rescisao-domestica', { ...base, motivo: 'pedido', aviso: 'trabalhado' }), /Voltam para o empregador/);
  assert.match(calculate('salario-bruto', { liquido: 5000 }), /Salário líquido resultante: R\$\s5\.000,0[01]/);
});

test('calculadora de Imposto de Renda (IRRF) com isenção, redução e deduções', () => {
  assert.match(calculate('irrf', { salario: 5000, ref: '2026-12-20' }), /IRRF devido: R\$\s0,00/);
  const r = calculate('irrf', { salario: 6000, ref: '2026-12-20' });
  assert.match(r, /Imposto pela tabela progressiva: R\$\s564,85/);
  assert.match(r, /Redução: -R\$\s179,75/);
  assert.match(r, /IRRF devido: R\$\s385,10/);
  assert.match(calculate('irrf', { salario: 7000, dependentes: 2, ref: '2026-12-20' }), /IRRF devido: R\$\s650,48/);
  assert.match(calculate('irrf', { salario: 10000, ref: '2026-12-20' }), /IRRF devido: R\$\s1\.569,55/);
  assert.match(calculate('irrf', { salario: 6000, dependentes: 1, pensao: 500, ref: '2026-12-20' }), /IRRF devido: R\$\s195,47/);
});

test('rescisão: aviso projetado que completa o ano aquisitivo não zera as férias', () => {
  const r = demissao => calculate('rescisao', { salario: 3000, admissao: '2026-01-10', demissao, motivo: 'sem_justa', aviso: 'indenizado', vencidas: 'nao', adicional: 'nenhum', dataBase: 'nao' });
  assert.match(r('2026-12-05'), /Férias proporcionais \(12\/12\)/);
  assert.match(r('2026-12-15'), /Férias proporcionais \(12\/12\)/);
  assert.match(r('2027-01-05'), /Férias proporcionais \(13\/12\)/);
});
