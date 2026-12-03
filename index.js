require("dotenv").config();
const { Client, GatewayIntentBits } = require("discord.js");

const combinaciones = [
  {
    grupos: [["joiplay", "android"], ["cierra","crashea","fix","crash","puede","sale","falla","error"]],
    respuesta: "Joiplay es incompatible, usa Kirin",
  },
  {
    grupos: [["regalo","regalos"], ["codigo","código","codigos","códigos"]],
    respuesta: "¡Usa ``C4NDY`` y obten 10 Caramelo Raros!",
  },
  {
    grupos: [["gift","gifts"], ["code","codes"]],
    respuesta: "Use ``C4NDY`` and get 10 Rare Candies!",
  },
  {
    grupos: [["donde","dónde"], ["esta","está","encuentro","consigo"]],
    respuesta: "Para guias de pokémon y objetos visita: https://pokemonperseida.blogspot.com/p/gs-vitro-documentacion.html",
  },
  {
    grupos: [["how"], ["update"]],
    respuesta: "On PC and newer Kirin versions just redownload the game and play! Saved are stored on other places.",
  },
  {
    grupos: [["como","cómo"], ["actualizo","actualizar"]],
    respuesta: "En PC y en las versiones más recientes de Kirin, ¡solo tienes que volver a descargar el juego! Las partidas guardadas se almacenan en otra ubicacion.",
  },
  {
    grupos: [["evolve","evolution","evoluciona"], ["where","how","donde","como","dónde","cómo"]],
    respuesta: "For Pokémon guides and items, visit: https://pokemonperseida.blogspot.com/p/gs-vitro-documentacion.html",
  },
  {
    grupos: [["caramelo","caramelos"], ["hay","taza","npc"]],
    respuesta: "Nyo hay caramelos, nyo hacen falta.",
  },
  {
    grupos: [["debug"], ["if","there"]],
    respuesta: "Debug mode is unsupported on released games. You're welcome to use it on your own, but we won't be offering support for it here.",
  },
  {
    grupos: [["palabra clave 1"], ["palabra clave 2"]],
    respuesta: "respuesta 3",
  },
];

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

const normalizar = (t) =>
  t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

const contienePalabra = (textoNormalizado, palabra) => {
  const p = normalizar(palabra).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(^|[^a-z0-9ñ])${p}($|[^a-z0-9ñ])`).test(textoNormalizado);
};

client.once("ready", () => {
  console.log(`Listo! Conectado como ${client.user.tag}`);
});

client.on("messageCreate", async (message) => {
  if (message.author.bot) return;
  if (!message.guild) return;

  const texto = normalizar(message.content);

  const match = combinaciones.find((c) =>
    c.grupos.every((grupo) => grupo.some((p) => contienePalabra(texto, p)))
  );

  if (match) {
    try {
      await message.reply(match.respuesta);
    } catch (err) {
      console.error("Error al responder:", err);
    }
  }
});

const http = require("http");
const PORT = process.env.PORT || 3000;

http.createServer((req, res) => {
  res.writeHead(200);
  res.end("Bot activo");
}).listen(PORT, () => console.log(`🌐 Servidor HTTP en puerto ${PORT}`));

if (!process.env.TOKEN) {
  console.error("❌ Falta TOKEN en el archivo .env");
  process.exit(1);
}
client.login(process.env.TOKEN);
