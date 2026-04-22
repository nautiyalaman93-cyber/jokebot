const TelegramBot=require("node-telegram-bot-api");
const axios=require("axios");
const Dotenv=require("dotenv");
Dotenv.config(); // Load environment variables from .env file4
// console.log("Telegram Bot Token:", process.env.TELEGRAM_TOKEN_KEY); // Debugging line to check if the token is loaded

const bot = new TelegramBot(process.env.TELEGRAM_TOKEN_KEY, { polling: true });

// bot.on("message",(option)=>{
//     console.log("Messsage Received",option);
//     bot.sendMessage(option.chat.id,"Hello, I am your Telegram bot! I am here to help you. Please type /help to know more about me.");


// });

bot.onText(/\/joke/,async(option)=>{
    const joke =await axios.get("https://official-joke-api.appspot.com/random_joke");
    const setup =joke.data.setup;
    const punchline =joke.data.punchline;
    bot.sendMessage(option.chat.id,`${setup}\n\n${punchline}`);

})




