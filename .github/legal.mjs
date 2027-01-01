// بيبني صفحات الشروط والإرجاع والأسعار والخصوصية كصفحات ثابتة (شركة الدفع بتراجعها، ولازم تنقرا بدون ما اللعبة تفتح).
// التشغيل: node .github/legal.mjs   بعد أي تعديل هون أو على ui/js/packs.js أو على نصوص الخصوصية (PRV PRVG PRVD) بـindex.html
import {readFileSync,writeFileSync} from 'node:fs';
const src=readFileSync('index.html','utf8'),a=src.indexOf('const PRV=['),b=src.indexOf('function privacyScreen');if(a<0||b<a)throw new Error('نصوص الخصوصية مش موجودة');
const {PRV,PRVG,PRVD}=new Function(src.slice(a,b)+';return {PRV,PRVG,PRVD}')(),pd=src.slice(b,b+3000).match(/آخر تحديث: ([^']+)','Last updated: ([^']+)'/);
const {PACKS}=await import('data:text/javascript,'+encodeURIComponent(readFileSync('ui/js/packs.js','utf8')));
const UPD=['1 يناير 2027','1 January 2027'],E=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;'),W=s=>E(s).replace(/play-ggs\.com/g,'<bdi class="nw" dir="ltr">play-ggs.com</bdi>'),n=x=>x.toLocaleString('en');
const HELP=['راسلنا من «الشكاوى والدعم» داخل حسابك على play-ggs.com.','Write to us from “Support” in your account on play-ggs.com.'];
const PG={
terms:{t:['شروط الاستخدام','Terms of use'],i:['باستخدامك موقع GGS (Gathering Games) على play-ggs.com فأنت توافق على هذه الشروط.','By using GGS (Gathering Games) at play-ggs.com, you agree to these terms.'],s:[
 [['ما هو الموقع؟','What is this site?'],['موقع ألعاب جماعية تلعبها من المتصفح مع أصدقائك: أسئلة، ومافيا، وغرف هروب، وألعاب أخرى. اللعب الأساسي مجاني.','A website of party games you play in the browser with friends: quizzes, Mafia, escape rooms and more. The core games are free to play.']],
 [['حسابك','Your account'],['حافظ على بيانات دخولك، فأنت مسؤول عما يحدث من حسابك. الحساب لشخص واحد، ولا يُباع ولا يُنقل إلى غيرك.','Keep your sign-in details safe: you’re responsible for what happens on your account. An account is for one person and can’t be sold or transferred.']],
 [['السلوك داخل الألعاب','How to behave'],['ممنوع الإساءة والتهديد والغش واستغلال الأخطاء. يمكننا إيقاف الحساب المخالف مؤقتاً أو نهائياً.','No abuse, threats, cheating or exploiting bugs. We may suspend or ban accounts that break this rule.']],
 [['العملات والأغراض الرقمية','Coins and digital items'],['العملات تُستخدم داخل ألعابنا فقط. ليس لها قيمة نقدية، ولا تُستبدل بمال، ولا تُباع بين اللاعبين. يمكن إهداء كمية محدودة منها لصديق من داخل الموقع فقط، مجاناً. وعند شرائها أو شراء غرض بها تحصل على حق استخدامه داخل الموقع، لا على ملكيته.','Coins only work inside our games. They have no cash value, can’t be exchanged for money and can’t be sold between players. You can gift a limited amount to a friend, free, from inside the site only. Buying coins, or an item with coins, gives you the right to use it on this site, not ownership of it.']],
 [['الشراء والدفع','Purchases and payment'],['عندما يكون الشراء متاحاً، تتم الطلبات عبر شركة Paddle.com، وهي البائع الرسمي لكل طلباتنا، وتتولى أسئلة الدفع والإرجاع. تصل العملات إلى حسابك بعد تأكيد الدفع، وعادة خلال لحظات.','When purchases are available, orders are processed by our online reseller Paddle.com. Paddle.com is the Merchant of Record for all our orders and handles payment questions and returns. Coins reach your account once the payment is confirmed, usually within moments.']],
 [['من هم دون 18 سنة','If you’re under 18'],['تحتاج إلى إذن ولي أمرك قبل أي عملية شراء.','You need a parent’s or guardian’s permission before buying anything.']],
 [['الإرجاع','Refunds'],['التفاصيل في صفحة سياسة الإرجاع.','See the refund policy page.']],
 [['توفر الموقع','Availability'],['نعمل على إبقاء الموقع متاحاً، لكنه قد يتوقف للصيانة أو لعطل. وقد نضيف ألعاباً أو نغيّرها أو نوقف بعضها.','We work to keep the site running, but it may stop for maintenance or faults. We may add, change or retire games.']],
 [['حذف الحساب','Deleting your account'],['تحذف حسابك متى شئت من صفحة «حسابي». تُحذف معه عملاتك وأغراضك نهائياً.','You can delete your account at any time from your account page. Your coins and items are removed with it for good.']],
 [['تغيير الشروط','Changes to these terms'],['إذا غيّرنا الشروط نحدّث التاريخ في هذه الصفحة.','If we change these terms, we’ll update the date on this page.']],
 [['التواصل','Contact'],HELP]]},
refund:{t:['سياسة الإرجاع','Refund policy'],i:['نريدك أن تشتري وأنت مرتاح. هذه حقوقك عند شراء العملات.','We want you to buy with confidence. This is how refunds work for coins.'],s:[
 [['خلال 14 يوماً','Within 14 days'],['تستعيد المبلغ كاملاً خلال 14 يوماً من الشراء إذا لم تُصرف العملات التي اشتريتها.','You get a full refund within 14 days of buying if the coins you bought haven’t been spent.']],
 [['إذا لم تصل العملات','If your coins didn’t arrive'],['إذا دفعت ولم تصل العملات بسبب خطأ منا، ننزلها لك أو نعيد المبلغ كاملاً، بلا شرط المدة.','If you paid and the coins didn’t arrive because of a fault on our side, we’ll add them or refund you in full, whatever the date.']],
 [['دفعة مكررة أو بالخطأ','Double or mistaken payments'],['الدفعة المكررة تُعاد كاملة. وإذا اشترى طفل دون إذن، راسلنا سريعاً لنساعدك.','Double payments are refunded in full. If a child bought without permission, write to us quickly and we’ll help.']],
 [['العملات بعد الإرجاع','Your coins after a refund'],['تُخصم من رصيدك العملات التي أُعيد ثمنها، وتتوقف ميزات الباقة عند إعادة ثمنها كاملاً.','The refunded coins are taken off your balance, and a fully refunded pack stops unlocking extras.']],
 [['كيف أطلب الإرجاع؟','How do I ask for a refund?'],['من الرابط في إيصال الشراء الذي وصلك على بريدك من Paddle، أو من «الشكاوى والدعم» داخل حسابك. اكتب رقم العملية.','Use the link in the receipt Paddle emailed you, or write to us from “Support” in your account. Include your order number.']],
 [['متى يصل المبلغ؟','When does the money arrive?'],['يعود المبلغ إلى وسيلة الدفع نفسها، والمدة حسب البنك.','It goes back to the same payment method. Timing depends on your bank.']],
 [['حقوقك القانونية','Your legal rights'],['هذه السياسة لا تنقص من أي حق يمنحه لك قانون بلدك.','This policy doesn’t limit any right your local law gives you.']]]},
pricing:{t:['الأسعار','Pricing'],i:['اللعب الأساسي مجاني. العملات اختيارية، وتشتري بها شخصيات وبطاقات وأشكالاً داخل ألعابنا.','The core games are free. Coins are optional and buy characters, cards and looks inside our games.'],p:1,s:[
 [['على ماذا أحصل؟','What do I get?'],['عملات تُضاف إلى رصيدك في حسابك على play-ggs.com مرة واحدة. لا يوجد اشتراك ولا دفعات متكررة.','Coins added to your balance on play-ggs.com, one time. There’s no subscription and no recurring charge.']],
 [['هل تفتح الباقة ميزات إضافية؟','Do packs unlock extras?'],['قد تفتح الباقة مع العملات ألعاباً بكل الميزات لعدد أو لمدة محددة. ما تفتحه كل باقة مكتوب عليها في صفحة العملات قبل أن تدفع.','Along with coins, a pack may unlock games with every feature, for a set number of games or a set time. What each pack unlocks is written on it on the coins page before you pay.']],
 [['الضريبة','Tax'],['الأسعار بالدولار الأمريكي. السعر النهائي مع الضريبة، إن وُجدت في بلدك، يظهر في نافذة الدفع قبل أن تدفع.','Prices are in US dollars. The final price, with any tax in your country, shows in the payment window before you pay.']],
 [['هل أستطيع كسب العملات مجاناً؟','Can I earn coins for free?'],['نعم، من الفوز في الألعاب وعجلة الحظ اليومية والأوسمة.','Yes: by winning games, spinning the daily wheel and collecting badges.']]]},
privacy:{t:['سياسة الخصوصية','Privacy policy'],i:['مكتوبة بكلام واضح: ماذا نطلب، وماذا نحفظ، وما الذي لا نفعله.','In plain words: what we ask for, what we keep, and what we don’t do.'],d:pd&&[pd[1],pd[2]],s:[...PRV,PRVG].map(x=>[x[1],x[2]]).concat(PRVD,[[['التواصل','Contact'],HELP]])}};
if(!PG.privacy.d)throw new Error('تاريخ الخصوصية مش موجود');
const LN=[['terms',['الشروط','Terms']],['refund',['الإرجاع','Refunds']],['pricing',['الأسعار','Pricing']],['privacy',['الخصوصية','Privacy']]];
const part=(k,p,l)=>`<article id="${l?'en':'ar'}" lang="${l?'en':'ar'}" dir="${l?'ltr':'rtl'}"><h1>${E(p.t[l])}</h1><p class="in">${W(p.i[l])}</p>${p.p?`<table><thead><tr><th>${l?'Coins':'العملات'}</th><th>${l?'Price':'السعر'}</th></tr></thead><tbody>${PACKS.map(x=>`<tr><td>${n(x.c)}</td><td><bdi dir="ltr">$${x.p.toFixed(2)}</bdi></td></tr>`).join('')}</tbody></table>`:''}${p.s.map(x=>`<h2>${E(x[0][l])}</h2><p>${W(x[1][l])}</p>`).join('')}<p class="dt">${l?'Last updated: ':'آخر تحديث: '}${(p.d||UPD)[l]}</p></article>`;
for(const [k,p] of Object.entries(PG))writeFileSync(k+'.html',`<!DOCTYPE html>
<!-- مبنية من .github/legal.mjs، ما بتتعدّل باليد -->
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${E(p.t[0])} | GGS</title>
<meta name="description" content="${E(p.i[0]).replace(/"/g,'&quot;')}">
<meta name="theme-color" content="#111113">
<link rel="canonical" href="https://play-ggs.com/${k}">
<link rel="icon" href="ui/app/favicon.png" type="image/png">
<style>
:root{color-scheme:dark}*{box-sizing:border-box}body{margin:0;background:#111113;color:#f6f4f1;font:400 17px/1.8 "Alexandria",system-ui,"Segoe UI",Tahoma,sans-serif}
header,main{max-width:760px;margin:0 auto;padding:0 20px}header{display:flex;flex-wrap:wrap;align-items:center;gap:4px 20px;padding-block:18px;border-bottom:1px solid #2b2a2e}
a{color:#f6f4f1;text-underline-offset:4px}header a{display:inline-flex;align-items:center;min-height:44px;color:#c9c5c2;text-decoration:none}header .g{color:#fff;font-weight:800;font-size:22px;margin-inline-end:auto}header a[aria-current]{color:#ff6250;font-weight:700}
article{padding:26px 0 36px}article+article{border-top:1px solid #2b2a2e}h1{font-size:30px;line-height:1.35;margin:0 0 8px}h2{font-size:19px;margin:26px 0 4px}p{margin:0;color:#d5d1ce}.in{font-size:18px}.nw{white-space:nowrap}.dt{margin-top:28px;font-size:14px;color:#aaa7a6}
table{width:100%;border-collapse:collapse;margin:20px 0 4px;font-size:18px}th,td{text-align:start;padding:12px 4px;border-bottom:1px solid #2b2a2e}th{font-size:14px;color:#aaa7a6;font-weight:500}td:last-child{font-weight:700}
</style>
</head>
<body>
<header><a class="g" href="./">GGS</a>${LN.map(x=>`<a href="${x[0]}.html"${x[0]===k?' aria-current="page"':''}>${x[1][0]}</a>`).join('')}<a href="#en" lang="en">English</a></header>
<main>${part(k,p,0)}${part(k,p,1)}</main>
</body>
</html>
`);
console.log('خلص: '+Object.keys(PG).join(', '));
