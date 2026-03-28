const { Client, GatewayIntentBits } = require("discord.js");

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

const TOKEN = process.env.TOKEN;

const ROL_AUTORIZADO = "1487328217386713098";
const ROL_NOTI = "1487274601921642566";

client.on("ready", () => {
    console.log(`Bot listo como ${client.user.tag}`);
});

client.on("messageCreate", (message) => {
    if (message.author.bot) return;

    // Solo si el mensaje es EXACTO
    if (message.content.toLowerCase() === "pls noti") {

        // Verificar si tiene el rol autorizado
        const tienePermiso = message.member.roles.cache.has(ROL_AUTORIZADO);

        // ❌ Si NO tiene permiso → NO hacer nada
        if (!tienePermiso) return;

        // ✅ Mensaje del bot mencionando usuario + rol
        message.channel.send({
            content: `Hey! ${message.author} ha subido un nuevo video! <:steamHappy:1487330729300856913>\n<@&${ROL_NOTI}>`
        });
    }
});

client.login(TOKEN);