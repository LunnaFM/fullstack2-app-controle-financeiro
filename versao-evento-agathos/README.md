# Connecta Day — versão "evento" na moldura do Grupo Ágathos (15 telas)

É a versão "evento" (`../versao-evento/`) com o template de apresentações do Grupo Ágathos Educacional por fora
e a identidade do Connecta por dentro. As outras versões continuam intactas.

## Como as duas identidades convivem

| Do template Ágathos | Do Connecta |
|---|---|
| **Capa** no layout do template: arte à esquerda, logo Ágathos, faixa vermelha com o título, Arial | Co-marca Connecta + Objetivo Sorocaba no topo da capa |
| **Encerramento** no layout do template: "MUITO OBRIGADO PELA PRESENÇA!" em vermelho, logo no canto superior direito | Foto do Reginaldo, QR Codes do LinkedIn e do Instagram, co-marca |
| **Rodapé em todos os slides internos**: wordmark "ágathos" à esquerda e grafismo no canto direito, nas posições do template | Todo o conteúdo dos slides internos: cores, blocos, cards, ícones, gradiente roxo-rosa, animações |
| Barra de progresso em vermelho Ágathos | Logo do Connecta e "Objetivo Sorocaba · Unidade Centro" dentro do rodapé |

O slide do vídeo fica em tela cheia, sem rodapé. O template não tem divisória de seção nem numeração de slides, então nada disso foi criado.

**Fonte:** capa, encerramento e rodapé usam a Arial do computador (o template é em Arial), com a Liberation Sans embutida como reserva.
Os slides internos seguem na Inter, embutida.

**Contraste:** as combinações usadas são as mesmas já conferidas nas outras versões. O vermelho Ágathos sobre branco tem 7,2:1 e o
branco sobre vermelho, 7,2:1. O laranja do template não é usado com texto nesta versão.

**O slide "A programação: os três momentos" foi retirado a pedido.** O tema de cada momento passou para o cabeçalho das
colunas de "Quem esteve com a gente", e a fala do roteiro sobre a lógica dos três momentos foi para as anotações desse slide.

## O que tem na pasta

| Arquivo | Para que serve |
|---|---|
| `Connecta-Day-Evento-Agathos-arquivo-unico.html` | **A apresentação inteira em um arquivo só.** Abre de qualquer lugar. É a opção mais segura para o dia. |
| `index.html`, `assets/`, `video-connecta-day.mp4` | A versão em pasta. O `index.html` só funciona com os outros dois ao lado. |
| `Connecta-Day-Evento-Agathos-backup.pdf` | Plano B: as 15 telas no estado final, sem vídeo e sem animações. |
| `Connecta-Day-Evento-Agathos.pptx` | **Versão em PowerPoint** (49 slides): cada clique do HTML virou um slide, as falas estão nas anotações e o vídeo está embutido (clique para tocar). As telas são imagens, então o texto não é editável no PowerPoint. |
| `prints/` | Prints de cada tela em 1920×1080 e `todos-os-slides.jpg`. |

## Como apresentar

Abra o arquivo único no Chrome ou no Edge e aperte **F** para tela cheia.

| Tecla | Ação |
|---|---|
| → ↓ espaço Enter PageDown, ou clique | Avançar (cada clique faz entrar o próximo elemento) |
| ← ↑ Backspace PageUp | Voltar |
| Home / End | Primeiro / último slide |
| F | Tela cheia |
| S | Modo apresentador (fala, próximo slide e cronômetro; R zera) |

O vídeo toca sozinho com som ao entrar no slide e pausa ao sair; um clique pausa e retoma.

## Antes de apresentar

- [ ] Confirmar dois nomes que aparecem na tela (slide "Quem esteve com a gente"): Silvio Buria e Camilo Leles.
- [ ] Slide 2: quando a pesquisa foi feita e quantos alunos responderam (`data-preencher="pesquisa"` no `index.html`).
- [ ] Slide "O que os alunos levaram": uma ou duas falas de alunos (`data-preencher="fala-aluno"`).
- [ ] Testar os dois QR Codes com o celular.

Os três slides extras (como funcionou, convidados e galeria) não estão no roteiro: as anotações trazem só uma sugestão de fala.
Depois de editar o `index.html`, rode `python3 build-arquivo-unico.py` nesta pasta e refaça o PDF em `index.html?print=1` (Ctrl+P, sem margens, com gráficos de fundo).
