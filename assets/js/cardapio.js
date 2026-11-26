/* =========================================================
   Cardápio interativo: filtro por categoria + painel de
   destaque com imagem e descrição do item escolhido.
   ========================================================= */
window.CC = window.CC || {};

window.CC.iniciarCardapio = function () {
  'use strict';

  var dados = window.CC.cardapio;
  var filtros = document.getElementById('filtrosCardapio');
  var lista = document.getElementById('listaCardapio');
  var img = document.getElementById('destaqueImg');
  var nome = document.getElementById('destaqueNome');
  var descricao = document.getElementById('destaqueDescricao');

  if (!dados || !filtros || !lista) return;

  var imagemPorCategoria = {};
  dados.categorias.forEach(function (c) { imagemPorCategoria[c.id] = c.imagem; });

  function mostrarDestaque(item, botao) {
    img.src = imagemPorCategoria[item.categoria];
    img.alt = item.nome;
    nome.textContent = item.nome;
    descricao.textContent = item.descricao;

    lista.querySelectorAll('.item-cardapio').forEach(function (b) {
      b.setAttribute('aria-current', String(b === botao));
    });
  }

  function renderizarItens(categoria) {
    lista.innerHTML = '';
    var visiveis = dados.itens.filter(function (i) {
      return categoria === 'todos' || i.categoria === categoria;
    });

    visiveis.forEach(function (item) {
      var li = document.createElement('li');
      var botao = document.createElement('button');
      botao.type = 'button';
      botao.className = 'item-cardapio';
      botao.textContent = item.nome;
      botao.addEventListener('click', function () { mostrarDestaque(item, botao); });
      li.appendChild(botao);
      lista.appendChild(li);
    });

    if (visiveis.length) mostrarDestaque(visiveis[0], lista.querySelector('.item-cardapio'));
  }

  function criarFiltro(id, rotulo) {
    var botao = document.createElement('button');
    botao.type = 'button';
    botao.className = 'filtro';
    botao.textContent = rotulo;
    botao.setAttribute('aria-pressed', String(id === 'todos'));
    botao.addEventListener('click', function () {
      filtros.querySelectorAll('.filtro').forEach(function (b) {
        b.setAttribute('aria-pressed', String(b === botao));
      });
      renderizarItens(id);
    });
    filtros.appendChild(botao);
  }

  criarFiltro('todos', 'Todos');
  dados.categorias.forEach(function (c) { criarFiltro(c.id, c.nome); });
  renderizarItens('todos');
};
