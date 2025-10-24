// index.js
const { Client, GatewayIntentBits } = require('discord.js');

const TOKEN = process.env.DISCORD_TOKEN;
if (!TOKEN) {
  console.error('❌ ОШИБКА: Переменная окружения DISCORD_TOKEN не задана!');
  process.exit(1);
}

const CHANNEL_ID = process.env.CHANNEL_ID;

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

client.once('ready', async () => {
  console.log(`✅ Бот запущен как ${client.user.tag}`);

  if (CHANNEL_ID) {
    try {
      const channel = await client.channels.fetch(CHANNEL_ID);
      if (!channel || !channel.isTextBased()) {
        console.error('❌ Канал не найден или не является текстовым');
        return;
      }
      await channel.send('🚀 Бот успешно запущен на Render.com!');
      console.log(`📨 Сообщение отправлено в канал: #${channel.name}`);
    } catch (error) {
      console.error('❌ Ошибка при отправке сообщения:', error.message);
    }
  } else {
    console.log('ℹ️ CHANNEL_ID не задан — пропускаю отправку сообщения.');
  }
});

client.on('error', console.error);

client.login(TOKEN).catch(err => {
  console.error('❌ Не удалось войти в Discord:', err.message);
  process.exit(1);
});