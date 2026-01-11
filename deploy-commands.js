const { REST, Routes } = require("discord.js");

//dotenv
const dotenv = require('dotenv');
dotenv.config();
const { TOKEN, CLIENT_ID, GUILD_ID } = process.env;



//import de commands
const fs = require('node:fs')
const path = require('node:path')
const commandsPath = path.join(__dirname, "commands");
const commandsFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));
console.log(commandsFiles)

const commands = [];

for (const file of commandsFiles) {
    const command = require(`./commands/${file}`);
    commands.push(command.data.toJSON());
}

//instancia REST
const rest = new REST({ version: "10" }).setToken(TOKEN);

//Deploy
(async () => {
    try {
        console.log(`Reset de comandos, quantidade: ${commands.length} `)

        //put
        const data = await rest.put(
            Routes.applicationGuildCommands(CLIENT_ID, GUILD_ID),
            {
                body: commands
            }
        )
        console.log("commandos Registrados com sucesso!")
    } catch (error){
        console.error(error)
    }
})()

