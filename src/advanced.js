/* 第二階段：新聞聽力與生活情境對話（全部原創內容，新聞為虛構的一般性報導） */
const ADV_NEWS = [
{id:"n01", title:"城市推出夜間公車", lines:`The city will launch a new late-night bus service starting next month.|市政府下個月將推出新的深夜公車服務。
Officials say the routes will connect major hospitals, train stations, and nightlife areas.|官員表示，路線將串連主要醫院、火車站和夜生活區。
Buses will run every twenty minutes between midnight and five a.m.|午夜到清晨五點之間，公車每二十分鐘一班。
Night-shift workers have welcomed the plan, saying it will save them money on taxis.|夜班工作者歡迎這項計畫，表示能幫他們省下計程車費。
The service will be reviewed after six months to see whether it should be expanded.|這項服務將在六個月後檢討，評估是否擴大。`},
{id:"n02", title:"咖啡價格上漲", lines:`Coffee prices have climbed to their highest level in over a decade.|咖啡價格已攀升到十多年來的最高點。
Analysts point to poor harvests in several growing regions caused by unusual weather.|分析師指出，幾個產區因異常天氣導致收成不佳。
Many cafés have already raised the price of a basic latte.|許多咖啡店已經調漲了一般拿鐵的價格。
Some customers say they're switching to brewing coffee at home.|有些顧客表示，他們改在家自己煮咖啡。
Experts expect prices to stay high until supply recovers next year.|專家預期，價格會維持高檔，直到明年供應恢復。`},
{id:"n03", title:"遠距工作新調查", lines:`A new survey suggests most office workers prefer a mix of home and office days.|一項新調查顯示，大多數上班族偏好在家和進辦公室混合的模式。
Only about one in ten respondents said they wanted to return to the office full time.|只有大約十分之一的受訪者表示想全時回辦公室。
Many cited shorter commutes and better focus as the main benefits of working from home.|很多人認為通勤時間縮短、專注力提升，是在家工作的主要好處。
However, younger employees said they missed learning from colleagues in person.|不過，年輕員工表示，他們很想念當面向同事學習的機會。
Companies are now experimenting with flexible schedules to keep staff happy.|企業目前正在嘗試彈性排班，讓員工滿意。`},
{id:"n04", title:"熱浪警報", lines:`Weather officials have issued a heat warning for the coming weekend.|氣象單位已針對即將到來的週末發布高溫警報。
Temperatures are expected to reach thirty-eight degrees Celsius in some areas.|部分地區氣溫預計將達到攝氏三十八度。
Residents are urged to drink plenty of water and avoid outdoor activity at midday.|當局呼籲民眾多喝水，並避免在中午時段從事戶外活動。
Cooling centers will open in libraries and community halls across the city.|全市的圖書館和社區活動中心將開設避暑中心。
Doctors say older adults and young children are especially at risk.|醫生表示，長者和幼童特別容易受到影響。`},
{id:"n05", title:"電動機車補助", lines:`The government has announced new subsidies for people who buy electric scooters.|政府宣布了新的電動機車購買補助。
Buyers can receive up to ten percent off the purchase price.|購車者最多可以獲得購車價一成的補助。
The goal is to reduce air pollution and noise in busy urban areas.|目標是減少繁忙市區的空氣污染和噪音。
Critics argue that the city needs more charging stations before demand grows.|批評者認為，在需求成長之前，城市需要更多充電站。
The program will run for two years, with a review at the end of the first year.|這項計畫將實施兩年，並在第一年結束時進行檢討。`},
{id:"n06", title:"圖書館延長開放", lines:`Public libraries will extend their opening hours during the exam season.|公共圖書館將在考試期間延長開放時間。
Students will be able to study until eleven p.m. on weekdays.|學生平日可以讀書到晚上十一點。
Library staff say study rooms have been fully booked for weeks.|圖書館員工表示，自修室已經連續好幾週都被訂滿了。
Free Wi-Fi and charging points have also been added to several branches.|幾間分館也增設了免費 Wi-Fi 和充電座。
Parents have praised the move as a safe and quiet option for teenagers.|家長稱讚這項措施為青少年提供了安全又安靜的選擇。`},
{id:"n07", title:"科技公司裁員", lines:`A major technology company announced it will cut around five percent of its workforce.|一家大型科技公司宣布將裁減約百分之五的員工。
The company said it needs to focus resources on artificial intelligence.|公司表示需要把資源集中在人工智慧上。
Affected employees will receive three months of pay and help finding new jobs.|受影響的員工將獲得三個月的薪資，以及求職協助。
The announcement caused the company's shares to rise slightly.|這項宣布讓公司股價小幅上漲。
Industry experts say similar cuts may follow at other firms this year.|業界專家表示，今年其他公司可能也會跟進類似的裁員。`},
{id:"n08", title:"新研究：走路的好處", lines:`A new study has found that walking just thirty minutes a day may improve mood.|一項新研究發現，每天只要走路三十分鐘，可能就能改善心情。
Researchers followed more than two thousand adults over three years.|研究人員追蹤了兩千多名成年人長達三年。
Those who walked regularly reported lower stress and better sleep.|經常走路的人回報壓力較低、睡眠品質較好。
The researchers stressed that the findings show a link, not proof of cause.|研究人員強調，這些發現顯示的是關聯，而不是因果的證明。
Still, they say walking is a simple habit that most people can easily start.|不過他們表示，走路是大多數人都能輕鬆開始的簡單習慣。`},
{id:"n09", title:"機場增加自助通關", lines:`The international airport is adding more self-service passport gates.|國際機場正在增設更多自助護照查驗閘門。
Travelers with eligible passports can pass through in under a minute.|持有符合資格護照的旅客，不到一分鐘就能通過。
Airport officials hope the change will shorten long lines during holidays.|機場官員希望這項改變能縮短假期期間的大排長龍。
Staff will still be available to help older passengers and families.|現場仍會有工作人員協助年長旅客和家庭。
The new gates are expected to be fully operational before the summer.|新閘門預計在夏季前全面啟用。`},
{id:"n10", title:"網路詐騙增加", lines:`Police say online shopping scams have increased sharply this year.|警方表示，今年網購詐騙案件大幅增加。
Many victims were tricked by fake websites offering huge discounts.|許多受害者是被提供大幅折扣的假網站騙了。
Officials advise shoppers to check reviews and avoid paying by bank transfer.|官方建議消費者查看評價，並避免使用銀行轉帳付款。
Older adults have been especially targeted through text messages.|年長者尤其常透過簡訊被鎖定為目標。
Anyone who suspects fraud is encouraged to report it immediately.|任何懷疑遇到詐騙的人，都應該立即報案。`},
{id:"n11", title:"在地小農市集", lines:`A weekend farmers' market has become a surprise hit in the downtown area.|市中心的週末小農市集出乎意料地大受歡迎。
More than fifty local growers sell fresh vegetables, fruit, and homemade snacks.|五十多位在地農友在這裡販售新鮮蔬菜、水果和手作點心。
Organizers say the market helps farmers earn more by selling directly to customers.|主辦單位表示，市集讓農民直接賣給顧客，能賺得更多。
Visitors enjoy chatting with the people who actually grow their food.|遊客很喜歡跟真正種植食物的人聊天。
The city is considering opening a second market in another district.|市政府正在考慮在另一個區開第二個市集。`},
{id:"n12", title:"利率維持不變", lines:`The central bank decided to keep interest rates unchanged this month.|央行決定本月維持利率不變。
Officials said inflation is slowing, but not quickly enough to cut rates yet.|官員表示通膨正在放緩，但速度還不足以降息。
The decision was widely expected by economists.|這項決定大致符合經濟學家的預期。
Homeowners with variable-rate loans will see no change in their monthly payments for now.|有浮動利率房貸的屋主，目前每月還款金額不會改變。
The bank will review its policy again in three months.|央行將在三個月後再次檢討政策。`}
].map(n => ({...n, kind:"news", items: n.lines.trim().split("\n").map(l => { const [en, zh] = l.split("|"); return {en: en.trim(), zh: zh.trim()}; })}));

const ADV_DIALOGS = [
{id:"d01", title:"機場報到", lines:`A|Good morning. Where are you flying to today?|早安，您今天要飛往哪裡？
B|I'm flying to Vancouver. Here's my passport.|我要飛溫哥華，這是我的護照。
A|Thank you. Are you checking any bags?|謝謝。您有要托運行李嗎？
B|Just one suitcase. Could I have an aisle seat, please?|只有一個行李箱。可以給我靠走道的位子嗎？
A|Sure. Did you pack your bag yourself?|沒問題。行李是您自己打包的嗎？
B|Yes, I did. Is the flight on time?|是的。班機準時嗎？
A|It is. Boarding starts at nine forty at gate twenty-two.|準時。九點四十分在二十二號登機門開始登機。
B|Great, thanks for your help.|太好了，謝謝您的幫忙。`},
{id:"d02", title:"看醫生", lines:`A|Hello, what brings you in today?|您好，今天怎麼了？
B|I've had a sore throat and a slight fever for three days.|我喉嚨痛，還有一點發燒，已經三天了。
A|Any coughing or trouble breathing?|有咳嗽或呼吸困難嗎？
B|A little coughing at night, but my breathing is fine.|晚上會有一點咳嗽，但呼吸還好。
A|Are you allergic to any medication?|您對任何藥物過敏嗎？
B|Not that I know of.|據我所知沒有。
A|It looks like a viral infection. Rest, drink fluids, and take this twice a day.|看起來是病毒感染。多休息、多喝水，這個藥一天吃兩次。
B|Thank you. When should I come back if it doesn't get better?|謝謝。如果沒有好轉，我什麼時候該回診？`},
{id:"d03", title:"租房看屋", lines:`A|Hi, you must be here to see the apartment.|嗨，您是來看房子的吧。
B|Yes. Is the rent including utilities?|是的。房租有包含水電嗎？
A|Water is included, but electricity and internet are separate.|有包水，但電費和網路要另外付。
B|How long is the lease, and how much is the deposit?|租約多長？押金多少？
A|It's a one-year lease with a two-month deposit.|租約一年，押金是兩個月。
B|Are pets allowed? I have a cat.|可以養寵物嗎？我有一隻貓。
A|Cats are fine, as long as there's no damage.|貓可以，只要不造成損壞就好。
B|Perfect. Could I take a look at the kitchen?|太好了。我可以看一下廚房嗎？`},
{id:"d04", title:"銀行開戶", lines:`A|Good afternoon. How can I help you?|午安，有什麼可以為您服務的？
B|I'd like to open a checking account.|我想開一個支票帳戶。
A|Of course. Do you have a photo ID and proof of address?|當然。您有附照片的身分證件和地址證明嗎？
B|I have my passport and a copy of my rental agreement.|我有護照和一份租約影本。
A|That works. Would you also like a debit card?|這樣可以。您也需要一張簽帳金融卡嗎？
B|Yes, please. Are there any monthly fees?|好的，麻煩了。有每個月的手續費嗎？
A|No fees as long as you keep a minimum balance.|只要維持最低存款餘額，就沒有手續費。
B|Sounds good. Let's go ahead.|聽起來不錯，我們開始辦吧。`},
{id:"d05", title:"餐廳點餐", lines:`A|Hi there, are you ready to order?|您好，準備好點餐了嗎？
B|Almost. I don't eat meat. What would you recommend?|差不多了。我不吃肉，您推薦什麼？
A|Our mushroom risotto is very popular, and the vegetable curry is great too.|我們的蘑菇燉飯很受歡迎，蔬菜咖哩也很棒。
B|I'll try the risotto. Does it contain any chicken stock?|我試試燉飯好了。裡面有用雞高湯嗎？
A|Let me check with the kitchen to be sure.|我跟廚房確認一下。
B|Thank you, I appreciate it.|謝謝，很感謝。
A|Good news, it's made with vegetable stock.|好消息，是用蔬菜高湯做的。
B|Great. And a sparkling water, please.|太好了。再一杯氣泡水，麻煩了。`},
{id:"d06", title:"問路與交通", lines:`A|Excuse me, could you tell me how to get to the museum?|不好意思，請問博物館怎麼走？
B|Sure. Take the subway two stops and get off at Central Station.|好的。搭地鐵兩站，在中央車站下車。
A|Which exit should I use?|我應該走哪個出口？
B|Exit three. The museum is right across the street.|三號出口，博物館就在對街。
A|Is it within walking distance from here?|從這裡走路到得了嗎？
B|It's about twenty-five minutes on foot, so the subway is faster.|走路大約二十五分鐘，所以搭地鐵比較快。
A|Got it. Where can I buy a ticket?|了解。我可以在哪裡買票？
B|There's a machine right inside the station entrance.|車站入口進去就有售票機。`},
{id:"d07", title:"飯店客訴", lines:`A|Front desk, how may I help you?|櫃台您好，有什麼可以為您服務的？
B|Hi, the air conditioning in room 512 isn't working.|您好，512 號房的冷氣壞了。
A|I'm so sorry about that. I'll send someone up right away.|非常抱歉，我馬上派人上去。
B|Thank you. Also, could I get some extra towels?|謝謝。另外，可以多給我幾條毛巾嗎？
A|Of course. Would you prefer to change rooms if it can't be fixed quickly?|當然。如果沒辦法很快修好，您想換房間嗎？
B|Yes, that would be great, as long as it's on a quiet floor.|好，那太好了，只要是在安靜的樓層就好。
A|No problem. I'll call you back within ten minutes.|沒問題，我十分鐘內回電給您。
B|I really appreciate your help.|真的很感謝您的幫忙。`},
{id:"d08", title:"超市結帳", lines:`A|Hi, did you find everything you were looking for?|您好，您要找的東西都有找到嗎？
B|Mostly, but I couldn't find any oat milk.|大部分有，但我找不到燕麥奶。
A|It's in aisle seven, next to the cereal. Would you like me to get one?|在第七排，麥片旁邊。需要我幫您拿一瓶嗎？
B|That's okay, I'll grab it next time. Can I use my own bag?|沒關係，我下次再拿。我可以用自己的袋子嗎？
A|Absolutely. Do you have a membership card?|當然可以。您有會員卡嗎？
B|No, what are the benefits?|沒有，有什麼好處？
A|You get points on every purchase and weekly discounts.|每次消費都能累積點數，每週還有折扣。
B|Maybe next time. I'll pay by card today.|下次再說吧，我今天刷卡。`},
{id:"d09", title:"跟鄰居打招呼", lines:`A|Hi! You must be the new neighbor. I'm Emma from next door.|嗨！你一定是新搬來的鄰居吧，我是隔壁的艾瑪。
B|Nice to meet you, Emma. I just moved in last week.|很高興認識妳，艾瑪。我上週剛搬來。
A|Welcome to the neighborhood! How are you settling in?|歡迎搬來這裡！一切都還習慣嗎？
B|Pretty well, though I'm still unpacking boxes.|還不錯，不過我還在拆箱子。
A|If you need anything, just knock on my door.|如果需要什麼，敲我的門就好。
B|That's very kind. Is there a good coffee shop nearby?|妳人真好。附近有不錯的咖啡店嗎？
A|There's a lovely little café around the corner. I'll show you sometime.|轉角有一間很棒的小咖啡店，改天帶妳去。
B|I'd like that. Thanks for the warm welcome!|好啊！謝謝妳熱情的歡迎！`},
{id:"d10", title:"手機門市", lines:`A|Hi, what can I help you with today?|您好，今天需要什麼服務？
B|I just arrived in the country and need a local SIM card.|我剛到這個國家，需要一張當地的 SIM 卡。
A|Sure. Are you looking for a monthly plan or prepaid?|好的。您要月租方案還是預付卡？
B|Prepaid, please. I'll be here for about three months.|預付卡，麻煩了。我會待大約三個月。
A|This plan has fifty gigabytes of data for thirty days.|這個方案三十天有五十 GB 的流量。
B|That should be enough. Can I make international calls?|應該夠用了。可以打國際電話嗎？
A|You can add an international package for a small extra fee.|您可以加購國際通話方案，只要多付一點費用。
B|Okay, let's add that. Could you help me set it up?|好，那就加購吧。可以幫我設定嗎？`},
{id:"d11", title:"工作面試", lines:`A|Thanks for coming in. Could you tell me a little about yourself?|謝謝你來。可以簡單介紹一下自己嗎？
B|Sure. I've worked in education for several years, mostly teaching adults online.|好的。我在教育領域工作了好幾年，大多是在線上教成人。
A|What made you interested in this position?|是什麼讓你對這個職位感興趣？
B|I'd love to help more people learn practical skills in a structured way.|我很想用有系統的方式，幫助更多人學到實用的技能。
A|How do you handle students who lose motivation?|你怎麼處理失去動力的學生？
B|I break goals into small steps and celebrate progress along the way.|我會把目標拆成小步驟，並在過程中慶祝每一次進步。
A|That's a great approach. Do you have any questions for us?|很好的做法。你有什麼問題想問我們嗎？
B|Yes, what does success look like in the first six months?|有的，前六個月怎樣算是成功？`},
{id:"d12", title:"退貨換貨", lines:`A|Hello, how can I help you?|您好，有什麼需要幫忙的嗎？
B|I bought this jacket last week, but it's too small.|我上週買了這件外套，但太小了。
A|Do you have the receipt with you?|您有帶收據嗎？
B|Yes, here it is. Could I exchange it for a larger size?|有，在這裡。可以換大一號嗎？
A|Let me check. We have it in medium, but not in large.|我查一下。我們有 M 號，但沒有 L 號。
B|Medium should work. Can I try it on first?|M 號應該可以。我可以先試穿嗎？
A|Of course. The fitting rooms are right over there.|當然，試衣間就在那邊。
B|Thanks. If it doesn't fit, could I get a refund instead?|謝謝。如果不合身，可以改成退款嗎？`}
].map(d => ({...d, kind:"dialog", items: d.lines.trim().split("\n").map(l => { const [sp, en, zh] = l.split("|"); return {sp: sp.trim(), en: en.trim(), zh: zh.trim()}; })}));
