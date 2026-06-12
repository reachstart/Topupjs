const { Telegraf, Markup } = require('telegraf');
const http = require('http');

// CONFIGURATION
const BOT_TOKEN = '8393075582:AAFC-h9mx14lnf4V1RVMEzkQ2QTjW1XMGxw';
const ADMIN_ID = 7248302842;
const QR_URL = 'https://i.postimg.cc/05SSrNDB/photo-2026-01-23-19-42-26.jpg';

const bot = new Telegraf(BOT_TOKEN);

// Simple Web Server to keep hosting alive
http.createServer((req, res) => {
    res.write('Bot is running!');
    res.end();
}).listen(process.env.PORT || 3000);

let users = {};

const PRICES = {
    MLBB: "11 💎 = $0.25\n22 💎 = $0.45\n56 💎 = $0.95\n86 💎 = $1.29\n112 💎 = $1.85\n172 💎 = $2.45\n257 💎 = $3.55\n343 💎 = $4.65\n429 💎 = $5.69\n514 💎 = $6.69\n600 💎 = $7.89\n706 💎 = $9.05\n792 💎 = $10.10\n878 💎 = $11.10\n963 💎 = $12.10\n1049 💎 = $13.30\n1135 💎 = $14.49\n1220 💎 = $15.55\n1412 💎 = $17.95\nWeekly Pass = $1.55\nTwilight Pass = $7.50",
    FF: "25 💎 = $0.27\n100 💎 = $0.95\n310 💎 = $2.40\n520 💎 = $4.30\n1060 💎 = $8.35\n2180 💎 = $16.65\nWeekly = $1.50\nMonthly = $7.03"
};

const mainKeyboard = Markup.keyboard([
    ['👤 គណនី (Account)', '🎮 ហ្គេម (Games)'],
    ['💰 ដាក់លុយ (Deposit)']
]).resize();

const backKeyboard = Markup.keyboard([['🔙 ត្រឡប់ក្រោយ (Back)']]).resize();

bot.start((ctx) => {
    const uid = ctx.from.id;
    if (!users[uid]) users[uid] = { balance: 0.00 };
    ctx.replyWithHTML(`✦ <b>សួស្តី ${ctx.from.first_name}</b> ✦\nសេវាកម្មគុណភាពល្អ\n• សុវត្ថិភាពខ្ពស់\n• តម្លៃសមរម្យ\nᴀᴅᴍɪɴ: @ReachSecurity`, mainKeyboard);
});

bot.hears('👤 គណនី (Account)', (ctx) => {
    const balance = users[ctx.from.id]?.balance || 0;
    ctx.replyWithHTML(`📋 <b>ព័ត៌មានគណនី</b>\n\n👤 ឈ្មោះ: ${ctx.from.first_name}\n🆔 ID: <code>${ctx.from.id}</code>\n💰 សមតុល្យ: <pre>$${balance.toFixed(2)}</pre>`);
});

bot.hears('🎮 ហ្គេម (Games)', (ctx) => {
    ctx.replyWithHTML('✨ <b>សូមជ្រើសរើសហ្គេម:</b>', Markup.keyboard([['MLBB', 'Free Fire'], ['🔙 ត្រឡប់ក្រោយ (Back)']]).resize());
});

bot.hears('MLBB', (ctx) => ctx.replyWithHTML(`<b>» Mobile Legend List:</b>\n<pre>${PRICES.MLBB}</pre>\n\n📝 វាយ: <code>[ID] [Server] [Item]</code>`, backKeyboard));
bot.hears('Free Fire', (ctx) => ctx.replyWithHTML(`<b>» Free Fire List:</b>\n<pre>${PRICES.FF}</pre>\n\n📝 វាយ: <code>[ID] [Item]</code>`, backKeyboard));

bot.hears('💰 ដាក់លុយ (Deposit)', (ctx) => {
    ctx.replyWithHTML(`💵 <b>ជ្រើសរើសចំនួន:</b>`, Markup.keyboard([['$1', '$2', '$5'], ['🔙 ត្រឡប់ក្រោយ (Back)']]).resize());
});

bot.hears(/^\$\d+/, (ctx) => {
    ctx.replyWithPhoto(QR_URL, {
        caption: `💳 <b>បង់ប្រាក់ ${ctx.message.text}</b>\nស្កេន QR ហើយផ្ញើ Screenshot មកកាន់ Bot នេះ។\n<i>QR នេះផុតកំណត់ក្នុងរយៈពេល 3 នាទី</i>`,
        parse_mode: 'HTML'
    });
});

bot.on('photo', async (ctx) => {
    await ctx.reply("⏳ <b>កំពុងបញ្ជូនទៅកាន់ Admin...</b>", { parse_mode: 'HTML' });
    bot.telegram.sendPhoto(ADMIN_ID, ctx.message.photo[ctx.message.photo.length - 1].file_id, {
        caption: `🔔 <b>Payment From ${ctx.from.id}</b>`,
        parse_mode: 'HTML',
        ...Markup.inlineKeyboard([
            [Markup.button.callback('✅ Accept', `approve_${ctx.from.id}`), Markup.button.callback('❌ Decline', `decline_${ctx.from.id}`)]
        ])
    });
});

bot.action(/approve_(\d+)/, (ctx) => {
    const uid = ctx.match[1];
    if (users[uid]) users[uid].balance += 1.00;
    bot.telegram.sendMessage(uid, "✅ Payment Accepted!");
    ctx.editMessageCaption("Status: Approved ✅");
});

bot.hears('🔙 ត្រឡប់ក្រោយ (Back)', (ctx) => ctx.reply('ត្រឡប់ក្រោយ...', mainKeyboard));

bot.launch().then(() => console.log("Bot running..."));
