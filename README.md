# Controle Financeiro — Projeto 2 (Programação Web Full Stack)

Aplicação full stack de controle financeiro pessoal: o usuário se cadastra, faz login e registra entradas e saídas por categoria e fonte/destino, com relatórios e previsão de faturas de cartão de crédito.

Video Apresentação: https://drive.google.com/drive/folders/1_v_lGbjvtRIQhL8qrbWWJD1l40IDwCV_?usp=sharing

## Tecnologias

| Camada | Tecnologias |
|---|---|
| Back-end | Node.js 20+ (recomendado 22), Express 5, MySQL 8 (driver `mysql2` com pool), `bcrypt`, `jsonwebtoken`, `dotenv`, `cors`, `express-rate-limit`, `nodemon` (dev) |
| Front-end | React 19, React Router, Vite, Recharts (gráficos), Lucide React (ícones) |
| Testes | `node:test` (nativo do Node, sem biblioteca extra) |

Decisões do grupo:

- **Banco:** MySQL 8, o mesmo usado no material da disciplina (`mysql2`).
- **Módulos:** CommonJS (`require` / `module.exports`) no back-end, como nos capítulos de Express e banco de dados.
- **Funções utilitárias puras** (validação de CPF, e-mail e senha) ficam em `backend/src/models/validacoes.js`, por serem regras de negócio.

## Estrutura

```text
.
├── backend/
│   ├── package.json
│   ├── .env.example          → modelo das variáveis de ambiente
│   ├── database/
│   │   ├── schema.sql        → criação do banco e das tabelas
│   │   └── seed.sql          → dados de demonstração
│   ├── src/
│   │   ├── server.js         → cria o app Express, registra middlewares e rotas
│   │   ├── config/           → variáveis de ambiente e pool do banco
│   │   ├── middlewares/      → autenticação JWT, validação, rate limit, erros
│   │   ├── models/           → acesso ao banco (SQL) e regras de negócio (inclui saude.js, do desafio)
│   │   └── routes/           → rotas + controladores
│   └── tests/                → testes unitários
├── frontend/                 → SPA React (veja frontend/README.md)
└── README.md
```

## Como rodar o back-end

Pré-requisitos: Node.js 20 ou superior e MySQL 8.0.16 ou superior (necessário para as restrições `CHECK`).

```bash
cd backend

# 1. Dependências
npm install

# 2. Variáveis de ambiente
cp .env.example .env
# edite o .env com o usuário e a senha do seu MySQL e um JWT_SECRET longo

# 3. Banco: cria as tabelas (apaga as existentes) e carrega os dados de demonstração
mysql -u root -p < database/schema.sql
mysql -u root -p < database/seed.sql

# 4. Sobe a API em http://localhost:3000
npm run dev      # com nodemon (reinicia ao salvar)
# ou: npm start

# Testes unitários
npm test
```

No Windows (PowerShell), use `Get-Content database/schema.sql | mysql -u root -p` no passo 3, ou rode os arquivos pelo MySQL Workbench.

## Como rodar o front-end

Com a API em execução e configurada para aceitar a origem do Vite:

```bash
cd frontend
npm install
npm run dev
```

O Vite mostra no terminal o endereço local da interface. Para validar a versão
de produção e as regras de lint:

```bash
cd frontend
npm run build
npm run lint
npm test
```

Veja o [README do front-end](frontend/README.md) para detalhes da estrutura.

### Variáveis de ambiente

| Variável | Descrição | Exemplo |
|---|---|---|
| `PORT` | Porta da API | `3000` |
| `DB_HOST`, `DB_PORT` | Servidor do MySQL | `localhost`, `3306` |
| `DB_USER`, `DB_PASSWORD` | Credenciais do MySQL | `root` |
| `DB_NAME` | Nome do banco | `controle_financeiro` |
| `JWT_SECRET` | Chave de assinatura dos tokens | frase longa e aleatória |
| `JWT_EXPIRES_IN` | Validade do token | `1h` |
| `CORS_ORIGIN` | Origem do front-end liberada no CORS | `http://localhost:5173` |

### Usuários de demonstração (seed)

| E-mail | CPF | Senha |
|---|---|---|
| `ana@exemplo.com` | 529.982.247-25 | `Senha123` |
| `bruno@exemplo.com` | 111.444.777-35 | `Senha123` |

## Rotas da API

Todas as rotas abaixo de `/api`, exceto cadastro e login, exigem o cabeçalho `Authorization: Bearer <token>`.

| Método | Rota | Descrição | Status |
|---|---|---|---|
| POST | `/api/auth/cadastro` | Cadastra usuário (cria categorias e fonte/destino padrão) | Pronta |
| POST | `/api/auth/login` | Autentica e devolve o JWT | Pronta |
| GET | `/api/auth/me` | Dados do usuário logado | Pronta |
| GET, POST | `/api/categorias` | Lista / cria categorias | Pronta |
| PUT, DELETE | `/api/categorias/:id` | Edita / exclui categoria (`409` se tiver lançamentos) | Pronta |
| GET, POST | `/api/fontes-destinos` | Lista / cria fontes e destinos | Pronta |
| PUT, DELETE | `/api/fontes-destinos/:id` | Edita / exclui fonte/destino (`409` se tiver lançamentos) | Pronta |
| GET | `/api/lancamentos?inicio=&fim=&tipo=&categoriaId=&fonteDestinoId=&busca=&pagina=&porPagina=` | Lista com filtros, paginação e totais (padrão: mês corrente) | Pronta |
| POST | `/api/lancamentos` | Cria lançamento (com parcelas, se houver) | Pronta |
| GET, PUT, DELETE | `/api/lancamentos/:id` | Detalha / edita / exclui (`?todasParcelas=true`) | Pronta |
| GET | `/api/relatorios/categorias?inicio=&fim=` | Relatório por categoria (RF7) | Pronta |
| GET | `/api/relatorios/fontes-destinos?inicio=&fim=` | Relatório por fonte/destino (RF8) | Pronta |
| GET | `/api/relatorios/faturas?meses=3` | Fatura aberta + próximas faturas de cada cartão (RF9) | Pronta |
| GET | `/api/saude-financeira?meses=3&projecao=6` | Indicadores, projeção do saldo e dicas (desafio) | Pronta |

### Autenticação

**`POST /api/auth/cadastro`**

```json
{ "nome": "Ana Souza", "email": "ana@exemplo.com", "cpf": "529.982.247-25", "senha": "Senha123", "confirmacaoSenha": "Senha123" }
```

- `201` → `{ "id": 1, "nome": "Ana Souza", "email": "ana@exemplo.com" }`
- `400` → campos obrigatórios, e-mail inválido, CPF com dígito verificador errado, senha fora da regra (8 a 72 caracteres, com letras e números) ou confirmação diferente (`confirmacaoSenha` é opcional para a API).
- `409` → e-mail ou CPF já cadastrado; `campos` indica qual.

O e-mail é gravado em minúsculas e sem espaços e o CPF só com dígitos, para que a restrição `UNIQUE` do banco trate `Ana@Exemplo.com` e `ana@exemplo.com` (ou `529.982.247-25` e `52998224725`) como o mesmo valor. A unicidade é garantida pelo banco, não por consulta prévia no código.

**`POST /api/auth/login`**

```json
{ "email": "ana@exemplo.com", "senha": "Senha123" }
```

- `200` → `{ "token": "<jwt>", "usuario": { "id": 1, "nome": "Ana Souza", "email": "ana@exemplo.com" } }`
- `401` → `{ "erro": "E-mail ou senha inválidos." }` (mesma mensagem para e-mail inexistente ou senha errada)
- `429` → mais de 10 tentativas com falha em 15 minutos, pelo mesmo IP

O token é assinado com `JWT_SECRET`, expira conforme `JWT_EXPIRES_IN` e guarda o id do usuário no campo padrão `sub`.

**`GET /api/auth/me`** (protegida)

- `200` → `{ "id": 1, "nome": "Ana Souza", "email": "ana@exemplo.com", "criado_em": "2026-11-16 10:00:00" }`
- `401` → token ausente, inválido ou expirado

### Relatórios

Os totais são calculados **no servidor**, com `GROUP BY` e `SUM` no MySQL (`backend/src/models/Relatorio.js`). Sem `inicio` e `fim`, o período é o mês corrente.

- **`/api/relatorios/categorias`** devolve, para saídas (`categorias`) e entradas (`entradas`), o total de cada categoria, o percentual sobre o total, o valor no **período anterior de mesmo tamanho** e a variação. Se o período for formado por meses completos (ex.: outubro), o anterior são os meses imediatamente anteriores (setembro); senão, o mesmo número de dias logo antes.
- **`/api/relatorios/fontes-destinos`** devolve entradas, saídas e, para fontes do tipo `conta`, o saldo (entradas − saídas) no período.
- **`/api/relatorios/faturas`** devolve, para cada cartão, a fatura **aberta** e as próximas `meses` faturas, com fechamento, vencimento, total e os lançamentos (com a parcela, ex.: `2/6`), além do **limite utilizado** (todas as parcelas ainda não vencidas) e do **limite disponível**.

**Regra de fechamento** (`backend/src/models/faturas.js`): compra **antes** do dia de fechamento entra na fatura que fecha no mesmo mês; **no dia do fechamento ou depois**, na do mês seguinte. Se o vencimento for maior que o fechamento, vence no mesmo mês; senão, no seguinte. Dias inexistentes (31 em fevereiro) viram o último dia do mês.

**Escolha de modelagem das parcelas:** cada parcela é gravada como um lançamento, com a data da compra somada de `k − 1` meses (parcela 1 na data da compra, parcela 2 um mês depois...). Assim a regra de fechamento é aplicada igualmente a qualquer lançamento, e os filtros por período da listagem mostram cada parcela no mês em que ela pesa no orçamento.

### Saúde financeira (desafio)

`GET /api/saude-financeira?meses=3&projecao=6` (protegida). Todos os cálculos são feitos no servidor: o MySQL soma os valores por mês (`backend/src/models/SaudeFinanceira.js`) e as regras ficam em funções puras, testadas em `backend/tests/saude.test.js` (`backend/src/models/saude.js`). As contas são feitas em centavos inteiros.

- `meses` (1 a 12, padrão 3): meses **completos** antes do mês atual usados como base. Só os meses que têm algum lançamento entram nas médias, para um usuário novo não ter a média diluída por meses vazios.
- `projecao` (1 a 12, padrão 6): meses projetados, a partir do mês atual.

**Indicadores e faixas** (cada um recebe `saudavel`, `atencao`, `critico` ou `sem_dados`):

| Indicador | Cálculo | Saudável | Crítico |
|---|---|---|---|
| Taxa de poupança | (entradas − saídas) ÷ entradas nos meses da base; também por mês em `historico` | ≥ 20% | < 0% |
| Reserva de emergência | saldo acumulado até hoje (todas as entradas − saídas registradas) ÷ saída média mensal | ≥ 6 meses | < 3 meses |
| Comprometimento com cartões | fatura aberta + 2 próximas de todos os cartões ÷ (entrada média × 3) | ≤ 30% | > 50% |
| Uso do limite dos cartões | limite utilizado ÷ limite total (mesma regra do RF9) | ≤ 30% | > 70% |
| Renda comprometida com parcelas | parcelas que caem no mês atual ÷ entrada média | ≤ 10% | > 30% |
| Concentração dos gastos | maior categoria de saída ÷ total de saídas da base | ≤ 40% | > 60% |

Entre as duas faixas, a situação é `atencao`. A **nota geral** (0 a 100) é a média dos indicadores com dados, valendo 100 (saudável), 60 (atenção) e 20 (crítico); a partir de 80 é saudável e abaixo de 50, crítica.

**Projeção do saldo:** parte do saldo acumulado no fim do mês anterior. Para cada mês projetado, as entradas e os gastos **à vista** são a média dos meses da base (ou o valor já lançado no mês, se for maior) e as **parcelas** são o valor exato das parcelas já lançadas para aquele mês. A resposta traz `historico` (saldo realizado no fim de cada mês da base), `projecao` e `parcelasFuturas` (total a pagar, por mês e até quando).

**Dicas** (geradas por regras, com os números do usuário):

| Dica | Quando aparece |
|---|---|
| Gastou mais do que recebeu (alerta) | taxa de poupança < 0% |
| Aumente a taxa de poupança (atenção) | taxa de poupança entre 0% e 20%; informa quanto reduzir por mês para chegar a 20% |
| Boa taxa de poupança (positivo) | taxa de poupança ≥ 20% |
| Monte uma reserva (alerta < 3 meses; atenção de 3 a 6) | reserva < 6 meses; informa quanto falta e em quantos meses chega guardando a sobra média |
| Reserva completa (positivo) | reserva ≥ 6 meses |
| Faturas pesando na renda (atenção > 30%; alerta > 50%) | comprometimento com cartões > 30% |
| Limite muito comprometido (atenção > 30%; alerta > 70%) | uso do limite > 30%; cita o cartão mais usado |
| Parcelas pesando no orçamento (atenção > 10%; alerta > 30%) ou Parcelas futuras (informação) | existem parcelas a pagar; informa o total e o último mês |
| Gastos concentrados (atenção > 40%; alerta > 60%) | maior categoria > 40% das saídas; informa a economia de reduzir 10% nela |
| Gastos com uma categoria subiram (atenção) | no último mês da base, a categoria ficou mais de 20% **e** pelo menos R$ 50 acima da média dos meses anteriores |
| Saldo projetado negativo (alerta) ou Projeção positiva | algum mês projetado fica com saldo < 0; senão, informa o saldo no fim da projeção |
| Ainda não há dados suficientes (informação) | nenhum lançamento nos meses da base |

As dicas vêm ordenadas por prioridade: alertas, atenção, positivas e informativas. A página avisa, em texto visível, que as informações são **educativas e não constituem recomendação financeira profissional**.

### Padrão de erro

Todas as respostas de erro têm o mesmo formato; `campos` só aparece em erros de campo:

```json
{
  "erro": "Dados inválidos.",
  "campos": { "cpf": "CPF inválido." }
}
```

## Front-end

SPA em React com uma rota por tela, todas protegidas (sem login, redireciona para `/login`):

| Rota | Tela |
|---|---|
| `/login`, `/cadastro` | Login e cadastro (erros do servidor aparecem no campo, ex.: CPF já cadastrado) |
| `/` | Visão geral do mês: entradas, saídas, saldo, fatura aberta, gráficos e lançamentos recentes |
| `/lancamentos` | Cadastro, edição e exclusão (pergunta "só esta parcela ou todas"), filtros, totais do período, paginação e exportação CSV |
| `/categorias`, `/fontes-destinos` | Cadastros |
| `/relatorios` | RF7 e RF8 com tabelas e gráficos |
| `/faturas` | RF9 por cartão, com limite utilizado e disponível |
| `/saude-financeira` | Desafio: nota geral, indicadores, gráfico com saldo realizado e projetado, tabela da projeção e dicas |

Todas as chamadas passam por `frontend/src/services/api.js`, que envia o token e, ao receber `401`, faz logout e volta ao login. O `AuthContext` guarda usuário e token (no `localStorage`, para sobreviver ao recarregamento) e expõe `login`, `logout` e `cadastrar`.

## Testando pela linha de comando

```bash
# cadastro
curl -X POST http://localhost:3000/api/auth/cadastro -H "Content-Type: application/json" \
  -d '{"nome":"Carla Dias","email":"carla@exemplo.com","cpf":"390.533.447-05","senha":"Senha123"}'

# mesmo e-mail com maiúsculas → 409 (campo email)
curl -X POST http://localhost:3000/api/auth/cadastro -H "Content-Type: application/json" \
  -d '{"nome":"Carla Dias","email":"CARLA@exemplo.com","cpf":"868.912.240-04","senha":"Senha123"}'

# mesmo CPF sem pontuação → 409 (campo cpf)
curl -X POST http://localhost:3000/api/auth/cadastro -H "Content-Type: application/json" \
  -d '{"nome":"Carla Dias","email":"carla2@exemplo.com","cpf":"39053344705","senha":"Senha123"}'

# login
curl -X POST http://localhost:3000/api/auth/login -H "Content-Type: application/json" \
  -d '{"email":"ana@exemplo.com","senha":"Senha123"}'

# rota protegida sem token → 401
curl http://localhost:3000/api/auth/me

# rota protegida com token → 200
curl http://localhost:3000/api/auth/me -H "Authorization: Bearer <token>"

# saúde financeira (desafio): base de 3 meses, projeção de 6
curl "http://localhost:3000/api/saude-financeira?meses=3&projecao=6" -H "Authorization: Bearer <token>"
```
