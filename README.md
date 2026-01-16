# Bot Discord Piruleta

Bem vindo ao repositório do meu bot para Discord, esse é um bot feito para estudos, testes e melhorias constantes.

**Status: Em desenvolvimento**

---
## Tecnologias Usadas
![NodeJS](https://img.shields.io/badge/node.js-6DA55F?style=for-the-badge&logo=node.js&logoColor=white)
![Discord.js](https://img.shields.io/badge/discord.js-5865F2?style=for-the-badge&logo=discord&logoColor=white)

---

## Comandos Disponiveis

<table>
    <tr>
        <th>Commandos</th>
        <th>Resposta</th>
    </tr>
    <tr>
        <td>/ping</td>
        <td>Responde "Pong!"</td>
    </tr>
    <tr>
        <td>/docs</td>
        <td>Acesse a documentação da tecnologia que quiser</td>
    </tr>
    <tr>
        <td>/git</td>
        <td>Relembrar comandos do Git</td>
    </tr>
    <tr>
        <td>/playlist</td>
        <td>playlist de estudos da Rafaella Ballerini</td>
    </tr>
    <tr>
        <td></td>
        <td></td>
    </tr>
</table>

---
## Funcionalidades Atuais
* [x] sistema inicial com base no video [DESENVOLVENDO BOT...](https://youtu.be/zKOf1NGGStE) da Rafaella Ballerini.
* [x] sistema de gerenciamento de interações funcionando para comandos slash, Menus, Botões e Modais.
* [ ] 
---
## Implementações futuras

* Novos comandos
* tornar publico
* Integração com Banco de dados
* CRUD de comandos para comandos customizados
* Criação de site para administração dos comandos
* implementar sistema de player de musicas
* implementar minigames

---
## Arquitetura de Interações

O bot utiliza um sistema de delegação automática. Para criar novos menus ou botões:
1. O `customId` deve seguir o padrão: `nomeDoComando-qualquerCoisa`.
2. O arquivo do comando deve exportar uma função `async response(interaction)`.

---

## Como rodar o projeto localmente

Se você deseja explorar o código ou rodar este projeto na sua máquina:


1. Clone o repositório:
   ```bash
   git clone [https://github.com/andrewpir/Bot-Discord-Piruleta.git](https://github.com/andrewpir/Bot-Discord-Piruleta.git)

2. Entre na pasta do projeto:

    ```bash
    cd Bot-Discord-Piruleta

3. Instale as dependências:

    ```bash
    npm install

**Configuração**
Crie um arquivo chamado .env na raiz do projeto e adicione as seguintes variáveis:

4. Snippet de código
    ```bash
    TOKEN=SEU_TOKEN_AQUI
    CLIENT_ID=ID_DO_SEU_BOT
    GUILD_ID=ID_DO_SEU_SERVIDOR

5. Registre os comandos através do deploy-commands.js
    ```bash
    node deploy-commands.js

### Como rodar ###
6. Para iniciar o bot, execute o comando:

    ```bash
    node index.js



**Desenvolvido por Andrew Pires de Almeida**

---
