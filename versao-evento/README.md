# Connecta Day — versão "evento" (16 telas)

Versão ampliada da apresentação do professor Reginaldo Monteiro, **no visual da primeira versão**
(blocos coloridos, cards arredondados, gradiente roxo-rosa), com mais conteúdo sobre o evento.
Do material de marca do Connecta foram usados apenas os logos oficiais.
As outras versões continuam intactas em `../connecta-day/` e `../versao-agathos/`.

## O que mudou em relação à primeira versão

| Novo | Onde | De onde vêm os dados |
|---|---|---|
| **Como funcionou para o aluno** | depois do slide do percurso | Deck original: inscrição de 29/04 a 01/05 pelo Even3, 1 painel por momento, credenciamento por QR Code, 0,2 ponto por painel (0,6 no total) |
| **Quem esteve com a gente** | depois da programação | Deck original: os 11 convidados, com foto, cargo e instituição |
| **O dia em imagens** | depois do vídeo | 12 quadros do vídeo do evento |
| **Encerramento novo** | último slide | Foto do Reginaldo, QR Code do LinkedIn dele e QR Code do Instagram do Connecta |

Os três slides novos **não estão no roteiro**: as anotações do apresentador trazem só uma sugestão curta de fala.
Com eles, a apresentação passa de 13 para 16 telas; conte cerca de 2 minutos a mais.

## O que tem na pasta

| Arquivo | Para que serve |
|---|---|
| `Connecta-Day-Evento-arquivo-unico.html` | **A apresentação inteira em um arquivo só.** Abre de qualquer lugar. É a opção mais segura para o dia. |
| `index.html` | A mesma apresentação, na versão em pasta. Só funciona com `assets/` e o vídeo ao lado. |
| `assets/`, `video-connecta-day.mp4` | Recursos da versão em pasta. Não mover nem renomear. |
| `Connecta-Day-Evento-backup.pdf` | Plano B: as 16 telas no estado final, sem vídeo e sem animações. |
| `prints/` | Prints de cada tela em 1920×1080 e `todos-os-slides.jpg`. |

Se o `index.html` abrir como texto puro, ele foi aberto sem a pasta `assets/` (por exemplo, de dentro do `.zip`): use o arquivo único.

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

- [ ] **Confirmar dois nomes que agora aparecem na tela** (slide "Quem esteve com a gente"): Silvio Buria (o briefing dizia "Sandro") e Camilo Leles (o briefing citava "André, diretor de marketing da Anhembi Morumbi").
- [ ] Slide 2: quando a pesquisa foi feita e quantos alunos responderam (`data-preencher="pesquisa"` no `index.html`).
- [ ] Slide "O que os alunos levaram": uma ou duas falas de alunos (`data-preencher="fala-aluno"`).
- [ ] Testar os dois QR Codes com o celular: LinkedIn (`linkedin.com/in/reginaldo-monteiro-a48a8a192`) e Instagram (`@connecta.objsor`).

Depois de editar o `index.html`, rode `python3 build-arquivo-unico.py` nesta pasta para refazer o arquivo único,
e refaça o PDF abrindo `index.html?print=1` no Chrome (Ctrl+P, "Salvar como PDF", sem margens, com gráficos de fundo).
