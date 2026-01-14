import { Commandmanager } from './src/management/interactionmanager.js'

import { Client, Events, GatewayIntentBits } from 'discord.js';

import dotenv from 'dotenv';

//dotenv

dotenv.config();
const { TOKEN } = process.env;

const client = new Client({ intents: [GatewayIntentBits.Guilds] });

//login do bot
client.once(Events.ClientReady, (readyClient) => {
    console.log(`Ready! Logged in as ${readyClient.user.tag}`);
});

client.login(TOKEN);

client.on(Events.InteractionCreate, async interaction => { 
    Commandmanager(interaction);
    //console.log(interaction)
    
})



