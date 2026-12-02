/* 英文貓咪跟讀：句庫。每個等級 100 句（10 個主題 × 10 句），難度逐級往上。
   想加新等級，就在 LEVEL_DATA 後面接著加。 */
const LEVEL_DATA = [
{lv:1, label:"中級 ①", cefr:"B1", groups:[
["聊近況",`So, how have you been?|所以，你最近過得怎麼樣？
I've been crazy busy with work.|我工作忙到快瘋了。
What's going on with you these days?|你最近怎麼樣？
Not much, just trying to survive the week.|沒什麼，只是努力撐過這週。
I haven't seen you in forever!|我好久沒見到你了！
You look great. Did you do something different?|你看起來氣色很好，有做什麼改變嗎？
I finally got some sleep last night.|我昨晚終於睡了個好覺。
Things have been kind of weird lately.|最近事情有點怪怪的。
I'm doing okay, I guess.|我應該還好吧。
Tell me everything!|全部都告訴我！`],
["咖啡廳閒聊",`Do you want to grab a coffee?|要不要去喝杯咖啡？
I'll save us a seat on the couch.|我去沙發幫我們佔位子。
This coffee is way too strong.|這咖啡也太濃了。
Can I get another one of these?|可以再給我一杯這個嗎？
I come here almost every day.|我幾乎每天都來這裡。
Is it just me, or is it really loud in here?|是我的錯覺嗎，還是這裡真的很吵？
Let's sit by the window.|我們坐窗邊吧。
I'm going to need a lot more coffee today.|我今天需要更多咖啡。
They know my order by heart.|他們都記得我點什麼了。
Do you mind if I join you?|你介意我坐過來嗎？`],
["室友生活",`Who ate my sandwich?|誰吃了我的三明治？
Can you please do the dishes tonight?|你今晚可以洗碗嗎？
You left the door unlocked again.|你又沒鎖門了。
We need to talk about the bathroom.|我們得談談浴室的事。
It's your turn to buy toilet paper.|輪到你買衛生紙了。
Please knock before you come in.|進來前請先敲門。
I'm having some friends over tonight.|我今晚有幾個朋友要來。
Can you keep it down? I'm trying to sleep.|你可以小聲一點嗎？我在睡覺。
Did you take my phone charger again?|你又拿我的充電器了嗎？
I love living with you, but this is too much.|我很喜歡跟你住，但這也太誇張了。`],
["約朋友",`Do you want to hang out later?|晚點要不要出來？
What are you doing tonight?|你今晚要做什麼？
Let's meet at the usual place.|老地方見。
I'll be there in, like, twenty minutes.|我大概二十分鐘後到。
Text me when you get there.|到了傳訊息給我。
I can't tonight, but how about tomorrow?|今晚不行，明天好嗎？
Everyone's coming, you have to come!|大家都會來，你一定要來！
Sorry, I totally forgot about our plans.|抱歉，我完全忘了我們的約。
Can I bring someone with me?|我可以帶一個人去嗎？
Wait for me, I'm almost there!|等我，我快到了！`],
["工作抱怨",`My boss is driving me crazy.|我老闆快把我逼瘋了。
I can't believe I have to work this weekend.|真不敢相信我這週末要上班。
I've been in meetings all day.|我一整天都在開會。
I really need a vacation.|我真的需要放個假。
I don't get paid enough for this.|我的薪水不值得做這個。
He took credit for my idea!|他把我的點子當成他的功勞！
I'm thinking about quitting.|我在考慮辭職。
At least it's Friday.|至少今天是星期五。
I hate Mondays.|我討厭星期一。
I just want to go home and sleep.|我只想回家睡覺。`],
["感情八卦",`Are you guys dating now?|你們現在在交往嗎？
I think he likes you.|我覺得他喜歡你。
She keeps texting me.|她一直傳訊息給我。
Did he ask you out?|他有約你出去嗎？
We went out last night.|我們昨晚出去約會了。
It's not a big deal, we're just friends.|沒什麼啦，我們只是朋友。
I can't stop thinking about her.|我一直想著她。
So, how was the date?|所以，約會怎麼樣？
I don't want to get hurt again.|我不想再受傷了。
You two would be so cute together!|你們兩個在一起一定超可愛！`],
["安慰朋友",`Hey, are you okay?|嘿，你還好嗎？
What happened? You can tell me.|發生什麼事了？你可以跟我說。
I'm so sorry. That's awful.|我很遺憾，那真的很糟。
It's going to be fine, I promise.|會沒事的，我保證。
Come here, you need a hug.|過來，你需要一個擁抱。
You don't have to talk about it.|你不想說也沒關係。
I'm always here if you need me.|你需要的話我一直都在。
It's not your fault at all.|那完全不是你的錯。
Let's get some ice cream.|我們去吃冰淇淋吧。
Things will get better, you'll see.|事情會變好的，你等著看。`],
["逛街購物",`I need a new dress for the wedding.|我需要一件參加婚禮的新洋裝。
Does this look okay on me?|我穿這樣好看嗎？
Be honest. Is it too much?|老實說，會不會太誇張？
I can't afford this, but I want it.|我買不起，但我好想要。
It was on sale, so I had to buy it.|它在打折，所以我一定要買。
Let's check out one more store.|我們再逛一家店。
I think I need a bigger size.|我想我需要大一號。
I'm just going to try it on.|我先試穿看看。
Do you think I should return it?|你覺得我應該退貨嗎？
I bought way too much stuff today.|我今天買太多東西了。`],
["點餐吃飯",`What are you getting?|你要點什麼？
Everything looks so good.|每樣看起來都好好吃。
I think I'll go with the pasta.|我想我點義大利麵。
Can we get a few more minutes?|可以再給我們幾分鐘嗎？
Excuse me, this isn't what I ordered.|不好意思，這不是我點的。
Do you want to share a dessert?|要不要一起分一份甜點？
I'm so full, I can't eat another bite.|我好飽，一口都吃不下了。
Can I get this to go?|這個可以打包嗎？
This place is way better than I expected.|這家店比我想像的好太多了。
Let's leave a good tip.|我們多給一點小費吧。`],
["週末計畫",`Do you have any big plans this weekend?|你這週末有什麼大計畫嗎？
I'm just going to stay home and relax.|我只想待在家放鬆。
Let's do something fun on Saturday.|我們星期六做點好玩的事吧。
I'm thinking about going to the beach.|我在考慮去海邊。
There's a new movie I want to see.|有一部新電影我想看。
I promised my mom I'd visit.|我答應我媽要去看她。
I might sleep in until noon.|我可能會睡到中午。
Want to come over and watch something?|要不要來我家看點東西？
I didn't do anything all weekend.|我整個週末什麼都沒做。
The weekend went by way too fast.|週末過得太快了。`]
]},
{lv:2, label:"中級 ②", cefr:"B1", groups:[
["吐槽開玩笑",`Oh, that's real mature.|喔，真是成熟呢。（反諷）
You did not just say that.|你剛剛不是真的那樣說吧。
Nice try, but I'm not buying it.|想得美，我才不信。
Are you kidding me right now?|你現在是在開玩笑嗎？
Okay, that was actually pretty funny.|好吧，那其實滿好笑的。
You're such a dork.|你真是個怪咖。
I can't believe you fell for that!|真不敢相信你上當了！
Don't look at me like that.|不要那樣看我。
That's the worst joke I've ever heard.|那是我聽過最爛的笑話。
I'm never going to let you forget this.|我會讓你永遠記得這件事。`],
["道歉和好",`I'm really sorry about what I said.|我真的很抱歉我說了那些話。
I was being a jerk.|我剛剛很混蛋。
Can you ever forgive me?|你能原諒我嗎？
I shouldn't have yelled at you.|我不該對你大吼的。
I didn't mean to hurt your feelings.|我不是故意傷害你的感受。
Let me make it up to you.|讓我補償你。
Are we good now?|我們現在沒事了吧？
I hate it when we fight.|我討厭我們吵架。
Okay, apology accepted.|好，我接受你的道歉。
Let's just forget it ever happened.|就當這件事沒發生過吧。`],
["給建議",`If I were you, I'd just tell her.|如果我是你，我會直接告訴她。
You should really talk to him about it.|你真的應該跟他談談這件事。
Maybe you're overthinking this.|也許你想太多了。
Just be yourself.|做你自己就好。
I don't think that's a good idea.|我不覺得那是個好主意。
Why don't you sleep on it?|你何不睡一覺再決定？
You have nothing to lose.|你沒什麼好損失的。
Trust me, you'll feel better.|相信我，你會感覺好一點。
Don't let him treat you like that.|不要讓他那樣對你。
Go for it!|放手去做吧！`],
["驚訝反應",`Wait, are you serious?|等等，你是認真的嗎？
Shut up! No way!|閉嘴！不會吧！
How did I not know about this?|我怎麼會不知道這件事？
Since when do you two talk?|你們兩個什麼時候開始講話的？
I did not see that coming.|我完全沒料到。
You have got to be kidding me.|你一定是在開玩笑。
That's the craziest thing I've ever heard.|那是我聽過最瘋狂的事。
Oh my gosh, you're getting married?|天啊，你要結婚了？
Why didn't anyone tell me?|為什麼沒人跟我說？
Okay, I need to sit down.|好，我需要坐下來。`],
["第一次約會",`I'm so nervous about tonight.|我對今晚好緊張。
What should I wear?|我應該穿什麼？
You look amazing, by the way.|對了，你看起來美極了。
So, tell me about yourself.|那麼，跟我說說你自己吧。
I had a really great time tonight.|我今晚真的很開心。
Can I call you sometime?|我可以找時間打給你嗎？
I don't usually do this.|我通常不會這樣。
There was an awkward silence.|出現了一陣尷尬的沉默。
I think there was a spark.|我覺得有來電。
He never called me back.|他再也沒回我電話。`],
["面試找工作",`I have a job interview tomorrow.|我明天有個工作面試。
I'm really excited about this position.|我對這個職位很期待。
Could you tell me more about the team?|可以多說一點關於團隊的事嗎？
I think I'd be a great fit.|我覺得我會很適合。
I've worked in this field for five years.|我在這個領域工作五年了。
When can I expect to hear back?|我大概什麼時候會收到回覆？
I think the interview went really well.|我覺得面試很順利。
They offered me the job!|他們錄取我了！
I didn't get it.|我沒被錄取。
Something better will come along.|會有更好的機會的。`],
["家人相處",`My mom calls me every single day.|我媽每天都打電話給我。
My parents are coming to visit.|我爸媽要來看我。
We're having a family dinner on Sunday.|我們星期天要吃家庭聚餐。
My brother and I fight all the time.|我跟我哥一天到晚吵架。
She always takes my side.|她總是站在我這邊。
I don't want to disappoint them.|我不想讓他們失望。
They just don't understand me.|他們就是不了解我。
I miss my family a lot.|我很想念我的家人。
He's really protective of me.|他很保護我。
Family can be complicated.|家人有時候很複雜。`],
["租屋搬家",`I'm looking for a new apartment.|我在找新公寓。
The rent here is way too high.|這裡的房租太高了。
Can you help me move this weekend?|你這週末可以幫我搬家嗎？
I'll buy you pizza and beer.|我請你吃披薩喝啤酒。
Watch out, that box is heavy.|小心，那箱很重。
The landlord still hasn't fixed the heat.|房東還沒修好暖氣。
I love the view from this place.|我好喜歡這裡的景色。
It's small, but it's home.|雖然小，但這就是家。
I'm going to miss this apartment.|我會想念這間公寓的。
Welcome to my new place!|歡迎來到我的新家！`],
["出國旅行",`I've always wanted to go to London.|我一直很想去倫敦。
We're flying out next Friday.|我們下週五出發。
Did you remember your passport?|你有記得帶護照嗎？
I'm so jet-lagged right now.|我現在時差超嚴重。
Let's get lost and explore the city.|我們隨便走走探索這個城市吧。
Can you take a picture of us?|可以幫我們拍張照嗎？
I don't speak the language at all.|我完全不會說當地語言。
The food here is incredible.|這裡的食物好得不可思議。
I wish we could stay longer.|真希望我們可以待久一點。
I need a vacation from my vacation.|度假完我需要再休個假。`],
["生病看醫生",`I think I'm coming down with something.|我好像快生病了。
I've had a fever since last night.|我從昨晚就開始發燒。
My throat is killing me.|我喉嚨痛死了。
You should stay home and rest.|你應該待在家休息。
I made an appointment with my doctor.|我跟醫生約了看診。
How long have you felt like this?|你這樣不舒服多久了？
Take this twice a day after meals.|這個一天兩次，飯後吃。
I'm feeling a lot better today.|我今天好多了。
Don't come near me, I'm contagious.|別靠近我，我會傳染。
I'll bring you some soup.|我帶點湯給你。`]
]},
{lv:3, label:"中級 ③", cefr:"B1+", groups:[
["片語動詞（一）",`I'll pick you up at eight.|我八點去接你。
Don't give up on me now.|現在別放棄我。
I ran into your ex at the store.|我在店裡巧遇你前任。
We need to figure this out together.|我們需要一起想辦法解決。
Can you hang on a second?|你可以等一下嗎？
I'm trying to cut back on coffee.|我正在試著少喝點咖啡。
She turned him down again.|她又拒絕他了。
Let's go over the plan one more time.|我們再把計畫過一遍。
I can't put up with this anymore.|我再也受不了這個了。
Things will work out in the end.|最後事情會解決的。`],
["表達意見",`Honestly, I think you're making a mistake.|老實說，我覺得你在犯錯。
I see your point, but I don't agree.|我懂你的意思，但我不同意。
That's exactly what I was thinking.|我剛剛就是這樣想的。
I'm not saying you're wrong, but...|我不是說你錯，但是……
If you ask me, it's a terrible idea.|要我說的話，那是個爛主意。
I could be wrong, but I don't think so.|我可能是錯的，但我不這麼認為。
To be fair, she did warn us.|公平地說，她的確有警告我們。
You can't be serious about this.|你不會是認真的吧。
I've changed my mind about him.|我對他的看法改變了。
Let's just agree to disagree.|我們就各自保留意見吧。`],
["委婉拒絕",`I'd love to, but I've got a lot going on.|我很想去，但我手上事情很多。
That's sweet of you, but I'll pass.|你人真好，但我就不參加了。
Can I get back to you on that?|我可以晚點再回覆你嗎？
I'm not really comfortable with that.|我對那個不太自在。
Maybe some other time?|改天好嗎？
I'm going to have to say no this time.|這次我得拒絕了。
It's not you, I'm just exhausted.|不是你的問題，我只是累壞了。
Thanks for thinking of me, though.|不過謝謝你想到我。
I don't think I'm the right person for this.|我不覺得我是做這件事的適合人選。
I already promised someone else.|我已經答應別人了。`],
["溝通吵架",`Can we talk about what happened?|我們可以談談發生的事嗎？
You never listen to me.|你從來不聽我說話。
That's not fair and you know it.|那不公平，你自己也知道。
Why are you making such a big deal out of this?|你為什麼要小題大作？
I'm not mad, I'm just disappointed.|我不是生氣，我只是失望。
Don't change the subject.|不要轉移話題。
I need you to be honest with me.|我需要你對我誠實。
Can we please stop yelling?|我們可以不要再吼了嗎？
I feel like you don't trust me.|我覺得你不信任我。
Let's take a break and talk later.|我們先冷靜一下，晚點再談。`],
["回憶過去",`Remember when we used to stay up all night?|記得我們以前常常熬夜嗎？
I used to have a huge crush on him.|我以前超迷戀他的。
Those were the best years of my life.|那是我人生中最棒的幾年。
I can't believe it's been ten years.|真不敢相信已經十年了。
We were so young and stupid back then.|我們那時候又年輕又傻。
I still think about that trip sometimes.|我有時候還是會想起那趟旅行。
We've known each other since college.|我們從大學就認識了。
I wish I could go back and do it again.|真希望可以回去再來一次。
You haven't changed a bit.|你一點都沒變。
That brings back so many memories.|那勾起好多回憶。`],
["未來計畫",`Where do you see yourself in five years?|你覺得五年後你會在哪裡？
I'm thinking about going back to school.|我在考慮回學校讀書。
Someday, I want to open my own business.|有一天我想自己創業。
I'm not ready to settle down yet.|我還沒準備好安定下來。
We're saving up to buy a house.|我們在存錢買房。
I'd like to travel more before I get older.|我想在變老之前多去旅行。
I have no idea what I want to do with my life.|我完全不知道我這輩子想做什麼。
It's never too late to start over.|重新開始永遠不嫌晚。
I'm going to take it one day at a time.|我會一天一天來。
Who knows what's going to happen?|誰知道會發生什麼事呢？`],
["健身健康",`I'm trying to eat healthier this year.|我今年想吃得健康一點。
I signed up for a gym, but I never go.|我報名了健身房，但從來沒去。
I'm so out of shape.|我體能變好差。
Let's go for a run tomorrow morning.|我們明天早上去跑步吧。
I'm sore from yesterday's workout.|我昨天運動完全身痠痛。
I need to drink more water.|我需要多喝水。
Getting enough sleep makes a huge difference.|睡得夠真的差很多。
I've been doing yoga to relax.|我最近做瑜伽來放鬆。
I feel so much better when I exercise.|我運動的時候感覺好很多。
Small changes add up over time.|小改變累積起來效果很大。`],
["花錢省錢",`I'm totally broke until payday.|我在發薪日前完全沒錢了。
Where did all my money go?|我的錢都跑去哪了？
I need to stop eating out so much.|我得停止這麼常外食。
That's way out of my budget.|那完全超出我的預算。
Can you spot me twenty bucks?|你可以先借我二十塊嗎？
I'll pay you back next week, I swear.|我發誓下週還你。
It's expensive, but it'll last forever.|很貴，但可以用很久。
I finally paid off my credit card.|我終於還清信用卡了。
I'm trying to save a little every month.|我每個月都試著存一點。
Money can't buy happiness, but it helps.|錢買不到快樂，但有幫助。`],
["手機網路",`My phone died in the middle of the call.|我的手機在通話中沒電了。
Why didn't you answer my texts?|你為什麼不回我訊息？
I left you, like, five voicemails.|我留了大概五通語音留言給你。
I saw your post. That's so cool!|我看到你的貼文了，好酷！
I'm trying to spend less time on my phone.|我在試著少用手機。
The Wi-Fi keeps cutting out.|Wi-Fi 一直斷線。
Send me the pictures from last night.|把昨晚的照片傳給我。
Did you see the video I sent you?|你有看到我傳給你的影片嗎？
I accidentally deleted everything.|我不小心把全部刪掉了。
Can you help me set this up?|你可以幫我設定這個嗎？`],
["派對聚會",`Thanks for coming, it means a lot.|謝謝你來，這對我意義重大。
Make yourself at home.|當自己家就好。
Who's in charge of the music?|誰負責放音樂？
I don't know anyone here.|我在這裡一個人都不認識。
Let me introduce you to my friends.|我介紹我的朋友給你認識。
This party is so much fun!|這個派對好好玩！
I think I had a little too much to drink.|我好像喝得有點多。
Let's play a game!|我們來玩個遊戲吧！
We should do this every year.|我們應該每年都辦一次。
Who's going to help me clean up?|誰要幫我收拾？`]
]},
{lv:4, label:"中級 ④", cefr:"B1+", groups:[
["片語動詞（二）",`I'm really looking forward to the weekend.|我真的很期待週末。
Can you look after my cat while I'm away?|我不在的時候你可以幫我照顧貓嗎？
We broke up a few months ago.|我們幾個月前分手了。
I need to catch up on some sleep.|我需要補眠。
She came up with a brilliant idea.|她想出一個超棒的點子。
Don't let him talk you into it.|別讓他說服你做那件事。
I'll fill you in later.|我晚點再跟你說細節。
He keeps showing up at my work.|他一直出現在我工作的地方。
Let's not bring that up again.|我們別再提那件事了。
It turns out she was right all along.|結果她從頭到尾都是對的。`],
["假設情境",`What would you do if you won the lottery?|如果你中樂透你會做什麼？
If I had known, I would have told you.|如果我早知道，我就會告訴你了。
I wouldn't do that if I were you.|如果我是你，我不會那樣做。
What if she says no?|如果她拒絕怎麼辦？
If he calls, tell him I'm not here.|如果他打來，跟他說我不在。
I'd go with you if I didn't have to work.|如果我不用上班我就會跟你去。
Imagine if we'd never met.|想像一下如果我們從沒認識。
If only I'd listened to you.|要是我當初聽你的就好了。
Suppose it doesn't work out. Then what?|假設行不通呢？然後怎麼辦？
As long as you're happy, I'm happy.|只要你開心，我就開心。`],
["抱怨不滿",`I've been waiting for over an hour.|我已經等了超過一個小時了。
This is the third time this has happened.|這已經是第三次發生了。
I'm sick and tired of his excuses.|我受夠了他的藉口。
Why is it always my job to fix things?|為什麼總是我要收拾殘局？
Nobody ever asks what I want.|從來沒人問我想要什麼。
I can't believe how rude she was.|真不敢相信她有多沒禮貌。
The service here has gotten so bad.|這裡的服務變得好差。
This is ridiculous, and you know it.|這太扯了，你自己也知道。
I'm not going to put up with this.|我不會忍受這種事。
I want to speak to someone in charge.|我要找負責人談。`],
["職場同事",`Can you cover for me this afternoon?|你今天下午可以幫我代班嗎？
I'm swamped, can this wait until tomorrow?|我忙翻了，這可以等到明天嗎？
She's been getting on my nerves lately.|她最近一直惹毛我。
We're all in this together.|我們是一起的。
He's always trying to impress the boss.|他總是想討老闆歡心。
I think I'm going to ask for a raise.|我想我要去要求加薪。
Let's grab lunch and talk about it.|我們去吃午餐順便聊這件事。
I'm not sure I'm cut out for this job.|我不確定我適不適合這份工作。
Great work today, seriously.|今天做得很好，說真的。
Can we keep this between us?|這件事可以只有我們知道嗎？`],
["分手失戀",`I think we need to take a break.|我想我們需要暫時分開一下。
It's over between us.|我們之間結束了。
I just don't feel the same way anymore.|我只是已經沒有同樣的感覺了。
He broke up with me over text!|他用簡訊跟我分手！
I'm better off without him.|沒有他我會過得更好。
I keep checking to see if she texted.|我一直看她有沒有傳訊息。
It still hurts when I see them together.|看到他們在一起我還是會痛。
Plenty of fish in the sea.|天涯何處無芳草。
I'm not ready to date again.|我還沒準備好再約會。
One day you'll look back and laugh.|有一天你回頭看會笑出來的。`],
["交朋友",`We hit it off right away.|我們一見如故。
I feel like I've known you forever.|我覺得好像認識你很久了。
We have so much in common.|我們有好多共同點。
You can always count on me.|你隨時都可以靠我。
She's more like a sister than a friend.|她比較像姊妹而不是朋友。
I'm so lucky to have friends like you.|有你們這樣的朋友我真幸運。
We drifted apart after college.|大學畢業後我們就漸行漸遠了。
It's hard to make friends as an adult.|長大後交朋友很難。
I'd do anything for you guys.|為了你們我什麼都願意做。
Friends are the family you choose.|朋友是你自己選的家人。`],
["興趣嗜好",`I've been really into cooking lately.|我最近很迷做菜。
I'm learning to play the guitar.|我在學彈吉他。
What do you like to do in your free time?|你空閒時間喜歡做什麼？
I can spend hours reading in a café.|我可以在咖啡廳看書好幾個小時。
I'm not very good at it, but it's fun.|我不太厲害，但很好玩。
I picked up painting during the lockdown.|我在封城期間開始畫畫。
You should come to my class sometime.|你找時間來上我的課。
It helps me take my mind off things.|它讓我可以不去想煩心事。
I've always wanted to learn how to dance.|我一直很想學跳舞。
I'm obsessed with this new show.|我超迷這部新劇。`],
["生日送禮",`Happy birthday! Make a wish!|生日快樂！許個願吧！
You didn't have to get me anything.|你不用送我東西的。
I love it! How did you know?|我好喜歡！你怎麼知道的？
It's the thought that counts.|心意最重要。
We're throwing you a surprise party.|我們要幫你辦驚喜派對。
Don't tell her, it's a surprise.|別告訴她，這是驚喜。
I have no idea what to get him.|我完全不知道要送他什麼。
I hope you like it. I made it myself.|希望你喜歡，這是我自己做的。
Thirty isn't old, I promise.|三十歲不老，我保證。
This is the best birthday ever.|這是我過過最棒的生日。`],
["小謊與坦白",`Okay, I have a confession to make.|好吧，我要坦白一件事。
Promise you won't be mad.|答應我你不會生氣。
I kind of lied about where I was.|我對我去哪裡這件事有點說謊。
I didn't want to hurt your feelings.|我不想傷害你的感受。
It was just a little white lie.|那只是個善意的小謊。
You'd better not be lying to me.|你最好不要騙我。
Why didn't you just tell me the truth?|你為什麼不直接說實話？
I've been meaning to tell you for weeks.|我好幾個禮拜前就想告訴你了。
I swear I'll never do it again.|我發誓再也不會這樣了。
I'm glad you finally told me.|我很高興你終於告訴我了。`],
["做決定",`I can't make up my mind.|我拿不定主意。
What would you do in my shoes?|如果你是我你會怎麼做？
I need to weigh the pros and cons.|我需要衡量優缺點。
It's a tough call.|這很難決定。
Let's just flip a coin.|我們擲硬幣決定吧。
I've thought about it, and I'm going to do it.|我想過了，我要做。
There's no going back now.|現在沒有回頭路了。
I hope I'm making the right choice.|希望我做的是正確的選擇。
Follow your heart.|跟著你的心走。
Whatever you decide, I've got your back.|不管你怎麼決定，我都挺你。`]
]},
{lv:5, label:"中級 ⑤", cefr:"B1+", groups:[
["常用慣用語",`It's not the end of the world.|又不是世界末日。
Let's play it by ear.|我們見機行事吧。
I'm all ears.|我洗耳恭聽。
That's the last straw.|這是最後一根稻草了。（忍無可忍）
You hit the nail on the head.|你說到重點了。
Let's call it a night.|今晚就到這裡吧。
Speak of the devil!|說曹操曹操就到！
I'm feeling a bit under the weather.|我覺得有點不舒服。
Break a leg tonight!|今晚祝你演出順利！
It costs an arm and a leg.|那貴得要命。`],
["說服別人",`Come on, just this once.|拜託啦，就這一次。
Trust me, you won't regret it.|相信我，你不會後悔的。
What's the worst that could happen?|最糟又能怎樣？
Think about how much fun it'll be.|想想看會有多好玩。
You'll never know unless you try.|不試試看你永遠不會知道。
I'll owe you big time.|我會欠你一個大人情。
Everyone else is going, so why not you?|其他人都要去，你為什麼不去？
Just hear me out for a second.|先聽我說完一下。
Give it a chance, you might like it.|給它一個機會，你可能會喜歡。
Okay, fine, you win.|好啦好啦，你贏了。`],
["承認錯誤",`You were right and I was wrong.|你是對的，我錯了。
I totally messed up.|我完全搞砸了。
I should have listened to you from the start.|我從一開始就該聽你的。
That's on me.|那是我的責任。
I take full responsibility.|我負全部的責任。
I don't know what I was thinking.|我不知道我那時候在想什麼。
Let me try to fix this.|讓我試著補救。
I've learned my lesson.|我學到教訓了。
It won't happen again, I promise.|不會再發生了，我保證。
Thanks for giving me another chance.|謝謝你再給我一次機會。`],
["複雜心情",`I'm happy for her, but it's also kind of sad.|我替她高興，但也有點難過。
I don't know how I feel about it yet.|我還不知道我對這件事的感覺。
Part of me wants to stay.|我心裡有一部分想留下來。
I'm excited and terrified at the same time.|我又興奮又害怕。
It's hard to explain.|這很難解釋。
I feel guilty for feeling relieved.|我因為鬆了一口氣而覺得內疚。
I thought I'd be happier about it.|我以為我會更開心的。
I'm jealous, and I hate that I'm jealous.|我在吃醋，而且我討厭自己吃醋。
I miss the way things used to be.|我懷念以前的樣子。
I guess I'm just not over it yet.|我想我只是還沒走出來。`],
["給回饋",`Can I give you some honest feedback?|我可以給你一些坦白的意見嗎？
I really like where this is going.|我很喜歡這個方向。
This part could use a little more work.|這部分還可以再加強一點。
Have you thought about trying it this way?|你有想過用這個方式試試看嗎？
It's good, but it's not quite there yet.|很好，但還差一點。
I think you're being too hard on yourself.|我覺得你對自己太嚴格了。
You've improved so much since last time.|你比上次進步好多。
Don't take this the wrong way, but...|別誤會我的意思，但是……
I appreciate you telling me that.|謝謝你跟我說這些。
That's really helpful, thanks.|這真的很有幫助，謝謝。`],
["說故事",`You won't believe what happened to me today.|你不會相信我今天發生了什麼事。
So, there I was, standing in the rain.|所以，我就站在雨中。
And then, out of nowhere, he shows up.|然後，他突然冒出來。
I was like, what are you doing here?|我就說，你在這裡幹嘛？
Long story short, I missed my flight.|長話短說，我錯過了班機。
To make things worse, my phone was dead.|更糟的是，我的手機沒電了。
You had to be there.|你當時要在場才懂。
Anyway, where was I?|總之，我剛剛說到哪了？
And that's how we ended up together.|然後我們就是這樣在一起的。
I'll never forget that day.|我永遠不會忘記那天。`],
["人生大事",`We're getting married next spring!|我們明年春天要結婚了！
We're having a baby!|我們要生寶寶了！
I'm moving across the country.|我要搬到另一個城市去了。
I finally got my degree.|我終於拿到學位了。
I just bought my first house.|我剛買了我的第一間房子。
I'm starting my own company.|我要自己開公司了。
It's a huge step for me.|這對我來說是很大的一步。
I'm terrified, but I know it's right.|我很害怕，但我知道這是對的。
Everything is about to change.|一切都要改變了。
I couldn't have done it without you.|沒有你我做不到。`],
["文化差異",`Is it rude to do that here?|在這裡這樣做會不禮貌嗎？
In Taiwan, we usually do it differently.|在台灣，我們通常用不同的方式做。
I'm still getting used to the culture.|我還在適應這裡的文化。
People here are so much more direct.|這裡的人直接多了。
Do you tip at restaurants in your country?|在你們國家餐廳要給小費嗎？
That would be considered strange back home.|那在我家鄉會被認為很奇怪。
I love learning about different customs.|我很喜歡了解不同的習俗。
It took me a while to understand the humor.|我花了一段時間才懂這裡的幽默。
Some things just get lost in translation.|有些東西翻譯就是會失去原味。
We're more alike than we think.|我們比想像中更相像。`],
["開始聊新聞",`Did you see the news this morning?|你今天早上有看新聞嗎？
Everyone's talking about it.|大家都在討論這件事。
I read an interesting article about that.|我讀到一篇關於這個的有趣文章。
I'm not sure if that story is true.|我不確定那個報導是不是真的。
Where did you hear that?|你在哪裡聽到的？
Prices keep going up everywhere.|到處都在漲價。
It's all over social media.|社群媒體上到處都是。
I try not to watch too much news.|我盡量不要看太多新聞。
It's crazy how fast things are changing.|事情變化得太快了，好扯。
What do you think about it?|你對這件事怎麼看？`],
["聊電影影集",`Have you seen it yet? No spoilers!|你看了嗎？不准爆雷！
I binge-watched the whole season in one weekend.|我一個週末就追完一整季。
The ending totally blew my mind.|結局完全震撼到我了。
I can't believe they killed off my favorite character.|真不敢相信他們讓我最愛的角色死掉。
The book was way better than the movie.|原著比電影好看太多了。
I cried like a baby at the end.|最後我哭得像個小孩。
It's one of those shows you can watch over and over.|那是那種可以一看再看的影集。
Who's your favorite character?|你最喜歡哪個角色？
It started slow, but it gets really good.|一開始很慢，但後來超好看。
We should have a movie night this week.|我們這週應該來個電影之夜。`]
]}
];
