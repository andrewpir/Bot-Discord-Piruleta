import { fileURLToPath } from 'url';
import { dirname } from 'path';
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

//import de commands
import fs from 'fs';
import path from 'path';

const commandsPath = path.join(__dirname, "../commands");
const commandsFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));
//console.log(client.Collection)
let commands = new Map();

for (const file of commandsFiles) {
    const filePath = `file://${path.join(commandsPath, file)}`
    const { default: command } = await import(filePath);

    if ("data" in command && "execute" in command) {
        commands.set(command.data.name, command)
    } else {
        console.log(`esse comando ${filePath} deu pau!`)
    }
}


export async function Commandmanager(interaction) {
    //await interaction.reply("testando o bot")
    if (interaction.isStringSelectMenu()){
        const selected = interaction.values[0]
        if (selected == "javascript"){
            await interaction.reply("Documentação do Javascript: https://developer.mozilla.org/en-US/docs/Web/JavaScript")
        } else if (selected == "python"){
            await interaction.reply("Documentação do Python: https://www.python.org")
        } else if (selected == "csharp"){
            await interaction.reply("Documentação do C#: https://learn.microsoft.com/en-us/dotnet/csharp/")
        } else if (selected == "discordjs"){
            await interaction.reply("Documentação do Discord.js: https://discordjs.guide/#before-you-begin")
        }
    }
    if (!interaction.isChatInputCommand()) return
        const command = commands.get(interaction.commandName)
        if (!command) {
            console.error("comando não encontrado")
            return
        }
        try {
            await command.execute(interaction)
        } catch (error) {
            console.error(error)
            await interaction.reply("Houve um erro com esse comando")
        }
}











