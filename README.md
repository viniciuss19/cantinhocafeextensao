# ☕ Cantinho do Café

Landing page da cafeteria **Cantinho do Café** — projeto acadêmico.
HTML, CSS e JavaScript puros, sem frameworks nem dependências.

## Funcionalidades

- Cardápio com filtro por categoria e painel de detalhes do item
- Carrossel de fotos do ambiente (botões, teclado, toque, troca automática)
- Formulário de contato com validação, máscara de telefone e envio pelo WhatsApp
- Mapa de localização (Google Maps) e tabela de horários com o dia atual destacado
- Selo "Aberto agora / Fechado" calculado pelo horário
- Menu responsivo, destaque da seção atual, botão voltar ao topo e WhatsApp flutuante
- Acessibilidade: navegação por teclado, foco visível, `aria-*`, contraste AA, respeito a `prefers-reduced-motion`

## Como rodar

Opção 1 — abrir `index.html` direto no navegador (dois cliques).

Opção 2 — servidor local (precisa do [Node.js](https://nodejs.org)):

```bash
npm start
```

e acessar http://localhost:8080

## Testes

```bash
npm test
```

Roda os testes automatizados das regras do formulário e do horário (`tests/`), com o test runner nativo do Node.

## Estrutura

```
index.html                 página
assets/css/style.css       estilos
assets/js/config.js        ✏️ contato, endereço, horários
assets/js/dados-cardapio.js ✏️ itens do cardápio
assets/js/validacao.js     regras puras (testáveis)
assets/js/cardapio.js      componente cardápio
assets/js/carrossel.js     componente carrossel
assets/js/formulario.js    componente formulário
assets/js/main.js          inicialização, menu, mapa, horários
assets/img/                imagens (SVGs provisórios)
docs/plano-de-qualidade.md Plano de Qualidade e Métricas
docs/diario-de-bordo.md    Diário de Bordo
docs/wireframe/            mock original
tests/                     testes automatizados
scripts/servidor.cjs       servidor local sem dependências
```

Para trocar telefone, endereço ou horário, edite **apenas** `assets/js/config.js`.

## Publicar no GitHub Pages

1. Suba o repositório no GitHub.
2. *Settings → Pages → Source: Deploy from a branch → `main` / `/ (root)`*.
3. O site fica em `https://<seu-usuario>.github.io/<nome-do-repo>/`.
