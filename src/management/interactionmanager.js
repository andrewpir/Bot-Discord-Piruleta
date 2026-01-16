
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
    if (interaction.isStringSelectMenu() || interaction.isButton()) {
        const commandName = interaction.customId.split('-')[0];
        const command = commands.get(commandName);
        if (command && 'response' in command) {
            await command.response(interaction);
        }
            return;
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











