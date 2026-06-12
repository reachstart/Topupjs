const { Telegraf, Markup } = require('telegraf');

const BOT_TOKEN = '8393075582:AAFC-h9mx14lnf4V1RVMEzkQ2QTjW1XMGxw';
const ADMIN_ID = 7248302842;
const QR_URL = 'https://i.postimg.cc/05SSrNDB/photo-2026-01-23-19-42-26.jpg';

const bot = new Telegraf(BOT_TOKEN);

// Database simulation
let users = {};

const PRICES = {
    MLBB: "11 💎 = $0.25\n22 💎 = $0.45\n56 💎 = $0.95\n86 💎 = $1.29\n112 💎 = $1.85\n172 💎 = $2.45\n257 💎 = $3.55\n343 💎 = $4.65\n429 💎 = $5.69\n514 💎 = $6.69\n600 💎 = $7.89\n706 💎 = $9.05\n792 💎 = $10.10\n878 💎 = $11.10\n963 💎 = $12.10\n1049 💎 = $13.30\n1135 💎 = $14.49\n1220 💎 = $15.55\n1412 💎 = $17.95\nWeekly Pass = $1.55\nTwilight Pass = $7.50",
    FF: "25 💎 = $0.27\n100 💎 = $0.95\n310 💎 = $2.40\n520 💎 = $4.30\n1060 💎 = $8.35\n2180 💎 = $16.65\nWeekly = $1.50\nMonthly = $7.03"
};

// --- UI COMPONENTS ---

const mainKeyboard = Markup.keyboard([
    ['👤 គណនី (Account)', '🎮 ហ្គេម (Games)'],
    ['💰 ដាក់លុយ (Deposit)']
]).resize();

const backKeyboard = Markup.keyboard([['🔙 ត្រឡប់ក្រោយ (Back)']]).resize();

// --- COMMANDS ---

bot.start((ctx) => {
    const uid = ctx.from.id;
    if (!users[uid]) users[uid] = { balance: 0.00, username: ctx.from.username || "User" };
    
    ctx.replyWithHTML(
        `✦ <b>សួស្តី ${ctx.from.first_name}</b> ✦\n\n` +
        `💠 <b>សេវាកម្មគុណភាពល្អ</b>\n` +
        `• សុវត្ថិភាពខ្ពស់\n` +
        `• តម្លៃសមរម្យ\n` +
        `• ដាក់បាន 100%\n` +
        `• មិនប៉ះពាល់ដល់ Account Game\n\n` +
        `<b>ᴀᴅᴍɪɴ:</b> @ReachSecurity`, 
        mainKeyboard
    );
});

// Command 1: Account
bot.hears('👤 គណនី (Account)', (ctx) => {
    const user = users[ctx.from.id] || { balance: 0 };
    ctx.replyWithHTML(
        `📋 <b>ព័ត៌មានគណនី</b>\n\n` +
        `👤 <b>ឈ្មោះ:</b> ${ctx.from.first_name}\n` +
        `🆔 <b>ID:</b> <code>${ctx.from.id}</code>\n` +
        `💰 <b>សមតុល្យ:</b> <pre>$${user.balance.toFixed(2)}</pre>`,
        mainKeyboard
    );
});

// Command 2: Games
bot.hears('🎮 ហ្គេម (Games)', (ctx) => {
    ctx.replyWithHTML('✨ <b>សូមជ្រើសរើសហ្គេមដែលអ្នកចង់បញ្ចូល:</b>', 
        Markup.keyboard([['MLBB', 'Free Fire'], ['🔙 ត្រឡប់ក្រោយ (Back)']]).resize()
    );
});

bot.hears('MLBB', (ctx) => {
    ctx.replyWithHTML(
        `<b>» Mobile Legend List:</b>\n<pre>${PRICES.MLBB}</pre>\n\n` +
        `📝 <b>របៀបបញ្ជាទិញ:</b>\n` +
        `វាយបញ្ចូល: <code>[ID] [Server] [Item]</code>\n` +
        `<i>ឧទាហរណ៍: 123456789 12345 weekly</i>`,
        backKeyboard
    );
});

bot.hears('Free Fire', (ctx) => {
    ctx.replyWithHTML(
        `<b>» Free Fire List:</b>\n<pre>${PRICES.FF}</pre>\n\n` +
        `📝 <b>របៀបបញ្ជាទិញ:</b>\n` +
        `វាយបញ្ចូល: <code>[ID] [Item]</code>\n` +
        `<i>ឧទាហរណ៍: 123456789 weekly</i>`,
        backKeyboard
    );
});

// Command 3: Deposit (UI Upgrade)
bot.hears('💰 ដាក់លុយ (Deposit)', (ctx) => {
    ctx.replyWithHTML(
        `💵 <b>សូមជ្រើសរើសចំនួនទឹកប្រាក់:</b>`,
        Markup.keyboard([['$1', '$2', '$5', '$10'], ['🔙 ត្រឡប់ក្រោយ (Back)']]).resize()
    );
});

bot.hears(/^\$\d+/, (ctx) => {
    const amount = ctx.message.text;
    ctx.replyWithPhoto(QR_URL, {
        caption: `💳 <b>ការបង់ប្រាក់ចំនួន ${amount}</b>\n\n` +
                 `1. សូមស្កេន QR ដើម្បីបង់ប្រាក់\n` +
                 `2. QR នេះមានសុពលភាពត្រឹម <b>3 នាទី</b>\n` +
                 `3. បន្ទាប់ពីបង់រួច សូមផ្ញើ <b>Screenshot</b> មកកាន់ Bot\n\n` +
                 `⚠️ <i>ការបង់ប្រាក់នឹងត្រូវបានលុបចោលអូតូក្រោយ 3 នាទី</i>`,
        parse_mode: 'HTML'
    });

    // Auto-cancel Alert
    setTimeout(() => {
        ctx.replyWithHTML(`⏰ <b>ការបង់ប្រាក់ ${amount} ត្រូវបានផុតកំណត់!</b>`);
    }, 180000);
});

// --- ADMIN VERIFICATION SYSTEM ---

bot.on('photo', async (ctx) => {
    const userId = ctx.from.id;
    await ctx.reply("⏳ <b>កំពុងបញ្ជូនទៅកាន់ Admin...</b>", { parse_mode: 'HTML' });
    
    await bot.telegram.sendPhoto(ADMIN_ID, ctx.message.photo[ctx.message.photo.length - 1].file_id, {
        caption: `🔔 <b>ការបង់ប្រាក់ថ្មី</b>\n\n` +
                 `👤 ពី: ${ctx.from.first_name}\n` +
                 `🆔 ID: <code>${userId}</code>`,
        parse_mode: 'HTML',
        ...Markup.inlineKeyboard([
            [Markup.button.callback('✅ យល់ព្រម', `approve_${userId}`), Markup.button.callback('❌ បដិសេធ', `decline_${userId}`)]
        ])
    });
});

bot.action(/approve_(\d+)/, (ctx) => {
    const userId = ctx.match[1];
    if (users[userId]) {
        users[userId].balance += 1.00; // Increment balance
        bot.telegram.sendMessage(userId, "✅ <b>ការបង់ប្រាក់ត្រូវបានយល់ព្រម! សមតុល្យត្រូវបានបន្ថែម។</b>", { parse_mode: 'HTML' });
        ctx.editMessageCaption("ស្ថានភាព: <b>បានយល់ព្រម ✅</b>", { parse_mode: 'HTML' });
    }
});

bot.action(/decline_(\d+)/, (ctx) => {
    const userId = ctx.match[1];
    bot.telegram.sendMessage(userId, "❌ <b>ការបង់ប្រាក់ត្រូវបានបដិសេធ! សូមទាក់ទង Admin។</b>", { parse_mode: 'HTML' });
    ctx.editMessageCaption("ស្ថានភាព: <b>បានបដិសេធ ❌</b>", { parse_mode: 'HTML' });
});

bot.hears('🔙 ត្រឡប់ក្រោយ (Back)', (ctx) => {
    ctx.reply('ត្រឡប់ទៅកាន់មឺនុយដើម...', mainKeyboard);
});

bot.launch();
console.log("Bot UI Started Successfully!");
