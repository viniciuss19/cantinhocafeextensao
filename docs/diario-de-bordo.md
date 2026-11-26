# Diário de Bordo — Cantinho do Café

> Registro do processo de desenvolvimento. Cada entrada conta o que foi feito, as decisões tomadas, os problemas encontrados e os próximos passos.

---

## 24/11/2026 — Marco de Programação 2: Componentes Interativos

### Ponto de partida
Tínhamos um wireframe em um único arquivo (`docs/wireframe/cantinhocafemock.html`) com as seções Sobre, Cardápio, Ambiente e Contato, mas com caixas de texto no lugar dos componentes ("Carrossel de imagens do ambiente", "snapshot do mapa do Google Maps" etc.). Só o menu mobile funcionava.

### Decisão 1 — Transformar o arquivo único em projeto
Separamos o código em pastas:

```
index.html            → estrutura (HTML)
assets/css/style.css  → aparência
assets/js/*.js        → comportamento, um arquivo por componente
assets/img/           → imagens
docs/                 → plano de qualidade, diário, wireframe
tests/                → testes automatizados
```

**Por quê:** fica mais fácil de manter (cada componente em seu arquivo), permite versionar no Git e ver o histórico de cada parte, possibilita testes automatizados e o navegador guarda CSS/JS em cache. Também é o formato esperado para publicar no GitHub Pages.

Escolhemos **não usar framework** (React etc.) nem dependências: é uma landing page pequena, e HTML/CSS/JS puro carrega mais rápido e é mais simples de corrigir.

### Decisão 2 — Dados do negócio em um só lugar
Telefone, WhatsApp, Instagram, e-mail, endereço e horários ficam em `assets/js/config.js`; os itens do cardápio em `assets/js/dados-cardapio.js`. A página é preenchida a partir deles. Assim, para mudar um horário, edita-se **um** arquivo (métrica M5.5 do Plano de Qualidade).

### Componentes implementados

| Componente | O que faz |
|---|---|
| **Formulário de contato** | Campos nome, e-mail, telefone (opcional), assunto e mensagem. Valida ao sair do campo e ao enviar, mostra o erro ao lado do campo, máscara automática no telefone, contador de caracteres e campo-isca contra spam. Ao enviar, abre o WhatsApp da cafeteria com a mensagem já escrita. |
| **Mapa de localização** | Google Maps incorporado (iframe) a partir do endereço do `config.js`, com carregamento preguiçoso (*lazy*) e botão "Abrir no Google Maps". |
| **Carrossel do ambiente** | Botões anterior/próximo, pontinhos, setas do teclado, arrastar no celular, troca automática a cada 5 s com pausa ao passar o mouse; respeita quem prefere menos movimento. |
| **Cardápio interativo** | Filtro por categoria (Todos, Cafés, Doces, Salgados) e painel de destaque com imagem e descrição do item clicado. |
| **Selo "Aberto agora"** | Calcula, pelo relógio do visitante, se a cafeteria está aberta e quando abre/fecha. A tabela de horários destaca o dia de hoje. |
| **Navegação** | Menu mobile acessível (fecha com Esc), destaque da seção atual ao rolar, botão "voltar ao topo", botão flutuante do WhatsApp e link "Pular para o conteúdo". |

### Problemas encontrados e soluções

1. **Formulário sem servidor.** Uma landing page estática não tem back-end para receber o formulário. Opções avaliadas: `mailto:` (depende do app de e-mail do visitante), serviço externo como Formspree (cadastro e limite gratuito) e **WhatsApp** (canal que a cafeteria já usa). Escolhemos o WhatsApp: a mensagem é validada no site e chega pronta para enviar.
2. **`window.open` com `noopener` retorna `null`.** Isso fazia o site achar que o pop-up foi bloqueado. Solução: abrir normalmente e depois desligar `opener` da nova aba (mesma proteção de segurança).
3. **Scripts como módulos ES não funcionam abrindo o arquivo direto (`file://`).** Para que o professor consiga abrir o `index.html` com dois cliques, usamos scripts clássicos com `defer` e um objeto global `CC`. O arquivo de regras (`validacao.js`) funciona tanto no navegador quanto no Node, o que permitiu testá-lo.
4. **Botão do menu centralizado no celular.** O `justify-content: space-between` distribuía o botão no meio porque o `<nav>` fica com largura zero no mobile. Corrigido com `margin-left: auto` no botão.

### Testes realizados
- 12 testes automatizados (`npm test`): **12/12 aprovados**.
- Verificação no navegador (desktop e 375 px): filtro do cardápio, carrossel, formulário (erros, máscara, mensagem do WhatsApp), selo de horário, menu mobile; **0 erros no console** e sem rolagem horizontal.
- Pendente: conferir o mapa em navegador comum e rodar Lighthouse/WAVE/W3C (ver Plano de Qualidade, seção 6).

### Próximos passos
- Trocar os dados de exemplo (`config.js`, `dados-cardapio.js`) pelos reais e as imagens provisórias por fotos (de preferência em `.webp`, até ~200 KB cada).
- Medir Lighthouse, WAVE e W3C e preencher a tabela de medições.
- Publicar no GitHub Pages.
- Refatorar `iniciarCarrossel` em funções menores (métrica M5.3 acima da meta).

---

## 24/11/2026 — Ajustes no cardápio, no visual e medição das métricas

### O que foi feito
- Retiramos os preços do cardápio: agora a página mostra só o nome, a descrição e a foto de cada item.
- Voltamos ao visual do wireframe (fundo branco, fonte Arial, bordas pretas finas e caixas cinza no lugar das fotos), mantendo todas as funcionalidades.
- Medimos as métricas do Plano de Qualidade que dá para medir no navegador e no código (seção 6 do plano).

### Resultados principais
- 12/12 testes automatizados e 13/13 testes manuais aprovados.
- Contraste mínimo de 5,08 : 1, 100 % das imagens com texto alternativo, navegação completa por teclado.
- Página com 40,6 KB e 15 requisições; sem rolagem lateral em 375, 768 e 1280 px.
- Ponto de atenção: 3 funções acima de 40 linhas (meta M5.3).

### Próximos passos
- Rodar Lighthouse, WAVE e os validadores W3C.
- Testar no Firefox e no Edge para completar a matriz de compatibilidade.
- Dividir as 3 funções grandes em funções menores.

---

<!-- Modelo para próximas entradas:

## DD/MM/AAAA — Título

### O que foi feito
### Decisões e porquês
### Problemas e soluções
### Testes / medições
### Próximos passos
-->
