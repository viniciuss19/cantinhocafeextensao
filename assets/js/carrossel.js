/* =========================================================
   Carrossel de fotos do ambiente.
   - Botões anterior/próximo e pontinhos
   - Setas do teclado quando o carrossel está em foco
   - Arrastar com o dedo no celular
   - Troca automática a cada 5 s (pausa com mouse/foco e
     desliga se o usuário preferir menos movimento)
   ========================================================= */
window.CC = window.CC || {};

window.CC.iniciarCarrossel = function (raiz) {
  'use strict';
  if (!raiz) return;

  var INTERVALO_MS = 5000;
  var trilho = raiz.querySelector('.carrossel-trilho');
  var slides = raiz.querySelectorAll('.carrossel-slide');
  var pontos = raiz.querySelector('.carrossel-pontos');
  var atual = 0;
  var timer = null;
  var reduzirMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  slides.forEach(function (_, i) {
    var p = document.createElement('button');
    p.type = 'button';
    p.setAttribute('aria-label', 'Ir para a foto ' + (i + 1));
    p.addEventListener('click', function () { irPara(i); });
    pontos.appendChild(p);
  });

  function irPara(indice) {
    atual = (indice + slides.length) % slides.length;
    trilho.style.transform = 'translateX(' + (-100 * atual) + '%)';
    slides.forEach(function (s, i) { s.setAttribute('aria-hidden', String(i !== atual)); });
    pontos.querySelectorAll('button').forEach(function (p, i) {
      p.setAttribute('aria-current', String(i === atual));
    });
  }

  function iniciarAuto() {
    if (reduzirMovimento || timer) return;
    timer = setInterval(function () { irPara(atual + 1); }, INTERVALO_MS);
  }
  function pararAuto() { clearInterval(timer); timer = null; }

  raiz.querySelector('.anterior').addEventListener('click', function () { irPara(atual - 1); });
  raiz.querySelector('.proximo').addEventListener('click', function () { irPara(atual + 1); });

  raiz.tabIndex = 0;
  raiz.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') irPara(atual - 1);
    if (e.key === 'ArrowRight') irPara(atual + 1);
  });

  raiz.addEventListener('mouseenter', pararAuto);
  raiz.addEventListener('mouseleave', iniciarAuto);
  raiz.addEventListener('focusin', pararAuto);
  raiz.addEventListener('focusout', iniciarAuto);

  // Arrastar no celular
  var inicioX = null;
  raiz.addEventListener('touchstart', function (e) { inicioX = e.touches[0].clientX; pararAuto(); }, { passive: true });
  raiz.addEventListener('touchend', function (e) {
    if (inicioX === null) return;
    var delta = e.changedTouches[0].clientX - inicioX;
    if (Math.abs(delta) > 40) irPara(atual + (delta < 0 ? 1 : -1));
    inicioX = null;
    iniciarAuto();
  });

  irPara(0);
  iniciarAuto();
};
