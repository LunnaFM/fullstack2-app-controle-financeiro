# Connecta Day — versão "evento" no template do Grupo Ágathos (15 telas)

Segue o template de apresentações do Grupo Ágathos Educacional em todos os slides: capa, faixa de título
vermelha e laranja alternadas, rodapé com o wordmark e o grafismo, encerramento e fonte Arial.
O Connecta aparece no conteúdo: cards, números, ícones, percurso dos painéis e o gradiente roxo-rosa como destaque.
As outras versões continuam intactas nas pastas ao lado.

## Slides

| # | Slide | Layout do template |
|---|---|---|
| 1 | Capa | Capa + co-marca Connecta e Objetivo Sorocaba |
| 2 | O dado que deu origem ao projeto (+60%) | Conteúdo – faixa vermelha |
| 3 | A resposta: o Connecta | Conteúdo – faixa laranja |
| 4 | O evento em uma tela | Conteúdo – faixa vermelha |
| 5 | Cada aluno monta o próprio percurso | Conteúdo – faixa laranja |
| 6 | Como funcionou para o aluno *(extra)* | Conteúdo – faixa vermelha |
| 7 | Quem esteve com a gente *(extra)* | Conteúdo – faixa laranja |
| 8 | Vídeo | Tela cheia (sem equivalente no template) |
| 9 | O dia em imagens *(extra)* | Conteúdo – faixa vermelha |
| 10 | O que os alunos levaram | Conteúdo – faixa laranja |
| 11 | Competência Geral 6 da BNCC | Conteúdo – faixa vermelha |
| 12 | Habilidades do século XXI, na prática | Conteúdo – faixa laranja |
| 13 | O que aprendemos | Conteúdo – faixa vermelha |
| 14 | O que vem na próxima edição | Conteúdo – faixa laranja |
| 15 | Obrigado | Encerramento, com foto do Reginaldo e QR Codes do LinkedIn e do Instagram |

**O slide "A programação: os três momentos" foi retirado a pedido.** O tema de cada momento passou para o cabeçalho das
colunas de "Quem esteve com a gente", e a fala do roteiro sobre a lógica dos três momentos foi para as anotações desse slide.

Os slides marcados como *extra* não estão no roteiro: os dados vêm do deck original e as anotações trazem só uma sugestão de fala.

## Paleta, contraste e fonte

Iguais aos da `../versao-agathos/` (o README de lá traz as tabelas completas):

- **Ágathos:** vermelho `#AD1C22` e laranja `#F47C25` na estrutura; texto `#262626`.
- **Connecta (acentos):** rosa `#E5197F`, amarelo `#FFC72C`, azul `#00A6E6`, azul-escuro `#1A1A2E` e gradiente `#7B4FC4 → #E5197F`.
- **Atenção ao contraste:** o texto branco sobre a faixa laranja tem 2,8:1, abaixo do mínimo de 3:1. É a combinação do próprio template e foi mantida.
- **Fonte:** Arial do computador, com Liberation Sans embutida como reserva (mesmas larguras).

## O que tem na pasta

| Arquivo | Para que serve |
|---|---|
| `Connecta-Day-Evento-Template-Agathos-arquivo-unico.html` | **A apresentação inteira em um arquivo só.** Abre de qualquer lugar. É a opção mais segura para o dia. |
| `index.html`, `assets/`, `video-connecta-day.mp4` | A versão em pasta. O `index.html` só funciona com os outros dois ao lado. |
| `Connecta-Day-Evento-Template-Agathos-backup.pdf` | Plano B: as 15 telas no estado final, sem vídeo e sem animações. |
| `Connecta-Day-Evento-Template-Agathos.pptx` | **Versão em PowerPoint** (49 slides): cada clique do HTML virou um slide, as falas estão nas anotações e o vídeo está embutido (clique para tocar). As telas são imagens, então o texto não é editável no PowerPoint. |
| `prints/` | Prints de cada tela em 1920×1080 e `todos-os-slides.jpg`. |

## Como apresentar

Abra o arquivo único no Chrome ou no Edge e aperte **F** para tela cheia.
Setas, espaço ou clique avançam (cada clique faz entrar o próximo elemento); **S** abre o modo apresentador com as falas, o próximo slide e o cronômetro.
O vídeo toca sozinho com som ao entrar no slide e pausa ao sair; um clique pausa e retoma.

## Antes de apresentar

- [ ] Confirmar dois nomes que aparecem na tela (slide 7): Silvio Buria e Camilo Leles.
- [ ] Slide 2: quando a pesquisa foi feita e quantos alunos responderam (`data-preencher="pesquisa"` no `index.html`).
- [ ] Slide 10: uma ou duas falas de alunos (`data-preencher="fala-aluno"`).
- [ ] Testar os dois QR Codes com o celular.

Depois de editar o `index.html`, rode `python3 build-arquivo-unico.py` nesta pasta e refaça o PDF em `index.html?print=1` (Ctrl+P, sem margens, com gráficos de fundo).
