# Connecta Day — versão "evento" no template do Grupo Ágathos (21 telas)

Segue o template de apresentações do Grupo Ágathos Educacional em todos os slides: capa, faixa de título
vermelha e laranja alternadas, rodapé com o wordmark e o grafismo, encerramento e fonte Arial.
O Connecta aparece no conteúdo: cards, números, ícones, percurso dos painéis e o gradiente roxo-rosa como destaque.
As outras versões continuam intactas nas pastas ao lado.

## Slides

| Tela | Slide | 1º slide no PPT |
|---|---|---|
| 1 | Capa | 1 |
| 2 | O dado que deu origem ao projeto (+60%) | 2 |
| 3 | A resposta: o Connecta | 4 |
| 4 | **As frentes do Connecta** *(novo)* | 7 |
| 5 | Competência Geral 6 da BNCC | 10 |
| 6 | **Do diagnóstico à prática** *(novo)* | 14 |
| 7 | O evento em uma tela | 21 |
| 8 | Cada aluno monta o próprio percurso | 26 |
| 9 | **O aluno no centro da experiência** *(novo)* | 32 |
| 10 | Como funcionou para o aluno | 34 |
| 11 | Quem esteve com a gente | 38 |
| 12 | Vídeo | 42 |
| 13 | O dia em imagens | 44 |
| 14 | O que os alunos levaram | 45 |
| 15 | **A avaliação de quem participou** *(novo)* | 49 |
| 16 | **Na voz dos estudantes** *(novo)* | 54 |
| 17 | Habilidades do século XXI, na prática | 60 |
| 18 | O que aprendemos | 64 |
| 19 | O que vem na próxima edição | 67 |
| 20 | **O papel da escola na construção do futuro** *(novo)* | 72 |
| 21 | Obrigado | 74 |

A BNCC vem logo depois da apresentação do Connecta, como no PowerPoint que o Reginaldo reordenou. As faixas vermelha e laranja se alternam a partir da tela 2.

No PowerPoint cada clique é um slide, por isso são 74 slides para 21 telas.

### Ajustes aplicados (documento "Ajustes - slides")

- **Capa:** subtítulo "A escola como espaço de construção de futuros".
- **O dado:** acrescentado "Pesquisa realizada em 2026 com todos os alunos matriculados no ensino médio".
- **O evento em uma tela:** "alunos do 9º ano, Ensino Médio e Pré-vestibular inscritos" e "10 painéis".
- **Como funcionou para o aluno:** retirado o item do ponto extra (ficaram três etapas).
- **Quem esteve com a gente:** retirada a descrição do Péricles Régis (nome e foto continuam).
- **O que vem na próxima edição:** acrescentado "Pesquisa prévia para definir as temáticas do evento".
- **Seis slides novos**, marcados acima. A posição deles foi escolhida pela lógica da fala, porque o documento não indicava.

**Ponto de atenção:** o slide do percurso ("Cada aluno monta o próprio percurso") e o de convidados ainda mostram 11 painéis e 11 convidados,
enquanto "O evento em uma tela" agora diz 10 painéis. Vale conferir qual painel deve sair dessas duas telas.

O slide "A programação: os três momentos" continua fora, como pedido antes. Os slides novos não têm fala no roteiro: as anotações só indicam os cliques.

### Logos em vermelho

A assinatura Connecta + Objetivo Sorocaba usa o vermelho Ágathos (`#AD1C22`): o logo do Connecta foi recolorido (o ponto amarelo foi mantido)
e o do Objetivo Sorocaba é o oficial, com o símbolo, recuperado do banner do evento que estava no deck original.
Dois avisos: o manual da marca Connecta lista "recolorir fora da paleta" como uso incorreto do logotipo, então vale validar com quem cuida da marca;
e o logo do Objetivo veio de uma imagem pequena, por isso se houver o arquivo original, substitua `assets/img/objetivo-oficial-vermelho.png` e `objetivo-oficial-branco.png`.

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
| `Connecta-Day-Evento-Template-Agathos-backup.pdf` | Plano B: as 21 telas no estado final, sem vídeo e sem animações. |
| `Connecta-Day-Evento-Template-Agathos.pptx` | **Versão em PowerPoint** (74 slides): cada clique do HTML virou um slide, as falas estão nas anotações e o vídeo está embutido (clique para tocar). As telas são imagens, então o texto não é editável no PowerPoint. |
| `prints/` | Prints de cada tela em 1920×1080 e `todos-os-slides.jpg`. |

## Como apresentar

Abra o arquivo único no Chrome ou no Edge e aperte **F** para tela cheia.
Setas, espaço ou clique avançam (cada clique faz entrar o próximo elemento); **S** abre o modo apresentador com as falas, o próximo slide e o cronômetro.
O vídeo toca sozinho com som ao entrar no slide e pausa ao sair; um clique pausa e retoma.

## Antes de apresentar

- [ ] Confirmar dois nomes que aparecem na tela (tela 10): Silvio Buria e Camilo Leles.
- [ ] Testar os dois QR Codes com o celular.

Depois de editar o `index.html`, rode `python3 build-arquivo-unico.py` nesta pasta e refaça o PDF em `index.html?print=1` (Ctrl+P, sem margens, com gráficos de fundo).
