import { REST, Routes } from "discord.js";
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
//dotenv

dotenv.config();
const { TOKEN, CLIENT_ID, GUILD_ID } = process.env;

//import de commands
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename)

const commandsPath = path.join(__dirname, "./src/commands");
const commandsFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));
console.log(commandsFiles)

const commands = [];

for (const file of commandsFiles) {
    const filePath = `file://${path.join(commandsPath, file)}`;
    
    const { default: command } = await import(filePath);
    
    if ('data' in command && 'execute' in command) {
        commands.push(command.data.toJSON());
    } else {
        console.log(`[AVISO] O comando em ${file} está faltando "data" ou "execute".`);
    }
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

