# Connecta Day — versão no template do Grupo Ágathos Educacional

Segunda versão da apresentação do professor Reginaldo Monteiro para o Seminário de Práticas.
O **Ágathos é a moldura** (capa, faixa de título, rodapé, fonte, vermelho e laranja) e o **Connecta é o conteúdo**
(cards, números, ícones, percurso dos painéis e o gradiente roxo→rosa como destaque).
A primeira versão continua intacta em `../connecta-day/`.

## O que tem na pasta

| Arquivo | Para que serve |
|---|---|
| `Connecta-Day-Agathos-arquivo-unico.html` | **A apresentação inteira em um arquivo só** (estilos, fonte, imagens e vídeo embutidos). Abre de qualquer lugar. É a opção mais segura para o dia. |
| `index.html` | A mesma apresentação, na versão em pasta. Só funciona com `assets/` e o vídeo ao lado. |
| `assets/` | Estilos, script, fonte de reserva, logos, ícones e fotos. Não mover nem renomear. |
| `video-connecta-day.mp4` | Vídeo de 1 minuto do evento (slide 7). |
| `Connecta-Day-Agathos-backup.pdf` | Plano B: os 13 slides no estado final, sem vídeo e sem animações. |
| `prints/` | Prints de cada slide em 1920×1080, `todos-os-slides.jpg` e `lado-a-lado.jpg` (comparação com a primeira versão). |

Funciona 100% offline. Se o `index.html` abrir como texto puro, ele foi aberto sem a pasta `assets/`: use o arquivo único.

## Como apresentar

1. Abra `Connecta-Day-Agathos-arquivo-unico.html` no Chrome ou no Edge.
2. Aperte **F** para tela cheia.
3. Avance com **→**, **espaço** ou **clique**. Cada clique faz entrar o próximo elemento.

| Tecla | Ação |
|---|---|
| → ↓ espaço Enter PageDown, ou clique | Avançar |
| ← ↑ Backspace PageUp | Voltar |
| Home / End | Primeiro / último slide |
| F | Tela cheia |
| S | Modo apresentador (fala do slide, próximo slide e cronômetro; R zera o cronômetro) |

O vídeo (slide 7) toca sozinho com som ao entrar no slide, pausa ao sair, e um clique pausa e retoma.
Ao terminar aparece “Foi assim o nosso Connecta Day.”

## O que foi extraído do template

O arquivo `Template_Apresentacoes_Agathos_1.pptx` tem 4 slides, 16:9, fonte Arial:

| Layout | Características |
|---|---|
| **Capa** | Arte vermelha e laranja ocupando 36% da largura à esquerda; logo Ágathos centralizado à direita; faixa vermelha arredondada que entra pela direita, com o título em caixa alta, negrito, branco, 24 pt. |
| **Conteúdo – faixa vermelha** | Faixa de título que entra pela esquerda, a 0,96 pol. do topo; texto a partir da margem de 0,91 pol.; corpo em 20 pt com marcadores vermelhos. |
| **Conteúdo – faixa laranja** | Igual ao anterior, com a faixa em laranja. Os dois se alternam. |
| **Encerramento** | Mesma arte da capa; logo Ágathos no canto superior direito; “MUITO OBRIGADO PELA PRESENÇA!” em vermelho, 45 pt; nome e contato abaixo. |

O que **não existe** no template, e por isso não foi inventado:

- **Divisória de seção:** não há esse layout.
- **Numeração e texto de rodapé:** nenhum slide usa. O rodapé é a própria arte de fundo: wordmark “ágathos” embaixo à esquerda e o grafismo no canto inferior direito. A barra fina de progresso do HTML faz o papel de indicador de posição.

### Layout usado em cada slide

| # | Slide | Layout |
|---|---|---|
| 1 | Capa | Capa + co-marca Connecta e Objetivo Sorocaba no topo |
| 2 | +60% | Conteúdo – faixa vermelha |
| 3 | A resposta: o Connecta | Conteúdo – faixa laranja |
| 4 | O evento em uma tela | Conteúdo – faixa vermelha |
| 5 | Cada aluno monta o próprio percurso | Conteúdo – faixa laranja |
| 6 | A programação | Conteúdo – faixa vermelha |
| 7 | Vídeo | Tela cheia (sem equivalente no template) |
| 8 | O que os alunos levaram | Conteúdo – faixa laranja |
| 9 | Competência Geral 6 da BNCC | Conteúdo – faixa vermelha |
| 10 | Habilidades do século XXI | Conteúdo – faixa laranja |
| 11 | O que aprendemos | Conteúdo – faixa vermelha |
| 12 | O que vem na próxima edição | Conteúdo – faixa laranja |
| 13 | Obrigado | Encerramento |

## Paleta combinada

| Origem | Cor | Hex | Uso |
|---|---|---|---|
| Ágathos | Vermelho | `#AD1C22` | Faixas de título, títulos, destaques de texto, barra de progresso |
| Ágathos | Laranja | `#F47C25` | Faixa de título alternada |
| Neutro | Texto / cinza / fundo de card | `#262626` / `#595959` / `#F5F5F5` | Texto e superfícies |
| Connecta | Rosa | `#E5197F` | Cards, ícones, fio do percurso |
| Connecta | Amarelo | `#FFC72C` | Cards, ponto da escolha, marca-texto |
| Connecta | Azul | `#00A6E6` | Cards, ícones, painel escolhido |
| Connecta | Azul-escuro | `#1A1A2E` | Cards e texto sobre azul e amarelo |
| Connecta | Gradiente roxo→rosa | `#7B4FC4 → #E5197F` | Card do “+60%”, slide do vídeo, selo da BNCC |

O amarelo do template (`#F4B300`) e o do Connecta são quase iguais; ficou um só, o do Connecta.
As cores do Connecta são as dos componentes da primeira versão; do material de marca foram usados só os logos.

### Contraste conferido

| Combinação | Razão | Situação |
|---|---|---|
| Branco sobre vermelho Ágathos | 7,2:1 | Livre |
| Vermelho Ágathos sobre branco | 7,2:1 | Livre |
| Azul-escuro sobre amarelo | 10:1 | Livre |
| Azul-escuro sobre azul | 6,2:1 | Livre (por isso o azul leva texto escuro, não branco) |
| Branco sobre azul-escuro | 17:1 | Livre |
| Branco sobre rosa | 4,4:1 | Só texto grande em negrito (é como está usado) |
| Branco sobre o gradiente | 4,4:1 a 5,6:1 | Só texto grande em negrito |
| **Branco sobre laranja Ágathos** | **2,8:1** | **Abaixo do mínimo de 3:1.** É a combinação do próprio template na faixa laranja; foi mantida por fidelidade, sempre em 48 px negrito. |
| Laranja Ágathos sobre branco | 2,8:1 | Evitado: o contato no encerramento, laranja no template, ficou em vermelho. |

## Fonte

O template usa **Arial**. Ela não pode ser embutida (é licenciada), então a apresentação usa a Arial do próprio computador
(Windows e Mac já têm) e traz a **Liberation Sans** embutida como reserva: tem as mesmas larguras, então o layout não muda.

## [PREENCHER] em aberto

Os mesmos da primeira versão; os espaços estão reservados e invisíveis (procure `data-preencher` no `index.html`):

- [ ] Slide 2: quando a pesquisa foi feita e quantos alunos responderam.
- [ ] Slide “O que os alunos levaram”: uma ou duas falas de alunos.
- [ ] Confirmar dois nomes, se entrarem na fala: Silvio Buria e Camilo Leles.

Depois de editar o `index.html`, rode `python3 build-arquivo-unico.py` nesta pasta para refazer o arquivo único,
e refaça o PDF abrindo `index.html?print=1` no Chrome (Ctrl+P, “Salvar como PDF”, sem margens, com gráficos de fundo).
