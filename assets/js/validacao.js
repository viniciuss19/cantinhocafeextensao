/* =========================================================
   Regras puras (sem DOM) — por isso podem ser testadas
   automaticamente com `npm test` (Node) e reaproveitadas
   no navegador.
   ========================================================= */
(function (global) {
  'use strict';

  var LIMITE_MENSAGEM = 500;
  var REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var REGEX_NOME = /^[A-Za-zÀ-ÖØ-öø-ÿ' -]+$/;

  function validarNome(nome) {
    var valor = (nome || '').trim();
    if (!valor) return 'Informe seu nome.';
    if (valor.length < 3) return 'O nome precisa ter pelo menos 3 letras.';
    if (valor.length > 80) return 'O nome pode ter no máximo 80 caracteres.';
    if (!REGEX_NOME.test(valor)) return 'Use apenas letras no nome.';
    return '';
  }

  function validarEmail(email) {
    var valor = (email || '').trim();
    if (!valor) return 'Informe seu e-mail.';
    if (!REGEX_EMAIL.test(valor)) return 'E-mail inválido. Exemplo: nome@email.com';
    return '';
  }

  // Telefone é opcional; se preenchido, precisa ter DDD + número (10 ou 11 dígitos).
  function validarTelefone(telefone) {
    var digitos = (telefone || '').replace(/\D/g, '');
    if (!digitos) return '';
    if (digitos.length < 10 || digitos.length > 11) return 'Telefone deve ter DDD + número.';
    return '';
  }

  function validarAssunto(assunto) {
    return (assunto || '').trim() ? '' : 'Escolha um assunto.';
  }

  function validarMensagem(mensagem) {
    var valor = (mensagem || '').trim();
    if (!valor) return 'Escreva sua mensagem.';
    if (valor.length < 10) return 'A mensagem precisa ter pelo menos 10 caracteres.';
    if (valor.length > LIMITE_MENSAGEM) return 'A mensagem pode ter no máximo ' + LIMITE_MENSAGEM + ' caracteres.';
    return '';
  }

  var VALIDADORES = {
    nome: validarNome,
    email: validarEmail,
    telefone: validarTelefone,
    assunto: validarAssunto,
    mensagem: validarMensagem
  };

  /** Valida todos os campos. Retorna { valido, erros: { campo: mensagem } }. */
  function validarFormulario(dados) {
    var erros = {};
    Object.keys(VALIDADORES).forEach(function (campo) {
      var msg = VALIDADORES[campo](dados[campo]);
      if (msg) erros[campo] = msg;
    });
    return { valido: Object.keys(erros).length === 0, erros: erros };
  }

  /** Formata 11987654321 -> (11) 98765-4321 enquanto a pessoa digita. */
  function formatarTelefone(valor) {
    var d = (valor || '').replace(/\D/g, '').slice(0, 11);
    if (d.length <= 2) return d.length ? '(' + d : '';
    if (d.length <= 6) return '(' + d.slice(0, 2) + ') ' + d.slice(2);
    if (d.length <= 10) return '(' + d.slice(0, 2) + ') ' + d.slice(2, 6) + '-' + d.slice(6);
    return '(' + d.slice(0, 2) + ') ' + d.slice(2, 7) + '-' + d.slice(7);
  }

  /** Texto que vai pré-preenchido na conversa do WhatsApp. */
  function montarMensagemWhatsApp(dados) {
    var linhas = [
      'Olá, Cantinho do Café! Vim pelo site.',
      '*Assunto:* ' + dados.assunto.trim(),
      '*Nome:* ' + dados.nome.trim(),
      '*E-mail:* ' + dados.email.trim()
    ];
    if ((dados.telefone || '').trim()) linhas.push('*Telefone:* ' + dados.telefone.trim());
    linhas.push('', dados.mensagem.trim());
    return linhas.join('\n');
  }

  function montarLinkWhatsApp(numero, texto) {
    var base = 'https://wa.me/' + String(numero).replace(/\D/g, '');
    return texto ? base + '?text=' + encodeURIComponent(texto) : base;
  }

  function paraMinutos(hhmm) {
    var partes = hhmm.split(':');
    return Number(partes[0]) * 60 + Number(partes[1]);
  }

  /**
   * Diz se a cafeteria está aberta no instante `data`.
   * horarios[diaDaSemana] = { abre: 'HH:MM', fecha: 'HH:MM' } ou null.
   */
  function statusFuncionamento(horarios, data) {
    var hoje = horarios[data.getDay()];
    var agora = data.getHours() * 60 + data.getMinutes();

    if (hoje && agora >= paraMinutos(hoje.abre) && agora < paraMinutos(hoje.fecha)) {
      return { aberto: true, texto: 'Aberto agora · fecha às ' + hoje.fecha };
    }
    if (hoje && agora < paraMinutos(hoje.abre)) {
      return { aberto: false, texto: 'Fechado · abre hoje às ' + hoje.abre };
    }
    for (var i = 1; i <= 7; i++) {
      var proximo = horarios[(data.getDay() + i) % 7];
      if (proximo) {
        var quando = i === 1 ? 'amanhã' : proximo.dia.toLowerCase();
        return { aberto: false, texto: 'Fechado · abre ' + quando + ' às ' + proximo.abre };
      }
    }
    return { aberto: false, texto: 'Fechado' };
  }

  var api = {
    LIMITE_MENSAGEM: LIMITE_MENSAGEM,
    validarNome: validarNome,
    validarEmail: validarEmail,
    validarTelefone: validarTelefone,
    validarAssunto: validarAssunto,
    validarMensagem: validarMensagem,
    validarFormulario: validarFormulario,
    formatarTelefone: formatarTelefone,
    montarMensagemWhatsApp: montarMensagemWhatsApp,
    montarLinkWhatsApp: montarLinkWhatsApp,
    statusFuncionamento: statusFuncionamento
  };

  if (typeof module === 'object' && module.exports) {
    module.exports = api;            // Node (testes)
  } else {
    global.CC = global.CC || {};
    global.CC.validacao = api;       // Navegador
  }
})(typeof window !== 'undefined' ? window : globalThis);
