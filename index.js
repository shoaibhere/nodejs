// index.js
import { Client, GatewayIntentBits } from "discord.js";
import fetch from "node-fetch";

// create client with message intent
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

// when bot is ready
client.once("ready", () => {
  console.log(`✅ Logged in as ${client.user.tag}`);
});

// listen for messages
client.on("messageCreate", async (message) => {
  if (message.author.bot) return; // ignore bot messages

  // Example: only forward messages starting with "!expense"
  if (message.content.startsWith("!expense")) {
    console.log(`Forwarding: ${message.content}`);

    await fetch("https://n8n.adnantariq.pk/webhook/expense", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        content: message.content,
        user: message.author.username,
      }),
    });
  }
});

// login with token (from Replit secret, not in code)
client.login(
  "MTQyMjk4OTQxMDA3MjUyNjk2OQ.G67Xm3.X9q3xli0Sswb32zHhnS7S2EBK68Aj_F1tIlv6o",
);

import express from "express";

const app = express();
app.get("/", (req, res) => res.send("Bot is running!"));
app.listen(3000, () => console.log("🌐 Keepalive server on 3000"));
