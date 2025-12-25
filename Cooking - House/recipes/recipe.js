  const indianRegions = [
  { value: "north", label: "North Indian" },
  { value: "south", label: "South Indian" },
  { value: "east", label: "East Indian" },
  { value: "west", label: "West Indian" }
];

const dishesData = {

india:{ 
north:[
{
name:"Butter Chicken",
img:"../images/Butter-Chicken.jpg",
time:"50 mins", servings:"3-4",
ingredients:[
"500g boneless chicken",
"1 cup tomato puree",
"1/2 cup cream",
"2 tbsp butter",
"1 tbsp ginger-garlic paste",
"Red chilli, turmeric, garam masala",
"Kasuri methi (crushed)",
"Salt & sugar balance"
],
steps:[
"Marinate chicken with ginger-garlic, chilli, turmeric & salt for 20–30 min.",
"Heat butter, sear chicken pieces till white & lightly golden.",
"Add tomato puree + spices, cook until oil separates.",
"Lower flame → add cream slowly & mix gently.",
"Simmer 8–10 min till gravy becomes silky.",
"Finish with kasuri methi & 1 tsp butter on top."
],
chefTips:[
"Use coal dhungar for smoky restaurant aroma.",
"Add cream after flame low → prevents curdling.",
"Butter at end gives glossy finishing."
],
serving:"Best with garlic naan, butter roti, jeera rice.",
variations:[
"Paneer Butter Masala (replace chicken with paneer).",
"Spicy version → add extra chilli + tandoori masala."
]
},

{
name:"Chole Bhature",
img:"../images/chole-bhature.jpg",
time:"1.2 hour", servings:"4",
ingredients:[
"Soaked chickpeas (overnight)",
"Onion, tomato puree",
"Bayleaf, jeera, hing",
"Garam masala, amchur, turmeric",
"Maida dough + curd",
"Oil for frying"
],
steps:[
"Soak chole overnight → pressure cook until soft.",
"Sauté onion, tomato & spices till aromatic.",
"Add boiled chole + little water → simmer 20 min.",
"Knead maida+curd+salt+soda → rest 1 hr.",
"Roll bhature & deep fry medium flame till puffed.",
"Serve hot with chole + onion + lemon."
],
chefTips:[
"Add tea bag while boiling chole for brown color.",
"Rest dough long = soft & airy bhature."
],
serving:"With pickle, onions & lassi.",
variations:[
"Amritsari Paneer Chole - add paneer cubes.",
"Street style → add butter on hot chole."
]
},

{
name:"Rajma Chawal",
img:"../images/rajma-chawal.jpg",
time:"1.5 hour", servings:"3-4",
ingredients:[
"Soaked rajma overnight",
"1.5 cups basmati rice",
"Onion + tomato base",
"Ginger garlic paste",
"Garam masala, chilli",
"Ghee (optional)"
],
steps:[
"Boil rajma with salt till soft & creamy.",
"Sauté onion-tomato paste + spices till oil separates.",
"Add rajma + stock → simmer on low 25 mins.",
"Cook rice separately till fluffy.",
"Serve rajma poured over hot steamed rice.",
"Optional → add 1 spoon ghee while serving."
],
chefTips:[
"Long simmering thickens gravy naturally.",
"Kashmiri chilli → red color without extra heat."
],
serving:"Pickle + curd + papad.",
variations:[
"Dhaba style → add butter while simmering.",
"Add potatoes for fuller gravy."
]
},

{
name:"Samosa",
img:"../images/samosa.jpg",
time:"45 mins", servings:"8 pieces",
ingredients:[
"Wheat/Maida flour",
"Potato + peas filling",
"Ajwain, chilli, amchur",
"Oil for frying"
],
steps:[
"Prepare stiff dough using flour+oil+water → rest 20 min.",
"Cook mashed potato filling with peas & spices.",
"Roll dough oval → cut into 2 → shape cone & fill mixture.",
"Seal edges using water, keep pointed tip tight.",
"Deep fry on low flame till crisp golden brown."
],
chefTips:[
"Low flame frying = crispy outside soft inside.",
"Add crushed coriander seeds for earthy flavour."
],
serving:"Serve with green chutney & tamarind chutney.",
variations:[
"Paneer samosa, Corn cheese samosa, Chinese samosa."
]
},

{
name:"Sarson ka Saag & Makki Roti",
img:"../images/sarsonkasaag-makkikiroti.jpg",
time:"1.5 hour", servings:"4",
ingredients:[
"Mustard leaves + spinach",
"Ginger + garlic",
"Makki flour dough",
"White butter/ghee"
],
steps:[
"Boil greens till soft → grind coarse not smooth.",
"Sauté ginger-garlic & cook saag slowly till thick.",
"Knead makki dough with warm water.",
"Pat roti by hand on cloth + slow roast",
"Serve hot with butter top."
],
chefTips:[
"Cook saag long slow for Punjabi taste.",
"Add 1 tbsp makki atta in saag to thicken creamily."
],
serving:"Jaggery + onion + lassi combo.",
variations:[
"Add bathua leaves for richness.",
"Make tandoori makki roti for smoky flavour."
]
}
],

south:[
{
name:"Masala Dosa",
img:"../images/dosa-sambhar.jpg",
time:"35–45 mins", servings:"3–4",
ingredients:[
"Batter – 2 cups rice + 1 cup urad dal + fenugreek (fermented)",
"Potato masala – potatoes, onion, mustard seeds, curry leaves",
"Turmeric, green chilli, ginger",
"Oil/Ghee for roasting",
"Coconut chutney + Sambar for serving"
],
steps:[
"Soak rice+dal 6 hours → grind smooth → ferment overnight.",
"Boil potatoes → sauté onion+mustard+curry leaves → mash with turmeric & chilli.",
"Heat tawa → spread batter thin in circle → drizzle oil.",
"Add potato filling → fold dosa cone/roll.",
"Serve crisp dosa with sambar & chutney."
],
chefTips:[
"Fermented batter gives perfect crispness.",
"Add ghee for golden hotel-style dosa.",
"Slight sprinkle of water cools tawa & prevents sticking"
],
serving:"Best with coconut chutney + hot sambar.",
variations:[
"Mysore Masala – apply red chutney inside.",
"Cheese Dosa, Paneer Dosa, Schezwan Dosa."
]
},

{
name:"Idli Sambhar",
img:"../images/idli-sambhar.jpg",
time:"1 hour (fermentation extra)", servings:"4",
ingredients:[
"Idli batter (rice + urad dal fermented)",
"Vegetables for sambar – carrot, drumstick, tomato",
"Tur dal, tamarind pulp, sambar masala",
"Coconut chutney for side"
],
steps:[
"Fill batter in idli moulds → steam 12 mins soft & fluffy.",
"Cook dal with vegetables → add tamarind & sambar masala.",
"Temper sambar with mustard+curry leaves.",
"Serve hot idlis dipped in sambar + chutney spoon on side."
],
chefTips:[
"Fermented batter = pillow soft idli.",
"Steam on medium flame for spongy texture.",
"Add 1 spoon ghee on hot idli for heavenly aroma."
],
serving:"Perfect breakfast with gunpowder podi.",
variations:[
"Rava idli (no fermentation needed).",
"Mini idlis temper in ghee & serve kids favourite."
]
},

{
name:"Medu Vada",
img:"../images/medu-vada.jpg",
time:"45 mins", servings:"10–12 vadas",
ingredients:[
"Urad dal paste",
"Curry leaves, green chilli, pepper",
"Salt to taste",
"Oil for deep frying",
"Coconut chutney + sambar"
],
steps:[
"Soak urad dal 4–5 hrs → grind thick fluffy batter.",
"Mix chilli+curry leaves+pepper → rest 10 mins.",
"Wet hands → shape round donut with hole.",
"Fry medium flame till golden & crispy.",
"Serve hot with sambar + chutney."
],
chefTips:[
"Beat batter upward to add air → vadas turn extra fluffy.",
"Don’t add too much water while grinding.",
"Soak in hot water 5 mins for soft melt texture (optional)."
],
serving:"Breakfast + evening snack combo.",
variations:[
"Dahi vada (soak vada in curd).",
"Add chopped coconut bits for crunch."
]
}
],

east:[
{
name:"Litti Chokha",
img:"../images/Litti-Chokha.jpg",
time:"50–60 mins", servings:"3–4",
ingredients:[
"Dough – 2 cups wheat flour + salt + ghee",
"Stuffing – 1 cup sattu (roasted gram flour)",
"Mustard oil, ajwain, kalonji",
"Ginger + garlic + green chilli finely chopped",
"Potato + roasted eggplant + tomato for chokha",
"Coriander + lemon juice",
"Ghee heavy drizzle for serving"
],
steps:[
"Prepare dough using wheat flour + ghee + water, rest 15 mins.",
"Mix sattu with mustard oil + spices + herbs → stuffing ready.",
"Make dough balls → fill sattu → seal properly.",
"Bake/air fry/tandoor litti until brown crisp (traditional taste).",
"Chokha: Mash boiled potato + roasted brinjal + tomato + onion.",
"Mix mustard oil + lemon + salt → serve hot with litti and ghee."
],
chefTips:[
"Mustard oil adds authentic Bihari smoky flavour.",
"Don't over-knead dough — litti should be firm not soft like roti.",
"Brush with ghee after roasting for true rustic aroma."
],
serving:"Serve hot with chokha + extra melted ghee drizzle.",
variations:[
"Paneer stuffed litti for richer option.",
"Add smoked garlic for enhanced flavour."
]
},

{
name:"Machher Jhol",
img:"../images/machher-jhol.jpg",
time:"35 mins", servings:"4",
ingredients:[
"500g Rohu/Katla fish",
"Potato slices + tomatoes",
"Mustard oil for frying",
"Turmeric, red chilli, coriander powder",
"Bay leaf + Panch phoron",
"Fresh coriander"
],
steps:[
"Marinate fish with turmeric + salt → shallow fry golden.",
"Heat mustard oil → add panch phoron & bay leaf tempering.",
"Add tomatoes+spices → cook till masala releases oil.",
"Add water → create light runny gravy (jhol).",
"Add fried fish & potatoes → simmer 10 mins.",
"Garnish fresh coriander → serve with steamed rice."
],
chefTips:[
"Always fry fish first — prevents breaking in gravy.",
"Mustard oil is key for Bengali taste.",
"Use soft-boiled potatoes to absorb flavours."
],
serving:"Best with plain steaming rice.",
variations:[
"Prawns jhol, mustard fish curry.",
"Spicy version → add green chilli paste."
]
}
],

west:[
{
name:"Pav Bhaji",
img:"../images/pav-bhaji.jpg",
time:"40 mins", servings:"3–4",
ingredients:[
"Potatoes, peas, carrots, cauliflower boiled & mashed",
"Tomatoes + onions finely chopped",
"Pav Bhaji masala, turmeric, red chilli",
"Ginger garlic paste",
"Butter generous (street style)",
"Pav buns toasted",
"Lemon + coriander"
],
steps:[
"Boil vegetables -> mash smoothly.",
"Butter in tawa → sauté onions+ginger-garlic → add tomatoes.",
"Add bhaji masala + chilli → cook till aromatic.",
"Add mashed veggies + water → simmer buttery consistency.",
"Toast pav with butter → crisp golden.",
"Serve bhaji topped with butter+lemon+onion."
],
chefTips:[
"Add butter twice – while cooking + while serving.",
"Mash on tawa for real street aroma.",
"Add kasuri methi pinch for extra flavour."
],
serving:"With onion rings & lemon wedge.",
variations:[
"Cheese pav bhaji",
"Khada bhaji with chunk vegetables"
]
},

{
name:"Dhokla",
img:"../images/khaman-dhokhla.jpg",
time:"25 mins", servings:"4",
ingredients:[
"Besan (gram flour) + curd batter",
"Sugar + lemon + salt",
"ENO/baking soda (fluffiness)",
"Green chilli + mustard seeds + curry leaves",
"Sesame seeds (optional)"
],
steps:[
"Mix besan + curd + salt → smooth batter → rest 10 mins.",
"Add ENO before steaming → batter rises instantly.",
"Steam 12–15 mins medium flame till soft & spongy.",
"Prepare tadka – mustard seeds + chilli + sesame in oil.",
"Pour tadka over dhokla → soak evenly.",
"Cut cubes → garnish coriander & coconut flakes."
],
chefTips:[
"Add ENO right before steaming.",
"Rest 10 mins after cutting makes dhokla softer.",
"Add 2 spoons sugar water for extra moistness."
],
serving:"Serve with green chutney.",
variations:[
"Rava dhokla, Sandwich dhokla layered chutney."
]
},

{
name:"Aam Ras",
img:"../images/aamras-puri.jpg",
time:"10 mins", servings:"2–3",
ingredients:[
"Ripe mango pulp blended",
"Cardamom powder",
"Sugar optional",
"Chilled milk (richness optional)",
"Serve with puri"
],
steps:[
"Peel mango & blend pulp silky smooth.",
"Add sugar only if mango not sweet.",
"Mix cardamom → chill 30 mins for flavour.",
"Serve with hot puffed puri."
],
chefTips:[
"Choose Alphonso/Kesar for best taste.",
"Add few saffron strands warm for royal aroma."
],
serving:"Summer delight with puri.",
variations:[
"Mango cream → add whipping cream.",
"Mango shrikhand honey + curd mix."
]
},

{
name:"Puran Poli",
img:"../images/puranpoli.jpg",
time:"60 mins", servings:"4–5",
ingredients:[
"Dough – wheat flour + oil",
"Filling – cooked chana dal + jaggery",
"Cardamom + nutmeg",
"Ghee for roasting"
],
steps:[
"Cook chana dal soft → mash → melt jaggery inside.",
"Add cardamom+nutmeg → filling (puran) ready.",
"Knead dough soft → fill puran → roll thin carefully.",
"Cook both sides on tawa → ghee glaze golden.",
"Serve warm with extra ghee."
],
chefTips:[
"Cooling filling makes rolling easier.",
"Use ghee while cooking to prevent dryness."
],
serving:"Serve for festive Maharashtrian taste.",
variations:[
"Puran modak, coconut puran poli."
]
}
],

},  


china:[
  {
    name:"Spring Roll",
    img:"../images/spring-roll.jpg",
    time:"35 mins", servings:"4–6 rolls",
    ingredients:[
      "Spring roll sheets",
      "1 cup shredded cabbage",
      "½ cup carrots julienned",
      "Capsicum + onions sliced",
      "Soy & chilli sauce",
      "Oil for frying",
      "Cornflour slurry (for sealing)"
    ],
    steps:[
      "Heat oil & sauté veggies on high flame for crunch.",
      "Add soy + chilli sauce & toss well.",
      "Let filling cool completely.",
      "Place filling inside sheets & roll tightly.",
      "Seal edges using cornflour paste.",
      "Deep fry until golden & crisp."
    ],
    chefTips:[
      "Cooling the filling keeps rolls crispy.",
      "Double fry for extra crunch like restaurants.",
      "Use air fryer/bake for low-oil version."
    ],
    serveWith:"Best with Schezwan dip or sweet-chilli sauce.",
    variations:[
      "Add noodles for Indo-Chinese fusion.",
      "Chicken/paneer stuffing works great.",
      "Can be air-fried or baked for healthy option."
    ],
    nutrition:"High carbs + oil; use air-frying for light version."
  },

  {
    name:"Manchurian",
    img:"../images/manchurian.jpg",
    time:"30 mins", servings:"3",
    ingredients:[
      "1 cup grated cabbage",
      "½ cup grated carrots",
      "Cornflour + maida for binding",
      "Ginger garlic paste",
      "Soy + vinegar + chilli sauce",
      "Spring onion",
      "Oil for frying"
    ],
    steps:[
      "Mix veggies with flour to form dough.",
      "Shape small balls & deep fry until crisp.",
      "Make sauce with garlic, soy, vinegar & chilli.",
      "Add veg balls & toss well to coat."
    ],
    chefTips:[
      "Batter must be thick — runny mix breaks while frying.",
      "Serve immediately for crisp texture.",
      "Add a slurry to convert into gravy-style manchurian."
    ],
    serveWith:"Best paired with fried rice or chowmein.",
    variations:[
      "Make gravy version by adding water + cornflour slurry.",
      "Paneer/Chicken Manchurian versions available.",
      "Add sesame oil for smoky street-style flavour."
    ],
    nutrition:"Veg & fibre-rich but fried — enjoy moderately."
  },

  {
    name:"Chowmein",
    img:"../images/noodles.jpg",
    time:"20 mins", servings:"2",
    ingredients:[
      "Boiled noodles (80% cooked)",
      "Capsicum, cabbage, carrot, beans",
      "Soy sauce + vinegar + chilli sauce",
      "Black pepper, salt",
      "Oil + spring onion greens"
    ],
    steps:[
      "Boil noodles & drizzle oil to avoid sticking.",
      "Stir fry veggies on high flame for crunch.",
      "Add sauces + pepper then toss noodles in.",
      "Stir fry for 2–3 mins and serve hot."
    ],
    chefTips:[
      "High flame cooking = authentic Indo-Chinese flavour.",
      "Add little butter at end for glossy finish.",
      "Use wide pan/wok for better tossing."
    ],
    serveWith:"Serve with Manchurian or chilli potatoes.",
    variations:[
      "Add egg/chicken for non-veg version.",
      "Add sesame seeds for toasted flavour.",
      "Make spicy version by adding chilli oil."
    ],
    nutrition:"Rich in carbs, quick energy food — moderate consumption."
  }
],


nepal:[
  {
    name:"Momos",
    img:"../images/momo.jpg",
    time:"45 mins", servings:"12–16 momos",
    ingredients:[
      "Momo dough (all-purpose flour + salt + water)",
      "Filling – Cabbage finely chopped",
      "Carrot grated",
      "Spring onion",
      "Ginger-garlic paste",
      "Salt + pepper",
      "Oil (optional for sauté)"
    ],
    steps:[
      "Prepare soft dough using flour & water. Rest 15 mins.",
      "Mix all veggies with seasoning to make stuffing.",
      "Roll small dough balls into thin circles.",
      "Fill 1 spoon stuffing & fold in pleated momo shape.",
      "Steam in steamer for 10–12 mins until shiny & soft."
    ],
    chefTips:[
      "Do not overstuff, else momo will break while folding.",
      "Cover dough with cloth to prevent drying."
    ],
    serveWith:"Serve hot with spicy tomato momo chutney.",
    variations:[
      "Paneer/chicken momos can be made with same dough.",
      "Tandoori Momos: Toss in tandoori masala + butter + grill."
    ],
    nutrition:"Steamed version is light & healthy; fried momos more caloric."
  },

  {
    name:"Thukpa",
    img:"../images/thukpa.jpg",
    time:"35 mins", servings:"2 bowls",
    ingredients:[
      "Boiled noodles",
      "Carrot + cabbage + capsicum shredded",
      "Onion + garlic finely chopped",
      "Vegetable stock/water",
      "Soy sauce + pepper + salt",
      "Oil + green chillies",
      "Spring onion garnish"
    ],
    steps:[
      "Heat oil, add garlic, onion & sauté till aromatic.",
      "Add veggies & cook lightly — keep them crunchy.",
      "Pour stock/water + sauces & simmer 5 mins.",
      "Add noodles & boil for 2–3 mins on medium flame.",
      "Serve hot, garnish with spring onions."
    ],
    chefTips:[
      "Use homemade stock for rich authentic flavour.",
      "Squeeze a few drops of lemon before serving."
    ],
    serveWith:"Served as a warm comfort soup — perfect for winter.",
    variations:[
      "Add egg/chicken for protein rich non-veg version.",
      "Spicy version → add chilli oil or schezwan."
    ],
    nutrition:"Light, nourishing & hydrating — great for digestion."
  }
],


italy:[

  {
    name:"Pizza Margherita",
    img:"../images/pizza-margerita.jpg",
    time:"50 mins", servings:"2 medium pizzas",
    ingredients:[
      "Pizza dough (flour + yeast + warm water + salt + olive oil)",
      "Tomato sauce (fresh or canned)",
      "Fresh mozzarella cheese",
      "Fresh basil leaves",
      "Olive oil (for drizzle)",
      "Salt + oregano"
    ],
    steps:[
      "Prepare soft dough, knead well & rest 1–1.5 hours until doubled.",
      "Roll dough into pizza base, brush with olive oil.",
      "Spread tomato sauce evenly & top with mozzarella slices.",
      "Bake 10–15 mins at high temp until edges crisp & cheese melts.",
      "Garnish with fresh basil + olive oil drizzle."
    ],
    chefTips:[
      "Hotter oven = better pizza (250°C+ recommended).",
      "Use fresh mozzarella for classic Italian taste."
    ],
    serveWith:"Serve sizzling hot with chilli flakes & oregano.",
    variations:[
      "Add mushrooms/olives for Veg Deluxe.",
      "Make thin crust or cheese burst as preference."
    ],
    nutrition:"Balanced — carbs + dairy, good for energy."
  },

  {
    name:"White Sauce Pasta",
    img:"../images/white-sauce-pasta.jpg",
    time:"30 mins", servings:"2 plates",
    ingredients:[
      "Pasta (penne/fusilli)",
      "Milk",
      "Butter",
      "All-purpose flour (maida)",
      "Cheese (optional extra)",
      "Salt + pepper + oregano + chilli flakes",
      "Garlic (optional for flavour)"
    ],
    steps:[
      "Boil pasta with salt until soft yet firm (al-dente).",
      "In pan melt butter → add flour → stir to smooth paste (roux).",
      "Slowly add milk while whisking until creamy white sauce forms.",
      "Add spices + cheese & mix pasta inside.",
      "Serve hot & garnish with herbs."
    ],
    chefTips:[
      "Add milk slowly to avoid lumps.",
      "Do not overcook pasta — keep bite intact."
    ],
    serveWith:"Perfect with garlic bread.",
    variations:[
      "Add broccoli/corn for veggie pasta.",
      "Alfredo style → add more cream & parmesan."
    ],
    nutrition:"Creamy & rich — high calories."
  },

  {
    name:"Red Sauce Pasta",
    img:"../images/red-sauce-pasta.jpg",
    time:"30 mins", servings:"2 plates",
    ingredients:[
      "Pasta",
      "Tomato puree or fresh tomatoes",
      "Butter/oil",
      "Garlic",
      "Salt, pepper, oregano",
      "Chilli flakes",
      "Cheese (optional)"
    ],
    steps:[
      "Boil pasta with salt & strain.",
      "Sauté garlic in butter → add tomato puree & cook.",
      "Add herbs & seasoning to make tangy red sauce.",
      "Mix pasta in sauce & toss for 2–3 mins.",
      "Serve hot with cheese sprinkle."
    ],
    chefTips:[
      "Add sugar pinch if tomatoes too sour.",
      "A dash of basil enhances taste greatly."
    ],
    serveWith:"Best with toasted garlic bread.",
    variations:[
      "Make Pink Sauce → mix white sauce + red sauce.",
      "Arrabbiata → add extra chilli."
    ],
    nutrition:"Moderate calories, lycopene rich."
  },

  {
    name:"Carbonara",
    img:"../images/proper-Spaghetti-Carbonara.jpg",
    time:"25 mins", servings:"2 plates",
    ingredients:[
      "Spaghetti",
      "Eggs",
      "Parmesan cheese",
      "Butter",
      "Bacon or mushrooms (veg alternative)",
      "Black pepper + salt"
    ],
    steps:[
      "Boil spaghetti until al-dente.",
      "Whisk eggs + parmesan to make creamy mixture.",
      "Sauté bacon/mushrooms lightly.",
      "Add hot spaghetti, remove flame → mix egg-cheese mix.",
      "Pepper generously & serve fresh."
    ],
    chefTips:[
      "Do not cook after adding eggs or sauce will scramble.",
      "Use only residual heat to thicken sauce."
    ],
    serveWith:"Serve warm topped with cheese.",
    variations:[
      "Veg version → skip bacon, add mushroom & spinach.",
      "Rich version → dash of cream."
    ],
    nutrition:"High protein & cheesy."
  },

  {
    name:"Lasagna",
    img:"../images/lasagna.jpg",
    time:"1 hr 10 mins", servings:"4 slices",
    ingredients:[
      "Lasagna sheets",
      "Tomato sauce",
      "White sauce (béchamel)",
      "Cheese layers",
      "Vegetables (or meat for non-veg option)",
      "Salt & herbs"
    ],
    steps:[
      "Pre-cook lasagna sheets.",
      "Layer: sauce → veggies → white sauce → cheese → repeat.",
      "Bake until top turns golden & bubbly.",
      "Let rest 10 mins before slicing."
    ],
    chefTips:[
      "Resting helps layers hold shape.",
      "Use mozzarella + parmesan for best melt."
    ],
    serveWith:"Serve warm with salad & garlic bread.",
    variations:[
      "Spinach corn lasagna for veg lovers.",
      "Meat lasagna for richer flavour."
    ],
    nutrition:"Calorie-dense, indulgent meal."
  }

],
usa:[

  {
    name:"Veggie Burger",
    img:"../images/veggie-burger.jpg",
    time:"35 mins", servings:"2 burgers",
    ingredients:[
      "Burger buns",
      "Veg patty (potato + peas + corn)",
      "Cheese slice optional",
      "Lettuce + tomato + onion rings",
      "Mayonnaise/Sauce/Ketchup",
      "Butter for toasting"
    ],
    steps:[
      "Toast buns with butter till slightly crisp.",
      "Cook veg patty on pan until golden on both sides.",
      "Spread mayo/ketchup mixture inside buns.",
      "Assemble with lettuce, patty, cheese & veggies.",
      "Close & serve warm."
    ],
    chefTips:[
      "Lightly crisp buns for restaurant style texture.",
      "Add peri-peri for spicier flavour."
    ],
    serveWith:"French fries + cold drink.",
    variations:[
      "Paneer/soya patty for protein boost.",
      "Cheese burst → add extra melted cheese!"
    ],
    nutrition:"Balanced meal with carbs + fibre."
  },

  {
    name:"Ham Burger",
    img:"../images/hamburger.jpg",
    time:"30 mins", servings:"2 burgers",
    ingredients:[
      "Burger buns",
      "Ham slices",
      "Cheese slice",
      "Lettuce + onion + tomato",
      "Mustard mayo sauce"
    ],
    steps:[
      "Toast buns with butter or grill lightly.",
      "Heat ham in pan 2–3 mins.",
      "Layer bun → lettuce → ham → cheese → onion → sauce.",
      "Close & press slightly to set."
    ],
    chefTips:[
      "Use smoked ham for richer flavour.",
      "Grill assembled burger for extra crunch."
    ],
    serveWith:"Best served with fries.",
    variations:[
      "Add egg for breakfast burger.",
      "Pickles enhance American flavour."
    ],
    nutrition:"High protein, moderate fats."
  },

  {
    name:"Hot Dog",
    img:"../images/hot-dog.jpg",
    time:"15 mins", servings:"2",
    ingredients:[
      "Hot dog buns",
      "Sausage",
      "Mustard + ketchup",
      "Onion + lettuce",
      "Butter"
    ],
    steps:[
      "Heat sausage in water or grill.",
      "Toast hot dog bun with butter.",
      "Place sausage inside & drizzle sauces.",
      "Top with onions/lettuce."
    ],
    chefTips:[
      "Grill sausage for smoky flavour.",
      "Add cheese & jalapeños for loaded version."
    ],
    serveWith:"Serve with fries & soda.",
    variations:[
      "Veg option → soya sausage.",
      "Cheese hot dog → melt cheese on top."
    ],
    nutrition:"Quick snack — high in protein."
  },

  {
    name:"Mac n Cheese",
    img:"../images/macncheese.jpg",
    time:"25 mins", servings:"2",
    ingredients:[
      "Macaroni pasta",
      "Cheddar cheese",
      "Butter + milk",
      "Flour (for roux)",
      "Salt + pepper",
      "Paprika optional"
    ],
    steps:[
      "Boil macaroni till soft.",
      "Make roux using butter + flour, add milk slowly.",
      "Add cheese & whisk to smooth sauce.",
      "Mix macaroni, sprinkle pepper & serve."
    ],
    chefTips:[
      "Use mix of cheddar + mozzarella for creamier taste.",
      "Add breadcrumbs on top & bake for crunchy top layer."
    ],
    serveWith:"Tastes great with garlic bread.",
    variations:[
      "Add veggies/chicken for full meal.",
      "Truffle oil drizzle → gourmet upgrade!"
    ],
    nutrition:"Rich & creamy comfort food."
  },

  {
    name:"Fried Chicken",
    img:"../images/Fried-chicken.jpg",
    time:"50 mins", servings:"4 pieces",
    ingredients:[
      "Chicken pieces",
      "Flour coating",
      "Buttermilk/curd for marination",
      "Spices: chilli, pepper, paprika",
      "Oil for deep fry"
    ],
    steps:[
      "Marinate chicken in buttermilk & spices 1 hr.",
      "Coat in seasoned flour mix.",
      "Deep fry on medium high flame until crispy.",
      "Drain & serve hot."
    ],
    chefTips:[
      "Double coat for extra crunchy crust.",
      "Let chicken rest after frying for juiciness."
    ],
    serveWith:"Coleslaw + fries — classic combo.",
    variations:[
      "Korean fried chicken → dip in gochujang glaze.",
      "Spicy Nashville → hot chilli butter drizzle."
    ],
    nutrition:"High protein but fried — moderation recommended."
  }

],


mexico:[

  {
    name:"Taco",
    img:"../images/taco.jpg",
    time:"25 mins", servings:"3–4 tacos",
    ingredients:[
      "Soft/Hard Tortilla shells",
      "Veg/bean/meat filling",
      "Lettuce shredded",
      "Tomato salsa",
      "Cheese grated",
      "Seasoning: paprika, oregano, salt",
      "Sour cream (optional)"
    ],
    steps:[
      "Warm tortilla on pan for 30 sec each side.",
      "Prepare filling using beans/veg/meat with spices.",
      "Add filling into tortilla & top with lettuce + salsa.",
      "Sprinkle cheese & fold gently."
    ],
    chefTips:[
      "Crisp tortilla slightly for better bite.",
      "Add lime squeeze — brings real Mexican flavour."
    ],
    serveWith:"Serve with salsa & guacamole dip.",
    variations:[
      "Soft tacos, hard shell tacos, cheese tacos.",
      "Paneer/chicken alternative filling works well."
    ],
    nutrition:"Balanced snack — veggies + carbs + protein."
  },

  {
    name:"Quesadilla",
    img:"../images/quesadila.jpg",
    time:"20 mins", servings:"2 quesadillas",
    ingredients:[
      "Tortilla wraps",
      "Cheese (mozzarella/cheddar)",
      "Veg mix or chicken/paneer",
      "Butter for roasting",
      "Salt + pepper + paprika"
    ],
    steps:[
      "Place cheese & filling over tortilla.",
      "Fold into half moon shape.",
      "Roast on buttered pan till golden & melted.",
      "Cut into wedges & serve."
    ],
    chefTips:[
      "Use two cheese types for extra pull.",
      "Press with spatula while roasting for crisp edges."
    ],
    serveWith:"Sour cream + salsa + cheese dip.",
    variations:[
      "Loaded version → add corn, bell peppers.",
      "Tandoori paneer quesadilla — fusion hit."
    ],
    nutrition:"Good protein from cheese & filling."
  },

  {
    name:"Burrito",
    img:"../images/burrietto.jpg",
    time:"30 mins", servings:"2 burritos",
    ingredients:[
      "Large tortilla sheets",
      "Rice + beans filling",
      "Cheese + salsa",
      "Veggies/Chicken optional",
      "Sour cream or mayo",
      "Seasonings"
    ],
    steps:[
      "Warm tortilla & spread filling inside.",
      "Add cheese, salsa & veggies.",
      "Fold sides & roll tightly.",
      "Toast lightly for sealed wrap."
    ],
    chefTips:[
      "Wrap in foil for restaurant-style burrito.",
      "Add guacamole for creamy version."
    ],
    serveWith:"Best with nachos & salsa.",
    variations:[
      "Breakfast burrito → add scrambled eggs.",
      "Chipotle-style rice & beans for authenticity."
    ],
    nutrition:"Heavy & filling meal — high carbs."
  },

  {
    name:"Guacamole",
    img:"../images/guacamole.jpg",
    time:"10 mins", servings:"1 bowl",
    ingredients:[
      "Ripe avocados",
      "Onion + tomato chopped",
      "Coriander + lime juice",
      "Salt + pepper",
      "Green chilli optional"
    ],
    steps:[
      "Mash avocado to creamy texture.",
      "Mix onion + tomato + coriander.",
      "Add lime & seasoning.",
      "Serve fresh immediately."
    ],
    chefTips:[
      "Add lime to prevent browning.",
      "Use ripe buttery avocados only."
    ],
    serveWith:"Tacos • Nachos • Toast • Burritos.",
    variations:[
      "Add pomegranate for a fun twist.",
      "Jalapeño = spicy Mexican flavour."
    ],
    nutrition:"Healthy fats — great for skin & energy."
  }

],

japan:[

  {
    name:"Sushi",
    img:"../images/sushi.jpg",
    time:"50 mins", servings:"20–24 sushi pieces",
    ingredients:[
      "Sushi rice (short grain)",
      "Nori seaweed sheets",
      "Cucumber/Avocado/Carrot strips",
      "Soy sauce + Wasabi + Pickled ginger",
      "Rice vinegar + Sugar + Salt",
      "Optional filling: Paneer/Chicken/Tofu"
    ],
    steps:[
      "Cook sushi rice & mix vinegar + sugar + salt while warm.",
      "Place nori sheet on bamboo mat, spread rice thinly.",
      "Keep fillings at one side & roll tightly.",
      "Cut into 6–8 pieces using sharp wet knife.",
      "Serve fresh with soy + ginger + wasabi."
    ],
    chefTips:[
      "Wet fingers while handling rice to avoid sticking.",
      "Roll tightly for clean professional look."
    ],
    serveWith:"Soy sauce + Wasabi + Pickled ginger.",
    variations:[
      "Veg Maki, California Roll (avocado + mayo), Tempura Roll.",
      "Add cream cheese for Philadelphia style."
    ],
    nutrition:"Low fat, healthy carbs, light digestible meal."
  },

  {
    name:"Ramen",
    img:"../images/ramen.jpg",
    time:"35–45 mins", servings:"2 bowls",
    ingredients:[
      "Noodles",
      "Vegetable or chicken broth",
      "Soy sauce + Garlic + Ginger",
      "Corn, mushrooms, bok choy",
      "Soft boiled egg (optional)",
      "Spring onion"
    ],
    steps:[
      "Prepare broth with soy, garlic & ginger simmered 15+ mins.",
      "Cook noodles separately — don't overboil.",
      "Assemble bowl → noodles → veggies → broth.",
      "Top with egg + spring onion."
    ],
    chefTips:[
      "Slow simmer broth for deeper umami flavour.",
      "Toast garlic in butter for upgraded taste."
    ],
    serveWith:"Side kimchi or fried tofu.",
    variations:[
      "Spicy ramen → add chilli oil or gochujang.",
      "Cheese ramen → mix cheese in broth."
    ],
    nutrition:"Warm, comfort meal — moderate calories."
  },

  {
    name:"Miso-soup",
    img:"../images/miso-soup.jpg",
    time:"20 mins", servings:"2 bowls",
    ingredients:[
      "Miso paste",
      "Vegetable broth",
      "Tofu cubes",
      "Seaweed (wakame)",
      "Green onions",
      "Soy sauce optional"
    ],
    steps:[
      "Heat broth gently (don't boil strongly).",
      "Dissolve miso paste slowly into hot broth.",
      "Add tofu & seaweed, simmer 2–3 mins.",
      "Garnish with spring onions & serve."
    ],
    chefTips:[
      "Never boil after adding miso — flavour weakens.",
      "Use soft tofu for authentic texture."
    ],
    serveWith:"Perfect starter for sushi meals.",
    variations:[
      "Add mushrooms for umami boost.",
      "Spicy miso → add chilli flakes."
    ],
    nutrition:"Low calorie, probiotic rich."
  }

],

korea:[

  {
    name:"Tteokbokki",
    img:"../images/tteokbokki.jpg",
    time:"25 mins", servings:"2 plates",
    ingredients:[
      "Korean rice cakes (tteok)",
      "Gochujang (Korean red chilli paste)",
      "Soy sauce + Sugar",
      "Garlic + Spring onion",
      "Fish cakes (optional)",
      "Sesame seeds for garnish"
    ],
    steps:[
      "Boil rice cakes in water 3–5 mins till soft.",
      "In a pan mix gochujang + soy + sugar & simmer.",
      "Add rice cakes + fish cake slices & mix well.",
      "Cook until sauce thick and glossy.",
      "Garnish with sesame & spring onion."
    ],
    chefTips:[
      "Add a little honey for sweet-spicy balance.",
      "Simmer longer for stickier restaurant-like glaze."
    ],
    serveWith:"Best with ramen + kimchi.",
    variations:[
      "Cheese Tteokbokki – melt cheese on top.",
      "Creamy version – add milk/cream to sauce."
    ],
    nutrition:"High carbs — energy rich & filling."
  },

  {
    name:"Kimchi",
    img:"../images/kimchi.jpg",
    time:"10 mins prep + fermentation", servings:"1 jar",
    ingredients:[
      "Napa cabbage",
      "Salt",
      "Korean red pepper flakes (gochugaru)",
      "Garlic + ginger paste",
      "Fish sauce (optional)",
      "Spring onions"
    ],
    steps:[
      "Salt cabbage & rest 2–3 hours until softened.",
      "Rinse & squeeze out water.",
      "Make paste: garlic + ginger + gochugaru + fish sauce.",
      "Coat cabbage leaves thoroughly.",
      "Pack in jar & ferment 1–3 days."
    ],
    chefTips:[
      "Longer fermentation = stronger tangy flavour.",
      "Refrigerate to stop fermentation anytime."
    ],
    serveWith:"Rice, ramen, BBQ platters.",
    variations:[
      "Radish kimchi (kkakdugi).",
      "Kimchi fried rice using leftover kimchi."
    ],
    nutrition:"Probiotic rich — excellent for gut health."
  },

  {
    name:"Mandu",
    img:"../images/mandu.jpg",
    time:"35 mins", servings:"10–14 dumplings",
    ingredients:[
      "Dumpling wrappers",
      "Veg/Chicken/Pork filling",
      "Garlic + soy + pepper",
      "Spring onion",
      "Oil for frying"
    ],
    steps:[
      "Mix filling ingredients well.",
      "Place spoon filling in wrapper & fold edges tightly.",
      "Steam/fry/pan-sear as preferred.",
      "Serve hot with dipping sauce."
    ],
    chefTips:[
      "Steam then pan-fry for crispy bottom & soft top.",
      "Wet wrapper edges to seal properly."
    ],
    serveWith:"Soy + vinegar + chilli dipping sauce.",
    variations:[
      "Kimchi Mandu — spicy filling version.",
      "Air fry for healthier snack."
    ],
    nutrition:"High protein dumplings, great for meals."
  }

],


thailand:[

  {
    name:"Tom Yum Soup",
    img:"../images/tom-yum-soup.jpg",
    time:"30 mins", servings:"2 bowls",
    ingredients:[
      "Vegetable/Chicken broth",
      "Lemongrass stalks crushed",
      "Galangal or ginger (sliced)",
      "Mushrooms sliced",
      "Thai red chilli paste",
      "Lime juice + fish/soy sauce",
      "Coriander for garnish"
    ],
    steps:[
      "Heat broth with lemongrass & ginger until aromatic.",
      "Add mushrooms & boil for 3–4 mins.",
      "Mix chilli paste + soy/fish sauce & simmer.",
      "Turn off flame & add lime juice before serving.",
      "Garnish with coriander leaves."
    ],
    chefTips:[
      "Add lime AFTER flame off — preserves fresh tangy taste.",
      "For creamy version add coconut milk."
    ],
    serveWith:"Serve hot as starter or with rice noodles.",
    variations:[
      "Tom Yum Goong — prawn version.",
      "Creamy Tom Yum — coconut milk twist."
    ],
    nutrition:"Low calorie, refreshing & immunity boosting."
  },

  {
    name:"Green Curry",
    img:"../images/green-curry.jpg",
    time:"40 mins", servings:"3 plates",
    ingredients:[
      "Coconut milk",
      "Green curry paste",
      "Vegetables/Chicken",
      "Thai basil leaves",
      "Salt + sugar balance",
      "Oil for cooking"
    ],
    steps:[
      "Heat oil & sauté curry paste 1–2 mins.",
      "Add coconut milk slowly & mix until fragrant.",
      "Add vegetables/meat & simmer till soft.",
      "Sprinkle basil & stir lightly.",
      "Serve with jasmine rice."
    ],
    chefTips:[
      "Don't boil too high — coconut can split.",
      "Basil adds authentic aroma."
    ],
    serveWith:"Best with steamed rice or flat noodles.",
    variations:[
      "Paneer/Tofu for veg-protein curry.",
      "Add bamboo shoots for original style."
    ],
    nutrition:"Rich creamy curry — moderate high calories."
  },

  {
    name:"Pad Thai",
    img:"../images/Authentic-Pad-Thai.jpg",
    time:"35 mins", servings:"2",
    ingredients:[
      "Flat rice noodles",
      "Veggies (bean sprouts, carrots)",
      "Peanuts crushed",
      "Soy sauce + tamarind pulp",
      "Eggs optional",
      "Spring onion"
    ],
    steps:[
      "Soak noodles in warm water until soft.",
      "Stir-fry veggies & add sauce mixture.",
      "Add noodles & toss 2–3 mins.",
      "Add peanuts + spring onion.",
      "Serve hot with lime wedge."
    ],
    chefTips:[
      "Tamarind gives real Pad Thai tang.",
      "Do not overcook noodles — keep chewy soft."
    ],
    serveWith:"Crushed peanuts + lime slice.",
    variations:[
      "Add prawns/chicken/egg version.",
      "Tofu for vegetarian authentic style."
    ],
    nutrition:"Balanced meal — protein + carbs."
  }

],

france:[

  {
    name:"Croissant",
    img:"../images/croissant.jpg",
    time:"3–4 hours (with resting)", servings:"6–8 croissants",
    ingredients:[
      "All-purpose flour",
      "Cold butter slabs (for lamination)",
      "Milk + sugar + yeast",
      "Salt",
      "Egg wash (for shine)"
    ],
    steps:[
      "Prepare dough with milk, sugar, yeast & rest 1 hour.",
      "Laminate dough with butter — fold & roll multiple layers.",
      "Chill dough between folds for flaky texture.",
      "Roll triangle sheets, shape into crescent & proof 45 mins.",
      "Brush egg wash & bake until golden brown & crisp."
    ],
    chefTips:[
      "Keep butter cold — key for flaky layers.",
      "Longer lamination = more layers = more flakiness."
    ],
    serveWith:"Coffee ☕ or hot chocolate.",
    variations:[
      "Chocolate filled croissant.",
      "Almond croissant — top with almond paste."
    ],
    nutrition:"High butter content — indulgent treat."
  },

  {
    name:"Soupe à l’oignon",
    img:"../images/Soupe à l’oignon.jpg",
    time:"55 mins", servings:"3 bowls",
    ingredients:[
      "Onions thinly sliced",
      "Butter + olive oil",
      "Vegetable/Chicken broth",
      "Bread slices toasted",
      "Cheese (Gruyère/any melt cheese)",
      "Salt + pepper"
    ],
    steps:[
      "Caramelize onions in butter on low heat until brown & sweet.",
      "Add broth & simmer 20 mins for deep flavour.",
      "Pour soup in bowl → add bread slice → top with cheese.",
      "Grill until cheese melts & turns golden.",
      "Serve hot & aromatic."
    ],
    chefTips:[
      "Slow caramelization is key — sweetness develops naturally.",
      "Broil cheese topping for restaurant-like presentation."
    ],
    serveWith:"Toasted baguette + butter.",
    variations:[
      "Add wine dash for authentic French depth.",
      "Veg/Chicken broth changes taste beautifully."
    ],
    nutrition:"Rich in antioxidants & comforting."
  },

  {
    name:"Escargots de Bourgogne",
    img:"../images/escargots.jpg",
    time:"40 mins", servings:"1 platter",
    ingredients:[
      "Snails cleaned",
      "Garlic butter mix",
      "Parsley chopped",
      "Salt + pepper",
      "Bread for serving"
    ],
    steps:[
      "Prepare garlic herb butter mixture.",
      "Fill snail shells generously with butter.",
      "Bake until sizzling & aromatic.",
      "Serve warm with fresh bread."
    ],
    chefTips:[
      "Garlic-butter quantity decides richness.",
      "Serve immediately — butter solidifies if cooled."
    ],
    serveWith:"Crispy baguette slices.",
    variations:[
      "Herb-butter mushroom version for vegetarian style.",
      "Add parmesan for creamy touch."
    ],
    nutrition:"High protein + butter rich."
  },

  {
    name:"Macarons",
    img:"../images/French-Macaron-Cookie.jpg",
    time:"2 hrs", servings:"12–18 pieces",
    ingredients:[
      "Almond flour",
      "Egg whites",
      "Powdered sugar",
      "Food colouring",
      "Filling: ganache/cream"
    ],
    steps:[
      "Beat egg whites until stiff peaks form.",
      "Fold with almond flour + sugar gently.",
      "Pipe small rounds & rest 30 mins for skin layer.",
      "Bake low heat until feet/rise appears.",
      "Sandwich with ganache/cream."
    ],
    chefTips:[
      "Macarons require gentle folding — don't overmix.",
      "Resting before baking forms proper 'macaron feet'."
    ],
    serveWith:"Tea parties, gifting desserts.",
    variations:[
      "Chocolate • Pistachio • Raspberry • Coffee cream.",
      "Two-tone swirl colours for aesthetic effect."
    ],
    nutrition:"Sweet & light — treat sized portion."
  }
],
}; //🔥 finally closes dishesData fully


function loadRegions(){
    let c=document.getElementById("countrySelect").value,
        regionBox=document.getElementById("regionBox"),
        regionSelect=document.getElementById("regionSelect"),
        recipes=document.getElementById("recipes");

    recipes.innerHTML="";
    regionSelect.innerHTML=`<option value="">📍 Select Indian Region</option>`;

    if(c==="india"){
        regionBox.style.display="block";
        indianRegions.forEach(r=> regionSelect.innerHTML+=`<option value="${r.value}">${r.label}</option>`);
    }
    else{
        regionBox.style.display="none";
        dishesData[c].forEach(d=> recipes.innerHTML+=card(c,d.name,d.img));
    }
}


/*********************** SHOW INDIA REGION ***********************/
function showRecipes(){
    let r=document.getElementById("regionSelect").value,
        print=document.getElementById("recipes");
    print.innerHTML="";
    if(!r) return;
    dishesData.india[r].forEach(d=> print.innerHTML+=card("india",d.name,d.img));
}

function card(country,name,img){
return `<div class="recipe-card" onclick="showRecipe('${country}','${name}')">
<img src="${img}"><h3>${name}</h3></div>`
}


/*********************** SEARCH FUNCTION ***********************/
function searchRecipe(){
    let s=document.getElementById("searchInput").value.toLowerCase().trim(),
        result=null,country=null;

    for(let k in dishesData){
        if(k==="india"){
            for(let r in dishesData.india){
                dishesData.india[r].forEach(d=>{if(d.name.toLowerCase().includes(s)){result=d;country="india"}})
            }
        } else dishesData[k].forEach(d=>{if(d.name.toLowerCase().includes(s)){result=d;country=k}})
    }
    result?showRecipe(country,result.name):alert("No recipe found");
}


/*********************** MODAL VIEW ***********************/
function showRecipe(c,n){
    let d=(c==="india")?
        (()=>{for(let r in dishesData.india){let x=dishesData.india[r].find(y=>y.name===n);if(x)return x}})()
        :dishesData[c].find(x=>x.name===n);

    modalTitle.innerText=d.name;
    modalImg.src=d.img;

    modalIngredients.innerHTML=d.ingredients.map(i=>`<li>${i}</li>`).join("");
    modalSteps.innerHTML=d.steps.map(i=>`<li>${i}</li>`).join("");

    box(chefTipsBox,chefTipsList,d.chefTips,true);
    box(serveWithBox,serveWithText,d.serveWith,false);
    box(variationsBox,variationsList,d.variations,true);
    box(nutritionBox,nutritionText,d.nutrition,false);

    recipeModal.classList.add("active");
}

function box(b,t,data,list){
    if(!data){b.style.display="none";return}
    b.style.display="block";
    t.innerHTML=list?data.map(v=>`<li>${v}</li>`).join(""):data;
}

function closeModal(){recipeModal.classList.remove("active")}


/*********************** DARK MODE ***********************/
themeToggle.onclick=()=>{
document.body.classList.toggle("dark");
localStorage.setItem("theme",document.body.classList.contains("dark")?"dark":"light");
themeToggle.innerText=document.body.classList.contains("dark")?"☀":"🌙";
}

if(localStorage.getItem("theme")==="dark"){
document.body.classList.add("dark");themeToggle.innerText="☀";
}


/*********************** VOICE SEARCH ***********************/
voiceSearchBtn.onclick=()=>{
if(!("webkitSpeechRecognition"in window)) return alert("Use Chrome");
let r=new webkitSpeechRecognition();r.lang="en-US";r.start();
voiceSearchBtn.innerText="🎧 Listening...";
r.onresult=e=>{searchInput.value=e.results[0][0].transcript;voiceSearchBtn.innerText="🎤";searchRecipe();}
r.onerror=()=>{voiceSearchBtn.innerText="🎤";alert("Try Again")}
};
