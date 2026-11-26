// Testes unitários das regras do formulário e do horário.
// Rodar com:  npm test   (usa o test runner nativo do Node, sem instalar nada)
const test = require('node:test');
const assert = require('node:assert/strict');
const v = require('../assets/js/validacao.js');

const dadosValidos = {
  nome: 'Maria Souza',
  email: 'maria@email.com',
  telefone: '(11) 91234-5678',
  assunto: 'Encomenda',
  mensagem: 'Quero encomendar um bolo para sábado.'
};

test('CT01 - formulário completo e correto é aceito', () => {
  const r = v.validarFormulario(dadosValidos);
  assert.equal(r.valido, true);
  assert.deepEqual(r.erros, {});
});

test('CT02 - formulário vazio acusa os 4 campos obrigatórios', () => {
  const r = v.validarFormulario({ nome: '', email: '', telefone: '', assunto: '', mensagem: '' });
  assert.equal(r.valido, false);
  assert.deepEqual(Object.keys(r.erros).sort(), ['assunto', 'email', 'mensagem', 'nome']);
});

test('CT03 - nome curto ou com números é recusado', () => {
  assert.notEqual(v.validarNome('Jo'), '');
  assert.notEqual(v.validarNome('M4ria'), '');
  assert.equal(v.validarNome('José D\'Ávila'), '');
});

test('CT04 - e-mails inválidos são recusados', () => {
  ['maria', 'maria@', 'maria@email', 'maria @email.com', '@email.com'].forEach((e) => {
    assert.notEqual(v.validarEmail(e), '', `deveria recusar "${e}"`);
  });
  assert.equal(v.validarEmail('  maria.souza+cafe@email.com.br '), '');
});

test('CT05 - telefone é opcional, mas se preenchido precisa ter 10 ou 11 dígitos', () => {
  assert.equal(v.validarTelefone(''), '');
  assert.equal(v.validarTelefone('(11) 3456-7890'), '');
  assert.equal(v.validarTelefone('(11) 93456-7890'), '');
  assert.notEqual(v.validarTelefone('12345'), '');
});

test('CT06 - mensagem precisa ter entre 10 e 500 caracteres', () => {
  assert.notEqual(v.validarMensagem('oi'), '');
  assert.notEqual(v.validarMensagem('a'.repeat(501)), '');
  assert.equal(v.validarMensagem('a'.repeat(500)), '');
});

test('CT07 - máscara de telefone formata enquanto digita', () => {
  assert.equal(v.formatarTelefone('11'), '(11');
  assert.equal(v.formatarTelefone('1134567890'), '(11) 3456-7890');
  assert.equal(v.formatarTelefone('11934567890'), '(11) 93456-7890');
  assert.equal(v.formatarTelefone('119345678901234'), '(11) 93456-7890');
});

test('CT08 - link do WhatsApp leva o texto codificado', () => {
  const texto = v.montarMensagemWhatsApp(dadosValidos);
  assert.match(texto, /\*Assunto:\* Encomenda/);
  assert.match(texto, /\*Telefone:\* \(11\) 91234-5678/);
  const link = v.montarLinkWhatsApp('+55 (11) 90000-0000', texto);
  assert.ok(link.startsWith('https://wa.me/5511900000000?text='));
  assert.equal(decodeURIComponent(link.split('?text=')[1]), texto);
});

test('CT09 - mensagem do WhatsApp omite telefone quando não informado', () => {
  const texto = v.montarMensagemWhatsApp({ ...dadosValidos, telefone: '' });
  assert.doesNotMatch(texto, /Telefone/);
});

// Horários de exemplo: seg-sex 07-19, sábado 08-12, domingo fechado
const semana = [null].concat(
  Array(5).fill({ dia: 'Dia útil', abre: '07:00', fecha: '19:00' }),
  [{ dia: 'Sábado', abre: '08:00', fecha: '12:00' }]
);

test('CT10 - status "aberto" dentro do horário', () => {
  const s = v.statusFuncionamento(semana, new Date(2026, 10, 24, 10, 0)); // terça 10h
  assert.equal(s.aberto, true);
  assert.match(s.texto, /fecha às 19:00/);
});

test('CT11 - status "fechado" antes de abrir e depois de fechar', () => {
  assert.match(v.statusFuncionamento(semana, new Date(2026, 10, 24, 6, 30)).texto, /abre hoje às 07:00/);
  assert.match(v.statusFuncionamento(semana, new Date(2026, 10, 24, 19, 0)).texto, /abre amanhã às 07:00/);
});

test('CT12 - domingo fechado aponta para segunda; sábado à tarde pula o domingo', () => {
  assert.match(v.statusFuncionamento(semana, new Date(2026, 10, 29, 10, 0)).texto, /abre amanhã/); // domingo
  assert.match(v.statusFuncionamento(semana, new Date(2026, 10, 28, 15, 0)).texto, /abre dia útil às 07:00/); // sábado
});
