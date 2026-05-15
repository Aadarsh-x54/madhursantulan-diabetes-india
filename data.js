
const FOODS = [
  {id:1,emoji:"🍚",name:"White Rice",hindi:"सफ़ेद चावल",gi:72,cat:"grains",zone:"red",short:"High GI staple",benefits:["Quick energy","Easy to digest","Rich in carbs"],cautions:["Spikes blood sugar fast","Low fiber","Avoid large portions"]},
  {id:2,emoji:"🟤",name:"Brown Rice",hindi:"भूरा चावल",gi:50,cat:"grains",zone:"yellow",short:"Better alternative to white rice",benefits:["More fiber","Slower glucose release","Rich in magnesium"],cautions:["Still moderate GI","Portion control needed","Takes longer to cook"]},
  {id:3,emoji:"🫓",name:"Whole Wheat Roti",hindi:"गेहूं की रोटी",gi:49,cat:"grains",zone:"green",short:"Best everyday bread for diabetics",benefits:["High fiber","Slow glucose release","Keeps full longer"],cautions:["2 rotis per meal ideal","Avoid maida mix","Watch ghee quantity"]},
  {id:4,emoji:"🍞",name:"Maida Roti / Naan",hindi:"मैदा / नान",gi:76,cat:"grains",zone:"red",short:"Refined flour – avoid",benefits:["Soft texture","Easy to make"],cautions:["Very high GI","No fiber","Spikes sugar fast","Replace with wheat"]},
  {id:5,emoji:"🌽",name:"Makki ki Roti",hindi:"मक्की रोटी",gi:52,cat:"grains",zone:"yellow",short:"Corn flatbread – moderate",benefits:["Rich in fiber","Contains B vitamins","Regional staple"],cautions:["Medium GI","Eat with sarson ka saag","Limited at night"]},
  {id:6,emoji:"🫘",name:"Toor Dal",hindi:"तुअर दाल",gi:22,cat:"grains",zone:"green",short:"Excellent protein, low GI",benefits:["Very low GI","High protein","Rich in fiber"],cautions:["Add before rice in meals","Avoid heavy tempering","Watch salt"]},
  {id:7,emoji:"🟢",name:"Moong Dal",hindi:"मूंग दाल",gi:25,cat:"grains",zone:"green",short:"Easiest to digest, diabetic friendly",benefits:["Very low GI","Light on stomach","High protein","Anti-inflammatory"],cautions:["Minimal oil tempering","Avoid fried pakoras","Best as soup"]},
  {id:8,emoji:"🔴",name:"Masoor Dal",hindi:"मसूर दाल",gi:21,cat:"grains",zone:"green",short:"Iron-rich, very low GI",benefits:["Extremely low GI","High iron","Rich in folate"],cautions:["Mild gas if overconsumed","Light tempering best","Good for anaemia too"]},
  {id:9,emoji:"🫙",name:"Karela",hindi:"करेला",gi:14,cat:"veggies",zone:"green",short:"Best vegetable for diabetes",benefits:["Mimics insulin action","Lowers blood sugar","Rich in antioxidants","Improves insulin sensitivity"],cautions:["Bitter taste","Avoid if on diabetes meds (may cause hypoglycemia)","Juice in moderation"]},
  {id:10,emoji:"🌿",name:"Methi (Fenugreek)",hindi:"मेथी",gi:12,cat:"spices",zone:"green",short:"Powerful blood sugar controller",benefits:["Slows glucose absorption","Improves insulin response","High soluble fiber","Rich in iron"],cautions:["Can interact with blood thinners","Excess may cause gas","Pregnant women avoid excess"]},
  {id:11,emoji:"💛",name:"Turmeric (Haldi)",hindi:"हल्दी",gi:5,cat:"spices",zone:"green",short:"Anti-inflammatory powerhouse",benefits:["Curcumin reduces inflammation","Improves insulin sensitivity","Liver protection"],cautions:["Excess can irritate stomach","High dose supplements – consult doctor","Use in cooking daily"]},
  {id:12,emoji:"🧄",name:"Garlic (Lahsun)",hindi:"लहसुन",gi:10,cat:"spices",zone:"green",short:"Raw garlic – excellent for sugar",benefits:["Improves insulin sensitivity","Anti-inflammatory","Heart protective","Lowers cholesterol"],cautions:["Can thin blood","Excess causes heartburn","Best eaten raw on empty stomach"]},
  {id:13,emoji:"🧅",name:"Onion (Pyaaz)",hindi:"प्याज",gi:15,cat:"veggies",zone:"green",short:"Quercetin helps regulate sugar",benefits:["Low GI","Rich in quercetin","Anti-diabetic properties","High chromium"],cautions:["Raw better than fried","Avoid deep frying","Watch fried preparations"]},
  {id:14,emoji:"🍅",name:"Tomato",hindi:"टमाटर",gi:15,cat:"veggies",zone:"green",short:"Low GI, great for diabetics",benefits:["Very low GI","Rich in lycopene","Vitamin C","Anti-oxidant"],cautions:["Acidity in excess","Cooked is fine","Avoid ketchup (high sugar)"]},
  {id:15,emoji:"🥒",name:"Lauki (Bottle Gourd)",hindi:"लौकी",gi:15,cat:"veggies",zone:"green",short:"Excellent diabetic vegetable",benefits:["Very low GI","High water content","Aids weight loss","Cooling effect"],cautions:["Bitter lauki can be toxic","Always taste before juicing","Cook thoroughly"]},
  {id:16,emoji:"🥬",name:"Palak (Spinach)",hindi:"पालक",gi:15,cat:"veggies",zone:"green",short:"Iron & magnesium rich",benefits:["Very low GI","High magnesium (insulin regulation)","Rich in iron","Anti-oxidants"],cautions:["Oxalates – limit for kidney patients","Pair with vitamin C foods","Avoid if on blood thinners"]},
  {id:17,emoji:"🍠",name:"Sweet Potato (Shakarkand)",hindi:"शकरकंद",gi:61,cat:"veggies",zone:"yellow",short:"Better than regular potato",benefits:["More fiber than potato","Vitamin A rich","More nutrients"],cautions:["Medium-high GI","Control portions","Avoid frying","Best boiled"]},
  {id:18,emoji:"🥔",name:"Potato (Aloo)",hindi:"आलू",gi:78,cat:"veggies",zone:"red",short:"Avoid or minimize",benefits:["Potassium source","Vitamin B6"],cautions:["Very high GI","Worst when fried","Causes sugar spikes","Replace with sweet potato"]},
  {id:19,emoji:"🍌",name:"Banana (Kela)",hindi:"केला",gi:51,cat:"fruits",zone:"yellow",short:"Small ripe banana – moderate",benefits:["Potassium rich","Energy source","Prebiotic fiber"],cautions:["Overripe = higher GI","Limit to half a banana","Avoid at dinner"]},
  {id:20,emoji:"🍎",name:"Apple (Seb)",hindi:"सेब",gi:36,cat:"fruits",zone:"green",short:"Apple a day – yes for diabetics!",benefits:["Low GI","Quercetin & fiber","Heart healthy","Filling"],cautions:["Eat with skin","One medium apple ideal","Avoid apple juice"]},
  {id:21,emoji:"🍋",name:"Amla (Gooseberry)",hindi:"आंवला",gi:15,cat:"fruits",zone:"green",short:"Superfood for diabetes",benefits:["Chromium improves insulin","Vitamin C boost","Anti-oxidant","Lowers cholesterol"],cautions:["Very sour taste","Avoid with kidney issues","2–3 daily is ideal"]},
  {id:22,emoji:"🍈",name:"Guava (Amrood)",hindi:"अमरूद",gi:12,cat:"fruits",zone:"green",short:"Best fruit for diabetics",benefits:["Very low GI","High fiber","Vitamin C","Regulates bowels"],cautions:["Avoid very ripe","Seeds may cause gas","2 per day ideal"]},
  {id:23,emoji:"🍇",name:"Jamun (Black Plum)",hindi:"जामुन",gi:25,cat:"fruits",zone:"green",short:"Traditional diabetes remedy",benefits:["Seeds control sugar","Low GI","Rich in anthocyanins","Improves insulin sensitivity"],cautions:["Seasonal","Don't eat on empty stomach","Avoid if low sugar already"]},
  {id:24,emoji:"🍉",name:"Watermelon (Tarbooz)",hindi:"तरबूज",gi:72,cat:"fruits",zone:"red",short:"High GI despite low sugar",benefits:["Hydrating","Lycopene source"],cautions:["Very high GI","Eat small portions only","Combine with protein","Avoid as main meal"]},
  {id:25,emoji:"🥭",name:"Mango (Aam)",hindi:"आम",gi:55,cat:"fruits",zone:"yellow",small:"One small slice – occasionally",benefits:["Vitamins A & C","Seasonal joy","Some fiber"],cautions:["High sugar","Max 1 slice/day","Avoid juice form","Skip at dinner"]},
  {id:26,emoji:"🍵",name:"Green Tea",hindi:"ग्रीन टी",gi:0,cat:"drinks",zone:"green",short:"Excellent daily habit",benefits:["Improves insulin sensitivity","Rich in antioxidants","Zero calories","Anti-inflammatory"],cautions:["Avoid added sugar","No milk ideally","Caffeine – limit to 2–3 cups"]},
  {id:27,emoji:"☕",name:"Chai (Milk Tea)",hindi:"दूध वाली चाय",gi:45,cat:"drinks",zone:"yellow",short:"Limit sugar, use less milk",benefits:["Ginger & cardamom help sugar","Social comfort","Antioxidants from tea"],cautions:["Sugar adds up fast","High-fat milk","Limit to 1–2 cups daily","Switch to green tea"]},
  {id:28,emoji:"🥛",name:"Buttermilk (Chaas)",hindi:"छाछ",gi:27,cat:"dairy",zone:"green",short:"Excellent cooling drink",benefits:["Low fat","Probiotics","Cooling","Aids digestion"],cautions:["Avoid adding sugar","Limit salt if BP issue","Best made at home"]},
  {id:29,emoji:"🍦",name:"Ice Cream",hindi:"आइसक्रीम",gi:61,cat:"sweets",zone:"red",short:"High sugar, fat – avoid",benefits:["Calcium if dairy based"],cautions:["Very high sugar","High fat","Occasional tiny portion only","Prefer sugar-free versions"]},
  {id:30,emoji:"🍮",name:"Gulab Jamun",hindi:"गुलाब जामुन",gi:75,cat:"sweets",zone:"red",short:"Maida + sugar = double trouble",benefits:["Festive joy (occasionally)"],cautions:["Extremely high GI","Deep fried","Very high sugar","Avoid completely if uncontrolled"]},
  {id:31,emoji:"🟡",name:"Besan (Gram Flour)",hindi:"बेसन",gi:10,cat:"grains",zone:"green",short:"Excellent flour for diabetics",benefits:["Very low GI","High protein","High fiber","Versatile cooking"],cautions:["Avoid deep frying (pakoras)","Portion control","Prefer roasted"]},
  {id:32,emoji:"🌾",name:"Jowar (Sorghum)",hindi:"ज्वार",gi:43,cat:"grains",zone:"green",short:"Ancient grain – great for diabetics",benefits:["Low GI","Gluten-free","High fiber","Rich in minerals"],cautions:["Less common, find at health stores","Mix with wheat for rotis","Good alternative"]},
  {id:33,emoji:"🌿",name:"Bajra (Pearl Millet)",hindi:"बाजरा",gi:54,cat:"grains",zone:"yellow",short:"Winter grain – good for north India",benefits:["Warming grain","Good fiber","Iron & zinc rich","Traditional staple"],cautions:["Medium GI","Best in winter","Combine with vegetables","Avoid excess at night"]},
  {id:34,emoji:"🫛",name:"Rajma (Kidney Beans)",hindi:"राजमा",gi:29,cat:"grains",zone:"green",short:"Protein + fiber combo",benefits:["Very low GI","High protein","High fiber","Filling meal"],cautions:["Soaking required","Can cause gas","Avoid if kidney issues","Cook thoroughly"]},
  {id:35,emoji:"🫶",name:"Chana (Chickpeas)",hindi:"चना",gi:28,cat:"grains",zone:"green",short:"Best legume for diabetics",benefits:["Very low GI","High protein","Slow digestion","Heart healthy"],cautions:["Gas if excess","Soak overnight","Avoid fried chana snacks","Boiled chaat is ideal"]},
  {id:36,emoji:"🥗",name:"Sprouts (Ankurit)",hindi:"अंकुरित दाल",gi:25,cat:"veggies",zone:"green",short:"Superfood – eat daily",benefits:["Very low GI","Enzymes improve digestion","High protein","Vitamins increase on sprouting"],cautions:["Wash thoroughly","Avoid if immune-compromised (raw)","Add lemon & chaat masala"]},
  {id:37,emoji:"🥜",name:"Peanuts (Moongphali)",hindi:"मूंगफली",gi:14,cat:"veggies",zone:"green",short:"Excellent healthy snack",benefits:["Very low GI","Healthy fats","Protein rich","Magnesium for insulin"],cautions:["High calories","1 small fistful/day","Avoid salted commercial packs","No peanut candy bars"]},
  {id:38,emoji:"🌰",name:"Walnuts (Akhrot)",hindi:"अखरोट",gi:15,cat:"veggies",zone:"green",short:"Omega-3 and brain health",benefits:["Anti-inflammatory omega-3","Improves insulin sensitivity","Heart protective","2-3 daily ideal"],cautions:["High calorie","Expensive but worth it","No added salt or sugar coating"]},
  {id:39,emoji:"🍶",name:"Curd (Dahi)",hindi:"दही",gi:35,cat:"dairy",zone:"green",short:"Daily must-have for diabetics",benefits:["Probiotics regulate gut","Low GI","Protein & calcium","Cooling & digestive"],cautions:["Avoid sweetened commercial curd","Full fat in moderation","Don't eat at night (Ayurveda)"]},
  {id:40,emoji:"🧀",name:"Paneer",hindi:"पनीर",gi:27,cat:"dairy",zone:"green",short:"Great protein source",benefits:["Low GI","High protein","Calcium rich","Versatile cooking"],cautions:["Full fat – portion control","Avoid fried paneer","Prefer grilled or sautéed","100g per day ideal"]}
];

const CHART_DATA = {
  grains:{
    labels:["White Rice","Maida Naan","Atta Roti","Brown Rice","Bajra Roti","Jowar Roti","Moong Dal","Rajma","Besan"],
    values:[72,76,49,50,54,43,25,29,10]
  },
  veggies:{
    labels:["Potato","Sweet Potato","Karela","Lauki","Palak","Tomato","Onion","Sprouts","Peanuts"],
    values:[78,61,14,15,15,15,15,25,14]
  },
  fruits:{
    labels:["Watermelon","Mango","Banana","Apple","Guava","Amla","Jamun","Chikoo","Papaya"],
    values:[72,55,51,36,12,15,25,55,59]
  },
  sweets:{
    labels:["Gulab Jamun","Ice Cream","Chai+Sugar","Green Tea","Buttermilk","Lassi(plain)","Coconut Water","Nimbu Pani"],
    values:[75,61,45,0,27,35,54,40]
  }
};

const TIPS = [
  {icon:"🌅",title:"Start with Methi Water",text:"Soak 1 tsp fenugreek seeds overnight. Drink the water on empty stomach. Reduces fasting sugar by 10–15%."},
  {icon:"🥗",title:"Dal Pehle, Chawal Baad",text:"Always eat dal and sabzi before rice. This slows glucose absorption and reduces the sugar spike by up to 20%."},
  {icon:"🚶",title:"Post-Meal Walk",text:"A 10–15 minute walk after meals (especially lunch & dinner) significantly lowers post-meal blood glucose."},
  {icon:"🍽️",title:"Smaller, More Frequent Meals",text:"Eat 5–6 small meals instead of 2–3 large ones. Keeps blood sugar stable throughout the day."},
  {icon:"💧",title:"Hydration is Key",text:"Drink 8–10 glasses of water daily. Dehydration raises blood sugar levels. Start each meal with a glass of water."},
  {icon:"🧄",title:"Raw Garlic Daily",text:"Eat 2 cloves of raw garlic on an empty stomach. Allicin in garlic improves insulin sensitivity naturally."},
  {icon:"🥣",title:"Switch to Millets",text:"Replace some wheat with jowar, bajra, or ragi. These ancient grains have lower GI and more minerals."},
  {icon:"🌙",title:"Light Dinner by 7 PM",text:"Early dinner helps insulin work efficiently. Avoid heavy carb meals at night. Prefer dal soup or khichdi."},
  {icon:"😴",title:"Sleep 7–8 Hours",text:"Poor sleep increases cortisol which raises blood sugar. Aim for 7–8 hours. Avoid phone use after 10 PM."},
  {icon:"🧘",title:"10-Min Yoga Daily",text:"Kapalbhati & Anulom Vilom pranayama significantly help in managing blood glucose over time."},
  {icon:"🫙",title:"Karela Juice Weekly",text:"100ml karela juice 2–3 times a week acts like natural insulin. Bitter but powerful!"},
  {icon:"🍋",title:"Amla Daily",text:"2–3 raw amla daily or amla juice provides chromium which regulates carbohydrate metabolism."}
];

const TOD_TIPS = [
  "🌿 Mix 1/4 tsp cinnamon (dalchini) in your morning chai. It reduces fasting blood sugar naturally!",
  "🧅 Eat half a raw onion with lunch. Quercetin in onions improves insulin sensitivity.",
  "🥛 Have curd (dahi) with every meal. Probiotics in dahi help regulate blood sugar.",
  "💧 Drink tulsi water (8 tulsi leaves soaked overnight) on empty stomach for blood sugar control.",
  "🌾 Use besan (gram flour) for rotis instead of maida. GI drops from 76 to 10!",
  "🥦 Steam your vegetables instead of frying. Preserves nutrients and keeps GI low.",
  "🍵 Replace evening chai with haldi doodh (turmeric milk). Anti-inflammatory + blood sugar friendly.",
  "🥜 A fistful of peanuts as evening snack prevents the 5 PM sugar dip.",
  "🌙 Dinner should be your lightest meal. Try moong dal khichdi with ghee.",
  "🚶 After meals, do 'Vajrasana' for 5 minutes. This yogic posture aids digestion and sugar metabolism."
];

const RECIPES = [
  {
    id:1,emoji:"🫙",name:"Karela Sabzi",hindi:"करेला की सब्ज़ी",time:"20 min",serves:"2",
    tags:["Diabetic-Friendly","Low GI","Bitter Gourd"],
    desc:"Bitter gourd stir-fry with onions and spices — one of the best natural remedies for diabetes.",
    ingredients:["2 karela (bitter gourd)","1 onion, sliced","1 tsp jeera","1/2 tsp haldi","1 tsp amchur","Salt to taste","1 tsp mustard oil"],
    steps:["Slice karela thin, rub salt, rest 20 min, squeeze water out","Heat oil, add jeera, let splutter","Add onions, sauté till golden","Add karela, all spices, mix well","Cook on medium 15 min till crispy","Serve with wheat roti"],
    gi:"14",tip:"Eating karela 3x/week can reduce fasting sugar by 15–20%"
  },
  {
    id:2,emoji:"🟡",name:"Methi Thepla",hindi:"मेथी थेपला",time:"30 min",serves:"4",
    tags:["Low GI","High Fiber","Gujarati"],
    desc:"Traditional Gujarati flatbread with fresh fenugreek leaves — a diabetic superfood!",
    ingredients:["1 cup wheat flour","1 cup fresh methi leaves","1/2 cup besan","1 tsp ajwain","1/2 tsp haldi","1 tsp ginger-chilli paste","1 tsp oil","Salt, water"],
    steps:["Mix flour, besan, chopped methi","Add all spices and oil","Knead into soft dough with water","Roll into thin rotis","Cook on tawa with minimal oil","Serve hot with dahi"],
    gi:"22",tip:"Methi reduces glucose absorption — ideal breakfast for diabetics"
  },
  {
    id:3,emoji:"🥣",name:"Moong Dal Khichdi",hindi:"मूंग दाल खिचड़ी",time:"25 min",serves:"3",
    tags:["Low GI","Easy to Digest","Complete Meal"],
    desc:"The ultimate Indian comfort food — light, nutritious and perfect for diabetics.",
    ingredients:["1/2 cup moong dal","1/4 cup brown rice","1 tsp ghee","1 tsp jeera","1/4 tsp haldi","1 tsp ginger","Assorted vegetables","Salt"],
    steps:["Wash and soak dal + rice 30 min","Heat ghee, add jeera, ginger","Add vegetables, sauté 2 min","Add dal, rice, haldi, salt","Add 3 cups water, pressure cook 3 whistles","Serve warm with dahi"],
    gi:"30",tip:"Brown rice khichdi has GI of 30 vs white rice biryani at 70+"
  },
  {
    id:4,emoji:"🌿",name:"Palak Paneer (Low Cal)",hindi:"पालक पनीर",time:"35 min",serves:"3",
    tags:["High Protein","Iron Rich","Low GI"],
    desc:"Classic palak paneer made diabetic-friendly with less cream and low-fat paneer.",
    ingredients:["300g spinach","150g low-fat paneer","1 onion","2 tomatoes","1 tsp each: ginger-garlic paste","Spices: jeera, dhania, garam masala","Minimal cream/dahi"],
    steps:["Blanch palak, blend smooth","Sauté onion till golden, add ginger-garlic","Add tomatoes, cook till soft","Add palak puree, simmer 5 min","Add cubed paneer, stir gently","Finish with dahi instead of cream"],
    gi:"15",tip:"Using dahi instead of cream reduces fat by 70% with same creaminess!"
  },
  {
    id:5,emoji:"🫘",name:"Rajma Chaat",hindi:"राजमा चाट",time:"15 min (pre-cooked)",serves:"2",
    tags:["High Protein","Very Low GI","Street Food"],
    desc:"Boiled rajma tossed with onion, tomato, lemon — healthy chaat that controls sugar.",
    ingredients:["1 cup boiled rajma","1 onion, chopped","1 tomato, chopped","1/2 tsp chaat masala","Lemon juice","Fresh coriander","Green chutney (optional)"],
    steps:["Soak rajma overnight, pressure cook till soft","Mix with chopped veggies","Add spices and lemon juice","Toss well","Garnish with coriander","Eat fresh"],
    gi:"29",tip:"Rajma chaat as snack is 10x better than samosa for blood sugar!"
  },
  {
    id:6,emoji:"🍵",name:"Haldi Doodh",hindi:"हल्दी दूध",time:"5 min",serves:"1",
    tags:["Anti-inflammatory","Low GI","Night Drink"],
    desc:"Golden milk — an ancient Ayurvedic drink that fights inflammation and regulates blood sugar.",
    ingredients:["1 cup low-fat milk","1/4 tsp haldi","Pinch of black pepper","1/4 tsp cinnamon","Pinch of elaichi","Honey (optional, minimal)"],
    steps:["Heat milk till warm (don't boil)","Add haldi, pepper, cinnamon","Stir well for 1–2 min","Add elaichi for flavour","Drink warm before sleep"],
    gi:"35",tip:"Black pepper increases curcumin absorption by 2000%! Never skip it."
  }
];

const MYTHS = [
  {myth:"Diabetics can't eat any sugar at all",fact:"Small amounts of natural sugars (fruit, jaggery) are fine in moderation. Total elimination isn't needed or practical."},
  {myth:"Only overweight people get diabetes",fact:"Thin Indians can also get Type 2 diabetes due to genetic predisposition. India has 'thin-fat' phenomenon — normal weight but high body fat."},
  {myth:"Rice must be completely avoided",fact:"Brown rice in moderate portions is fine. Eating dal before rice reduces its sugar impact significantly."},
  {myth:"Diabetes is caused by eating too many sweets",fact:"Diabetes is caused by insulin resistance/deficiency from genetics, lifestyle, obesity — not just sweets."},
  {myth:"Fruit juice is healthy for diabetics",fact:"Fruit juice has high GI and no fiber. Always eat the whole fruit. Apple juice GI=44 vs whole apple GI=36, plus juice has no satiety."},
  {myth:"Once on medication, diet doesn't matter",fact:"Diet is always the cornerstone of diabetes management. Medication works better when paired with proper diet & exercise."},
  {myth:"Jaggery (Gur) is safe for diabetics",fact:"Jaggery has slightly more minerals than sugar, but similar GI (65–84). Use sparingly, not freely."},
  {myth:"Diabetics should avoid ghee completely",fact:"1 tsp of pure desi ghee actually lowers the GI of the meal by slowing digestion. The key is moderation."},
  {myth:"Exercise only helps if you lose weight",fact:"Exercise improves insulin sensitivity even without weight loss. A 10-min post-meal walk helps immediately!"},
  {myth:"Diabetics can't celebrate festivals with food",fact:"Mindful celebration is possible! Small portions, choosing better options, and post-meal walks make festivities manageable."}
];
