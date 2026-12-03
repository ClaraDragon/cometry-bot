require("dotenv").config();
const { Client, GatewayIntentBits } = require("discord.js");

// palabras clave
// Cada combinación tiene "grupos": un array de grupos de sinónimos.
// El bot responde si aparece AL MENOS UNA palabra de CADA grupo.
const combinaciones = [
  {
  grupos: [["joiplay", "android"], ["cierra", "crashea", "fix", "crash", "puede", "sale", "falla", "error"]],
    respuesta:
      "Joiplay es incompatible, usa Kirin",
  },
  {
    grupos: [["regalo", "regalos"], ["codigo", "código", "codigos", "códigos"],],
    respuesta: "¡Usa ``C4NDY`` y obten 10 Caramelo Raros!",
  },
  {
    grupos: [["gift", "gifts"], ["code", "codes"],],
    respuesta:  "Use ``C4NDY`` and get 10 Rare Candies!",
  },
  {
  grupos: [["joiplay", "android"], ["cierra", "crashea", "fix", "crash", "puede", "sale", "falla"]],
    respuesta:
      "Joiplay es incompatible, usa Kirin",
  },
  {
    grupos: [["donde", "dónde"], ["esta", "está", "encuentro", "consigo"]],
    respuesta:
      "Para guias de pokémon y objetos visita: https://pokemonperseida.blogspot.com/p/gs-vitro-documentacion.html ",
  },
  {
    grupos: [["how"], ["update"]],
    respuesta:
      "On PC and newer Kirin versions just redownload the game and play! Saved are stored on other places.",
  },
  {
    grupos: [["como", "cómo"], ["actualizo", "actualizar"]],
    respuesta:
      "En PC y en las versiones más recientes de Kirin, ¡solo tienes que volver a descargar el juego! Las partidas guardadas se almacenan en otra ubicacion.",
  },
  {
    grupos: [["know", "where", "evolve", "how"], ["where", "how", "get", "find", "located"]],
    respuesta:
      "For Pokémon guides and items, visit: https://pokemonperseida.blogspot.com/p/gs-vitro-documentacion.html ",
  },
  {
    grupos: [["know",], ["where"]],
    respuesta:
      "For Pokémon guides and items, visit: https://pokemonperseida.blogspot.com/p/gs-vitro-documentacion.html ",
  },
  {
  grupos: [["caramelo", "caramelos"], ["hay", "taza", "npc"]],
    respuesta:
      "Nyo hay caramelos, nyo hacen falta.",
  },
  grupos: [["debug"], ["if", "there"]],
    respuesta:
      "Debug mode is unsupported on released games. You're welcome to use it on your own, but we wont't be offering support for it here.",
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
    GatewayIntentBits.MessageContent, // Este tiene que ir activo en el Developer Portal
  ],
});

// Pasa por alto tildes y mayúsculas.
const normalizar = (t) =>
  t
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

// Buscar palabras completas sin confundir con palabras o frases a medias.
const contienePalabra = (texto, palabra) => {
  const p = normalizar(palabra).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(^|[^a-z0-9ñ])${p}($|[^a-z0-9ñ])`, "i").test(texto);
};

client.once("clientReady", () => {
  console.log(`Listo! Conectado como ${client.user.tag}`);
});

client.on("messageCreate", async (message) => {
  if (message.author.bot) return; // ignora mensajes de bots
  if (!message.guild) return; // ignora mensajes por DM

  const texto = normalizar(message.content);

  // Coincide si en CADA grupo aparece al menos UNA de sus palabras.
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

// Establecimiento de una conexión a HTTP para servicio web óptimo.
const http = require("http");
const PORT = process.env.PORT || 3000;

http
  .createServer((req, res) => {
    res.writeHead(200);
    res.end("Bot activo");
  })
  .listen(PORT, () => console.log(`🌐 Servidor HTTP en puerto ${PORT}`));

client.login(process.env.TOKEN);
