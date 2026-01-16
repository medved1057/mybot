const { Telegraf, session } = require('telegraf');
const fs=require('fs');
const path=require('path');
const env=require('dotenv').config();
const token=process.env.BOT_TOKEN

function randWord(max){

  return Math.floor(Math.random()*max);

}

const bot = new Telegraf(token);
bot.use(session());

const filepath=path.resolve("./phrases.txt")
console.log(filepath);

const data=fs.readFileSync(filepath,'utf-8');

const phrases=data.split('\n');
const cooldown=24*60*60*1000;



bot.start((ctx) => {
  ctx.reply('буду писать _мудрость_ каждый день, используй /phrase для пословицы',{parse_mode:'MarkdownV2'});
});

bot.telegram.setMyCommands([

{command:'phrase', description:'сказать пословицу'},
{command:'help', description:'помощь'}
  
])

bot.command('help', Telegraf.reply('говорю _мудрость_ каждый день, используй /phrase для ежедневной пословицы', {
    parse_mode: 'MarkdownV2'
  }))

bot.command('phrase',(ctx)=>{

  ctx.session ??={phrase:'place'}
  now=Date.now();
  ctx.session ??={lastuse:{}}
  userId=ctx.from.id;

  
  

  if(ctx.session.lastuse==null || now-ctx.session.lastuse>cooldown){
  ctx.session.phrase=phrases[randWord(phrases.length)]
  ctx.reply(`<i>${ctx.session.phrase}</i>`,{parse_mode:'HTML'})
  ctx.session.lastuse=now;
  }
  else{
    ctx.reply(`сегодня уже была сказана пословица. жди до завтра. осталось: ${Math.floor((ctx.session.lastuse+cooldown-now)/(60*60*1000))} часа(-ов) ${Math.floor((ctx.session.lastuse+cooldown-now)/(60*1000)%60)} минут`)
  
  }

  
  });





bot.launch();

console.log('Bot is running...');


process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));
