import { SlashCommandBuilder, ActionRowBuilder, StringSelectMenuBuilder, Component } from "discord.js";

const row = new ActionRowBuilder()
    .addComponents(
        new StringSelectMenuBuilder()
            .setCustomId("docs-menu")
            .setPlaceholder("Nenhuma linguagem selecionada")
            .addOptions({
                label: "javascript",
                description: "Veja a documentação de Javascript",
                value: "javascript"
            },
                {
                    label: "python",
                    description: "Veja a documentação de Python",
                    value: "python"
                },
                {
                    label: "C#",
                    description: "Veja a documentação de C#",
                    value: "csharp"
                },
                {
                    label: "discord.js",
                    description: "Veja a documentação de Discord.js",
                    value: "discordjs"
                }
        )
    )
    
const doclinks = {
    "javascript": "Documentação do Javascript: https://developer.mozilla.org/en-US/docs/Web/JavaScript",
    "python": "Documentação do Python: https://www.python.org",
    "csharp": "Documentação do C#: https://learn.microsoft.com/en-us/dotnet/csharp/",
    "discordjs": "Documentação do Discord.js: https://discordjs.guide/#before-you-begin"
}



export default {
    data: new SlashCommandBuilder()
        .setName("docs")
        .setDescription("Acesse a documentação da tecnologia que quiser"),

    async execute(interaction) {
        await interaction.reply({ content: "Selecione uma das techs abaixo:", components: [row] })
    },

    async response(interaction) {
        const selected = interaction.values[0];
        const content = doclinks[selected] || "Documentação não encontrada";
        await interaction.reply(content);
    }
}