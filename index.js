const { Client, GatewayIntentBits } = require("discord.js");

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
    ]
});

// Variables de entorno
const TOKEN = process.env.TOKEN;

const ROL_AUTORIZADO = "1487328217386713098";  // Rol que puede usar el comando
const ROL_NOTI = "1487274601921642566";        // Rol que recibe la notificación

// Evento Ready (mejor con .once)
client.once("ready", () => {
    console.log(`✅ Bot iniciado correctamente como ${client.user.tag}`);
    console.log(`🔗 Servidores: ${client.guilds.cache.size}`);
});

// Comando principal
client.on("messageCreate", (message) => {
    if (message.author.bot) return;

    // Solo responde si el mensaje es exactamente "pls noti" (ignorando mayúsculas)
    if (message.content.toLowerCase() === "pls noti") {

        // Verificar si el miembro tiene el rol autorizado
        const tienePermiso = message.member?.roles.cache.has(ROL_AUTORIZADO);

        if (!tienePermiso) {
            console.log(`⛔ Usuario ${message.author.tag} intentó usar el comando sin permiso.`);
            return;
        }

        // Enviar la notificación
        message.channel.send({
            content: `Hey! ${message.author} ha subido un nuevo video! <:steamHappy:1487330729300856913>\n<@&${ROL_NOTI}>`
        }).catch(err => {
            console.error("❌ Error al enviar mensaje:", err);
        });

        console.log(`✅ Notificación enviada por ${message.author.tag}`);
    }
});

// Login con manejo de errores (Importante para Railway)
client.login(TOKEN)
    .then(() => console.log("🔑 Token aceptado, iniciando sesión..."))
    .catch(err => {
        console.error("❌ Error al iniciar sesión con el token:");
        console.error(err);
    });