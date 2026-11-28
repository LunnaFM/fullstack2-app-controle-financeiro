# Connecta Day — apresentação para o Seminário de Práticas (Grupo Ágathos)

Apresentação do professor Reginaldo Monteiro sobre o Connecta Day, realizado em 6/5/2026 no
Colégio Objetivo Sorocaba – **Unidade Centro**. São 12 slides do roteiro + 1 slide de vídeo (13 telas), para 15 a 20 minutos.

## O que tem na pasta

| Arquivo | Para que serve |
|---|---|
| `Connecta-Day-arquivo-unico.html` | **A apresentação inteira em um arquivo só** (estilos, fontes, imagens e vídeo embutidos). Abre de qualquer lugar, sem depender de mais nada. É a opção mais segura para levar no pen drive ou mandar por mensagem. |
| `index.html` | A mesma apresentação, na versão em pasta. Só funciona com `assets/` e o vídeo ao lado. |
| `assets/` | Estilos, script, fontes, logos, ícones e fotos. Não mover nem renomear. |
| `video-connecta-day.mp4` | Vídeo de 1 minuto do evento (toca no slide 7). Não mover nem renomear. |
| `Connecta-Day-Template-Agathos.pptx` | Versão em PowerPoint no template oficial de apresentações do Grupo Ágathos: mesmos 12 slides + vídeo embutido, com as falas nas anotações do apresentador. Editável no PowerPoint. |
| `Connecta-Day-backup.pdf` | Plano B: os 13 slides no estado final, sem vídeo e sem animações. |
| `prints/` | Prints de conferência de cada slide em 1920×1080. |

Funciona 100% offline: não usa internet, CDN nem biblioteca externa.

> **Se a apresentação abrir como texto puro, sem cores nem imagens**, é porque o `index.html` foi aberto sem a pasta `assets/` ao lado
> (por exemplo, direto de dentro do `.zip` ou copiando só o arquivo). Use o `Connecta-Day-arquivo-unico.html`, ou extraia o `.zip` inteiro antes de abrir.

## Como apresentar

1. Abra `Connecta-Day-arquivo-unico.html` (ou o `index.html`, com a pasta completa) no Chrome ou no Edge.
2. Aperte **F** para tela cheia.
3. Avance com **→**, **espaço** ou **clique**. Cada clique faz entrar o próximo elemento; quando o slide termina, o clique seguinte troca de slide.

| Tecla | Ação |
|---|---|
| → ↓ espaço Enter PageDown, ou clique | Avançar |
| ← ↑ Backspace PageUp | Voltar |
| Home / End | Primeiro / último slide |
| F | Tela cheia (Esc sai) |
| S | Abre o modo apresentador |

A barra fina no rodapé mostra o progresso. O ponteiro do mouse some depois de alguns segundos parado.

### Modo apresentador (tecla S)

Abre uma segunda janela com a **fala** do slide, a tela atual, o **próximo slide** e o **cronômetro**.

- Deixe a janela principal no projetor (em tela cheia, com F) e a do apresentador no notebook.
- As setas e o espaço funcionam nas duas janelas.
- O cronômetro começa no primeiro avanço. Clique nele para pausar ou retomar; **R** zera. Fica amarelo aos 15 min e rosa aos 20 min.
- Se a janela não abrir, o navegador bloqueou o pop-up: permita pop-ups para o arquivo e aperte S de novo.

### Slide do vídeo

- Vem logo depois do slide 6 (A programação) e começa sozinho, com som.
- **Um clique pausa e retoma.** As setas continuam trocando de slide.
- Ao terminar aparece “Foi assim o nosso Connecta Day.”; avance com seta ou clique.
- Sair do slide pausa o vídeo.
- Se aparecer “Clique para iniciar o vídeo”, o navegador segurou o som: basta um clique.
- Antes da apresentação, teste o volume do computador do evento.

### Cliques por slide

| # | Slide | Cliques até o fim |
|---|---|---|
| 1 | Capa | 0 |
| 2 | +60% (o número sobe sozinho; o clique mostra a frase) | 1 |
| 3 | A resposta: o Connecta | 2 |
| 4 | O evento em uma tela (um número por clique) | 4 |
| 5 | Cada aluno monta o próprio percurso | 5 |
| 6 | A programação (um momento por clique) | 3 |
| 7 | Vídeo | 0 |
| 8 | O que os alunos levaram | 3 |
| 9 | BNCC – Competência Geral 6 (citação e dois destaques) | 3 |
| 10 | Habilidades do século XXI | 3 |
| 11 | O que aprendemos | 2 |
| 12 | O que vem na próxima edição | 3 |
| 13 | Obrigado | 0 |

## [PREENCHER] — o que ainda falta

Nada disso aparece na tela enquanto não for preenchido: o espaço já está reservado no `index.html`.
Para completar, abra o `index.html` num editor de texto, procure por `data-preencher` e escreva entre as tags.

- [ ] **Slide 2 — pesquisa com os alunos:** quando foi feita e quantos responderam.
      Procure `data-preencher="pesquisa"` e escreva, por exemplo, ` · mês/ano · N respostas` dentro do `<span>`.
- [ ] **Slide “O que os alunos levaram” — fala de aluno:** uma ou duas falas de alunos sobre o evento.
      Procure `data-preencher="fala-aluno"` e escreva a fala dentro do `<p>`. Ela aparece abaixo dos três cards (use uma frase curta, de uma linha).
- [ ] **Fotos do credenciamento**, se quiserem mostrar: as fotos atuais (slide 4 e slide dos ganhos) saíram do vídeo do evento.
- [ ] **Confirmar dois nomes** caso apareçam na fala (não estão escritos nos slides): Silvio Buria (o briefing diz “Sandro”) e
      Camilo Leles (o briefing cita “André, diretor de marketing da Anhembi Morumbi”).

**Já preenchido:** o contato do Reginaldo no slide final usa o LinkedIn enviado
(`linkedin.com/in/reginaldo-monteiro-a48a8a192`). Para trocar por e-mail ou telefone, edite o texto do último slide.

Depois de alterar o `index.html`:

1. gere de novo o arquivo único: `python3 build-arquivo-unico.py` (dentro desta pasta);
2. gere de novo o PDF de backup: abra `index.html?print=1` no Chrome, Ctrl+P, “Salvar como PDF”, margens “Nenhuma” e “Gráficos de plano de fundo” marcado.

## Identidade visual: Manual da Marca Connecta v1.0

A apresentação segue o manual da marca (e a página de componentes):

- **Cores:** Azul Connecta `#0D71BA` (base), Rosa `#E4326F`, Ciano `#2DA9E3`, Amarelo `#FAB235` (acento e ponto), Azul Profundo `#08497C` (textos e fundos de leitura) e branco. Sem gradientes nem tons fora da paleta.
- **Fontes:** Poppins nos títulos, números e etiquetas; Nunito Sans nos textos. Sem itálico, contorno ou sombra. Ambas embutidas em `assets/fonts/`.
- **Logotipos oficiais:** Connecta branco com ponto amarelo sobre cor; versão azul sobre branco. Assinatura conjunta com o Objetivo Sorocaba (Connecta primeiro, Objetivo com 40% da altura, mesma cor) na capa, no fim do vídeo e no “Obrigado”.
- **Nome do evento:** logotipo + “day” em Poppins, como o manual define para eventos (sem logotipo próprio).
- **Grafismos:** blocos na grade de 6 colunas e arcos nos cantos; no slide do percurso, o **fio** rosa é o caminho do aluno e o **ponto** amarelo marca cada escolha.
- **Fotos:** nenhuma foto recebe texto por cima nem é escurecida; o texto fica em blocos de cor ao lado.
- **Contraste:** só combinações aprovadas na tabela do manual (por exemplo, nunca branco sobre amarelo ou ciano).
- **Capa cheia:** só a capa e o “Obrigado” usam as quatro cores juntas, como o manual permite para capa de evento.

Onde o roteiro pediu algo que o manual restringe, o conteúdo do roteiro foi mantido: alguns títulos têm mais de 7 palavras, e a capa traz subtítulo e nome do apresentador além de nome e local.

## De onde veio cada coisa

- **Texto dos slides e falas:** roteiro “Connecta Day: case Objetivo Sorocaba”. Horários, títulos dos painéis e fotos dos convidados: deck original `CONNECTA_DAY_Final_Revisado04_05_26.pptx`.
- **Logos, cores, fontes e regras de composição:** `Manual da Marca Connecta` e `Connecta - Componentes`.
- **Ícones:** do deck original, recoloridos para branco e Azul Profundo.
- **QR Code do último slide:** aponta para `https://www.instagram.com/connecta.objsor`.
