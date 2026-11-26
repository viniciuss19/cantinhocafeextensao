/* =========================================================
   Formulário de contato.
   Não há servidor (é uma landing page estática), então,
   depois de validar, a mensagem é aberta no WhatsApp da
   cafeteria já preenchida. A pessoa só precisa tocar em
   "enviar" lá.
   ========================================================= */
window.CC = window.CC || {};

window.CC.iniciarFormulario = function () {
  'use strict';

  var form = document.getElementById('formContato');
  if (!form) return;

  var v = window.CC.validacao;
  var config = window.CC.config;
  var status = document.getElementById('formStatus');
  var mensagem = form.elements.mensagem;
  var contador = document.getElementById('contador-mensagem');
  var CAMPOS = ['nome', 'email', 'telefone', 'assunto', 'mensagem'];

  function lerDados() {
    var dados = {};
    CAMPOS.forEach(function (c) { dados[c] = form.elements[c].value; });
    return dados;
  }

  function mostrarErro(campo, msg) {
    var input = form.elements[campo];
    document.getElementById('erro-' + campo).textContent = msg;
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
  }

  // Valida um campo quando a pessoa sai dele (sem incomodar enquanto digita)
  CAMPOS.forEach(function (campo) {
    var input = form.elements[campo];
    input.addEventListener('blur', function () {
      if (!input.value) return; // não acusa erro em campo vazio só por passar por ele
      var resultado = v.validarFormulario(lerDados());
      mostrarErro(campo, resultado.erros[campo] || '');
    });
    // Se já estava com erro, revalida a cada tecla para o erro sumir assim que corrigir
    input.addEventListener('input', function () {
      if (input.getAttribute('aria-invalid') === 'true') {
        mostrarErro(campo, v.validarFormulario(lerDados()).erros[campo] || '');
      }
    });
  });

  form.elements.telefone.addEventListener('input', function (e) {
    e.target.value = v.formatarTelefone(e.target.value);
  });

  function atualizarContador() {
    var n = mensagem.value.length;
    contador.textContent = n + '/' + v.LIMITE_MENSAGEM;
    contador.classList.toggle('limite', n >= v.LIMITE_MENSAGEM);
  }
  mensagem.addEventListener('input', atualizarContador);

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    status.className = 'form-status';
    status.textContent = '';

    if (form.elements.site.value) return; // robô preencheu o campo-isca

    var dados = lerDados();
    var resultado = v.validarFormulario(dados);
    CAMPOS.forEach(function (c) { mostrarErro(c, resultado.erros[c] || ''); });

    if (!resultado.valido) {
      status.classList.add('erro-geral');
      status.textContent = 'Confira os campos destacados.';
      form.elements[Object.keys(resultado.erros)[0]].focus();
      return;
    }

    var link = v.montarLinkWhatsApp(config.whatsapp, v.montarMensagemWhatsApp(dados));
    var janela = window.open(link, '_blank');
    if (janela) janela.opener = null; // segurança: a nova aba não controla esta página

    status.classList.add('sucesso');
    status.textContent = janela
      ? 'Tudo certo! Abrimos o WhatsApp com sua mensagem — é só tocar em enviar.'
      : 'Tudo certo! Se o WhatsApp não abriu, toque aqui: ';
    if (!janela) {
      var a = document.createElement('a');
      a.href = link; a.target = '_blank'; a.rel = 'noopener';
      a.textContent = 'abrir conversa';
      status.appendChild(a);
    }

    form.reset();
    atualizarContador();
  });
};
