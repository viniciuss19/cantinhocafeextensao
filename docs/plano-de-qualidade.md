# Plano de Qualidade e Métricas — Cantinho do Café

**Projeto:** Landing page da cafeteria Cantinho do Café
**Versão do plano:** 1.0 — 24/11/2026
**Referências:** ISO/IEC 25010 (modelo de qualidade de produto), abordagem GQM (Goal–Question–Metric), WCAG 2.1 e Core Web Vitals (Google).

---

## 1. Objetivo

Garantir que a landing page cumpra seu propósito de negócio — **apresentar a cafeteria e converter visitantes em clientes** (pedido ou mensagem pelo WhatsApp) — com um nível de qualidade **mensurável**. Cada critério abaixo tem uma meta numérica, uma forma de medir e uma ferramenta, para que "está bom" deixe de ser opinião.

## 2. Método: GQM (Goal → Question → Metric)

Para cada critério seguimos a mesma lógica:

1. **Objetivo (Goal):** o que queremos garantir.
2. **Pergunta (Question):** o que precisamos saber para afirmar que o objetivo foi atingido.
3. **Métrica (Metric):** o número que responde à pergunta, com meta e ferramenta.

Os 5 critérios foram escolhidos entre as características da **ISO/IEC 25010** mais relevantes para um site institucional pequeno.

| # | Critério (ISO/IEC 25010) | Por que importa para a cafeteria |
|---|---|---|
| 1 | Adequação funcional | Se o formulário ou o WhatsApp falham, o cliente não chega. |
| 2 | Usabilidade / Acessibilidade | Qualquer pessoa precisa conseguir ler o cardápio e entrar em contato. |
| 3 | Eficiência de desempenho | A maioria acessa pelo celular, muitas vezes no 4G; página lenta = visitante perdido. |
| 4 | Compatibilidade / Portabilidade | Precisa funcionar em celulares, tablets, desktops e nos navegadores principais. |
| 5 | Manutenibilidade | O dono deve conseguir trocar um item do cardápio, horário ou telefone sem quebrar o site. |

---

## 3. Critérios, métricas e metas

### Critério 1 — Adequação funcional (Confiabilidade das funcionalidades)

- **Objetivo:** todas as funcionalidades interativas funcionam conforme os requisitos.
- **Pergunta:** os componentes (formulário, mapa, carrossel, cardápio, menu, selo de horário) fazem o que foi especificado?

| Métrica | Fórmula | Meta | Ferramenta |
|---|---|---|---|
| M1.1 Taxa de testes automatizados aprovados | testes aprovados ÷ testes executados × 100 | **100 %** | `npm test` (Node test runner) |
| M1.2 Taxa de casos de teste manuais aprovados | casos aprovados ÷ casos executados × 100 | **≥ 95 %** | Roteiro da seção 5 |
| M1.3 Defeitos abertos por severidade | contagem de defeitos não resolvidos | **0 críticos, 0 altos** antes da entrega | Issues do GitHub |
| M1.4 Densidade de defeitos | defeitos encontrados ÷ KLOC (mil linhas) | **≤ 5 defeitos/KLOC** | Issues + contagem de linhas |

### Critério 2 — Usabilidade e Acessibilidade

- **Objetivo:** o site é fácil de usar e acessível, inclusive para pessoas com deficiência.
- **Pergunta:** uma pessoa usando só teclado, leitor de tela ou com baixa visão consegue navegar e enviar o formulário?

| Métrica | Fórmula | Meta | Ferramenta |
|---|---|---|---|
| M2.1 Pontuação de Acessibilidade | nota do relatório (0–100) | **≥ 90** | Lighthouse (Chrome DevTools) |
| M2.2 Erros de acessibilidade | contagem de erros | **0 erros** | WAVE (wave.webaim.org) |
| M2.3 Razão de contraste do texto | contraste texto/fundo | **≥ 4,5 : 1** (WCAG AA) | DevTools / WebAIM Contrast Checker |
| M2.4 Cobertura de navegação por teclado | elementos interativos alcançáveis por Tab ÷ total × 100 | **100 %** | Teste manual |
| M2.5 Imagens com texto alternativo | imagens com `alt` ÷ total × 100 | **100 %** | WAVE / Lighthouse |
| M2.6 Cliques até o contato | nº de cliques da home até abrir o WhatsApp | **≤ 1 clique** | Teste manual |

### Critério 3 — Eficiência de desempenho

- **Objetivo:** a página carrega rápido, principalmente no celular.
- **Pergunta:** quanto tempo a pessoa espera até ver e usar a página?

| Métrica | Fórmula / definição | Meta | Ferramenta |
|---|---|---|---|
| M3.1 Pontuação de Desempenho (mobile) | nota do relatório (0–100) | **≥ 90** | Lighthouse (modo Mobile) |
| M3.2 LCP — maior conteúdo visível | tempo até o maior elemento aparecer | **≤ 2,5 s** | Lighthouse / PageSpeed Insights |
| M3.3 CLS — mudança de layout | soma dos "pulos" de layout | **≤ 0,1** | Lighthouse |
| M3.4 Peso total da página | soma dos arquivos baixados na 1ª visita | **≤ 1,5 MB** | DevTools › Network |
| M3.5 Nº de requisições | contagem na 1ª visita | **≤ 30** | DevTools › Network |

### Critério 4 — Compatibilidade e Portabilidade (Responsividade)

- **Objetivo:** o site funciona e fica legível em qualquer tela e navegador moderno.
- **Pergunta:** em quantos dos ambientes-alvo a página funciona sem problemas?

| Métrica | Fórmula | Meta | Ferramenta |
|---|---|---|---|
| M4.1 Cobertura da matriz de compatibilidade | combinações aprovadas ÷ combinações testadas × 100 | **100 %** | Matriz abaixo |
| M4.2 Rolagem horizontal indevida | larguras com scroll horizontal | **0** | DevTools (modo dispositivo) |
| M4.3 Erros de console | erros no console ao carregar e usar | **0** | DevTools › Console |

Matriz de compatibilidade (3 larguras × 3 navegadores = 9 combinações):

| Largura | Chrome | Firefox | Edge / Safari |
|---|---|---|---|
| 375 px (celular) | ✅ | ☐ | ☐ |
| 768 px (tablet) | ✅ | ☐ | ☐ |
| 1280 px (desktop) | ✅ | ☐ | ☐ |

### Critério 5 — Manutenibilidade

- **Objetivo:** o código é fácil de entender, alterar e testar.
- **Pergunta:** quanto esforço e risco existe em mudar um dado (item do cardápio, horário, telefone) ou adicionar uma função?

| Métrica | Fórmula / definição | Meta | Ferramenta |
|---|---|---|---|
| M5.1 Erros de validação HTML | erros reportados | **0 erros** | W3C Validator (validator.w3.org) |
| M5.2 Erros de validação CSS | erros reportados | **0 erros** | W3C CSS Validator (jigsaw.w3.org) |
| M5.3 Tamanho de função | linhas por função JS | **≤ 40 linhas** | Revisão de código |
| M5.4 Complexidade ciclomática | caminhos independentes por função | **≤ 10** | Revisão / ESLint `complexity` |
| M5.5 Pontos de alteração para dados do negócio | nº de arquivos a editar para trocar telefone/endereço/horário | **1 arquivo** (`config.js`) | Inspeção |
| M5.6 Cobertura das regras de negócio por testes | funções de regra com teste ÷ total × 100 | **100 %** | `tests/validacao.test.cjs` |

---

## 4. Estratégia de garantia da qualidade

| Fase | Atividade | Responsável |
|---|---|---|
| Desenvolvimento | Código separado em HTML / CSS / JS; regras sem DOM em `validacao.js` para serem testáveis | Desenvolvedor |
| A cada alteração | Rodar `npm test`; conferir console sem erros | Desenvolvedor |
| A cada entrega (marco) | Lighthouse, WAVE, W3C, matriz de compatibilidade, roteiro de testes manuais | Desenvolvedor / revisor |
| Controle de versão | Git com commits pequenos e descritivos; defeitos registrados como *issues* | Equipe |
| Registro | Resultados e decisões anotados no Diário de Bordo | Equipe |

**Critério de aceite da entrega:** todas as metas marcadas como obrigatórias (M1.1, M1.3, M2.1, M2.2, M3.1, M4.1, M4.3, M5.1) atingidas.

---

## 5. Roteiro de testes manuais (componentes interativos)

| ID | Componente | Passos | Resultado esperado | OK? |
|---|---|---|---|---|
| TM01 | Formulário | Clicar em "Enviar" com tudo vazio | Mensagens de erro em Nome, E-mail, Assunto e Mensagem; foco vai para Nome | ✅ |
| TM02 | Formulário | Digitar e-mail `maria@` e sair do campo | Erro "E-mail inválido" aparece; some ao corrigir | ✅ |
| TM03 | Formulário | Digitar `11912345678` no telefone | Campo formata para `(11) 91234-5678` | ✅ |
| TM04 | Formulário | Digitar na mensagem | Contador "n/500" atualiza; trava em 500 | ✅ |
| TM05 | Formulário | Preencher tudo certo e enviar | Abre o WhatsApp com a mensagem pronta; aparece aviso de sucesso; formulário é limpo | ✅ |
| TM06 | Mapa | Rolar até Contato | Mapa do Google mostra o endereço; botão "Abrir no Google Maps" abre nova aba | ✅ |
| TM07 | Carrossel | Clicar ‹ › e nos pontinhos; usar setas do teclado; arrastar no celular | Foto troca corretamente; ponto ativo acompanha | ✅ |
| TM08 | Carrossel | Deixar parado 5 s; passar o mouse por cima | Avança sozinho; pausa com o mouse em cima | ✅ |
| TM09 | Cardápio | Clicar em "Doces" e depois em um item | Só doces aparecem; painel mostra nome, descrição e imagem | ✅ |
| TM10 | Selo de horário | Abrir a página dentro e fora do horário | "Aberto agora · fecha às…" ou "Fechado · abre…" | ✅ |
| TM11 | Menu mobile | Em 375 px, tocar ≡, depois num link; tecla Esc | Menu abre/fecha; rola até a seção | ✅ |
| TM12 | Navegação | Rolar a página | Link da seção atual fica destacado; botão ↑ aparece e volta ao topo | ✅ |
| TM13 | Acessibilidade | Navegar só com Tab/Enter da home até enviar o formulário | Todo o fluxo é possível; foco sempre visível; "Pular para o conteúdo" aparece no 1º Tab | ✅ |

Os testes automatizados (CT01–CT12 em `tests/validacao.test.cjs`) cobrem as regras de validação, máscara de telefone, montagem da mensagem do WhatsApp e cálculo de aberto/fechado.

---

## 6. Registro de medições

Preencher a cada marco. Medições de 24/11/2026, feitas no Chrome (navegador baseado em Chromium) com o site rodando em `localhost`.

| Data | Métrica | Resultado | Meta | Situação |
|---|---|---|---|---|
| 24/11/2026 | M1.1 Testes automatizados | 12/12 = 100 % | 100 % | ✅ |
| 24/11/2026 | M1.2 Testes manuais (TM01–TM13) | 13/13 = 100 % | ≥ 95 % | ✅ |
| 24/11/2026 | M1.3 Defeitos abertos | 0 críticos, 0 altos | 0 / 0 | ✅ |
| 24/11/2026 | M1.4 Densidade de defeitos | 3 defeitos ÷ 1,27 KLOC = 2,4 /KLOC (todos corrigidos) | ≤ 5 /KLOC | ✅ |
| 24/11/2026 | M2.3 Menor contraste de texto | 5,08 : 1 (selo "Aberto agora"); demais textos 7,46 : 1 ou mais; 0 de 82 textos abaixo de 4,5 : 1 | ≥ 4,5 : 1 | ✅ |
| 24/11/2026 | M2.4 Navegação por teclado | Todos os links, botões e os 5 campos do formulário alcançados com Tab | 100 % | ✅ |
| 24/11/2026 | M2.5 Imagens com texto alternativo | 5/5 = 100 % | 100 % | ✅ |
| 24/11/2026 | — Campos do formulário com rótulo (`label`) | 5/5 = 100 % | 100 % | ✅ |
| 24/11/2026 | M2.6 Cliques até o contato | 1 (botão WhatsApp no topo ou flutuante) | ≤ 1 | ✅ |
| 24/11/2026 | M3.4 Peso da página (arquivos do site) | 40,6 KB, sem contar o mapa do Google | ≤ 1,5 MB | ✅ |
| 24/11/2026 | M3.5 Nº de requisições | 15 (14 do site + 1 do mapa) | ≤ 30 | ✅ |
| 24/11/2026 | M4.1 Matriz de compatibilidade | 3/9: Chrome nas 3 larguras OK; Firefox e Edge/Safari ainda não testados | 100 % | ⏳ parcial |
| 24/11/2026 | M4.2 Rolagem horizontal (375 / 768 / 1280 px) | 0 nas 3 larguras | 0 | ✅ |
| 24/11/2026 | M4.3 Erros de console | 0 | 0 | ✅ |
| 24/11/2026 | M5.3 Tamanho de função | 27 de 30 funções ≤ 40 linhas. Acima da meta: `iniciarFormulario` (89), `iniciarCardapio` (65) e `iniciarCarrossel` (63), que agrupam as funções menores de cada componente | ≤ 40 | ⚠️ refatorar |
| 24/11/2026 | M5.4 Complexidade ciclomática | máx. 9 (`statusFuncionamento`) | ≤ 10 | ✅ |
| 24/11/2026 | M5.5 Arquivos para trocar dados do negócio | 1 (`config.js`) | 1 | ✅ |
| 24/11/2026 | M5.6 Regras de negócio com teste | 10/10 funções de `validacao.js` cobertas | 100 % | ✅ |
| _a medir_ | M2.1 Lighthouse Acessibilidade | | ≥ 90 | |
| _a medir_ | M2.2 WAVE: erros de acessibilidade | | 0 | |
| _a medir_ | M3.1 Lighthouse Desempenho (mobile) | | ≥ 90 | |
| _a medir_ | M3.2 / M3.3 LCP e CLS | | ≤ 2,5 s / ≤ 0,1 | |
| _a medir_ | M5.1 / M5.2 Validadores W3C (HTML e CSS) | | 0 erros | |

**Defeitos encontrados nos testes (M1.4):** (1) o aviso de sucesso do formulário não aparecia porque `window.open` com `noopener` devolve `null`; (2) o botão do menu ficava no meio do cabeçalho no celular; (3) o dia atual não ficava em negrito na tabela de horários. Os três foram corrigidos.

**Ação para M5.3:** separar as funções internas de `iniciarFormulario`, `iniciarCardapio` e `iniciarCarrossel` em funções próprias.

### Como medir (passo a passo rápido)

- **Lighthouse:** abrir o site no Chrome → F12 → aba *Lighthouse* → marcar *Mobile* → *Analyze page load*.
- **WAVE:** instalar a extensão WAVE ou colar a URL publicada em wave.webaim.org.
- **W3C:** validator.w3.org → *Validate by File Upload* → enviar `index.html`.
- **Testes automatizados:** no terminal, na pasta do projeto: `npm test`.
- **Peso e requisições:** F12 → *Network* → recarregar com Ctrl+Shift+R → ver rodapé (transferred / requests).
