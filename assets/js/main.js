/* =========================================================
   Ponto de entrada: preenche dados de contato/mapa/horários
   a partir do config.js e liga os componentes.
   ========================================================= */
(function () {
  'use strict';

  var CC = window.CC;
  var config = CC.config;

  /* ---------- Menu mobile ---------- */
  function iniciarMenu() {
    var botao = document.getElementById('menuToggle');
    var lista = document.getElementById('navList');

    function definirAberto(aberto) {
      lista.classList.toggle('open', aberto);
      botao.setAttribute('aria-expanded', String(aberto));
      botao.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
    }

    botao.addEventListener('click', function () {
      definirAberto(!lista.classList.contains('open'));
    });
    lista.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { definirAberto(false); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') definirAberto(false);
    });
  }

  /* ---------- Link ativo no menu conforme a rolagem ---------- */
  function iniciarScrollSpy() {
    var links = document.querySelectorAll('.nav-link');
    var observer = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        if (!entrada.isIntersecting) return;
        links.forEach(function (link) {
          link.classList.toggle('active', link.getAttribute('href') === '#' + entrada.target.id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });

    document.querySelectorAll('section[id]').forEach(function (s) { observer.observe(s); });
  }

  /* ---------- Botão "voltar ao topo" ---------- */
  function iniciarVoltarTopo() {
    var botao = document.getElementById('voltarTopo');
    window.addEventListener('scroll', function () {
      botao.hidden = window.scrollY < 600;
    }, { passive: true });
    botao.addEventListener('click', function () {
      window.scrollTo({ top: 0 });
      document.querySelector('.logo').focus();
    });
  }

  /* ---------- Contato, WhatsApp e mapa ---------- */
  function preencherContato() {
    var linkWhats = CC.validacao.montarLinkWhatsApp(config.whatsapp, 'Olá! Vim pelo site do Cantinho do Café.');
    document.getElementById('btnWhatsHero').href = linkWhats;
    document.getElementById('btnWhatsFlutuante').href = linkWhats;

    var tel = document.getElementById('contatoTelefone');
    tel.textContent = config.telefoneExibicao;
    tel.href = 'tel:+' + config.whatsapp;

    var insta = document.getElementById('contatoInstagram');
    insta.textContent = '@' + config.instagram;
    insta.href = 'https://instagram.com/' + config.instagram;

    var email = document.getElementById('contatoEmail');
    email.textContent = config.email;
    email.href = 'mailto:' + config.email;

    document.getElementById('contatoEndereco').textContent = config.endereco;

    // Embed do Google Maps sem chave de API (busca pelo endereço)
    var endereco = encodeURIComponent(config.enderecoMapa || config.endereco);
    document.getElementById('mapaIframe').src = 'https://www.google.com/maps?q=' + endereco + '&output=embed';
    document.getElementById('linkMapa').href = 'https://www.google.com/maps/search/?api=1&query=' + endereco;
  }

  /* ---------- Horários e selo "aberto agora" ---------- */
  function preencherHorarios() {
    var corpo = document.querySelector('#tabelaHorarios tbody');
    var hoje = new Date().getDay();

    config.horarios.forEach(function (h, i) {
      var tr = document.createElement('tr');
      if (i === hoje) tr.className = 'hoje';
      var th = document.createElement('th');
      th.scope = 'row';
      th.textContent = h.dia + (i === hoje ? ' (hoje)' : '');
      var td = document.createElement('td');
      td.textContent = h.abre ? h.abre + ' – ' + h.fecha : 'Fechado';
      tr.append(th, td);
      corpo.appendChild(tr);
    });

    var selo = document.getElementById('statusFuncionamento');
    function atualizarSelo() {
      var horarios = config.horarios.map(function (h) { return h.abre ? h : null; });
      var s = CC.validacao.statusFuncionamento(horarios, new Date());
      selo.textContent = s.texto;
      selo.className = 'status-funcionamento ' + (s.aberto ? 'aberto' : 'fechado');
    }
    atualizarSelo();
    setInterval(atualizarSelo, 60 * 1000);
  }

  iniciarMenu();
  iniciarScrollSpy();
  iniciarVoltarTopo();
  preencherContato();
  preencherHorarios();
  CC.iniciarCardapio();
  CC.iniciarCarrossel(document.getElementById('carrosselAmbiente'));
  CC.iniciarFormulario();
  document.getElementById('anoAtual').textContent = new Date().getFullYear();
})();
