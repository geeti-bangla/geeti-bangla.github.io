// ---------- what the courses and the new games say. Words only, no page code: tools/speech/more-lines.mjs reads this file too ----------
// #  lesson in Bangla | in English | a tip in Bangla | in English
// a line to hear: Bangla | English          ? a question: Bangla | English | right;wrong;wrong | the same in English
const NUM100='শূন্য এক দুই তিন চার পাঁচ ছয় সাত আট নয় দশ এগারো বারো তেরো চৌদ্দ পনেরো ষোলো সতেরো আঠারো উনিশ বিশ একুশ বাইশ তেইশ চব্বিশ পঁচিশ ছাব্বিশ সাতাশ আটাশ ঊনত্রিশ ত্রিশ একত্রিশ বত্রিশ তেত্রিশ চৌত্রিশ পঁয়ত্রিশ ছত্রিশ সাঁইত্রিশ আটত্রিশ ঊনচল্লিশ চল্লিশ একচল্লিশ বিয়াল্লিশ তেতাল্লিশ চুয়াল্লিশ পঁয়তাল্লিশ ছেচল্লিশ সাতচল্লিশ আটচল্লিশ ঊনপঞ্চাশ পঞ্চাশ একান্ন বায়ান্ন তিপ্পান্ন চুয়ান্ন পঞ্চান্ন ছাপ্পান্ন সাতান্ন আটান্ন ঊনষাট ষাট একষট্টি বাষট্টি তেষট্টি চৌষট্টি পঁয়ষট্টি ছেষট্টি সাতষট্টি আটষট্টি ঊনসত্তর সত্তর একাত্তর বাহাত্তর তিয়াত্তর চুয়াত্তর পঁচাত্তর ছিয়াত্তর সাতাত্তর আটাত্তর ঊনআশি আশি একাশি বিরাশি তিরাশি চুরাশি পঁচাশি ছিয়াশি সাতাশি অষ্টাশি ঊননব্বই নব্বই একানব্বই বিরানব্বই তিরানব্বই চুরানব্বই পঁচানব্বই ছিয়ানব্বই সাতানব্বই আটানব্বই নিরানব্বই একশো'.split(' ');
const HOURS='একটা দুইটা তিনটা চারটা পাঁচটা ছয়টা সাতটা আটটা নয়টা দশটা এগারোটা বারোটা'.split(' ');
// how a clock is read aloud: m is 0, 15, 30 or 45
const clockSay=(h,m)=>m===0?HOURS[h-1]:m===15?'সোয়া '+HOURS[h-1]:m===45?'পৌনে '+HOURS[h%12]:h===1?'দেড়টা':h===2?'আড়াইটা':'সাড়ে '+HOURS[h-1];
// [id, picture, name, name in English, about, about in English, colour, lessons]
const LESSONS=[
['read','বই','পড়তে শেখা','Learn to read','বলতে পারেন, পড়তে পারেন না? কার ধরে ধরে শব্দ, শেষে ছোট গল্প।','You can speak but not read? Sign by sign, up to a short story.','#d3152f',`
# আ-কার (া) | The sign া | আ-কার বর্ণের ডান পাশে বসে। ম + া = মা। | The sign া sits to the right of its letter: ম + া = মা.
মা | mother
বাবা | father
চাচা | uncle
গান | song
চা | tea
আম | mango
মা গান গায়। | Mother sings.
বাবা চা খায়। | Father drinks tea.
# ই-কার (ি) আর ঈ-কার (ী) | The signs ি and ী | ি বসে বাঁয়ে, ী বসে ডানে। আজকাল দুটির ধ্বনি একই। | ি sits on the left, ী on the right. Today they sound the same.
দিন | day
চিনি | sugar
পাখি | bird
নদী | river
বাড়ি | home
নীল | blue
নদীর পানি নীল। | The river water is blue.
বাড়ির পাশে পাখি ডাকে। | A bird calls beside the house.
# উ-কার (ু) আর ঊ-কার (ূ) | The signs ু and ূ | দুটিই বর্ণের নিচে ঝোলে। গ, র, শ, হ-এর সঙ্গে চেহারা একটু বদলায়: গু, রু, শু, হু। | Both hang under the letter. With গ, র, শ and হ the shape changes a little: গু, রু, শু, হু.
ফুল | flower
চুল | hair
গরু | cow
শুরু | beginning
দূর | far
পুকুর | pond
পুকুরে শাপলা ফুল। | Water lilies in the pond.
গরু মাঠে ঘাস খায়। | The cow eats grass in the field.
# এ-কার (ে) আর ঐ-কার (ৈ) | The signs ে and ৈ | লেখা হয় বর্ণের আগে, বলা হয় পরে। ম + ে = মে। | They are written before the letter but said after it: ম + ে = মে.
মেঘ | cloud
ছেলে | boy
মেয়ে | girl
দেশ | country
তেল | oil
বৈশাখ | the first Bangla month
মেয়েটি মেঘ দেখে। | The girl looks at the clouds.
আমার দেশ বাংলাদেশ। | My country is Bangladesh.
# ও-কার (ো) আর ঔ-কার (ৌ) | The signs ো and ৌ | বর্ণটিকে দুপাশ থেকে জড়িয়ে ধরে। ভ + ো = ভো। | They hold the letter from both sides: ভ + ো = ভো.
ভোর | dawn
রোদ | sunshine
ছোট | small
নৌকা | boat
মৌমাছি | bee
ঢোল | drum
ভোরে রোদ ওঠে। | At dawn the sun comes out.
ছোট নৌকা দোলে। | The small boat sways.
# ং, ঃ আর চন্দ্রবিন্দু | ং, ঃ and ঁ | ং শোনায় “ঙ”-র মতো। ঁ থাকলে স্বর নাক দিয়েও বেরোয়। | ং sounds like “ng”. With ঁ the vowel also passes through the nose.
রং | colour
বাংলা | Bangla
চাঁদ | moon
হাঁস | duck
দাঁত | tooth
দুঃখ | sorrow
চাঁদের রং সাদা। | The moon is white.
হাঁস পানিতে ভাসে। | The duck floats on the water.
# প্রথম যুক্তবর্ণ | First joined letters | দুই ব্যঞ্জনের মাঝে স্বর না থাকলে তারা জুড়ে যায়। ন + দ = ন্দ। | Two consonants with no vowel between them join: ন + দ = ন্দ.
বন্ধু | friend
সুন্দর | beautiful
রাস্তা | road
গল্প | story
শব্দ | word
স্কুল | school
আমার বন্ধু গল্প বলে। | My friend tells a story.
স্কুলের রাস্তা সুন্দর। | The road to school is beautiful.
# প্রথম গল্প | Your first story | এখন পুরো একটি গল্প। আগে নিজে পড়ুন, তারপর চাপ দিয়ে মেলান। | Now a whole story. Read it yourself first, then tap to check.
এক গ্রামে একটি ছোট মেয়ে থাকত। | In a village lived a little girl.
তার নাম ছিল টুনি। | Her name was Tuni.
টুনির একটা লাল ঘুড়ি ছিল। | Tuni had a red kite.
একদিন জোরে বাতাস এল। | One day a strong wind came.
ঘুড়িটা উড়ে গাছে আটকে গেল। | The kite flew off and caught in a tree.
টুনির ভাই গাছে উঠে ঘুড়ি নামাল। | Tuni's brother climbed up and brought it down.
টুনি হেসে বলল, এবার তুমি ওড়াও। | Tuni smiled and said, now you fly it.
? ঘুড়িটার রং কী? | What colour is the kite? | লাল;নীল;সবুজ | red;blue;green
? ঘুড়ি কোথায় আটকাল? | Where did the kite get caught? | গাছে;নদীতে;ছাদে | in a tree;in the river;on the roof
? ঘুড়ি কে নামাল? | Who brought the kite down? | টুনির ভাই;টুনির মা;একটি পাখি | Tuni's brother;Tuni's mother;a bird`],

['talk','রেডিও','কথা বলা শিখি','Speak every day','দশটি জায়গা, দশটি আলাপ। পরদিনই কাজে লাগবে।','Ten places, ten conversations you can use tomorrow.','#1f5fa8',`
# নিজের পরিচয় | About yourself | অচেনা বা বয়সে বড় মানুষকে “আপনি”, বন্ধুকে “তুমি”। | Say “আপনি” to strangers and elders, “তুমি” to friends.
আমার নাম সুমন। | My name is Suman.
আপনার সঙ্গে পরিচিত হয়ে খুশি হলাম। | I am glad to meet you.
আমি লন্ডনে থাকি। | I live in London.
আমি বাংলা শিখছি। | I am learning Bangla.
আমার বয়স বিশ বছর। | I am twenty years old.
আমি একজন শিক্ষক। | I am a teacher.
আপনি কী করেন? | What do you do?
# পরিবার | Family | “আছে” দিয়ে বোঝায় কার কী আছে: আমার এক বোন আছে। | “আছে” says what somebody has: আমার এক বোন আছে.
আমার পরিবারে পাঁচজন মানুষ। | There are five people in my family.
আমার এক বোন আর এক ভাই আছে। | I have one sister and one brother.
আমার মা ডাক্তার। | My mother is a doctor.
দাদি আমাদের সঙ্গে থাকেন। | Grandmother lives with us.
আমার ছোট ভাই স্কুলে পড়ে। | My little brother goes to school.
তোমরা কয় ভাইবোন? | How many brothers and sisters are you?
# খেতে বসে | At the table | “চাই না” মানে লাগবে না। ভদ্রভাবে বলুন “আর লাগবে না”। | “চাই না” means I do not want it. More politely: “আর লাগবে না”.
আমার খিদে পেয়েছে। | I am hungry.
এক গ্লাস পানি দেবেন? | Could you give me a glass of water?
তরকারিটা খুব মজা হয়েছে। | The curry is delicious.
আর একটু মাছ নিন। | Have a little more fish.
না, আর লাগবে না। | No, I have had enough.
পেট ভরে খেয়েছি। | I have eaten my fill.
# বাজারে দরদাম | Bargaining at the market | দাম কমাতে বলুন “একটু কমান”। হাসিমুখে বললেই কাজ হয়। | To bring the price down say “একটু কমান”. A smile helps.
আলুর কেজি কত? | How much is a kilo of potatoes?
একটু কমান। | Bring it down a little.
এক কেজি টমেটো দিন। | Give me a kilo of tomatoes.
মাছটা কি তাজা? | Is the fish fresh?
আমি এটা নেব। | I will take this.
খুচরা টাকা নেই। | I have no change.
একটা ব্যাগ দিন। | Give me a bag.
# পথ জিজ্ঞাসা | Asking the way | ডানে, বাঁয়ে, সোজা: এই তিনটি শব্দেই অর্ধেক পথ চেনা যায়। | Right, left, straight: three words get you half the way.
স্টেশনটা কোন দিকে? | Which way is the station?
এখান থেকে কত দূর? | How far is it from here?
প্রথমে ডানে যান। | First go right.
তারপর সোজা হাঁটুন। | Then walk straight on.
মসজিদের পাশে দোকানটা। | The shop is beside the mosque.
হেঁটে যেতে দশ মিনিট লাগে। | It takes ten minutes on foot.
# শরীর খারাপ হলে | When you are unwell | কোথায় কষ্ট বলতে: “আমার” + অঙ্গ + “ব্যথা করছে”। | To say where it hurts: “আমার” + the body part + “ব্যথা করছে”.
আমার শরীর ভালো লাগছে না। | I do not feel well.
কাল রাত থেকে জ্বর। | I have had a fever since last night.
আমার পেট ব্যথা করছে। | My stomach hurts.
ওষুধটা দিনে কয়বার খাব? | How many times a day should I take the medicine?
একটু বিশ্রাম নিন। | Take some rest.
তাড়াতাড়ি সুস্থ হয়ে উঠুন। | Get well soon.
# বন্ধুর সঙ্গে | With a friend | “চলো” মানে এসো, একসঙ্গে করি। | “চলো” means come, let us do it together.
কী খবর? | What is new?
অনেক দিন পর দেখা! | It has been a long time!
চলো, নদীর ধারে যাই। | Come, let us go to the riverside.
কাল তুমি কোথায় ছিলে? | Where were you yesterday?
আমি তোমার জন্য অপেক্ষা করছি। | I am waiting for you.
মন খারাপ কোরো না। | Do not be sad.
# কাজের জায়গায় | At work | “হয়ে গেছে” মানে শেষ। ছোট্ট কথা, রোজ লাগে। | “হয়ে গেছে” means it is done. A small phrase used every day.
কাজটা হয়ে গেছে। | The work is done.
আমি একটু দেরি করে আসব। | I will come a little late.
সভা কয়টায় শুরু হবে? | What time does the meeting start?
আমাকে একটু বুঝিয়ে দিন। | Please explain it to me.
কাল আমার ছুটি। | Tomorrow is my day off.
আপনার সাহায্যের জন্য ধন্যবাদ। | Thank you for your help.
# অতিথি এলে | When guests come | বাংলার আপ্যায়ন শুরু হয় “আসুন, বসুন” দিয়ে। | A Bangla welcome begins with “আসুন, বসুন”: come in, sit down.
আসুন, ভেতরে আসুন। | Come, come inside.
বসুন, চা দিচ্ছি। | Sit down, I am bringing tea.
আজ আমাদের এখানে খেয়ে যান। | Eat with us today.
আপনারা কবে এসেছেন? | When did you arrive?
আবার আসবেন কিন্তু। | Do come again.
সাবধানে যাবেন। | Go safely.
# মনের কথা | Saying what you feel | বাংলায় অনুভূতি “লাগে”: ভালো লাগে, খারাপ লাগে, ভয় লাগে। | In Bangla feelings “touch” you: ভালো লাগে, খারাপ লাগে, ভয় লাগে.
আমার খুব ভালো লাগছে। | I feel very happy.
আমার ভয় লাগছে। | I am scared.
তোমার কথা খুব মনে পড়ে। | I miss you very much.
আমি তোমার উপর রাগ করিনি। | I am not angry with you.
আমাকে মাফ করে দিন। | Please forgive me.
তোমার জন্য আমার গর্ব হয়। | I am proud of you.`],

['num','আলপনা','সংখ্যা ১ থেকে ১০০','Numbers 1 to 100','বাংলায় প্রতিটি সংখ্যার আলাদা নাম। দশটি করে, দশ ধাপে।','In Bangla every number has its own name. Ten at a time, ten steps.','#00614a','NUM'],

['calc','ঘুড়ি','সময়, টাকা ও মাপ','Time, money and measures','ঘড়ি, তারিখ, ভগ্নাংশ আর বাজারের হিসাব।','The clock, dates, fractions and sums at the market.','#ee7623',`
# ঘড়িতে কয়টা? | What time is it? | সোয়া মানে পনেরো মিনিট বেশি, পৌনে মানে পনেরো মিনিট কম, সাড়ে মানে আধঘণ্টা বেশি। | সোয়া is a quarter past, পৌনে a quarter to, সাড়ে half past.
এখন কয়টা বাজে? | What time is it now?
এখন তিনটা বাজে। | It is three o'clock.
সোয়া তিনটা | a quarter past three
সাড়ে তিনটা | half past three
পৌনে চারটা | a quarter to four
দেড়টা | half past one
আড়াইটা | half past two
? “সাড়ে পাঁচটা” মানে কত? | What is “সাড়ে পাঁচটা”? | ৫:৩০;৫:১৫;৪:৩০ | 5:30;5:15;4:30
? “পৌনে সাতটা” মানে কত? | What is “পৌনে সাতটা”? | ৬:৪৫;৭:১৫;৭:৪৫ | 6:45;7:15;7:45
? “দেড়টা” মানে কত? | What is “দেড়টা”? | ১:৩০;২:৩০;১২:৩০ | 1:30;2:30;12:30
# আধা, দেড়, আড়াই | Halves and quarters | “সাড়ে এক” বা “সাড়ে দুই” বলা হয় না। বলা হয় দেড় আর আড়াই। | Nobody says “সাড়ে এক” or “সাড়ে দুই”. The words are দেড় and আড়াই.
আধা কেজি চিনি | half a kilo of sugar
দেড় কেজি আলু | one and a half kilos of potatoes
আড়াই লিটার দুধ | two and a half litres of milk
সাড়ে তিন হাত কাপড় | three and a half cubits of cloth
পৌনে দুই কেজি মাছ | one and three quarter kilos of fish
সোয়া এক ঘণ্টা | an hour and a quarter
? আধা আর এক মিলে কত? | What do a half and one make? | দেড়;আড়াই;পৌনে দুই | one and a half;two and a half;one and three quarters
? আড়াই মানে কত? | How much is আড়াই? | ২.৫;১.৫;৩.৫ | 2.5;1.5;3.5
# প্রথম, দ্বিতীয়, তৃতীয় | First, second, third | তারিখে লেখা হয় ১লা, ২রা, ৩রা, ৪ঠা, ৫ই। | In dates these are written ১লা, ২রা, ৩রা, ৪ঠা, ৫ই.
প্রথম | first
দ্বিতীয় | second
তৃতীয় | third
চতুর্থ | fourth
পঞ্চম | fifth
ষষ্ঠ | sixth
সপ্তম | seventh
অষ্টম | eighth
নবম | ninth
দশম | tenth
আমি দ্বিতীয় হয়েছি। | I came second.
# দিন আর তারিখ | Days and dates | পহেলা, দোসরা, তেসরা, চৌঠা: মাসের প্রথম চার দিনের নিজের নাম আছে। | The first four days of a month have names of their own.
আজ কত তারিখ? | What is the date today?
আজ পহেলা বৈশাখ। | Today is the first of Boishakh.
আমার জন্মদিন দোসরা মার্চ। | My birthday is the second of March.
গত পরশু | the day before yesterday
আগামী পরশু | the day after tomorrow
সপ্তাহে সাত দিন। | A week has seven days.
? গতকালের আগের দিন কী? | What is the day before yesterday? | গত পরশু;আগামীকাল;আজ | গত পরশু;আগামীকাল;আজ
? মাসের দুই তারিখকে কী বলে? | What is the second of the month called? | দোসরা;তেসরা;পহেলা | দোসরা;তেসরা;পহেলা
# টাকা-পয়সা | Money | একশো পয়সায় এক টাকা। হাজারের পর লাখ, লাখের পর কোটি। | A hundred poisha make a taka. After thousand comes lakh, after lakh comes crore.
দশ টাকার নোট | a ten taka note
পাঁচশো টাকা | five hundred taka
এক হাজার | one thousand
এক লাখ | one hundred thousand
এক কোটি | ten million
ভাংতি আছে? | Do you have change?
হিসাবটা মিলেছে। | The sum is right.
? এক লাখে কত হাজার? | How many thousands in a lakh? | একশো;দশ;এক হাজার | a hundred;ten;a thousand
? এক কোটিতে কত লাখ? | How many lakhs in a crore? | একশো;দশ;এক হাজার | a hundred;ten;a thousand
# মাপ | Measures | এক হালি মানে চারটি, এক ডজন বারোটি, এক কুড়ি বিশটি। | One হালি is four, one ডজন twelve, one কুড়ি twenty.
এক হালি ডিম | four eggs
এক ডজন কলা | a dozen bananas
এক কুড়ি পান | twenty betel leaves
এক জোড়া জুতা | a pair of shoes
এক মুঠো চাল | a handful of rice
এক আঁটি শাক | a bunch of greens
? এক হালিতে কয়টা? | How many in a হালি? | চারটা;ছয়টা;বারোটা | four;six;twelve
? দুই হালি আর চারটা মিলে কত? | Two হালি and four more make? | এক ডজন;এক কুড়ি;এক হালি | a dozen;a score;one হালি`],

['gram','কলম','ব্যাকরণ ধাপে ধাপে','Grammar, step by step','দশটি নিয়ম, প্রতিটিতে শোনার মতো উদাহরণ আর ছোট পরীক্ষা।','Ten rules, each with examples to hear and a short test.','#5b3a8c',`
# বাক্যের ক্রম | Word order | কর্তা আগে, কর্ম মাঝে, ক্রিয়া শেষে। | The doer first, the thing in the middle, the verb last.
আমি বই পড়ি। | I read books.
মা ভাত রাঁধেন। | Mother cooks rice.
রহিম ফুটবল খেলে। | Rahim plays football.
আমরা বাংলায় কথা বলি। | We speak in Bangla.
পাখি আকাশে ওড়ে। | Birds fly in the sky.
? কোন ক্রমটি ঠিক? | Which order is right? | আমি আম খাই;আমি খাই আম;খাই আমি আম | আমি আম খাই;আমি খাই আম;খাই আমি আম
? ক্রিয়া কোথায় বসে? | Where does the verb go? | শেষে;শুরুতে;মাঝখানে | at the end;at the start;in the middle
# আপনি, তুমি, তুই | Three ways to say “you” | সম্মানে আপনি, আপনজনে তুমি, খুব কাছের কাউকে তুই। ক্রিয়াও বদলায়: করেন, করো, করিস। | আপনি for respect, তুমি for people you know, তুই for the very close. The verb changes too: করেন, করো, করিস.
আপনি কোথায় যান? | Where do you go? (respectful)
তুমি কোথায় যাও? | Where do you go? (familiar)
তুই কোথায় যাস? | Where do you go? (very close)
তিনি গান করেন। | He or she sings. (respectful)
সে গান করে। | He or she sings.
? শিক্ষককে কী বলবেন? | What do you say to a teacher? | আপনি কেমন আছেন?;তুমি কেমন আছ?;তুই কেমন আছিস? | আপনি কেমন আছেন?;তুমি কেমন আছ?;তুই কেমন আছিস?
? “তুমি”-র সঙ্গে কোনটি? | Which goes with “তুমি”? | করো;করেন;করিস | করো;করেন;করিস
# বর্তমান কাল | The present | অভ্যাস হলে “করি”, এখন চলছে হলে “করছি”, এইমাত্র শেষ হলে “করেছি”। | “করি” for a habit, “করছি” for right now, “করেছি” for just finished.
আমি রোজ হাঁটি। | I walk every day.
আমি এখন হাঁটছি। | I am walking now.
আমি আজ অনেক হেঁটেছি। | I have walked a lot today.
সে চিঠি লিখছে। | She is writing a letter.
সে চিঠি লিখেছে। | She has written a letter.
? এখন কাজটি চলছে। কোনটি? | It is happening now. Which one? | খাচ্ছি;খাই;খেয়েছি | খাচ্ছি;খাই;খেয়েছি
? কাজটি এইমাত্র শেষ। কোনটি? | It is just finished. Which one? | পড়েছি;পড়ছি;পড়ি | পড়েছি;পড়ছি;পড়ি
# অতীত কাল | The past | “গেলাম” একবার হলো, “যেতাম” আগে প্রায়ই হতো, “গিয়েছিলাম” বেশ আগে হয়েছিল। | “গেলাম” happened once, “যেতাম” used to happen, “গিয়েছিলাম” happened a while ago.
আমি বাজারে গেলাম। | I went to the market.
ছোটবেলায় নানাবাড়ি যেতাম। | As a child I used to go to my grandparents' home.
গত বছর সিলেট গিয়েছিলাম। | Last year I went to Sylhet.
তখন বৃষ্টি পড়ছিল। | It was raining then.
আমরা অনেক গল্প করলাম। | We talked a great deal.
? “আগে প্রায়ই খেলতাম” কী বোঝায়? | What does “আগে প্রায়ই খেলতাম” mean? | আগের অভ্যাস;এখনকার কাজ;পরের কাজ | a past habit;a present action;a future action
? “আমি কাল ___।” | “আমি কাল ___।” (I came yesterday.) | এসেছিলাম;আসব;আসছি | এসেছিলাম;আসব;আসছি
# ভবিষ্যৎ কাল | The future | ক্রিয়ার শেষে ব: আমি যাব, তুমি যাবে, আপনি যাবেন। | The future has a “b”: আমি যাব, তুমি যাবে, আপনি যাবেন.
আমি কাল আসব। | I will come tomorrow.
তুমি কি আমার সঙ্গে যাবে? | Will you go with me?
আপনি কখন ফিরবেন? | When will you return?
সে বড় হয়ে লেখক হবে। | She will be a writer when she grows up.
আমরা একসঙ্গে গাইব। | We will sing together.
? “আপনি ___?” | “আপনি ___?” (Will you go?) | যাবেন;যাব;যাবে | যাবেন;যাব;যাবে
? “আমি বইটা ___।” | “আমি বইটা ___।” (I will read the book.) | পড়ব;পড়বে;পড়বেন | পড়ব;পড়বে;পড়বেন
# না, নি, নেই | Saying no | করি না, করিনি, নেই। “আছে”-র উল্টো “নেই”। | করি না (do not), করিনি (did not), নেই (there is none). “নেই” is the opposite of “আছে”.
আমি মাংস খাই না। | I do not eat meat.
আমি এখনো খাইনি। | I have not eaten yet.
ঘরে চাল নেই। | There is no rice in the house.
সে আজ আসবে না। | He will not come today.
ভয় পেয়ো না। | Do not be afraid.
? “আমার কলম আছে”-র উল্টো কী? | What is the opposite of “আমার কলম আছে”? | আমার কলম নেই;আমার কলম না;আমার কলম নি | আমার কলম নেই;আমার কলম না;আমার কলম নি
? “কাল আমি ___।” | “কাল আমি ___।” (I did not go yesterday.) | যাইনি;যাব না;যাই না | যাইনি;যাব না;যাই না
# প্রশ্ন করা | Asking | হ্যাঁ-না প্রশ্নে “কি”, আর কোন জিনিস জানতে “কী”। | “কি” asks yes or no. “কী” asks what.
তুমি কি চা খাবে? | Will you have tea?
তুমি কী খাবে? | What will you have?
কে এসেছে? | Who has come?
এটা কার বই? | Whose book is this?
তুমি কেন কাঁদছ? | Why are you crying?
? উত্তর যদি “হ্যাঁ” হয়, প্রশ্ন কোনটি? | The answer is “yes”. Which was the question? | তুমি কি যাবে?;তুমি কোথায় যাবে?;তুমি কখন যাবে? | তুমি কি যাবে?;তুমি কোথায় যাবে?;তুমি কখন যাবে?
? মানুষ সম্পর্কে জানতে কোনটি? | Which one asks about a person? | কে;কী;কোথায় | কে;কী;কোথায়
# বিভক্তি: কে, র, তে | Endings: কে, র, তে | কাকে: -কে। কার: -র বা -এর। কোথায়: -এ বা -তে। | To whom: -কে. Whose: -র or -এর. Where: -এ or -তে.
আমি রিনাকে চিনি। | I know Rina.
এটা রিনার ছবি। | This is Rina's picture.
রিনা ঢাকায় থাকে। | Rina lives in Dhaka.
নদীতে অনেক মাছ। | There are many fish in the river.
গাছের পাতা সবুজ। | The leaves of the tree are green.
? “বাবা ___ ডাকলেন।” | “বাবা ___ ডাকলেন।” (Father called my brother.) | ভাইকে;ভাইয়ের;ভাইয়ে | ভাইকে;ভাইয়ের;ভাইয়ে
? “এটা ___ বাড়ি।” | “এটা ___ বাড়ি।” (This is Karim's house.) | করিমের;করিমকে;করিমে | করিমের;করিমকে;করিমে
# এক আর অনেক | One and many | মানুষ হলে -রা, জিনিস হলে -গুলো। সংখ্যা থাকলে কোনোটাই লাগে না। | -রা for people, -গুলো for things. With a number you need neither.
ছেলেটা দৌড়াচ্ছে। | The boy is running.
ছেলেরা দৌড়াচ্ছে। | The boys are running.
বইগুলো টেবিলে রাখো। | Put the books on the table.
পাঁচটা আম দাও। | Give me five mangoes.
মেয়েরা গান গাইছে। | The girls are singing.
? অনেক ছাত্র বোঝাতে কোনটি? | Which one means many students? | ছাত্ররা;ছাত্রটা;ছাত্রকে | ছাত্ররা;ছাত্রটা;ছাত্রকে
? কোনটি ঠিক? | Which is right? | তিনটা কলম;তিনটা কলমগুলো;তিন কলমরা | তিনটা কলম;তিনটা কলমগুলো;তিন কলমরা
# জোড়া শব্দ | Doubled words | শব্দ দুবার বললে ছবি ফোটে: টিপটিপ বৃষ্টি, ঝকঝকে থালা। | Say a word twice and it paints a picture: টিপটিপ rain, a ঝকঝকে plate.
আস্তে আস্তে হাঁটো। | Walk slowly.
গরম গরম পিঠা খাও। | Eat the rice cakes piping hot.
তারাগুলো মিটমিট করছে। | The stars are twinkling.
পাতা ঝিরঝির করে কাঁপে। | The leaves tremble softly.
থালাটা ঝকঝক করছে। | The plate is gleaming.
? বৃষ্টির শব্দ কোনটি? | Which is the sound of rain? | ঝমঝম;ঘেউ ঘেউ;টুংটাং | ঝমঝম;ঘেউ ঘেউ;টুংটাং
? তারা কী করে? | What do stars do? | মিটমিট;ঝমঝম;কলকল | মিটমিট;ঝমঝম;কলকল`],

['conj','গামছা','যুক্তবর্ণ ভেঙে পড়ি','Joined letters, taken apart','দেখতে কঠিন, ভাঙলে সহজ।','They look hard. Taken apart, they are easy.','#e2487f',`
# র-ফলা আর রেফ | র below and র above | নিচে থাকলে র পরে শোনা যায় (প্র), মাথায় থাকলে আগে (র্প)। | Below, the র is heard after (প্র). On top, it is heard before (র্প).
প্রথম | first
গ্রাম | village
ট্রেন | train
সূর্য | sun
বর্ষা | the rains
পর্বত | mountain
? র্ + ক = ? | র্ + ক = ? | র্ক;ক্র;ক্ক | র্ক;ক্র;ক্ক
? ক + র = ? | ক + র = ? | ক্র;র্ক;ক্ত | ক্র;র্ক;ক্ত
# য-ফলা | The য sign | শব্দের মাঝে আগের বর্ণ দ্বিগুণ হয়: সত্য শোনায় “শোত্তো”। শুরুতে “অ্যা”: ব্যাগ। | Inside a word it doubles the letter before: সত্য. At the start it gives “æ”: ব্যাগ.
সত্য | true
বিদ্যা | learning
কন্যা | daughter
ব্যাগ | bag
ব্যথা | pain
সন্ধ্যা | evening
? “সত্য”-তে কোন ধ্বনি দুবার শোনা যায়? | Which sound is heard twice in “সত্য”? | ত;স;য | ত;স;য
# ব-ফলা আর ম-ফলা | Silent ব and ম | লেখা থাকে, শোনা যায় না। শুরুতে চুপ, মাঝে আগের বর্ণ দ্বিগুণ করে। | Written, but not heard. Silent at the start, doubling the letter before inside a word.
স্বদেশ | homeland
শ্বাস | breath
বিশ্ব | world
পদ্মা | the Padma river
আত্মা | soul
স্মৃতি | memory
? “স্বদেশ”-এ কোনটি শোনা যায় না? | Which one is silent in “স্বদেশ”? | ব;স;দ | ব;স;দ
# নাকের যুক্তবর্ণ | Nasal joins | ঙ, ঞ, ণ, ন, ম নিজের দলের বর্ণের সঙ্গেই জোড়ে। | ঙ, ঞ, ণ, ন and ম join with letters from their own row.
অঙ্ক | sum
গঙ্গা | the Ganges
মঞ্চ | stage
কণ্ঠ | voice
আনন্দ | joy
কম্বল | blanket
? “মঞ্চ”-এ কী কী জুড়েছে? | What is joined in “মঞ্চ”? | ঞ + চ;ন + চ;ঙ + চ | ঞ + চ;ন + চ;ঙ + চ
? “কণ্ঠ”-এ কী কী জুড়েছে? | What is joined in “কণ্ঠ”? | ণ + ঠ;ন + ঠ;ণ + ট | ণ + ঠ;ন + ঠ;ণ + ট
# ছদ্মবেশী যুক্তবর্ণ | Joins in disguise | ক্ষ, জ্ঞ, ঞ্চ, হ্ম: চেহারা দেখে চেনা যায় না। এগুলো মুখস্থ রাখুন। | ক্ষ, জ্ঞ, ঞ্চ and হ্ম hide their parts. Learn these by heart.
ক্ষমা | forgiveness
পরীক্ষা | examination
বিজ্ঞান | science
ব্রাহ্মণ | Brahmin
লক্ষ্মী | Lakshmi; a good child
উষ্ণ | warm
? “ক্ষ”-তে কী কী আছে? | What is inside “ক্ষ”? | ক + ষ;ক + খ;খ + য | ক + ষ;ক + খ;খ + য
? “জ্ঞ”-তে কী কী আছে? | What is inside “জ্ঞ”? | জ + ঞ;গ + গ;ঞ + জ | জ + ঞ;গ + গ;ঞ + জ
? “উষ্ণ”-তে কী কী আছে? | What is joined in “উষ্ণ”? | ষ + ণ;ষ + ঞ;স + ন | ষ + ণ;ষ + ঞ;স + ন`],

['spell','প্রদীপ','বানানের নিয়ম','Rules of spelling','কোথায় ণ, কোথায় ষ, কোথায় ই-কার। কয়েকটি নিয়মে অনেক ভুল কমে।','Where ণ goes, where ষ goes, which “i” to write. A few rules prevent many mistakes.','#b9562f',`
# ণ কোথায় বসে | Where ণ goes | ঋ, র, ষ-এর পরে তৎসম শব্দে ণ। বিদেশি আর দেশি শব্দে সব সময় ন। | In Sanskrit words ণ follows ঋ, র and ষ. Foreign and native words always take ন.
কারণ | reason
বর্ণ | letter
ঋণ | debt
ভীষণ | terrible
কোরআন | the Quran
ইরান | Iran
? কোনটি শুদ্ধ? | Which is correct? | কারণ;কারন;কারঁন | কারণ;কারন;কারঁন
? বিদেশি শব্দে কোনটি বসে? | Which goes in foreign words? | ন;ণ;ঞ | ন;ণ;ঞ
# ষ কোথায় বসে | Where ষ goes | ঋ আর র-এর পরে ষ, আর ট-ঠ-এর সঙ্গে ষ। বিদেশি শব্দে ষ বসে না। | ষ follows ঋ and র, and joins ট and ঠ. It never goes in foreign words.
কৃষক | farmer
বর্ষা | the rains
কষ্ট | hardship
কাষ্ঠ | timber
স্টেশন | station
পোশাক | clothes
? কোনটি শুদ্ধ? | Which is correct? | স্টেশন;ষ্টেশন;শ্টেশন | স্টেশন;ষ্টেশন;শ্টেশন
? কোনটি শুদ্ধ? | Which is correct? | কৃষক;কৃশক;কৃসক | কৃষক;কৃশক;কৃসক
# ই-কার না ঈ-কার | Which “i” | দেশি, বিদেশি আর তদ্ভব শব্দে ই-কার: বাড়ি, গাড়ি, সরকারি। তৎসমে অনেক সময় ঈ-কার: নদী, নারী। | Native and foreign words take ি: বাড়ি, গাড়ি, সরকারি. Sanskrit words often keep ী: নদী, নারী.
গাড়ি | car
শাড়ি | sari
সরকারি | governmental
ইংরেজি | English
নারী | woman
জীবন | life
? এখনকার শুদ্ধ বানান কোনটি? | Which is the modern spelling? | ইংরেজি;ইংরেজী;ইংরাজী | ইংরেজি;ইংরেজী;ইংরাজী
? কোনটি শুদ্ধ? | Which is correct? | জীবন;জিবন;জীবণ | জীবন;জিবন;জীবণ
# কি না কী | কি or কী | উত্তর হ্যাঁ বা না হলে কি। উত্তর অন্য কিছু হলে কী। | If the answer is yes or no, write কি. For anything else write কী.
তুমি কি ভালো আছ? | Are you well?
তোমার নাম কী? | What is your name?
কী সুন্দর ফুল! | What a beautiful flower!
সে কি আসবে? | Will she come?
? “তুমি ___ পড়ছ?” উত্তর: একটা গল্প। | “তুমি ___ পড়ছ?” Answer: a story. | কী;কি;কে | কী;কি;কে
? “তুমি ___ খেয়েছ?” উত্তর: হ্যাঁ। | “তুমি ___ খেয়েছ?” Answer: yes. | কি;কী;কে | কি;কী;কে`],

['desh','শাপলা','বাংলাদেশকে জানি','Know Bangladesh','নদী, ঋতু, প্রতীক, উৎসব আর ইতিহাস, ছোট ছোট বাক্যে।','Rivers, seasons, symbols, festivals and history in short sentences.','#00614a',`
# জাতীয় প্রতীক | National symbols | টাকায় শাপলা আর বাঘ খুঁজে দেখুন। | Look for the water lily and the tiger on a taka note.
বাংলাদেশের জাতীয় ফুল শাপলা। | The national flower of Bangladesh is the water lily.
জাতীয় পাখি দোয়েল। | The national bird is the magpie robin.
জাতীয় ফল কাঁঠাল। | The national fruit is the jackfruit.
জাতীয় মাছ ইলিশ। | The national fish is the hilsa.
জাতীয় পশু বাঘ। | The national animal is the tiger.
জাতীয় খেলা কাবাডি। | The national sport is kabaddi.
জাতীয় গাছ আমগাছ। | The national tree is the mango tree.
? জাতীয় ফল কোনটি? | Which is the national fruit? | কাঁঠাল;আম;কলা | jackfruit;mango;banana
? জাতীয় পাখি কোনটি? | Which is the national bird? | দোয়েল;টিয়া;কাক | magpie robin;parrot;crow
? জাতীয় খেলা কোনটি? | Which is the national sport? | কাবাডি;ফুটবল;ক্রিকেট | kabaddi;football;cricket
? জাতীয় গাছ কোনটি? | Which is the national tree? | আমগাছ;বটগাছ;তালগাছ | mango;banyan;palmyra palm
# পতাকা ও জাতীয় সংগীত | Flag and anthem | লাল বৃত্তটি ঠিক মাঝখানে নয়, একটু দণ্ডের দিকে সরানো। | The red circle is not quite in the middle; it sits a little towards the pole.
আমাদের পতাকা সবুজ, মাঝে লাল বৃত্ত। | Our flag is green with a red circle.
সবুজ রং বাংলার মাঠের। | The green is for the fields of Bangla.
লাল রং উদীয়মান সূর্য আর শহীদের রক্তের। | The red is for the rising sun and the blood of the martyrs.
জাতীয় সংগীত আমার সোনার বাংলা। | The national anthem is Amar Sonar Bangla.
গানটি লিখেছেন রবীন্দ্রনাথ ঠাকুর। | Rabindranath Tagore wrote it.
জাতীয় কবি কাজী নজরুল ইসলাম। | The national poet is Kazi Nazrul Islam.
? জাতীয় সংগীত কার লেখা? | Who wrote the national anthem? | রবীন্দ্রনাথ ঠাকুর;কাজী নজরুল ইসলাম;জসীমউদ্‌দীন | Rabindranath Tagore;Kazi Nazrul Islam;Jasimuddin
? জাতীয় কবি কে? | Who is the national poet? | কাজী নজরুল ইসলাম;রবীন্দ্রনাথ ঠাকুর;সুকান্ত ভট্টাচার্য | Kazi Nazrul Islam;Rabindranath Tagore;Sukanta Bhattacharya
? পতাকার বৃত্তের রং কী? | What colour is the circle on the flag? | লাল;হলুদ;সাদা | red;yellow;white
# নদীর দেশ | Land of rivers | গঙ্গা বাংলাদেশে এসে নাম নেয় পদ্মা, ব্রহ্মপুত্রের মূল ধারার নাম যমুনা। | In Bangladesh the Ganges takes the name Padma, and the main flow of the Brahmaputra is the Jamuna.
বাংলাদেশ নদীর দেশ। | Bangladesh is a land of rivers.
পদ্মা, মেঘনা, যমুনা বড় তিন নদী। | The Padma, Meghna and Jamuna are the three great rivers.
বড় নদীগুলো শেষে বঙ্গোপসাগরে মেশে। | In the end the great rivers meet the Bay of Bengal.
ঢাকা বুড়িগঙ্গা নদীর তীরে। | Dhaka stands on the Buriganga river.
চট্টগ্রাম কর্ণফুলী নদীর তীরে। | Chattogram stands on the Karnaphuli river.
নদীর পলিতে জমি উর্বর হয়। | River silt makes the land fertile.
? ঢাকা কোন নদীর তীরে? | Which river is Dhaka on? | বুড়িগঙ্গা;কর্ণফুলী;সুরমা | Buriganga;Karnaphuli;Surma
? গঙ্গা বাংলাদেশে কী নামে পরিচিত? | What is the Ganges called in Bangladesh? | পদ্মা;যমুনা;মেঘনা | Padma;Jamuna;Meghna
? বড় নদীগুলো কোথায় গিয়ে মেশে? | Where do the great rivers end? | বঙ্গোপসাগরে;আরব সাগরে;লোহিত সাগরে | in the Bay of Bengal;in the Arabian Sea;in the Red Sea
# ছয় ঋতু | Six seasons | দুই মাসে এক ঋতু। বারো মাসে ছয়টি। | Two months make a season, and twelve months make six.
বৈশাখ আর জ্যৈষ্ঠ মিলে গ্রীষ্ম। | Boishakh and Joishtho make summer.
আষাঢ় আর শ্রাবণ মিলে বর্ষা। | Asharh and Srabon make the rains.
ভাদ্র আর আশ্বিন মিলে শরৎ। | Bhadro and Ashwin make early autumn.
কার্তিক আর অগ্রহায়ণ মিলে হেমন্ত। | Kartik and Ogrohayon make late autumn.
পৌষ আর মাঘ মিলে শীত। | Poush and Magh make winter.
ফাল্গুন আর চৈত্র মিলে বসন্ত। | Falgun and Choitro make spring.
? কাশফুল কোন ঋতুতে ফোটে? | In which season does kash bloom? | শরৎ;শীত;গ্রীষ্ম | early autumn;winter;summer
? আষাঢ় কোন ঋতুর মাস? | Which season is Asharh in? | বর্ষা;বসন্ত;হেমন্ত | the rains;spring;late autumn
? বাংলা বছরের প্রথম মাস কোনটি? | What is the first month of the Bangla year? | বৈশাখ;চৈত্র;ফাল্গুন | Boishakh;Choitro;Falgun
? নতুন ধানের উৎসব নবান্ন কোন ঋতুতে? | In which season is Nabanna, the new-rice festival? | হেমন্ত;বর্ষা;গ্রীষ্ম | late autumn;the rains;summer
# ভাষার জন্য | For the language | এই দিনটি এখন সারা পৃথিবীর। | The day now belongs to the whole world.
বায়ান্ন সালের একুশে ফেব্রুয়ারি ছাত্ররা মিছিল করেন। | On 21 February 1952 students marched.
তাঁরা বাংলাকে রাষ্ট্রভাষা করতে চেয়েছিলেন। | They wanted Bangla as a state language.
পুলিশের গুলিতে কয়েকজন শহীদ হন। | Several were killed when police opened fire.
তাঁদের স্মরণে শহীদ মিনার। | The Shaheed Minar stands in their memory.
আমরা খালি পায়ে ফুল দিতে যাই। | We go barefoot to lay flowers.
একুশে ফেব্রুয়ারি আন্তর্জাতিক মাতৃভাষা দিবস। | 21 February is International Mother Language Day.
? ভাষা আন্দোলনের গুলি কত সালে? | In which year were the language marchers shot? | ১৯৫২;১৯৪৭;১৯৭১ | 1952;1947;1971
? শহীদ মিনার কাদের স্মরণে? | Whom does the Shaheed Minar honour? | ভাষাশহীদদের;কবিদের;নাবিকদের | the language martyrs;poets;sailors
? মাতৃভাষা দিবস কবে? | When is Mother Language Day? | ২১ ফেব্রুয়ারি;২৬ মার্চ;১৬ ডিসেম্বর | 21 February;26 March;16 December
# একাত্তর | 1971 | স্বাধীনতা দিবস আর বিজয় দিবস আলাদা দুটি দিন। | Independence Day and Victory Day are two different days.
একাত্তরে মুক্তিযুদ্ধ হয়েছিল। | The Liberation War was fought in 1971.
যুদ্ধ চলেছিল নয় মাস। | The war lasted nine months.
ছাব্বিশে মার্চ স্বাধীনতা দিবস। | 26 March is Independence Day.
ষোলোই ডিসেম্বর বিজয় দিবস। | 16 December is Victory Day.
জাতীয় স্মৃতিসৌধ সাভারে। | The National Martyrs' Memorial is in Savar.
? বিজয় দিবস কবে? | When is Victory Day? | ১৬ ডিসেম্বর;২৬ মার্চ;২১ ফেব্রুয়ারি | 16 December;26 March;21 February
? মুক্তিযুদ্ধ কত মাস চলেছিল? | How many months did the war last? | নয় মাস;ছয় মাস;তিন মাস | nine;six;three
? জাতীয় স্মৃতিসৌধ কোথায়? | Where is the National Martyrs' Memorial? | সাভারে;সিলেটে;খুলনায় | Savar;Sylhet;Khulna
# বন, পাহাড়, সাগর | Forest, hill and sea | সুন্দরবনের অন্য অংশ ভারতের পশ্চিমবঙ্গে। | The rest of the Sundarbans lies in West Bengal, India.
সুন্দরবন পৃথিবীর সবচেয়ে বড় ম্যানগ্রোভ বন। | The Sundarbans is the largest mangrove forest in the world.
সেখানে রয়্যাল বেঙ্গল টাইগার থাকে। | The Royal Bengal tiger lives there.
কক্সবাজারে লম্বা বালুর সৈকত। | Cox's Bazar has a long sandy beach.
সেন্ট মার্টিন দ্বীপের চারপাশে প্রবাল আছে। | There are corals around Saint Martin's island.
সিলেটে চায়ের বাগান। | There are tea gardens in Sylhet.
রাঙামাটিতে পাহাড় আর হ্রদ। | Rangamati has hills and a lake.
? সুন্দরবন কী ধরনের বন? | What kind of forest is the Sundarbans? | ম্যানগ্রোভ বন;পাইন বন;বাঁশ বন | mangrove;pine;bamboo
? কোন দ্বীপের চারপাশে প্রবাল আছে? | Which island has corals around it? | সেন্ট মার্টিন;ভোলা;হাতিয়া | Saint Martin's;Bhola;Hatiya
? চা-বাগানের জন্য কোন এলাকা বিখ্যাত? | Which area is famous for tea gardens? | সিলেট;বরিশাল;যশোর | Sylhet;Barishal;Jashore
# উৎসব আর শিল্প | Festivals and crafts | জামদানি, শীতলপাটি, বাউল গান আর রিকশাচিত্র ইউনেস্কোর ঐতিহ্যের তালিকায় আছে। | Jamdani, shital pati, Baul songs and rickshaw painting are on UNESCO's heritage list.
পহেলা বৈশাখে নতুন বছর শুরু। | The new year begins on the first of Boishakh.
ঈদে সবাই কোলাকুলি করে। | At Eid everyone embraces.
দুর্গাপূজায় ঢাক বাজে। | Drums play at Durga Puja.
জামদানি বোনেন তাঁতিরা। | Weavers make jamdani.
নকশিকাঁথায় সুতায় গল্প আঁকা হয়। | A nakshi kantha tells a story in thread.
শীতলপাটি বোনা হয় সিলেটে। | Shital pati mats are woven in Sylhet.
? সুতায় গল্প আঁকা কাঁথার নাম কী? | What is the quilt with stories in thread called? | নকশিকাঁথা;শীতলপাটি;গামছা | nakshi kantha;shital pati;gamcha
? জামদানি কী? | What is jamdani? | তাঁতে বোনা কাপড়;এক রকম মিষ্টি;এক রকম গান | woven cloth;a kind of sweet;a kind of song
? বাংলা নববর্ষ কোন মাসে? | In which month is the Bangla new year? | বৈশাখ;পৌষ;মাঘ | Boishakh;Poush;Magh`],

['sci','সূর্য','বিজ্ঞানের জগৎ','The world of science','আকাশ, পানি, গাছ, শরীর। সহজ বাংলায় কেন আর কীভাবে।','Sky, water, plants and the body: why and how, in easy Bangla.','#1f5fa8',`
# সৌরজগৎ | The solar system | মনে রাখার ক্রম: বুধ, শুক্র, পৃথিবী, মঙ্গল, বৃহস্পতি, শনি, ইউরেনাস, নেপচুন। | In order: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune.
সূর্য একটি তারা। | The sun is a star.
সূর্যের চারদিকে আটটি গ্রহ ঘোরে। | Eight planets go round the sun.
পৃথিবী সূর্যের তৃতীয় গ্রহ। | Earth is the third planet from the sun.
সবচেয়ে বড় গ্রহ বৃহস্পতি। | Jupiter is the largest planet.
চাঁদ পৃথিবীর চারদিকে ঘোরে। | The moon goes round the Earth.
চাঁদের নিজের আলো নেই। | The moon has no light of its own.
? সবচেয়ে বড় গ্রহ কোনটি? | Which is the largest planet? | বৃহস্পতি;পৃথিবী;মঙ্গল | Jupiter;Earth;Mars
? সূর্য আসলে কী? | What is the sun? | একটি তারা;একটি গ্রহ;একটি উপগ্রহ | a star;a planet;a moon
? সূর্যের সবচেয়ে কাছের গ্রহ কোনটি? | Which planet is nearest the sun? | বুধ;শুক্র;শনি | Mercury;Venus;Saturn
# দিন, রাত, বছর | Day, night and year | পৃথিবী নিজে ঘোরে বলে দিন-রাত, সূর্যকে ঘিরে ঘোরে বলে বছর। | Turning on itself gives day and night; going round the sun gives the year.
পৃথিবী নিজের চারদিকে ঘোরে। | The Earth spins on itself.
একবার ঘুরতে লাগে চব্বিশ ঘণ্টা। | One turn takes twenty-four hours.
যে পাশে সূর্যের আলো, সেখানে দিন। | It is day on the side facing the sun.
অন্য পাশে তখন রাত। | On the other side it is night.
সূর্যকে ঘুরে আসতে লাগে এক বছর। | Going round the sun takes a year.
? দিন আর রাত কেন হয়? | Why do we have day and night? | পৃথিবী নিজে ঘোরে বলে;চাঁদ ঘোরে বলে;মেঘ আসে বলে | the Earth spins;the moon moves;clouds come
? বাংলাদেশে দিন হলে পৃথিবীর উল্টো পাশে কী? | When it is day in Bangladesh, what is it on the far side of the Earth? | রাত;দিন;দুপুর | night;day;noon
# পানির ঘোরাঘুরি | The journey of water | একই পানি বারবার ঘোরে। একে বলে পানিচক্র। | The same water goes round and round. This is the water cycle.
রোদে নদীর পানি গরম হয়। | The sun warms the river water.
পানি বাষ্প হয়ে উপরে ওঠে। | Water rises as vapour.
উপরে ঠান্ডায় বাষ্প থেকে মেঘ হয়। | In the cold above, vapour turns to cloud.
মেঘ থেকে বৃষ্টি পড়ে। | Rain falls from the clouds.
বৃষ্টির পানি আবার নদীতে যায়। | Rainwater goes back to the river.
? পানি গরম হলে কী হয়? | What does heated water become? | বাষ্প;বরফ;মাটি | vapour;ice;soil
? পানি খুব ঠান্ডা হলে কী হয়? | What does very cold water become? | বরফ;বাষ্প;মেঘ | ice;vapour;cloud
? মেঘ কী দিয়ে তৈরি? | What are clouds made of? | ছোট ছোট পানির কণা;তুলা;ধোঁয়া | tiny drops of water;cotton;smoke
# গাছের কথা | About plants | পাতাকে বলা হয় গাছের রান্নাঘর। | The leaf is called the kitchen of the plant.
শিকড় মাটি থেকে পানি টানে। | Roots draw water from the soil.
পাতা সূর্যের আলোয় খাবার বানায়। | Leaves make food in sunlight.
গাছ আমাদের অক্সিজেন দেয়। | Plants give us oxygen.
ফুল থেকে ফল হয়। | Fruit comes from the flower.
ফলের ভেতরে বীজ থাকে। | Inside the fruit are seeds.
বীজ থেকে নতুন গাছ জন্মায়। | A new plant grows from the seed.
? গাছ কোথায় খাবার বানায়? | Where does a plant make its food? | পাতায়;শিকড়ে;ফুলে | in the leaves;in the roots;in the flower
? শিকড়ের কাজ কী? | What do roots do? | পানি টানা;রং দেওয়া;উড়তে সাহায্য করা | draw water;give colour;help it fly
? নতুন গাছ কোথা থেকে জন্মায়? | Where does a new plant grow from? | বীজ থেকে;পাথর থেকে;মেঘ থেকে | from a seed;from a stone;from a cloud
# আমাদের শরীর | Our body | হাতের মুঠোটি দেখুন। আপনার হৃৎপিণ্ড প্রায় ততটাই বড়। | Look at your fist. Your heart is about that big.
হৃৎপিণ্ড সারা শরীরে রক্ত পাঠায়। | The heart sends blood round the body.
ফুসফুস দিয়ে আমরা শ্বাস নিই। | We breathe with our lungs.
মস্তিষ্ক দিয়ে আমরা ভাবি। | We think with our brain.
হাড় শরীরকে সোজা রাখে। | Bones hold the body up.
ত্বক শরীরকে ঢেকে রাখে। | Skin covers the body.
দাঁত খাবার চিবাতে সাহায্য করে। | Teeth help us chew.
? শ্বাস নিতে কোনটি লাগে? | What do we breathe with? | ফুসফুস;হাড়;পাকস্থলী | lungs;bones;stomach
? রক্ত পাঠায় কোনটি? | Which one pumps the blood? | হৃৎপিণ্ড;মস্তিষ্ক;ত্বক | the heart;the brain;the skin
? ভাবার কাজ কার? | Which one does the thinking? | মস্তিষ্কের;ফুসফুসের;দাঁতের | the brain;the lungs;the teeth
# পাঁচ ইন্দ্রিয় | Five senses | চোখ বন্ধ করে একটি জিনিস ছুঁয়ে, শুঁকে চেনার চেষ্টা করুন। | Close your eyes and try to know a thing by touch and smell.
চোখ দিয়ে দেখি। | We see with our eyes.
কান দিয়ে শুনি। | We hear with our ears.
নাক দিয়ে গন্ধ নিই। | We smell with our nose.
জিভ দিয়ে স্বাদ নিই। | We taste with our tongue.
ত্বক দিয়ে ছোঁয়া টের পাই। | We feel touch with our skin.
? তেঁতুল টক, কে বলে দেয়? | What tells you tamarind is sour? | জিভ;কান;চোখ | the tongue;the ear;the eye
? শিউলির গন্ধ কে টের পায়? | What notices the scent of shiuli? | নাক;কান;ত্বক | the nose;the ear;the skin
# প্রাণীর জগৎ | The animal world | বাদুড় পাখি নয়, তিমি মাছ নয়। দুটিই স্তন্যপায়ী। | A bat is not a bird and a whale is not a fish. Both are mammals.
গরু, বাঘ, মানুষ স্তন্যপায়ী। | Cows, tigers and people are mammals.
পাখি ডিম পাড়ে। | Birds lay eggs.
মাছ ফুলকা দিয়ে শ্বাস নেয়। | Fish breathe with gills.
পোকার ছয়টি পা। | An insect has six legs.
মাকড়সার আটটি পা। | A spider has eight legs.
শুঁয়োপোকা থেকে প্রজাপতি হয়। | A caterpillar becomes a butterfly.
? মাকড়সার কয়টি পা? | How many legs has a spider? | আটটি;ছয়টি;চারটি | eight;six;four
? তিমি কী? | What is a whale? | স্তন্যপায়ী;মাছ;সরীসৃপ | a mammal;a fish;a reptile
? মাছ শ্বাস নেয় কী দিয়ে? | What do fish breathe with? | ফুলকা;ফুসফুস;পাখনা | gills;lungs;fins
# আলো আর ছায়া | Light and shadow | সূর্যের দিকে কখনো সোজা তাকাবেন না। | Never look straight at the sun.
আলো সোজা পথে চলে। | Light travels in straight lines.
আলো আটকে গেলে ছায়া পড়ে। | When light is blocked, a shadow falls.
দুপুরে ছায়া ছোট হয়। | At noon shadows are short.
সকালে আর বিকেলে ছায়া লম্বা। | In the morning and afternoon shadows are long.
রংধনুতে সাতটি রং। | A rainbow has seven colours.
আগে বিদ্যুতের আলো দেখি, পরে বাজের শব্দ শুনি। | We see the lightning first and hear the thunder later.
? ছায়া সবচেয়ে ছোট কখন? | When is a shadow shortest? | দুপুরে;সকালে;বিকেলে | at noon;in the morning;in the afternoon
? কোনটি বেশি দ্রুত? | Which is faster? | আলো;শব্দ;বাতাস | light;sound;wind
? রংধনুতে কয়টি রং ধরা হয়? | How many colours do we count in a rainbow? | সাতটি;তিনটি;দশটি | seven;three;ten`],

['lit','চিঠি','সাহিত্যের আসর','A gathering of writers','কে কী লিখেছেন, কেন তাঁরা মনে থাকেন।','Who wrote what, and why they are remembered.','#8a3a1f',`
# শুরুর কথা | Beginnings | বইগুলোর অনেকটাই গীতির গ্রন্থাগারে পড়া যায়। | Many of these books can be read in the library here.
চর্যাপদ বাংলা ভাষার সবচেয়ে পুরোনো কবিতা। | The Charyapada is the oldest poetry in Bangla.
হরপ্রসাদ শাস্ত্রী নেপালে এর পুঁথি খুঁজে পান। | Haraprasad Shastri found its manuscript in Nepal.
আলাওল পদ্মাবতী লিখেছিলেন। | Alaol wrote Padmavati.
লালন সাঁই অনেক গান বেঁধেছিলেন। | Lalon composed many songs.
ঈশ্বরচন্দ্র বিদ্যাসাগর লেখেন বর্ণপরিচয়। | Ishwar Chandra Vidyasagar wrote Barnaparichay.
? বাংলা ভাষার প্রাচীনতম কবিতা কোনটি? | Which is the oldest poetry in Bangla? | চর্যাপদ;পদ্মাবতী;গীতাঞ্জলি | Charyapada;Padmavati;Gitanjali
? বর্ণপরিচয় কার লেখা? | Who wrote Barnaparichay? | ঈশ্বরচন্দ্র বিদ্যাসাগর;আলাওল;লালন সাঁই | Vidyasagar;Alaol;Lalon
? চর্যাপদের পুঁথি কোথায় পাওয়া যায়? | Where was the Charyapada manuscript found? | নেপালে;লন্ডনে;ঢাকায় | in Nepal;in London;in Dhaka
# রবীন্দ্রনাথ | Rabindranath | গীতাঞ্জলির ইংরেজি অনুবাদ তাঁর নিজের। | The English Gitanjali is his own translation.
রবীন্দ্রনাথ ঠাকুরের জন্ম কলকাতায়। | Rabindranath Tagore was born in Kolkata.
তিনি কবিতা, গল্প, গান, নাটক সবই লিখেছেন। | He wrote poems, stories, songs and plays.
উনিশশো তেরো সালে তিনি নোবেল পুরস্কার পান। | He received the Nobel Prize in 1913.
কাবুলিওয়ালা তাঁর বিখ্যাত গল্প। | Kabuliwala is a famous story of his.
শিলাইদহে পদ্মার ধারে তিনি অনেক লিখেছেন। | He wrote a great deal by the Padma at Shilaidaha.
? রবীন্দ্রনাথ নোবেল পান কত সালে? | In which year did Tagore win the Nobel? | ১৯১৩;১৯৫২;১৮৬১ | 1913;1952;1861
? “কাবুলিওয়ালা” গল্পটি কার? | Whose story is “Kabuliwala”? | রবীন্দ্রনাথ ঠাকুর;শরৎচন্দ্র চট্টোপাধ্যায়;মানিক বন্দ্যোপাধ্যায় | Tagore;Sarat Chandra;Manik Bandyopadhyay
# নজরুল | Nazrul | ছেলেবেলায় তাঁর ডাকনাম ছিল দুখু মিয়া। | As a boy he was nicknamed Dukhu Mia.
কাজী নজরুল ইসলামের জন্ম চুরুলিয়ায়। | Kazi Nazrul Islam was born in Churulia.
তাঁকে বলা হয় বিদ্রোহী কবি। | He is called the Rebel Poet.
তিনি রুটির দোকানে কাজ করেছেন। | He worked in a bakery.
তিনি লেটো গানের দলে গান বাঁধতেন। | He made songs for a leto troupe.
অগ্নিবীণা তাঁর প্রথম কবিতার বই। | Agnibina is his first book of poems.
তাঁর সমাধি ঢাকা বিশ্ববিদ্যালয়ে। | His grave is at the University of Dhaka.
? বিদ্রোহী কবি কে? | Who is the Rebel Poet? | কাজী নজরুল ইসলাম;জীবনানন্দ দাশ;জসীমউদ্‌দীন | Kazi Nazrul Islam;Jibanananda Das;Jasimuddin
? নজরুলের ডাকনাম কী ছিল? | What was Nazrul's nickname? | দুখু মিয়া;রবি;খোকা | Dukhu Mia;Rabi;Khoka
# গল্প-উপন্যাস | Novels and stories | একটি বেছে নিয়ে গ্রন্থাগারে গিয়ে প্রথম পাতাটা পড়ে ফেলুন। | Pick one, go to the library and read its first page.
পথের পাঁচালী লিখেছেন বিভূতিভূষণ। | Bibhutibhushan wrote Pather Panchali.
অপু আর দুর্গা দুই ভাইবোন। | Apu and Durga are brother and sister.
শ্রীকান্ত শরৎচন্দ্রের উপন্যাস। | Srikanta is a novel by Sarat Chandra.
পদ্মা নদীর মাঝি লিখেছেন মানিক বন্দ্যোপাধ্যায়। | Manik Bandyopadhyay wrote The Boatman of the Padma.
লালসালু লিখেছেন সৈয়দ ওয়ালীউল্লাহ। | Syed Waliullah wrote Lalsalu.
চিলেকোঠার সেপাই লিখেছেন আখতারুজ্জামান ইলিয়াস। | Akhtaruzzaman Elias wrote Chilekothar Sepai.
? অপু আর দুর্গা কোন উপন্যাসের? | Which novel are Apu and Durga from? | পথের পাঁচালী;শ্রীকান্ত;লালসালু | Pather Panchali;Srikanta;Lalsalu
? “চিলেকোঠার সেপাই” কার লেখা? | Who wrote “Chilekothar Sepai”? | আখতারুজ্জামান ইলিয়াস;সৈয়দ ওয়ালীউল্লাহ;শরৎচন্দ্র চট্টোপাধ্যায় | Akhtaruzzaman Elias;Syed Waliullah;Sarat Chandra
? “লালসালু” কার লেখা? | Who wrote “Lalsalu”? | সৈয়দ ওয়ালীউল্লাহ;বিভূতিভূষণ;মানিক বন্দ্যোপাধ্যায় | Syed Waliullah;Bibhutibhushan;Manik Bandyopadhyay
# ছোটদের লেখক | Writers for children | ছড়াগুলো শুনতে চাইলে ছোটদের পাতায় যান। | To hear the rhymes, go to the children's pages.
সুকুমার রায় লিখেছেন আবোল তাবোল। | Sukumar Ray wrote Abol Tabol.
তাঁর বাবা উপেন্দ্রকিশোর লিখেছেন টুনটুনির বই। | His father Upendrakishore wrote Tuntunir Boi.
ঠাকুরমার ঝুলি সংগ্রহ করেছেন দক্ষিণারঞ্জন। | Dakshinaranjan collected Thakurmar Jhuli.
ক্ষীরের পুতুল লিখেছেন অবনীন্দ্রনাথ। | Abanindranath wrote Kshirer Putul.
বেগম রোকেয়া মেয়েদের পড়ার জন্য স্কুল খুলেছিলেন। | Begum Rokeya opened a school for girls.
? “আবোল তাবোল” কার লেখা? | Who wrote “Abol Tabol”? | সুকুমার রায়;অবনীন্দ্রনাথ ঠাকুর;দক্ষিণারঞ্জন মিত্র মজুমদার | Sukumar Ray;Abanindranath Tagore;Dakshinaranjan Mitra Majumder
? “ঠাকুরমার ঝুলি” কে সংগ্রহ করেছেন? | Who collected “Thakurmar Jhuli”? | দক্ষিণারঞ্জন মিত্র মজুমদার;সুকুমার রায়;উপেন্দ্রকিশোর রায়চৌধুরী | Dakshinaranjan Mitra Majumder;Sukumar Ray;Upendrakishore Ray
? সুকুমার রায়ের বাবা কে? | Who was Sukumar Ray's father? | উপেন্দ্রকিশোর রায়চৌধুরী;রবীন্দ্রনাথ ঠাকুর;ঈশ্বরচন্দ্র বিদ্যাসাগর | Upendrakishore Ray;Rabindranath Tagore;Vidyasagar`],

['life','ছাতা','ভালো থাকি, নিরাপদ থাকি','Well and safe','হাত ধোয়া, রাস্তা পার হওয়া, ঝড়ের দিন, ফোনে সাবধানতা।','Washing hands, crossing the road, storm days and staying safe on the phone.','#c9540f',`
# পরিষ্কার থাকা | Keeping clean | সাবান দিয়ে অন্তত বিশ সেকেন্ড হাত ধোয়া ভালো। | Wash your hands with soap for at least twenty seconds.
খাওয়ার আগে হাত ধুই। | I wash my hands before eating.
দিনে দুবার দাঁত মাজি। | I brush my teeth twice a day.
রোজ গোসল করি। | I bathe every day.
নখ ছোট রাখি। | I keep my nails short.
কাশির সময় মুখ ঢাকি। | I cover my mouth when I cough.
ময়লা ঝুড়িতে ফেলি। | I put rubbish in the bin.
? হাত কখন ধুতে হয়? | When should you wash your hands? | খাওয়ার আগে;ঘুমের মধ্যে;শুধু শুক্রবারে | before eating;while asleep;only on Fridays
? দিনে কতবার দাঁত মাজা ভালো? | How often should you brush your teeth? | দুবার;মাসে একবার;কখনো না | twice a day;once a month;never
# রাস্তায় | On the road | বাংলাদেশে গাড়ি চলে রাস্তার বাঁ দিকে। | In Bangladesh traffic keeps to the left.
থামো, দেখো, শোনো, তারপর পার হও। | Stop, look, listen, then cross.
জেব্রা ক্রসিং দিয়ে পার হই। | I cross at the zebra crossing.
লাল বাতি মানে থামো। | A red light means stop.
সবুজ বাতি মানে চলো। | A green light means go.
চলন্ত বাসে উঠি না। | I do not board a moving bus.
? লাল বাতিতে গাড়ি কী করে? | What do cars do at a red light? | থামে;চলে;উড়ে যায় | stop;go;fly away
? রাস্তা কোথা দিয়ে পার হব? | Where should you cross? | জেব্রা ক্রসিং দিয়ে;গাড়ির মাঝখান দিয়ে;চোখ বন্ধ করে | at the zebra crossing;between the cars;with eyes closed
# ঝড়, বন্যা, আগুন | Storm, flood and fire | বাংলাদেশে জরুরি দরকারে ফোন করুন ৯৯৯ নম্বরে। বন্যার নোংরা পানি খাবেন না: ফোটালে জীবাণু মরে, রাসায়নিক যায় না। | In Bangladesh, call 999 in an emergency. Do not drink flood water itself: boiling kills germs but does not remove chemicals.
বাজ পড়লে গাছের নিচে দাঁড়াব না। | I will not stand under a tree when there is lightning.
ঝড়ের সংকেত পেলে আশ্রয়কেন্দ্রে যাব। | On a storm warning I will go to the shelter.
বন্যার সময় খাবার পানি ফুটিয়ে নেব। | In a flood I will boil my drinking water.
আগুন লাগলে লিফটে উঠব না। | In a fire I will not use the lift.
ভূমিকম্প হলে শক্ত টেবিলের নিচে যাব। | In an earthquake I will get under a sturdy table.
? বাজ পড়ার সময় কোথায় থাকা ভালো? | Where is it best to be during lightning? | ঘরের ভেতরে;গাছের নিচে;খোলা মাঠে | indoors;under a tree;in an open field
? বাংলাদেশে জরুরি ফোন নম্বর কোনটি? | What is the emergency number in Bangladesh? | ৯৯৯;১২৩;০০০ | 999;123;000
? আগুন লাগলে কোনটি করব না? | What should you not do in a fire? | লিফটে ওঠা;সিঁড়ি দিয়ে নামা;সবাইকে ডাকা | use the lift;take the stairs;call everyone
# ফোনে সাবধান | Careful on the phone | ব্যাংক কখনো ফোনে পাসওয়ার্ড বা গোপন কোড চায় না। | A bank never asks for your password or secret code by phone.
পাসওয়ার্ড কাউকে বলি না। | I tell nobody my password.
অচেনা লিংকে চাপ দিই না। | I do not tap unknown links.
গোপন কোড কাউকে দিই না। | I give nobody my secret code.
সব খবর সত্যি নয়, আগে যাচাই করি। | Not all news is true, so I check first.
অচেনা কেউ ছবি চাইলে বড়দের বলি। | If a stranger asks for a picture, I tell a grown-up.
? কেউ ফোনে গোপন কোড চাইলে কী করব? | Someone phones for your secret code. What do you do? | দেব না, ফোন রেখে দেব;তাড়াতাড়ি বলে দেব;লিখে পাঠাব | refuse and hang up;tell them quickly;send it in writing
? খবর শেয়ার করার আগে কী করব? | What should you do before sharing news? | যাচাই করব;সবাইকে পাঠাব;না পড়ে পাঠাব | check it;send it to all;send it unread`]];

// ---------- for children ----------
// picture|what it says|in English         ?question|in English|right picture;wrong;wrong
const KWORLDS=[
['prani','পশুপাখি','Animals','বাঘ','#ee7623',`
গরু|গরু আমাদের দুধ দেয়।|The cow gives us milk.
মৌমাছি|মৌমাছি মধু বানায়।|The bee makes honey.
বাঘ|বাঘ সুন্দরবনে থাকে।|The tiger lives in the Sundarbans.
ব্যাঙ|ব্যাঙ লাফিয়ে লাফিয়ে চলে।|The frog goes hopping along.
হাতি|হাতির লম্বা শুঁড় আছে।|The elephant has a long trunk.
প্যাঁচা|প্যাঁচা রাতে জেগে থাকে।|The owl stays awake at night.
মাছ|মাছ পানিতে সাঁতার কাটে।|The fish swims in the water.
?কে মধু বানায়?|Who makes honey?|মৌমাছি;ব্যাঙ;গরু
?কার লম্বা শুঁড়?|Who has a long trunk?|হাতি;মাছ;বাঘ
?কে রাতে জেগে থাকে?|Who stays awake at night?|প্যাঁচা;গরু;মৌমাছি
?কে আমাদের দুধ দেয়?|Who gives us milk?|গরু;বাঘ;মাছ`],
['akash','আকাশ','The sky','চাঁদ','#1f5fa8',`
সূর্য|সূর্য সকালে ওঠে।|The sun rises in the morning.
চাঁদ|রাতে চাঁদ আলো দেয়।|At night the moon gives light.
তারা|আকাশে অনেক তারা।|There are many stars in the sky.
মেঘ|মেঘ ভেসে ভেসে যায়।|Clouds drift along.
বৃষ্টি|মেঘ থেকে বৃষ্টি নামে।|Rain comes down from the clouds.
ঘুড়ি|বাতাসে ঘুড়ি ওড়ে।|The kite flies in the wind.
?সকালে কে ওঠে?|Who rises in the morning?|সূর্য;চাঁদ;তারা
?রাতে আকাশে কী দেখা যায়?|What do we see in the night sky?|চাঁদ;সূর্য;ঘুড়ি
?বৃষ্টি কোথা থেকে নামে?|Where does rain come from?|মেঘ;তারা;ঘুড়ি`],
['shorir','আমার শরীর','My body','মুখোশ','#e2487f',`
চোখ|চোখ দিয়ে আমি দেখি।|I see with my eyes.
কান|কান দিয়ে আমি শুনি।|I hear with my ears.
নাক|নাক দিয়ে আমি গন্ধ নিই।|I smell with my nose.
হাত|হাত দিয়ে আমি ধরি।|I hold with my hand.
পা|পা দিয়ে আমি হাঁটি।|I walk with my legs.
দাঁত|দাঁত দিয়ে আমি চিবাই।|I chew with my teeth.
?গান শুনি কী দিয়ে?|What do I hear songs with?|কান;নাক;পা
?ফুলের গন্ধ নিই কী দিয়ে?|What do I smell flowers with?|নাক;চোখ;হাত
?ছবি দেখি কী দিয়ে?|What do I see pictures with?|চোখ;কান;দাঁত
?হাঁটি কী দিয়ে?|What do I walk with?|পা;হাত;নাক`],
['ritu','ছয় ঋতু','Six seasons','কাশফুল','#3f9b57',`
আম|গ্রীষ্মে আম পাকে।|Mangoes ripen in summer.
ছাতা|বর্ষায় ছাতা লাগে।|In the rains we need an umbrella.
কাশফুল|শরতে কাশফুল ফোটে।|In early autumn the kash blooms.
ধান|হেমন্তে নতুন ধান ওঠে।|In late autumn the new rice comes in.
পিঠা|শীতে আমরা পিঠা খাই।|In winter we eat rice cakes.
ফুল|বসন্তে অনেক ফুল ফোটে।|In spring many flowers bloom.
?বর্ষায় কী লাগে?|What do we need in the rains?|ছাতা;পিঠা;ধান
?শীতে কী খাই?|What do we eat in winter?|পিঠা;ছাতা;কাশফুল
?গ্রীষ্মে কী পাকে?|What ripens in summer?|আম;ফুল;পিঠা`],
['desh','আমার দেশ','My country','শাপলা','#00614a',`
শাপলা|শাপলা আমাদের জাতীয় ফুল।|The water lily is our national flower.
দোয়েল|দোয়েল আমাদের জাতীয় পাখি।|The magpie robin is our national bird.
ইলিশ|ইলিশ আমাদের জাতীয় মাছ।|The hilsa is our national fish.
কাঁঠাল|কাঁঠাল আমাদের জাতীয় ফল।|The jackfruit is our national fruit.
নৌকা|নদীতে নৌকা চলে।|Boats go on the river.
মিনার|শহীদ মিনারে আমরা ফুল দিই।|We lay flowers at the Shaheed Minar.
?জাতীয় পাখি কোনটি?|Which is the national bird?|দোয়েল;প্যাঁচা;হাঁস
?জাতীয় ফুল কোনটি?|Which is the national flower?|শাপলা;শিউলি;কাশফুল
?জাতীয় মাছ কোনটি?|Which is the national fish?|ইলিশ;মাছ;ব্যাঙ
?নদীতে কী চলে?|What goes on the river?|নৌকা;রিকশা;ট্রেন`],
['gari','চলো যাই','Things that go','রিকশা','#d3152f',`
রিকশা|রিকশার তিনটা চাকা।|A rickshaw has three wheels.
সাইকেল|সাইকেলের দুইটা চাকা।|A bicycle has two wheels.
ট্রেন|ট্রেন ঝিকঝিক করে চলে।|The train goes jhik-jhik.
নৌকা|নৌকা পানিতে চলে।|A boat goes on water.
উড়োজাহাজ|উড়োজাহাজ আকাশে ওড়ে।|An aeroplane flies in the sky.
বাস|বাসে অনেক মানুষ চড়ে।|Many people ride in a bus.
?কে আকাশে ওড়ে?|What flies in the sky?|উড়োজাহাজ;বাস;নৌকা
?কে ঝিকঝিক করে চলে?|What goes jhik-jhik?|ট্রেন;রিকশা;সাইকেল
?কার দুইটা চাকা?|What has two wheels?|সাইকেল;রিকশা;নৌকা`],
['gach','গাছ আর ফল','Plants and fruit','আম','#3f9b57',`
গাছ|গাছ আমাদের ছায়া দেয়।|Trees give us shade.
পাতা|গাছের পাতা সবুজ।|The leaves of the tree are green.
কলা|পাকা কলা হলুদ।|A ripe banana is yellow.
তরমুজ|তরমুজের ভেতরটা লাল।|A watermelon is red inside.
নারকেল|নারকেলের ভেতরে পানি থাকে।|There is water inside a coconut.
গাজর|গাজর মাটির নিচে হয়।|Carrots grow under the ground.
?কে মাটির নিচে হয়?|What grows under the ground?|গাজর;কলা;আম
?কার ভেতরটা লাল?|What is red inside?|তরমুজ;নারকেল;কলা
?কার ভেতরে পানি?|What has water inside?|নারকেল;গাজর;পাতা`],
['bhalo','ভালো অভ্যাস','Good habits','প্রদীপ','#5b3a8c',`
পানি|খাওয়ার আগে হাত ধোব।|I will wash my hands before eating.
দাঁত|রোজ দাঁত মাজব।|I will brush my teeth every day.
বই|রোজ একটু পড়ব।|I will read a little every day.
চাঁদ|রাতে তাড়াতাড়ি ঘুমাব।|I will go to sleep early.
গাছ|গাছে পানি দেব।|I will water the plants.
আম|সবার সঙ্গে ভাগ করে খাব।|I will share my food with everyone.
?রোজ কী মাজব?|What will I brush every day?|দাঁত;বই;গাছ
?পড়ার জন্য কী লাগে?|What do we need for reading?|বই;আম;চাঁদ
?কাকে পানি দেব?|What will I water?|গাছ;বই;চাঁদ`]];
// a riddle for the ear, then the answer among pictures
const KRIDDLES=`সবুজ খোসা, ভেতরে লাল। আমি কে?|Green outside, red inside. Who am I?|তরমুজ;কলা;নারকেল
দিনে ঘুমাই, রাতে জাগি। আমি কে?|I sleep by day and wake by night. Who am I?|প্যাঁচা;দোয়েল;হাতি
বৃষ্টি এলে আমাকে খোলো। আমি কে?|Open me when it rains. Who am I?|ছাতা;বই;পাখা
লম্বা নাক, বড় কান। আমি কে?|A long nose and big ears. Who am I?|হাতি;বাঘ;গরু
পানিতে ফুটি, আমি জাতীয় ফুল। আমি কে?|I bloom on water, I am the national flower. Who am I?|শাপলা;শিউলি;কাশফুল
সুতা ধরে আকাশে উড়ি। আমি কে?|I fly in the sky on a string. Who am I?|ঘুড়ি;চাঁদ;নৌকা
আমার পেটে অনেক গল্প। আমি কে?|My belly is full of stories. Who am I?|বই;কলস;ঢোল
আমাকে পেটালে গান হয়। আমি কে?|Beat me and I make music. Who am I?|ঢোল;ছাতা;আম
গায়ে ডোরা, বনে থাকি। আমি কে?|Striped, and I live in the forest. Who am I?|বাঘ;গরু;হাঁস
তিন চাকায় ঘুরি, গায়ে ছবি আঁকা। আমি কে?|Three wheels and painted all over. Who am I?|রিকশা;ট্রেন;নৌকা
দড়ি পেঁচিয়ে ছুড়লে ঘুরি। আমি কে?|Wind me with string and throw me: I spin. Who am I?|লাটিম;আম;বই
ফলের রাজা আমি। আমি কে?|I am the king of fruit. Who am I?|আম;গাজর;তরমুজ
দিনে আসি, আলো দিই। আমি কে?|I come by day and give light. Who am I?|সূর্য;চাঁদ;হারিকেন
গোল গোল, সাদা, রসে ভরা মিষ্টি। আমি কে?|Round, white and full of syrup. Who am I?|রসগোল্লা;আম;চা`;
const KSHAPES=[['গোল','a circle'],['চারকোনা','a square'],['তিনকোনা','a triangle'],['তারা','a star']],KHUES=[['লাল','red','#d3152f'],['নীল','blue','#1f5fa8'],['সবুজ','green','#1f8a4c'],['হলুদ','yellow','#f4a81d']];
const KSHAPESAY=(h,s)=>`${h} ${s} কোনটা?`;
const KPROMPT={next:'এরপর কোনটা আসবে?',odd:'কোনটা আলাদা?',more:'কোনদিকে বেশি?',less:'কোনদিকে কম?'};
// things in their order
const RANKED=[['সপ্তাহের দিন','Days of the week','শনিবার রবিবার সোমবার মঙ্গলবার বুধবার বৃহস্পতিবার শুক্রবার'],['বাংলা মাস','Bangla months','বৈশাখ জ্যৈষ্ঠ আষাঢ় শ্রাবণ ভাদ্র আশ্বিন কার্তিক অগ্রহায়ণ পৌষ মাঘ ফাল্গুন চৈত্র'],['ঋতু','Seasons','গ্রীষ্ম বর্ষা শরৎ হেমন্ত শীত বসন্ত'],['দিনের বেলা','Times of day','ভোর সকাল দুপুর বিকেল সন্ধ্যা রাত'],['ক্রমবাচক','Ordinals','প্রথম দ্বিতীয় তৃতীয় চতুর্থ পঞ্চম ষষ্ঠ সপ্তম']].map(([b,e,l])=>[b,e,l.split(' ')]);
// noun endings to fit: sentence with a gap | English | right;wrong;wrong
const ENDINGS=`আমি ___ চিঠি লিখি।|I write a letter to my mother.|মাকে;মায়ের;মায়ে
এটা ___ বই।|This is Rina's book.|রিনার;রিনাকে;রিনাতে
___ মাছ থাকে।|Fish live in the river.|নদীতে;নদীর;নদীকে
পাখিটা ___ বসে আছে।|The bird is sitting in the tree.|গাছে;গাছকে;গাছের
আমি ___ যাব।|I will go to Dhaka.|ঢাকায়;ঢাকাকে;ঢাকার
___ রং লাল।|The flower's colour is red.|ফুলের;ফুলকে;ফুলে
শিক্ষক ___ ডাকলেন।|The teacher called the student.|ছাত্রকে;ছাত্রের;ছাত্রে
আমরা ___ ভাত খাই।|We eat rice with our hands.|হাত দিয়ে;হাতকে;হাতের
সে ___ এসেছে।|He has come from the village.|গ্রাম থেকে;গ্রামকে;গ্রামের
___ উপরে চাঁদ উঠেছে।|The moon has risen above the house.|বাড়ির;বাড়িকে;বাড়িতে
চাবিটা ___ রেখেছি।|I left the key on the table.|টেবিলে;টেবিলকে;টেবিলের
আমি ___ সঙ্গে খেলি।|I play with my friend.|বন্ধুর;বন্ধুকে;বন্ধুতে
দাদি ___ গল্প বলেন।|Grandmother tells us stories.|আমাদের;আমরা;আমি
___ পানি ঠান্ডা।|The pond's water is cold.|পুকুরের;পুকুরকে;পুকুরে`;
const cut=t=>t.trim().split('\n').map(l=>l.split('|').map(s=>s.trim()));
// one lesson text → [{t,tip,lines,qs}]
const lessonsOf=t=>{if(t==='NUM')return[...Array(10)].map((_,k)=>{const a=k*10+1,b=n=>String(n).replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d]);return{t:[`${b(a)} থেকে ${b(a+9)}`,`${a} to ${a+9}`],tip:k<2?['প্রথম বিশটি একে একে শিখে নিন, পরেরগুলো এদের ওপরেই দাঁড়িয়ে।','Learn the first twenty one by one. The rest are built on them.']:[`দশকের আগেরটি প্রায়ই “ঊন” দিয়ে শুরু: এক কম।`,'The number before a ten often begins with “ঊন”: one less.'],lines:[...Array(10)].map((_,i)=>[NUM100[a+i],String(a+i)]),qs:[],num:a}});
  const out=[];for(const l of t.trim().split('\n')){const k=l[0],p=l.replace(/^[#?] /,'').split(' | ').map(s=>s.trim());if(k==='#')out.push({t:[p[0],p[1]],tip:[p[2],p[3]],lines:[],qs:[]});else if(k==='?'){const b=p[2].split(';'),e=p[3].split(';');out.at(-1).qs.push({q:[p[0],p[1]],o:b.map((x,i)=>[x,e[i]])})}else out.at(-1).lines.push(p)}return out};
const worldOf=t=>{const l=[],q=[];for(const r of cut(t))r[0][0]==='?'?q.push([r[0].slice(1),r[1],r[2].split(';')]):l.push(r);return{l,q}};
// everything above that is said aloud
const newSay=()=>[...LESSONS.flatMap(c=>lessonsOf(c[7]).flatMap(l=>l.lines.map(r=>r[0]))),...[...Array(12)].flatMap((_,h)=>[0,15,30,45].map(m=>clockSay(h+1,m))),
  ...KWORLDS.flatMap(w=>{const x=worldOf(w[5]);return[...x.l.map(r=>r[1]),...x.q.map(r=>r[0])]}),...cut(KRIDDLES).map(r=>r[0]),...KHUES.flatMap(c=>KSHAPES.map(s=>KSHAPESAY(c[0],s[0]))),...RANKED.flatMap(r=>r[2]),...Object.values(KPROMPT),
  ...cut(ENDINGS).map(r=>r[0].replace('___',r[2].split(';')[0]))];
