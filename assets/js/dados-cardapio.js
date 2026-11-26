/* =========================================================
   Itens do cardápio (exemplos — ajuste os nomes).
   Para adicionar um item, basta incluir um objeto na lista.
   categoria precisa existir em `categorias`.
   ========================================================= */
window.CC = window.CC || {};

window.CC.cardapio = {
  categorias: [
    { id: 'cafes',    nome: 'Cafés',    imagem: 'assets/img/cafe.svg' },
    { id: 'doces',    nome: 'Doces',    imagem: 'assets/img/doce.svg' },
    { id: 'salgados', nome: 'Salgados', imagem: 'assets/img/salgado.svg' }
  ],
  itens: [
    { nome: 'Expresso',           categoria: 'cafes',    descricao: 'Grão especial, extração curta e encorpada.' },
    { nome: 'Cappuccino da Casa', categoria: 'cafes',    descricao: 'Expresso, leite vaporizado, cacau e canela.' },
    { nome: 'Coado na Hora',      categoria: 'cafes',    descricao: 'Método V60 com o grão da semana.' },
    { nome: 'Latte Gelado',       categoria: 'cafes',    descricao: 'Expresso duplo com leite e gelo.' },
    { nome: 'Bolo de Cenoura',    categoria: 'doces',    descricao: 'Fatia generosa com cobertura de chocolate.' },
    { nome: 'Brownie',            categoria: 'doces',    descricao: 'Chocolate meio amargo com castanhas.' },
    { nome: 'Cookie Artesanal',   categoria: 'doces',    descricao: 'Massa amanteigada com gotas de chocolate.' },
    { nome: 'Pão de Queijo',      categoria: 'salgados', descricao: 'Porção com 4 unidades, saindo do forno.' },
    { nome: 'Croissant Misto',    categoria: 'salgados', descricao: 'Folhado na manteiga com presunto e queijo.' },
    { nome: 'Quiche de Alho-Poró',categoria: 'salgados', descricao: 'Massa podre e recheio cremoso.' }
  ]
};
