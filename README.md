# API Express – Gestão de Alunos

API em Node.js + Express para cadastrar, consultar, atualizar e remover (lógica de soft delete) alunos armazenados em um banco MongoDB. O projeto está preparado para execução local ou via Docker Compose e expõe rotas REST simples para integrar com qualquer front-end ou ferramenta de automação.

## Tecnologias principais
- Node.js 18, Express 5 e Axios (utilizado para `HttpStatusCode`)
- MongoDB + Mongoose para modelagem e persistência
- Dockerfile e `docker-compose.yaml` para orquestração local de Mongo, Mongo Express e da API

## Pré-requisitos
- Node.js 18+ e npm
- MongoDB em execução (local ou remoto) **ou** Docker + Docker Compose para subir o stack completo

## Variáveis de ambiente
Crie um arquivo `.env` na raiz do projeto com os valores adequados:

| Nome       | Descrição                                                                 | Exemplo                                                                 |
|------------|---------------------------------------------------------------------------|-------------------------------------------------------------------------|
| `PORT_APP` | Porta em que a API irá escutar.                                           | `5550`                                                                  |
| `MONGO_URI`| String de conexão MongoDB com usuário, senha e database configurados.     | `mongodb://admin:admin123@localhost:27017/escola?authSource=admin`      |

```bash
# .env exemplo
MONGO_URI=mongodb://admin:admin123@localhost:27017/escola?authSource=admin
PORT_APP=5550
```

## Como executar localmente
1. Instale as dependências:
   ```bash
   npm install
   ```
2. Garanta que o MongoDB esteja acessível no endereço definido em `MONGO_URI`.
3. Inicie a API:
   ```bash
   npm run dev
   # ou
   npm start
   ```
4. A API ficará disponível em `http://localhost:${PORT_APP}` (padrão `http://localhost:5550`).

## Executando com Docker Compose
O `docker-compose.yaml` já provisiona MongoDB, Mongo Express e a API.

```bash
docker compose up -d --build
```

- MongoDB: `mongodb://admin:admin123@localhost:27017`
- Mongo Express (UI para inspeção): `http://localhost:8081`
- API: `http://localhost:5550`

> Ao rodar via Compose, a API utiliza `host.docker.internal` para alcançar o banco na máquina host (configurado no serviço `api`).

## Scripts npm
- `npm run dev` – executa `node index.js`.
- `npm start` – alias do script acima, recomendado para produção.

## Rotas disponíveis
| Método | Caminho               | Descrição                                                                                  |
|--------|----------------------|--------------------------------------------------------------------------------------------|
| GET    | `/health`            | Health check simples, retorna status HTTP 200.                                            |
| POST   | `/aluno/create`      | Cria um aluno. Campos obrigatórios: `nome`, `email`, `telefone`, `endereco`, `dataNascimento`, `matricula`. |
| PUT    | `/aluno/update/:_id` | Atualiza todos os dados do aluno com o `_id` informado.                                    |
| PATCH  | `/aluno/data/:_id`   | Atualiza parcialmente os dados do aluno.                                                   |
| DELETE | `/aluno/delete/:_id` | Marca o aluno como removido (`deletedAt`).                                                 |
| GET    | `/alunos`            | Lista todos os alunos ativos.                                                              |
| GET    | `/aluno/:_id`        | Busca um aluno específico.                                                                 |

### Exemplo de payload para criação/atualização
```json
{
  "nome": "João Silva",
  "email": "joao.silva@example.com",
  "telefone": "+55 11 99999-9999",
  "endereco": "Rua das Flores, 123",
  "dataNascimento": "2000-05-10",
  "matricula": "ALN-2024-001"
}
```