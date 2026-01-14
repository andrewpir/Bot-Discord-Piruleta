const { Client, Events, GatewayIntentBits, Collection } = require('discord.js');
//const { token } = require('./config.json');

//dotenv
const dotenv = require('dotenv');
dotenv.config();
const { TOKEN } = process.env;

// Create a new client instance
const client = new Client({ intents: [GatewayIntentBits.Guilds] });
client.commands = new Collection();

//import de commands
const fs = require('node:fs')
const path = require('node:path')
const commandsPath = path.join(__dirname, "commands");
const commandsFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));
//console.log(client.Collection)


for (const file of commandsFiles) {
    const filePath = path.join(commandsPath, file);
    const command = require(filePath)

    if ("data" in command && "execute" in command) {
        client.commands.set(command.data.name, command)
    } else {
        console.log(`esse comando ${filePath} deu pau!`)
    }
}

console.log(client.commands)

//login do bot
client.once(Events.ClientReady, (readyClient) => {
	console.log(`Ready! Logged in as ${readyClient.user.tag}`);
});

client.login(TOKEN);

//listener de interações
client.on(Events.InteractionCreate, async interaction => {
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
        const command = interaction.client.commands.get(interaction.commandName)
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
    
})


