# Introdução

Este repositório contém a API desenvolvida como parte do MVP para a disciplina de Arquitetura de Software, do curso de Pós-Graduação em Engenharia de Software da PUC-Rio.

Interface de usuário desenvolvida em **Angular** que permite aos usuários explorar a Pokédex oficial e montar seu próprio time de combate. O sistema consome dados de uma API externa (PokeAPI) e interage com um backend próprio para persistência do time.

## Arquitetura da Aplicação

O fluxo de dados segue a arquitetura abaixo, onde o Frontend atua como o orquestrador entre a API pública e o Backend privado:

![Arquitetura da Aplicação](image.png)

## API Externa Utilizada

* **Nome:** [PokeAPI](https://pokeapi.co/)
* **Licença:** BSD (Uso público gratuito)
* **Cadastro:** Não necessário.
* **Rotas utilizadas:**
  * `GET https://pokeapi.co/api/v2/pokemon?limit=151` (Listagem)
  * `GET https://pokeapi.co/api/v2/pokemon/{name}` (Detalhes)

## Requisitos Atendidos (Métodos HTTP)

A interface realiza chamadas para o backend utilizando os 4 verbos obrigatórios:

1. **GET**: Busca a lista de Pokémon do time salvo.
2. **POST**: Salva um Pokémon escolhido na lista da PokeAPI para o backend.
3. **PUT**: Altera o apelido do Pokémon no time.
4. **DELETE**: Remove um Pokémon do time do usuário.

## 🛠️ Instruções de Instalação e Execução

### Opção A: Executando com Docker (Recomendado)

1. Na raiz da pasta `frontend`, execute:

   ```bash
   docker build -t pokemon-frontend .
   docker run -p 4200:4200 pokemon-frontend
   ```

2. Acesse: <http://localhost:4200>

### Opção B: Executando Localmente

1. Instale as dependências:

    ```bash
    npm install
    ```

2. Inicie o servidor:

   ```bash
   npm start
   ```

3. A API estará disponível em: <http://localhost:4200>
