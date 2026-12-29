// LLM-estimated boards (v4 pop-culture pass, Dec 28, 2026) — 27 boards / 189 prompts.
//
// Provenance: prompts and answer distributions are LLM-generated estimates
// of what a US audience would most commonly say (Krillion-style
// precomputation, inverted for consensus), NOT surveyed responses. Counts
// are estimated percentage shares out of 100. They are priors: a later phase
// replaces/blends them with real player guess data as it accumulates.
//
// v3 difficulty design (Ryan: old boards too basic, top answer too obvious):
// specific scenario prompts with several plausible rivals, flatter
// distributions (top share 18-38%, mean ~28% vs ~45% before), 6-8 answer
// clusters per prompt, generous aliases, and a difficulty ramp inside every
// board (Q1-2 medium, Q3-5 hard, Q6-7 hardest; top share non-increasing
// across the seven questions). Enforced by scripts/validate-boards.mjs.
//
// v4 topic mix (Ryan: questions "a bit odd, not super easy" — more
// celebrities, sports, current events): 81 of the 189 estimated prompts
// (3 per board) were replaced with celebrity / sports / movies-TV / music /
// games / current-life (streaming, phones, social media) prompts, taking
// those categories from ~10/210 prompts overall to 91/210 (~43%). Each
// replacement keeps its slot's exact top share, so every board's difficulty
// ramp is unchanged; distributions reuse the board set's existing share
// patterns for that top. Topics are evergreen (established stars/athletes,
// no politics, nothing that expires in weeks) and celebrity clusters carry
// first/last/full-name aliases. See docs-estimated-boards-qa.md.
import type { BoardData } from "./boards";

export const estimatedBoards: BoardData[] = [
 [
  {
   "prompt": "Name something you'd grab from the fridge for a midnight snack",
   "responses": [
    {
     "label": "leftovers",
     "count": 36,
     "aliases": [
      "leftover pizza",
      "cold pizza"
     ]
    },
    {
     "label": "cheese",
     "count": 23,
     "aliases": [
      "cheese stick",
      "string cheese"
     ]
    },
    {
     "label": "ice cream",
     "count": 16,
     "aliases": [
      "gelato"
     ]
    },
    {
     "label": "sandwich",
     "count": 11,
     "aliases": [
      "pb and j",
      "peanut butter sandwich"
     ]
    },
    {
     "label": "milk",
     "count": 7,
     "aliases": [
      "glass of milk",
      "chocolate milk"
     ]
    },
    {
     "label": "pickles",
     "count": 4,
     "aliases": [
      "pickle"
     ]
    },
    {
     "label": "fruit",
     "count": 3,
     "aliases": [
      "apple",
      "grapes"
     ]
    }
   ]
  },
  {
   "prompt": "Name a sport that's way harder than it looks on TV",
   "responses": [
    {
     "label": "golf",
     "count": 33,
     "aliases": [
      "playing golf",
      "golfing"
     ]
    },
    {
     "label": "gymnastics",
     "count": 22,
     "aliases": [
      "gymnast",
      "gymnasts"
     ]
    },
    {
     "label": "figure skating",
     "count": 17,
     "aliases": [
      "ice skating",
      "skating"
     ]
    },
    {
     "label": "tennis",
     "count": 12,
     "aliases": [
      "playing tennis",
      "tennis match"
     ]
    },
    {
     "label": "ice hockey",
     "count": 8,
     "aliases": [
      "hockey",
      "nhl"
     ]
    },
    {
     "label": "baseball",
     "count": 5,
     "aliases": [
      "hitting a baseball",
      "mlb"
     ]
    },
    {
     "label": "surfing",
     "count": 3,
     "aliases": [
      "surf",
      "catching waves"
     ]
    }
   ]
  },
  {
   "prompt": "Name something that makes a hotel room feel fancy",
   "responses": [
    {
     "label": "big bathtub",
     "count": 31,
     "aliases": [
      "soaking tub",
      "jacuzzi tub"
     ]
    },
    {
     "label": "room service",
     "count": 24,
     "aliases": [
      "ordering room service"
     ]
    },
    {
     "label": "plush robe",
     "count": 16,
     "aliases": [
      "bathrobe",
      "fluffy robe"
     ]
    },
    {
     "label": "balcony",
     "count": 11,
     "aliases": [
      "view",
      "balcony view"
     ]
    },
    {
     "label": "minibar",
     "count": 8,
     "aliases": [
      "mini bar"
     ]
    },
    {
     "label": "fancy toiletries",
     "count": 6,
     "aliases": [
      "free toiletries",
      "nice shampoo"
     ]
    },
    {
     "label": "king bed",
     "count": 4,
     "aliases": [
      "huge bed",
      "big bed"
     ]
    }
   ]
  },
  {
   "prompt": "Name a reason a flight gets delayed",
   "responses": [
    {
     "label": "weather",
     "count": 29,
     "aliases": [
      "storm",
      "snow",
      "rain"
     ]
    },
    {
     "label": "mechanical issue",
     "count": 23,
     "aliases": [
      "maintenance",
      "plane problem"
     ]
    },
    {
     "label": "late crew",
     "count": 17,
     "aliases": [
      "crew late",
      "no pilot"
     ]
    },
    {
     "label": "late incoming plane",
     "count": 13,
     "aliases": [
      "plane arrived late"
     ]
    },
    {
     "label": "air traffic",
     "count": 8,
     "aliases": [
      "traffic congestion"
     ]
    },
    {
     "label": "paperwork",
     "count": 6,
     "aliases": [
      "fuel",
      "refueling"
     ]
    },
    {
     "label": "passenger issue",
     "count": 4,
     "aliases": [
      "missing passenger"
     ]
    }
   ]
  },
  {
   "prompt": "Name something people argue about in a group chat",
   "responses": [
    {
     "label": "where to eat",
     "count": 26,
     "aliases": [
      "restaurant choice",
      "what restaurant"
     ]
    },
    {
     "label": "plans",
     "count": 21,
     "aliases": [
      "when to meet",
      "what time",
      "scheduling"
     ]
    },
    {
     "label": "cricket rules",
     "count": 17,
     "aliases": [
      "cricket",
      "the rules of cricket"
     ]
    },
    {
     "label": "sports",
     "count": 14,
     "aliases": [
      "game",
      "the game"
     ]
    },
    {
     "label": "money",
     "count": 9,
     "aliases": [
      "splitting the bill",
      "who pays"
     ]
    },
    {
     "label": "movies",
     "count": 7,
     "aliases": [
      "what to watch"
     ]
    },
    {
     "label": "memes",
     "count": 6,
     "aliases": [
      "funny pictures"
     ]
    }
   ]
  },
  {
   "prompt": "Name a celebrity chef people actually cook from",
   "responses": [
    {
     "label": "Gordon Ramsay",
     "count": 23,
     "aliases": [
      "gordon",
      "ramsay"
     ]
    },
    {
     "label": "Martha Stewart",
     "count": 19,
     "aliases": [
      "martha",
      "stewart"
     ]
    },
    {
     "label": "Ina Garten",
     "count": 17,
     "aliases": [
      "ina",
      "barefoot contessa"
     ]
    },
    {
     "label": "Ree Drummond",
     "count": 14,
     "aliases": [
      "ree",
      "pioneer woman"
     ]
    },
    {
     "label": "Bobby Flay",
     "count": 11,
     "aliases": [
      "bobby",
      "flay"
     ]
    },
    {
     "label": "Guy Fieri",
     "count": 9,
     "aliases": [
      "guy",
      "fieri"
     ]
    },
    {
     "label": "Jamie Oliver",
     "count": 7,
     "aliases": [
      "jamie",
      "oliver"
     ]
    }
   ]
  },
  {
   "prompt": "Name something every streaming service does that annoys people",
   "responses": [
    {
     "label": "raises prices",
     "count": 21,
     "aliases": [
      "price hikes",
      "keeps raising the price"
     ]
    },
    {
     "label": "removes favorite shows",
     "count": 18,
     "aliases": [
      "takes shows away",
      "shows disappear"
     ]
    },
    {
     "label": "adds ads",
     "count": 16,
     "aliases": [
      "commercials",
      "ads on paid plans"
     ]
    },
    {
     "label": "cancels shows early",
     "count": 14,
     "aliases": [
      "cancels good shows",
      "cancelled after one season"
     ]
    },
    {
     "label": "cracks down on password sharing",
     "count": 12,
     "aliases": [
      "password sharing crackdown",
      "no sharing passwords"
     ]
    },
    {
     "label": "autoplay previews",
     "count": 10,
     "aliases": [
      "autoplays trailers",
      "loud previews"
     ]
    },
    {
     "label": "makes it hard to cancel",
     "count": 9,
     "aliases": [
      "hard to cancel",
      "hidden cancel button"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name something students do the night before an exam",
   "responses": [
    {
     "label": "cram",
     "count": 35,
     "aliases": [
      "cramming",
      "study all night"
     ]
    },
    {
     "label": "panic",
     "count": 23,
     "aliases": [
      "stress",
      "freak out"
     ]
    },
    {
     "label": "make flashcards",
     "count": 16,
     "aliases": [
      "flash cards",
      "notes"
     ]
    },
    {
     "label": "drink coffee",
     "count": 11,
     "aliases": [
      "energy drinks",
      "caffeine"
     ]
    },
    {
     "label": "sleep early",
     "count": 7,
     "aliases": [
      "get sleep",
      "go to bed"
     ]
    },
    {
     "label": "pray",
     "count": 5,
     "aliases": [
      "hope for luck"
     ]
    },
    {
     "label": "give up",
     "count": 3,
     "aliases": [
      "watch tv",
      "play games"
     ]
    }
   ]
  },
  {
   "prompt": "Name a TV show people rewatch over and over",
   "responses": [
    {
     "label": "The Office",
     "count": 32,
     "aliases": [
      "office",
      "dunder mifflin"
     ]
    },
    {
     "label": "Friends",
     "count": 24,
     "aliases": [
      "friends tv show",
      "central perk"
     ]
    },
    {
     "label": "Seinfeld",
     "count": 16,
     "aliases": [
      "seinfeld show",
      "jerry seinfeld"
     ]
    },
    {
     "label": "Parks and Recreation",
     "count": 11,
     "aliases": [
      "parks and rec",
      "parks recreation"
     ]
    },
    {
     "label": "Grey's Anatomy",
     "count": 8,
     "aliases": [
      "greys anatomy",
      "grey anatomy"
     ]
    },
    {
     "label": "Breaking Bad",
     "count": 5,
     "aliases": [
      "breaking bad show",
      "walter white show"
     ]
    },
    {
     "label": "Gilmore Girls",
     "count": 4,
     "aliases": [
      "gilmore",
      "stars hollow"
     ]
    }
   ]
  },
  {
   "prompt": "Name an athlete even non-fans know",
   "responses": [
    {
     "label": "LeBron James",
     "count": 30,
     "aliases": [
      "lebron",
      "king james"
     ]
    },
    {
     "label": "Michael Jordan",
     "count": 22,
     "aliases": [
      "jordan",
      "mj"
     ]
    },
    {
     "label": "Tom Brady",
     "count": 18,
     "aliases": [
      "brady",
      "tb12"
     ]
    },
    {
     "label": "Serena Williams",
     "count": 12,
     "aliases": [
      "serena",
      "serena williams tennis"
     ]
    },
    {
     "label": "Tiger Woods",
     "count": 8,
     "aliases": [
      "tiger",
      "woods"
     ]
    },
    {
     "label": "Simone Biles",
     "count": 6,
     "aliases": [
      "simone",
      "biles"
     ]
    },
    {
     "label": "Cristiano Ronaldo",
     "count": 4,
     "aliases": [
      "ronaldo",
      "cr7"
     ]
    }
   ]
  },
  {
   "prompt": "Name a reason a meeting could have been an email",
   "responses": [
    {
     "label": "status updates",
     "count": 28,
     "aliases": [
      "updates",
      "reporting"
     ]
    },
    {
     "label": "one person talking",
     "count": 22,
     "aliases": [
      "monologue",
      "lecture"
     ]
    },
    {
     "label": "no agenda",
     "count": 17,
     "aliases": [
      "no plan",
      "no purpose"
     ]
    },
    {
     "label": "scheduling",
     "count": 13,
     "aliases": [
      "calendar",
      "scheduling another meeting"
     ]
    },
    {
     "label": "introductions",
     "count": 9,
     "aliases": [
      "intros",
      "icebreaker"
     ]
    },
    {
     "label": "reading slides aloud",
     "count": 6,
     "aliases": [
      "slides",
      "powerpoint"
     ]
    },
    {
     "label": "announcements",
     "count": 5,
     "aliases": [
      "news",
      "announcement"
     ]
    }
   ]
  },
  {
   "prompt": "Name something that makes a first date awkward",
   "responses": [
    {
     "label": "ex talk",
     "count": 25,
     "aliases": [
      "talking about ex",
      "ex girlfriend",
      "ex boyfriend"
     ]
    },
    {
     "label": "phone checking",
     "count": 20,
     "aliases": [
      "phone",
      "texting"
     ]
    },
    {
     "label": "splitting bill debate",
     "count": 17,
     "aliases": [
      "who pays",
      "bill"
     ]
    },
    {
     "label": "long silences",
     "count": 15,
     "aliases": [
      "awkward silence",
      "no conversation"
     ]
    },
    {
     "label": "bad breath",
     "count": 11,
     "aliases": [
      "food in teeth"
     ]
    },
    {
     "label": "arriving late",
     "count": 7,
     "aliases": [
      "late"
     ]
    },
    {
     "label": "oversharing",
     "count": 5,
     "aliases": [
      "too much info",
      "tmi"
     ]
    }
   ]
  },
  {
   "prompt": "Name a song everyone at a wedding dances to",
   "responses": [
    {
     "label": "Cupid Shuffle",
     "count": 24,
     "aliases": [
      "cupid shuffle song",
      "to the right to the right"
     ]
    },
    {
     "label": "Cha Cha Slide",
     "count": 19,
     "aliases": [
      "cha cha",
      "cha cha slide song"
     ]
    },
    {
     "label": "YMCA",
     "count": 16,
     "aliases": [
      "ymca song",
      "y m c a"
     ]
    },
    {
     "label": "September",
     "count": 14,
     "aliases": [
      "september song",
      "earth wind and fire september"
     ]
    },
    {
     "label": "Dancing Queen",
     "count": 11,
     "aliases": [
      "dancing queen abba",
      "abba dancing queen"
     ]
    },
    {
     "label": "Uptown Funk",
     "count": 9,
     "aliases": [
      "uptown funk song",
      "bruno mars uptown funk"
     ]
    },
    {
     "label": "Mr. Brightside",
     "count": 7,
     "aliases": [
      "mr brightside",
      "mister brightside"
     ]
    }
   ]
  },
  {
   "prompt": "Name something people do with a lottery ticket before checking it",
   "responses": [
    {
     "label": "dream about quitting job",
     "count": 21,
     "aliases": [
      "quit job",
      "retire"
     ]
    },
    {
     "label": "pick house",
     "count": 18,
     "aliases": [
      "dream house",
      "house hunt"
     ]
    },
    {
     "label": "plan vacation",
     "count": 16,
     "aliases": [
      "travel plans",
      "trip"
     ]
    },
    {
     "label": "hide it",
     "count": 14,
     "aliases": [
      "put in drawer",
      "safe place"
     ]
    },
    {
     "label": "tell nobody",
     "count": 12,
     "aliases": [
      "keep secret"
     ]
    },
    {
     "label": "scratch slowly",
     "count": 10,
     "aliases": [
      "scratch off slowly"
     ]
    },
    {
     "label": "check numbers twice",
     "count": 9,
     "aliases": [
      "double check"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name something people do when the first snow falls",
   "responses": [
    {
     "label": "take photos",
     "count": 34,
     "aliases": [
      "pictures",
      "post photos"
     ]
    },
    {
     "label": "drive slower",
     "count": 24,
     "aliases": [
      "careful driving",
      "slow down"
     ]
    },
    {
     "label": "make hot chocolate",
     "count": 15,
     "aliases": [
      "cocoa",
      "soup"
     ]
    },
    {
     "label": "check school closures",
     "count": 11,
     "aliases": [
      "snow day watch",
      "closures"
     ]
    },
    {
     "label": "shovel",
     "count": 7,
     "aliases": [
      "clear sidewalk",
      "salt driveway"
     ]
    },
    {
     "label": "build snowman",
     "count": 5,
     "aliases": [
      "snowball fight"
     ]
    },
    {
     "label": "complain",
     "count": 4,
     "aliases": [
      "gripe about winter"
     ]
    }
   ]
  },
  {
   "prompt": "Name a famous person people would want as a neighbor",
   "responses": [
    {
     "label": "Tom Hanks",
     "count": 32,
     "aliases": [
      "hanks",
      "tom"
     ]
    },
    {
     "label": "Dolly Parton",
     "count": 24,
     "aliases": [
      "dolly",
      "parton"
     ]
    },
    {
     "label": "Keanu Reeves",
     "count": 16,
     "aliases": [
      "keanu",
      "reeves"
     ]
    },
    {
     "label": "Jennifer Aniston",
     "count": 11,
     "aliases": [
      "aniston",
      "jennifer"
     ]
    },
    {
     "label": "Dwayne Johnson",
     "count": 8,
     "aliases": [
      "the rock",
      "dwayne the rock johnson"
     ]
    },
    {
     "label": "Ryan Reynolds",
     "count": 5,
     "aliases": [
      "reynolds",
      "ryan"
     ]
    },
    {
     "label": "Mr. Rogers",
     "count": 4,
     "aliases": [
      "fred rogers",
      "mister rogers"
     ]
    }
   ]
  },
  {
   "prompt": "Name something that makes a classroom feel chaotic",
   "responses": [
    {
     "label": "substitute teacher",
     "count": 30,
     "aliases": [
      "sub teacher",
      "substitute"
     ]
    },
    {
     "label": "Friday afternoon",
     "count": 22,
     "aliases": [
      "friday",
      "before break"
     ]
    },
    {
     "label": "group projects",
     "count": 18,
     "aliases": [
      "group work"
     ]
    },
    {
     "label": "fire drill",
     "count": 12,
     "aliases": [
      "alarm",
      "drill"
     ]
    },
    {
     "label": "class pet escaped",
     "count": 8,
     "aliases": [
      "hamster loose"
     ]
    },
    {
     "label": "sugar rush",
     "count": 6,
     "aliases": [
      "cupcakes",
      "birthday treats"
     ]
    },
    {
     "label": "rain indoors recess",
     "count": 4,
     "aliases": [
      "indoor recess"
     ]
    }
   ]
  },
  {
   "prompt": "Name a thing people do with a gift card",
   "responses": [
    {
     "label": "forget in wallet",
     "count": 27,
     "aliases": [
      "forgot it",
      "wallet"
     ]
    },
    {
     "label": "spend immediately",
     "count": 22,
     "aliases": [
      "use right away",
      "shopping spree"
     ]
    },
    {
     "label": "save for sale",
     "count": 18,
     "aliases": [
      "wait for sale"
     ]
    },
    {
     "label": "regift",
     "count": 13,
     "aliases": [
      "give away",
      "pass along"
     ]
    },
    {
     "label": "buy something practical",
     "count": 9,
     "aliases": [
      "groceries",
      "essentials"
     ]
    },
    {
     "label": "lose it",
     "count": 6,
     "aliases": [
      "lost card"
     ]
    },
    {
     "label": "check balance repeatedly",
     "count": 5,
     "aliases": [
      "balance check"
     ]
    }
   ]
  },
  {
   "prompt": "Name a video game people have played for years without finishing",
   "responses": [
    {
     "label": "Skyrim",
     "count": 25,
     "aliases": [
      "elder scrolls skyrim",
      "the elder scrolls v"
     ]
    },
    {
     "label": "Grand Theft Auto V",
     "count": 20,
     "aliases": [
      "gta v",
      "gta 5"
     ]
    },
    {
     "label": "Minecraft",
     "count": 17,
     "aliases": [
      "minecraft game",
      "crafting game"
     ]
    },
    {
     "label": "Zelda: Breath of the Wild",
     "count": 15,
     "aliases": [
      "breath of the wild",
      "botw"
     ]
    },
    {
     "label": "The Witcher 3",
     "count": 11,
     "aliases": [
      "witcher 3",
      "witcher"
     ]
    },
    {
     "label": "Red Dead Redemption 2",
     "count": 7,
     "aliases": [
      "red dead 2",
      "rdr2"
     ]
    },
    {
     "label": "Elden Ring",
     "count": 5,
     "aliases": [
      "elden ring game",
      "elden"
     ]
    }
   ]
  },
  {
   "prompt": "Name a reason a movie sequel disappoints",
   "responses": [
    {
     "label": "recast actors",
     "count": 23,
     "aliases": [
      "new actors",
      "different cast"
     ]
    },
    {
     "label": "same plot",
     "count": 19,
     "aliases": [
      "rehash",
      "copy"
     ]
    },
    {
     "label": "too long",
     "count": 16,
     "aliases": [
      "runtime",
      "bloated"
     ]
    },
    {
     "label": "bad CGI",
     "count": 14,
     "aliases": [
      "special effects",
      "cgi"
     ]
    },
    {
     "label": "beloved character dies",
     "count": 11,
     "aliases": [
      "character death"
     ]
    },
    {
     "label": "cash grab feeling",
     "count": 9,
     "aliases": [
      "money grab",
      "rushed"
     ]
    },
    {
     "label": "no heart",
     "count": 8,
     "aliases": [
      "soulless",
      "missing magic"
     ]
    }
   ]
  },
  {
   "prompt": "Name a sport you'd only watch during the Olympics",
   "responses": [
    {
     "label": "gymnastics",
     "count": 21,
     "aliases": [
      "gymnast",
      "gymnasts"
     ]
    },
    {
     "label": "figure skating",
     "count": 18,
     "aliases": [
      "ice skating",
      "skating"
     ]
    },
    {
     "label": "swimming",
     "count": 16,
     "aliases": [
      "swim races",
      "olympic swimming"
     ]
    },
    {
     "label": "curling",
     "count": 14,
     "aliases": [
      "curling stones",
      "shuffleboard on ice"
     ]
    },
    {
     "label": "track and field",
     "count": 12,
     "aliases": [
      "track",
      "sprinting"
     ]
    },
    {
     "label": "diving",
     "count": 10,
     "aliases": [
      "platform diving",
      "springboard diving"
     ]
    },
    {
     "label": "volleyball",
     "count": 9,
     "aliases": [
      "beach volleyball",
      "indoor volleyball"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name a food that tastes better the next day",
   "responses": [
    {
     "label": "pizza",
     "count": 35,
     "aliases": [
      "leftover pizza",
      "cold pizza"
     ]
    },
    {
     "label": "chili",
     "count": 24,
     "aliases": [
      "chili con carne"
     ]
    },
    {
     "label": "lasagna",
     "count": 15,
     "aliases": [
      "pasta bake"
     ]
    },
    {
     "label": "soup",
     "count": 11,
     "aliases": [
      "stew"
     ]
    },
    {
     "label": "fried chicken",
     "count": 7,
     "aliases": [
      "cold chicken"
     ]
    },
    {
     "label": "curry",
     "count": 5,
     "aliases": [
      "indian food"
     ]
    },
    {
     "label": "spaghetti",
     "count": 3,
     "aliases": [
      "pasta"
     ]
    }
   ]
  },
  {
   "prompt": "Name something you do while waiting for water to boil",
   "responses": [
    {
     "label": "check your phone",
     "count": 32,
     "aliases": [
      "scroll phone",
      "look at phone"
     ]
    },
    {
     "label": "prep ingredients",
     "count": 23,
     "aliases": [
      "chop vegetables",
      "cut veggies"
     ]
    },
    {
     "label": "wash dishes",
     "count": 16,
     "aliases": [
      "clean up"
     ]
    },
    {
     "label": "stare at the pot",
     "count": 12,
     "aliases": [
      "watch the pot",
      "watch water"
     ]
    },
    {
     "label": "set the table",
     "count": 8,
     "aliases": [
      "get plates out"
     ]
    },
    {
     "label": "snack",
     "count": 5,
     "aliases": [
      "eat a snack"
     ]
    },
    {
     "label": "dance",
     "count": 4,
     "aliases": [
      "sing"
     ]
    }
   ]
  },
  {
   "prompt": "Name an app people open first thing in the morning",
   "responses": [
    {
     "label": "Instagram",
     "count": 30,
     "aliases": [
      "insta",
      "ig"
     ]
    },
    {
     "label": "TikTok",
     "count": 22,
     "aliases": [
      "tik tok",
      "tiktok app"
     ]
    },
    {
     "label": "email",
     "count": 18,
     "aliases": [
      "gmail",
      "inbox"
     ]
    },
    {
     "label": "weather app",
     "count": 12,
     "aliases": [
      "weather",
      "forecast"
     ]
    },
    {
     "label": "Facebook",
     "count": 8,
     "aliases": [
      "facebook app",
      "fb"
     ]
    },
    {
     "label": "news app",
     "count": 6,
     "aliases": [
      "news",
      "headlines"
     ]
    },
    {
     "label": "text messages",
     "count": 4,
     "aliases": [
      "texts",
      "messages"
     ]
    }
   ]
  },
  {
   "prompt": "Name something a toddler will put in their mouth",
   "responses": [
    {
     "label": "dirt",
     "count": 27,
     "aliases": [
      "soil",
      "sand"
     ]
    },
    {
     "label": "toys",
     "count": 22,
     "aliases": [
      "toy blocks",
      "blocks"
     ]
    },
    {
     "label": "crayons",
     "count": 18,
     "aliases": [
      "crayon",
      "markers"
     ]
    },
    {
     "label": "keys",
     "count": 13,
     "aliases": [
      "car keys"
     ]
    },
    {
     "label": "shoes",
     "count": 9,
     "aliases": [
      "your shoe"
     ]
    },
    {
     "label": "pet food",
     "count": 6,
     "aliases": [
      "dog food"
     ]
    },
    {
     "label": "coins",
     "count": 5,
     "aliases": [
      "change",
      "penny"
     ]
    }
   ]
  },
  {
   "prompt": "Name a smell that instantly takes you back to childhood",
   "responses": [
    {
     "label": "fresh cut grass",
     "count": 25,
     "aliases": [
      "mowed lawn",
      "grass"
     ]
    },
    {
     "label": "cookies baking",
     "count": 20,
     "aliases": [
      "baking cookies"
     ]
    },
    {
     "label": "sunscreen",
     "count": 17,
     "aliases": [
      "pool chlorine",
      "chlorine"
     ]
    },
    {
     "label": "crayons",
     "count": 15,
     "aliases": [
      "crayon smell"
     ]
    },
    {
     "label": "rain",
     "count": 11,
     "aliases": [
      "rain on pavement"
     ]
    },
    {
     "label": "grandma's house",
     "count": 7,
     "aliases": [
      "grandparents house"
     ]
    },
    {
     "label": "school cafeteria",
     "count": 5,
     "aliases": [
      "lunchroom"
     ]
    }
   ]
  },
  {
   "prompt": "Name a movie villain people secretly root for",
   "responses": [
    {
     "label": "Darth Vader",
     "count": 23,
     "aliases": [
      "vader",
      "anakin"
     ]
    },
    {
     "label": "the Joker",
     "count": 19,
     "aliases": [
      "joker",
      "arthur fleck"
     ]
    },
    {
     "label": "Thanos",
     "count": 17,
     "aliases": [
      "thanos marvel",
      "mad titan"
     ]
    },
    {
     "label": "Loki",
     "count": 14,
     "aliases": [
      "loki marvel",
      "god of mischief"
     ]
    },
    {
     "label": "Magneto",
     "count": 11,
     "aliases": [
      "magneto x-men",
      "erik lehnsherr"
     ]
    },
    {
     "label": "Hannibal Lecter",
     "count": 9,
     "aliases": [
      "hannibal",
      "lecter"
     ]
    },
    {
     "label": "Cruella de Vil",
     "count": 7,
     "aliases": [
      "cruella",
      "cruella deville"
     ]
    }
   ]
  },
  {
   "prompt": "Name a talk show host people grew up watching",
   "responses": [
    {
     "label": "Oprah Winfrey",
     "count": 21,
     "aliases": [
      "oprah",
      "winfrey"
     ]
    },
    {
     "label": "Johnny Carson",
     "count": 18,
     "aliases": [
      "carson",
      "johnny"
     ]
    },
    {
     "label": "Jay Leno",
     "count": 16,
     "aliases": [
      "leno",
      "jay"
     ]
    },
    {
     "label": "David Letterman",
     "count": 14,
     "aliases": [
      "letterman",
      "dave letterman"
     ]
    },
    {
     "label": "Conan O'Brien",
     "count": 12,
     "aliases": [
      "conan",
      "obrien"
     ]
    },
    {
     "label": "Ellen DeGeneres",
     "count": 10,
     "aliases": [
      "ellen",
      "degeneres"
     ]
    },
    {
     "label": "Jimmy Fallon",
     "count": 9,
     "aliases": [
      "fallon",
      "jimmy"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name a holiday tradition that causes arguments",
   "responses": [
    {
     "label": "gift giving",
     "count": 34,
     "aliases": [
      "presents",
      "who buys gifts"
     ]
    },
    {
     "label": "where to celebrate",
     "count": 24,
     "aliases": [
      "whose house",
      "in laws"
     ]
    },
    {
     "label": "menu",
     "count": 15,
     "aliases": [
      "what to cook",
      "food"
     ]
    },
    {
     "label": "decorations",
     "count": 11,
     "aliases": [
      "when to decorate",
      "tree"
     ]
    },
    {
     "label": "travel",
     "count": 8,
     "aliases": [
      "driving",
      "flying"
     ]
    },
    {
     "label": "seating arrangement",
     "count": 5,
     "aliases": [
      "seating",
      "who sits where"
     ]
    },
    {
     "label": "gift budget",
     "count": 3,
     "aliases": [
      "spending",
      "money"
     ]
    }
   ]
  },
  {
   "prompt": "Name something that ruins a beach day",
   "responses": [
    {
     "label": "rain",
     "count": 32,
     "aliases": [
      "storm",
      "thunderstorm"
     ]
    },
    {
     "label": "jellyfish",
     "count": 24,
     "aliases": [
      "jelly fish",
      "sting"
     ]
    },
    {
     "label": "sunburn",
     "count": 16,
     "aliases": [
      "burn",
      "burned"
     ]
    },
    {
     "label": "crowds",
     "count": 11,
     "aliases": [
      "too many people"
     ]
    },
    {
     "label": "cold water",
     "count": 8,
     "aliases": [
      "freezing water"
     ]
    },
    {
     "label": "forgetting sunscreen",
     "count": 5,
     "aliases": [
      "no sunscreen",
      "towel"
     ]
    },
    {
     "label": "seagulls stealing food",
     "count": 4,
     "aliases": [
      "seagull",
      "birds"
     ]
    }
   ]
  },
  {
   "prompt": "Name a team sport kids sign up for first",
   "responses": [
    {
     "label": "soccer",
     "count": 30,
     "aliases": [
      "youth soccer",
      "little kid soccer"
     ]
    },
    {
     "label": "baseball",
     "count": 22,
     "aliases": [
      "t-ball",
      "tee ball"
     ]
    },
    {
     "label": "basketball",
     "count": 18,
     "aliases": [
      "youth basketball",
      "hoops"
     ]
    },
    {
     "label": "football",
     "count": 12,
     "aliases": [
      "youth football",
      "pee wee football"
     ]
    },
    {
     "label": "swimming",
     "count": 8,
     "aliases": [
      "swim team",
      "swim lessons"
     ]
    },
    {
     "label": "gymnastics",
     "count": 6,
     "aliases": [
      "gymnastics class",
      "tumbling"
     ]
    },
    {
     "label": "hockey",
     "count": 4,
     "aliases": [
      "youth hockey",
      "ice hockey"
     ]
    }
   ]
  },
  {
   "prompt": "Name a show people binge in one weekend",
   "responses": [
    {
     "label": "Stranger Things",
     "count": 27,
     "aliases": [
      "stranger things show",
      "eleven show"
     ]
    },
    {
     "label": "Breaking Bad",
     "count": 22,
     "aliases": [
      "walter white show",
      "heisenberg"
     ]
    },
    {
     "label": "Wednesday",
     "count": 18,
     "aliases": [
      "wednesday addams show",
      "wednesday netflix"
     ]
    },
    {
     "label": "The Office",
     "count": 13,
     "aliases": [
      "office",
      "dunder mifflin"
     ]
    },
    {
     "label": "Game of Thrones",
     "count": 9,
     "aliases": [
      "got",
      "thrones"
     ]
    },
    {
     "label": "Bridgerton",
     "count": 6,
     "aliases": [
      "bridgerton show",
      "bridgerton netflix"
     ]
    },
    {
     "label": "Squid Game",
     "count": 5,
     "aliases": [
      "squid game show",
      "squidgame"
     ]
    }
   ]
  },
  {
   "prompt": "Name a thing that gets passed down in families",
   "responses": [
    {
     "label": "recipes",
     "count": 25,
     "aliases": [
      "recipe cards",
      "grandma recipes"
     ]
    },
    {
     "label": "jewelry",
     "count": 20,
     "aliases": [
      "ring",
      "necklace",
      "watch"
     ]
    },
    {
     "label": "furniture",
     "count": 17,
     "aliases": [
      "table",
      "china cabinet"
     ]
    },
    {
     "label": "stories",
     "count": 15,
     "aliases": [
      "family stories",
      "photos"
     ]
    },
    {
     "label": "house",
     "count": 11,
     "aliases": [
      "family home",
      "land"
     ]
    },
    {
     "label": "name",
     "count": 7,
     "aliases": [
      "first name",
      "middle name"
     ]
    },
    {
     "label": "nose",
     "count": 5,
     "aliases": [
      "looks",
      "traits"
     ]
    }
   ]
  },
  {
   "prompt": "Name a musician who is also a decent actor",
   "responses": [
    {
     "label": "Lady Gaga",
     "count": 23,
     "aliases": [
      "gaga",
      "stefani germanotta"
     ]
    },
    {
     "label": "Justin Timberlake",
     "count": 19,
     "aliases": [
      "timberlake",
      "jt"
     ]
    },
    {
     "label": "Jennifer Lopez",
     "count": 17,
     "aliases": [
      "jlo",
      "jennifer"
     ]
    },
    {
     "label": "Beyoncé",
     "count": 14,
     "aliases": [
      "beyonce",
      "queen bey"
     ]
    },
    {
     "label": "Harry Styles",
     "count": 11,
     "aliases": [
      "harry",
      "styles"
     ]
    },
    {
     "label": "Ice Cube",
     "count": 9,
     "aliases": [
      "ice cube rapper",
      "cube"
     ]
    },
    {
     "label": "Dolly Parton",
     "count": 7,
     "aliases": [
      "dolly",
      "parton"
     ]
    }
   ]
  },
  {
   "prompt": "Name a reason a plant dies in someone's care",
   "responses": [
    {
     "label": "overwatering",
     "count": 21,
     "aliases": [
      "too much water"
     ]
    },
    {
     "label": "forgetting to water",
     "count": 18,
     "aliases": [
      "neglect",
      "no water"
     ]
    },
    {
     "label": "wrong light",
     "count": 16,
     "aliases": [
      "not enough sun",
      "too much sun"
     ]
    },
    {
     "label": "vacation",
     "count": 14,
     "aliases": [
      "no one watered it",
      "travel"
     ]
    },
    {
     "label": "cat ate it",
     "count": 12,
     "aliases": [
      "pet knocked it over",
      "cat"
     ]
    },
    {
     "label": "wrong pot",
     "count": 10,
     "aliases": [
      "no drainage",
      "root rot"
     ]
    },
    {
     "label": "winter cold",
     "count": 9,
     "aliases": [
      "frost",
      "freeze"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name a chore that is oddly satisfying",
   "responses": [
    {
     "label": "pressure washing",
     "count": 35,
     "aliases": [
      "power washing"
     ]
    },
    {
     "label": "vacuuming lines",
     "count": 23,
     "aliases": [
      "vacuum lines",
      "carpet lines"
     ]
    },
    {
     "label": "organizing pantry",
     "count": 16,
     "aliases": [
      "pantry organization",
      "labels"
     ]
    },
    {
     "label": "mowing stripes",
     "count": 11,
     "aliases": [
      "lawn stripes",
      "mowing"
     ]
    },
    {
     "label": "cleaning grout",
     "count": 7,
     "aliases": [
      "scrubbing tile",
      "grout"
     ]
    },
    {
     "label": "peeling paint",
     "count": 5,
     "aliases": [
      "peeling",
      "scraping"
     ]
    },
    {
     "label": "folding towels",
     "count": 3,
     "aliases": [
      "linen closet",
      "towels"
     ]
    }
   ]
  },
  {
   "prompt": "Name something that makes a soup better",
   "responses": [
    {
     "label": "crusty bread",
     "count": 32,
     "aliases": [
      "bread for dipping",
      "rolls"
     ]
    },
    {
     "label": "fresh herbs",
     "count": 24,
     "aliases": [
      "herbs",
      "parsley",
      "cilantro"
     ]
    },
    {
     "label": "cheese on top",
     "count": 16,
     "aliases": [
      "grated cheese",
      "parmesan"
     ]
    },
    {
     "label": "hot sauce",
     "count": 11,
     "aliases": [
      "spice",
      "red pepper flakes"
     ]
    },
    {
     "label": "cream",
     "count": 8,
     "aliases": [
      "heavy cream",
      "butter"
     ]
    },
    {
     "label": "lemon squeeze",
     "count": 5,
     "aliases": [
      "lemon",
      "acid"
     ]
    },
    {
     "label": "second day",
     "count": 4,
     "aliases": [
      "leftovers",
      "reheated"
     ]
    }
   ]
  },
  {
   "prompt": "Name a reason a phone battery dies fast",
   "responses": [
    {
     "label": "old battery",
     "count": 30,
     "aliases": [
      "battery age",
      "worn battery"
     ]
    },
    {
     "label": "too many apps",
     "count": 22,
     "aliases": [
      "background apps",
      "apps running"
     ]
    },
    {
     "label": "bright screen",
     "count": 18,
     "aliases": [
      "brightness",
      "screen on"
     ]
    },
    {
     "label": "cold weather",
     "count": 12,
     "aliases": [
      "cold",
      "heat"
     ]
    },
    {
     "label": "bad signal",
     "count": 8,
     "aliases": [
      "searching for signal",
      "roaming"
     ]
    },
    {
     "label": "videos",
     "count": 6,
     "aliases": [
      "streaming",
      "gaming"
     ]
    },
    {
     "label": "location services",
     "count": 4,
     "aliases": [
      "gps",
      "bluetooth"
     ]
    }
   ]
  },
  {
   "prompt": "Name something fans do when their team loses a big game",
   "responses": [
    {
     "label": "turn off the TV",
     "count": 28,
     "aliases": [
      "shut off the tv",
      "stop watching"
     ]
    },
    {
     "label": "complain online",
     "count": 22,
     "aliases": [
      "rant online",
      "post about it"
     ]
    },
    {
     "label": "blame the refs",
     "count": 17,
     "aliases": [
      "blame referees",
      "refs rigged it"
     ]
    },
    {
     "label": "have a drink",
     "count": 13,
     "aliases": [
      "drink",
      "drown sorrows"
     ]
    },
    {
     "label": "go silent",
     "count": 9,
     "aliases": [
      "sit in silence",
      "stare at the wall"
     ]
    },
    {
     "label": "throw the remote",
     "count": 6,
     "aliases": [
      "throw things",
      "break the remote"
     ]
    },
    {
     "label": "say it was rigged",
     "count": 5,
     "aliases": [
      "call it rigged",
      "rigged game"
     ]
    }
   ]
  },
  {
   "prompt": "Name a phone feature people pay for but never use",
   "responses": [
    {
     "label": "extra storage",
     "count": 25,
     "aliases": [
      "more storage",
      "bigger storage"
     ]
    },
    {
     "label": "pro camera mode",
     "count": 20,
     "aliases": [
      "camera pro mode",
      "manual camera settings"
     ]
    },
    {
     "label": "wireless charging",
     "count": 17,
     "aliases": [
      "qi charging",
      "charging pad"
     ]
    },
    {
     "label": "5G",
     "count": 15,
     "aliases": [
      "five g",
      "5g plan"
     ]
    },
    {
     "label": "AI assistant",
     "count": 11,
     "aliases": [
      "voice assistant",
      "phone ai"
     ]
    },
    {
     "label": "satellite SOS",
     "count": 7,
     "aliases": [
      "satellite messaging",
      "emergency sos"
     ]
    },
    {
     "label": "stylus",
     "count": 5,
     "aliases": [
      "phone pen",
      "s pen"
     ]
    }
   ]
  },
  {
   "prompt": "Name something that makes a dentist visit dreaded",
   "responses": [
    {
     "label": "drill sound",
     "count": 24,
     "aliases": [
      "drill",
      "drilling"
     ]
    },
    {
     "label": "needles",
     "count": 19,
     "aliases": [
      "shots",
      "numbing shot"
     ]
    },
    {
     "label": "cost",
     "count": 16,
     "aliases": [
      "bill",
      "price"
     ]
    },
    {
     "label": "gagging",
     "count": 14,
     "aliases": [
      "gag reflex",
      "x rays"
     ]
    },
    {
     "label": "lectures about flossing",
     "count": 11,
     "aliases": [
      "floss lecture",
      "scolding"
     ]
    },
    {
     "label": "waiting room",
     "count": 9,
     "aliases": [
      "wait",
      "delay"
     ]
    },
    {
     "label": "taste of polish",
     "count": 7,
     "aliases": [
      "fluoride",
      "gritty paste"
     ]
    }
   ]
  },
  {
   "prompt": "Name a movie ending people still argue about",
   "responses": [
    {
     "label": "Inception",
     "count": 20,
     "aliases": [
      "inception ending",
      "spinning top"
     ]
    },
    {
     "label": "Titanic",
     "count": 17,
     "aliases": [
      "titanic door",
      "room on the door"
     ]
    },
    {
     "label": "Shutter Island",
     "count": 15,
     "aliases": [
      "shutter island ending",
      "dicaprio island"
     ]
    },
    {
     "label": "La La Land",
     "count": 14,
     "aliases": [
      "la la land ending",
      "lalaland"
     ]
    },
    {
     "label": "Gone Girl",
     "count": 12,
     "aliases": [
      "gone girl ending",
      "amy dunne"
     ]
    },
    {
     "label": "Avengers: Endgame",
     "count": 11,
     "aliases": [
      "endgame",
      "avengers endgame ending"
     ]
    },
    {
     "label": "No Country for Old Men",
     "count": 11,
     "aliases": [
      "no country",
      "no country ending"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name a sport where the crowd gets loudest",
   "responses": [
    {
     "label": "football",
     "count": 34,
     "aliases": [
      "nfl",
      "american football"
     ]
    },
    {
     "label": "soccer",
     "count": 24,
     "aliases": [
      "world cup soccer",
      "futbol"
     ]
    },
    {
     "label": "basketball",
     "count": 15,
     "aliases": [
      "nba",
      "college basketball"
     ]
    },
    {
     "label": "hockey",
     "count": 11,
     "aliases": [
      "ice hockey",
      "nhl"
     ]
    },
    {
     "label": "baseball",
     "count": 7,
     "aliases": [
      "mlb",
      "world series"
     ]
    },
    {
     "label": "auto racing",
     "count": 5,
     "aliases": [
      "nascar",
      "racing"
     ]
    },
    {
     "label": "tennis",
     "count": 4,
     "aliases": [
      "tennis match",
      "wimbledon"
     ]
    }
   ]
  },
  {
   "prompt": "Name a reason someone calls in sick when they're not",
   "responses": [
    {
     "label": "tired",
     "count": 31,
     "aliases": [
      "exhausted",
      "need sleep"
     ]
    },
    {
     "label": "nice weather",
     "count": 24,
     "aliases": [
      "beach day",
      "sunny day"
     ]
    },
    {
     "label": "hangover",
     "count": 16,
     "aliases": [
      "drank too much"
     ]
    },
    {
     "label": "errands",
     "count": 11,
     "aliases": [
      "appointments",
      "stuff to do"
     ]
    },
    {
     "label": "interview",
     "count": 8,
     "aliases": [
      "job interview"
     ]
    },
    {
     "label": "concert",
     "count": 6,
     "aliases": [
      "game tickets",
      "tickets"
     ]
    },
    {
     "label": "mental health day",
     "count": 4,
     "aliases": [
      "burned out",
      "stressed"
     ]
    }
   ]
  },
  {
   "prompt": "Name something that ruins a picnic",
   "responses": [
    {
     "label": "rain",
     "count": 30,
     "aliases": [
      "storm",
      "thunderstorm"
     ]
    },
    {
     "label": "ants",
     "count": 23,
     "aliases": [
      "bugs",
      "insects"
     ]
    },
    {
     "label": "bees",
     "count": 17,
     "aliases": [
      "wasps"
     ]
    },
    {
     "label": "wind",
     "count": 12,
     "aliases": [
      "gusts"
     ]
    },
    {
     "label": "forgetting plates",
     "count": 8,
     "aliases": [
      "no utensils",
      "forgot forks"
     ]
    },
    {
     "label": "soggy sandwiches",
     "count": 6,
     "aliases": [
      "wet food"
     ]
    },
    {
     "label": "sunburn",
     "count": 4,
     "aliases": [
      "heat",
      "too hot"
     ]
    }
   ]
  },
  {
   "prompt": "Name a job that looks easy until you try it",
   "responses": [
    {
     "label": "teaching",
     "count": 28,
     "aliases": [
      "teacher",
      "substitute teaching"
     ]
    },
    {
     "label": "waitressing",
     "count": 22,
     "aliases": [
      "waiting tables",
      "server"
     ]
    },
    {
     "label": "plumbing",
     "count": 17,
     "aliases": [
      "plumber"
     ]
    },
    {
     "label": "roofing",
     "count": 13,
     "aliases": [
      "roofing a house"
     ]
    },
    {
     "label": "parenting",
     "count": 9,
     "aliases": [
      "being a parent",
      "mom"
     ]
    },
    {
     "label": "stand up comedy",
     "count": 6,
     "aliases": [
      "comedy",
      "comedian"
     ]
    },
    {
     "label": "moving furniture",
     "count": 5,
     "aliases": [
      "mover",
      "moving"
     ]
    }
   ]
  },
  {
   "prompt": "Name a celebrity who is famous for being kind to fans",
   "responses": [
    {
     "label": "Keanu Reeves",
     "count": 26,
     "aliases": [
      "keanu",
      "reeves"
     ]
    },
    {
     "label": "Tom Hanks",
     "count": 20,
     "aliases": [
      "hanks",
      "tom"
     ]
    },
    {
     "label": "Dolly Parton",
     "count": 17,
     "aliases": [
      "dolly",
      "parton"
     ]
    },
    {
     "label": "Taylor Swift",
     "count": 15,
     "aliases": [
      "taylor",
      "swift"
     ]
    },
    {
     "label": "Dwayne Johnson",
     "count": 11,
     "aliases": [
      "the rock",
      "dwayne the rock johnson"
     ]
    },
    {
     "label": "Hugh Jackman",
     "count": 7,
     "aliases": [
      "hugh",
      "jackman"
     ]
    },
    {
     "label": "Jennifer Lawrence",
     "count": 4,
     "aliases": [
      "jlaw",
      "lawrence"
     ]
    }
   ]
  },
  {
   "prompt": "Name a sound that wakes you up instantly",
   "responses": [
    {
     "label": "alarm clock",
     "count": 24,
     "aliases": [
      "alarm",
      "phone alarm"
     ]
    },
    {
     "label": "baby crying",
     "count": 19,
     "aliases": [
      "crying baby",
      "kid crying"
     ]
    },
    {
     "label": "smoke detector",
     "count": 17,
     "aliases": [
      "smoke alarm",
      "beeping"
     ]
    },
    {
     "label": "thunder",
     "count": 14,
     "aliases": [
      "storm"
     ]
    },
    {
     "label": "dog barking",
     "count": 11,
     "aliases": [
      "dog",
      "neighbor dog"
     ]
    },
    {
     "label": "phone ringing",
     "count": 8,
     "aliases": [
      "ringtone"
     ]
    },
    {
     "label": "car alarm",
     "count": 7,
     "aliases": [
      "car horn"
     ]
    }
   ]
  },
  {
   "prompt": "Name a party game that gets people yelling",
   "responses": [
    {
     "label": "Uno",
     "count": 20,
     "aliases": [
      "uno cards",
      "draw four"
     ]
    },
    {
     "label": "charades",
     "count": 17,
     "aliases": [
      "charade",
      "acting game"
     ]
    },
    {
     "label": "Pictionary",
     "count": 15,
     "aliases": [
      "pictionary game",
      "drawing game"
     ]
    },
    {
     "label": "Cards Against Humanity",
     "count": 14,
     "aliases": [
      "cards against humanity game",
      "cah"
     ]
    },
    {
     "label": "Mario Kart",
     "count": 12,
     "aliases": [
      "mario kart game",
      "kart racing"
     ]
    },
    {
     "label": "Jackbox games",
     "count": 11,
     "aliases": [
      "jackbox",
      "quiplash"
     ]
    },
    {
     "label": "Werewolf",
     "count": 11,
     "aliases": [
      "mafia game",
      "werewolf game"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name a singer everyone knows at least one song by",
   "responses": [
    {
     "label": "Taylor Swift",
     "count": 35,
     "aliases": [
      "taylor",
      "swift"
     ]
    },
    {
     "label": "Michael Jackson",
     "count": 23,
     "aliases": [
      "michael",
      "king of pop"
     ]
    },
    {
     "label": "Beyoncé",
     "count": 16,
     "aliases": [
      "beyonce",
      "queen bey"
     ]
    },
    {
     "label": "Elvis Presley",
     "count": 11,
     "aliases": [
      "elvis",
      "presley"
     ]
    },
    {
     "label": "Madonna",
     "count": 7,
     "aliases": [
      "madonna singer",
      "material girl"
     ]
    },
    {
     "label": "Whitney Houston",
     "count": 5,
     "aliases": [
      "whitney",
      "houston"
     ]
    },
    {
     "label": "Adele",
     "count": 3,
     "aliases": [
      "adele singer",
      "adele adkins"
     ]
    }
   ]
  },
  {
   "prompt": "Name a reason a wedding guest leaves early",
   "responses": [
    {
     "label": "kids at home",
     "count": 32,
     "aliases": [
      "babysitter",
      "kids"
     ]
    },
    {
     "label": "long drive",
     "count": 24,
     "aliases": [
      "drive home",
      "travel"
     ]
    },
    {
     "label": "open bar closed",
     "count": 15,
     "aliases": [
      "bar closed",
      "no drinks"
     ]
    },
    {
     "label": "work tomorrow",
     "count": 11,
     "aliases": [
      "early morning",
      "work"
     ]
    },
    {
     "label": "bad music",
     "count": 8,
     "aliases": [
      "dj",
      "music"
     ]
    },
    {
     "label": "tired feet",
     "count": 6,
     "aliases": [
      "sore feet",
      "shoes hurt"
     ]
    },
    {
     "label": "drama",
     "count": 4,
     "aliases": [
      "family drama",
      "fight"
     ]
    }
   ]
  },
  {
   "prompt": "Name something that makes a thunderstorm scary",
   "responses": [
    {
     "label": "thunder",
     "count": 30,
     "aliases": [
      "loud thunder",
      "boom"
     ]
    },
    {
     "label": "lightning",
     "count": 22,
     "aliases": [
      "lightning strike",
      "flashes"
     ]
    },
    {
     "label": "power outage",
     "count": 18,
     "aliases": [
      "lights out",
      "power out"
     ]
    },
    {
     "label": "wind",
     "count": 12,
     "aliases": [
      "gusts",
      "howling wind"
     ]
    },
    {
     "label": "flooding",
     "count": 8,
     "aliases": [
      "water rising",
      "flood"
     ]
    },
    {
     "label": "trees falling",
     "count": 6,
     "aliases": [
      "branches",
      "falling tree"
     ]
    },
    {
     "label": "tornado siren",
     "count": 4,
     "aliases": [
      "siren",
      "warning"
     ]
    }
   ]
  },
  {
   "prompt": "Name something people do when the wifi goes down",
   "responses": [
    {
     "label": "restart the router",
     "count": 28,
     "aliases": [
      "unplug the router",
      "reboot router"
     ]
    },
    {
     "label": "complain",
     "count": 22,
     "aliases": [
      "whine about it",
      "freak out"
     ]
    },
    {
     "label": "switch to phone data",
     "count": 17,
     "aliases": [
      "use mobile data",
      "turn off wifi on phone"
     ]
    },
    {
     "label": "unplug everything",
     "count": 13,
     "aliases": [
      "unplug the modem",
      "reset everything"
     ]
    },
    {
     "label": "call the internet provider",
     "count": 9,
     "aliases": [
      "call isp",
      "call support"
     ]
    },
    {
     "label": "go outside",
     "count": 6,
     "aliases": [
      "touch grass",
      "take a walk"
     ]
    },
    {
     "label": "stare at the router lights",
     "count": 5,
     "aliases": [
      "watch the lights blink",
      "check the lights"
     ]
    }
   ]
  },
  {
   "prompt": "Name something that gets better with age",
   "responses": [
    {
     "label": "wine",
     "count": 25,
     "aliases": [
      "red wine"
     ]
    },
    {
     "label": "cheese",
     "count": 20,
     "aliases": [
      "aged cheese"
     ]
    },
    {
     "label": "cast iron pan",
     "count": 17,
     "aliases": [
      "cast iron",
      "skillet"
     ]
    },
    {
     "label": "leather jacket",
     "count": 15,
     "aliases": [
      "leather boots",
      "leather"
     ]
    },
    {
     "label": "friendships",
     "count": 11,
     "aliases": [
      "friends",
      "marriage"
     ]
    },
    {
     "label": "jeans",
     "count": 7,
     "aliases": [
      "denim"
     ]
    },
    {
     "label": "wisdom",
     "count": 5,
     "aliases": [
      "people",
      "experience"
     ]
    }
   ]
  },
  {
   "prompt": "Name an Olympic event people don't understand the scoring of",
   "responses": [
    {
     "label": "figure skating",
     "count": 23,
     "aliases": [
      "ice skating",
      "skating"
     ]
    },
    {
     "label": "gymnastics",
     "count": 19,
     "aliases": [
      "gymnast",
      "gymnasts"
     ]
    },
    {
     "label": "diving",
     "count": 17,
     "aliases": [
      "platform diving",
      "springboard diving"
     ]
    },
    {
     "label": "dressage",
     "count": 14,
     "aliases": [
      "equestrian",
      "horse dancing"
     ]
    },
    {
     "label": "synchronized swimming",
     "count": 11,
     "aliases": [
      "artistic swimming",
      "synchro"
     ]
    },
    {
     "label": "skateboarding",
     "count": 9,
     "aliases": [
      "skateboard",
      "olympic skateboarding"
     ]
    },
    {
     "label": "fencing",
     "count": 7,
     "aliases": [
      "fencing matches",
      "epee"
     ]
    }
   ]
  },
  {
   "prompt": "Name something people argue about on a road trip",
   "responses": [
    {
     "label": "music",
     "count": 21,
     "aliases": [
      "playlist",
      "radio station"
     ]
    },
    {
     "label": "directions",
     "count": 18,
     "aliases": [
      "navigation",
      "getting lost"
     ]
    },
    {
     "label": "where to stop",
     "count": 16,
     "aliases": [
      "rest stops",
      "food stops"
     ]
    },
    {
     "label": "temperature",
     "count": 14,
     "aliases": [
      "ac",
      "heat",
      "windows"
     ]
    },
    {
     "label": "driving speed",
     "count": 12,
     "aliases": [
      "speed",
      "slow driver"
     ]
    },
    {
     "label": "seat space",
     "count": 10,
     "aliases": [
      "legroom",
      "back seat"
     ]
    },
    {
     "label": "snacks",
     "count": 9,
     "aliases": [
      "snack choices"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name a movie people watch every Christmas",
   "responses": [
    {
     "label": "Home Alone",
     "count": 34,
     "aliases": [
      "home alone movie",
      "kevin mccallister"
     ]
    },
    {
     "label": "Elf",
     "count": 24,
     "aliases": [
      "elf movie",
      "buddy the elf"
     ]
    },
    {
     "label": "National Lampoon's Christmas Vacation",
     "count": 15,
     "aliases": [
      "christmas vacation",
      "griswold christmas"
     ]
    },
    {
     "label": "A Christmas Story",
     "count": 11,
     "aliases": [
      "christmas story",
      "ralphie"
     ]
    },
    {
     "label": "It's a Wonderful Life",
     "count": 7,
     "aliases": [
      "wonderful life",
      "george bailey"
     ]
    },
    {
     "label": "Die Hard",
     "count": 5,
     "aliases": [
      "die hard movie",
      "john mcclane"
     ]
    },
    {
     "label": "The Grinch",
     "count": 4,
     "aliases": [
      "grinch",
      "how the grinch stole christmas"
     ]
    }
   ]
  },
  {
   "prompt": "Name an actor people will watch in anything",
   "responses": [
    {
     "label": "Tom Hanks",
     "count": 32,
     "aliases": [
      "hanks",
      "tom"
     ]
    },
    {
     "label": "Meryl Streep",
     "count": 24,
     "aliases": [
      "meryl",
      "streep"
     ]
    },
    {
     "label": "Denzel Washington",
     "count": 16,
     "aliases": [
      "denzel",
      "washington"
     ]
    },
    {
     "label": "Leonardo DiCaprio",
     "count": 11,
     "aliases": [
      "dicaprio",
      "leo"
     ]
    },
    {
     "label": "Julia Roberts",
     "count": 8,
     "aliases": [
      "julia",
      "roberts"
     ]
    },
    {
     "label": "Morgan Freeman",
     "count": 5,
     "aliases": [
      "morgan",
      "freeman"
     ]
    },
    {
     "label": "Keanu Reeves",
     "count": 4,
     "aliases": [
      "keanu",
      "reeves"
     ]
    }
   ]
  },
  {
   "prompt": "Name something that makes a salad a meal",
   "responses": [
    {
     "label": "grilled chicken",
     "count": 30,
     "aliases": [
      "chicken",
      "protein"
     ]
    },
    {
     "label": "hard boiled eggs",
     "count": 22,
     "aliases": [
      "eggs"
     ]
    },
    {
     "label": "cheese",
     "count": 18,
     "aliases": [
      "feta",
      "goat cheese",
      "shredded cheese"
     ]
    },
    {
     "label": "croutons",
     "count": 12,
     "aliases": [
      "bread",
      "crouton"
     ]
    },
    {
     "label": "avocado",
     "count": 8,
     "aliases": [
      "avocado slices"
     ]
    },
    {
     "label": "nuts and seeds",
     "count": 6,
     "aliases": [
      "nuts",
      "seeds",
      "sunflower seeds"
     ]
    },
    {
     "label": "hearty dressing",
     "count": 4,
     "aliases": [
      "ranch",
      "dressing"
     ]
    }
   ]
  },
  {
   "prompt": "Name a thing people do with a pumpkin after Halloween",
   "responses": [
    {
     "label": "pie",
     "count": 27,
     "aliases": [
      "pumpkin pie",
      "baking"
     ]
    },
    {
     "label": "compost",
     "count": 22,
     "aliases": [
      "compost pile",
      "garden"
     ]
    },
    {
     "label": "feed wildlife",
     "count": 18,
     "aliases": [
      "squirrels",
      "birds",
      "animals"
     ]
    },
    {
     "label": "seeds roasting",
     "count": 13,
     "aliases": [
      "roasted seeds",
      "pepitas"
     ]
    },
    {
     "label": "porch decoration till thanksgiving",
     "count": 9,
     "aliases": [
      "keep on porch",
      "fall decor"
     ]
    },
    {
     "label": "smash it",
     "count": 6,
     "aliases": [
      "smash",
      "throw away"
     ]
    },
    {
     "label": "soup",
     "count": 5,
     "aliases": [
      "pumpkin soup"
     ]
    }
   ]
  },
  {
   "prompt": "Name something that gets checked twice before bed",
   "responses": [
    {
     "label": "door locks",
     "count": 25,
     "aliases": [
      "locks",
      "front door"
     ]
    },
    {
     "label": "alarm set",
     "count": 20,
     "aliases": [
      "alarm clock",
      "phone alarm"
     ]
    },
    {
     "label": "stove off",
     "count": 17,
     "aliases": [
      "oven",
      "appliances"
     ]
    },
    {
     "label": "kids asleep",
     "count": 15,
     "aliases": [
      "check kids",
      "children"
     ]
    },
    {
     "label": "phone charging",
     "count": 11,
     "aliases": [
      "plugged in",
      "charger"
     ]
    },
    {
     "label": "windows closed",
     "count": 7,
     "aliases": [
      "windows",
      "blinds"
     ]
    },
    {
     "label": "tomorrow weather",
     "count": 5,
     "aliases": [
      "forecast",
      "weather app"
     ]
    }
   ]
  },
  {
   "prompt": "Name a reason a group photo takes forever",
   "responses": [
    {
     "label": "someone blinked",
     "count": 23,
     "aliases": [
      "blinking",
      "eyes closed"
     ]
    },
    {
     "label": "arranging heights",
     "count": 19,
     "aliases": [
      "short people front",
      "positioning"
     ]
    },
    {
     "label": "timer issues",
     "count": 16,
     "aliases": [
      "camera timer",
      "phone setup"
     ]
    },
    {
     "label": "kids not looking",
     "count": 14,
     "aliases": [
      "kids distracted",
      "dog not looking"
     ]
    },
    {
     "label": "retakes for hair",
     "count": 11,
     "aliases": [
      "hair fix",
      "outfit fix"
     ]
    },
    {
     "label": "photographer swap",
     "count": 9,
     "aliases": [
      "who takes it",
      "asking stranger"
     ]
    },
    {
     "label": "bunny ears",
     "count": 8,
     "aliases": [
      "pranks",
      "silly faces"
     ]
    }
   ]
  },
  {
   "prompt": "Name something people post online that nobody asked for",
   "responses": [
    {
     "label": "food photos",
     "count": 20,
     "aliases": [
      "pictures of food",
      "meal pics"
     ]
    },
    {
     "label": "gym selfies",
     "count": 17,
     "aliases": [
      "workout selfies",
      "mirror selfies"
     ]
    },
    {
     "label": "vacation photos",
     "count": 15,
     "aliases": [
      "travel pics",
      "beach photos"
     ]
    },
    {
     "label": "baby photos",
     "count": 14,
     "aliases": [
      "kid photos",
      "baby pics"
     ]
    },
    {
     "label": "hot takes",
     "count": 12,
     "aliases": [
      "opinions",
      "rants"
     ]
    },
    {
     "label": "pet photos",
     "count": 11,
     "aliases": [
      "dog photos",
      "cat pics"
     ]
    },
    {
     "label": "motivational quotes",
     "count": 11,
     "aliases": [
      "inspirational quotes",
      "quote posts"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name something you'd bring to a potluck if you can't cook",
   "responses": [
    {
     "label": "store bought pie",
     "count": 36,
     "aliases": [
      "pie from store",
      "bakery pie"
     ]
    },
    {
     "label": "chips and dip",
     "count": 22,
     "aliases": [
      "chips",
      "salsa"
     ]
    },
    {
     "label": "rotisserie chicken",
     "count": 16,
     "aliases": [
      "store chicken"
     ]
    },
    {
     "label": "soda",
     "count": 11,
     "aliases": [
      "drinks",
      "lemonade"
     ]
    },
    {
     "label": "potato salad",
     "count": 8,
     "aliases": [
      "deli salad",
      "coleslaw"
     ]
    },
    {
     "label": "cookies",
     "count": 4,
     "aliases": [
      "store cookies"
     ]
    },
    {
     "label": "ice",
     "count": 3,
     "aliases": [
      "bag of ice"
     ]
    }
   ]
  },
  {
   "prompt": "Name a position in sports that gets blamed most when things go wrong",
   "responses": [
    {
     "label": "quarterback",
     "count": 33,
     "aliases": [
      "qb",
      "the quarterback"
     ]
    },
    {
     "label": "goalie",
     "count": 22,
     "aliases": [
      "goaltender",
      "goalkeeper"
     ]
    },
    {
     "label": "pitcher",
     "count": 17,
     "aliases": [
      "starting pitcher",
      "the pitcher"
     ]
    },
    {
     "label": "kicker",
     "count": 12,
     "aliases": [
      "field goal kicker",
      "placekicker"
     ]
    },
    {
     "label": "coach",
     "count": 8,
     "aliases": [
      "head coach",
      "manager"
     ]
    },
    {
     "label": "point guard",
     "count": 5,
     "aliases": [
      "pg",
      "guard"
     ]
    },
    {
     "label": "referee",
     "count": 3,
     "aliases": [
      "ref",
      "umpire"
     ]
    }
   ]
  },
  {
   "prompt": "Name a TV show with a theme song everyone can hum",
   "responses": [
    {
     "label": "Friends",
     "count": 31,
     "aliases": [
      "friends theme",
      "ill be there for you"
     ]
    },
    {
     "label": "The Office",
     "count": 24,
     "aliases": [
      "office theme",
      "dunder mifflin"
     ]
    },
    {
     "label": "The Fresh Prince of Bel-Air",
     "count": 16,
     "aliases": [
      "fresh prince",
      "fresh prince theme"
     ]
    },
    {
     "label": "SpongeBob SquarePants",
     "count": 11,
     "aliases": [
      "spongebob",
      "spongebob theme"
     ]
    },
    {
     "label": "Cheers",
     "count": 8,
     "aliases": [
      "cheers theme",
      "where everybody knows your name"
     ]
    },
    {
     "label": "The Simpsons",
     "count": 6,
     "aliases": [
      "simpsons theme",
      "simpsons"
     ]
    },
    {
     "label": "Game of Thrones",
     "count": 4,
     "aliases": [
      "got theme",
      "thrones theme"
     ]
    }
   ]
  },
  {
   "prompt": "Name a food that's hard to eat gracefully",
   "responses": [
    {
     "label": "tacos",
     "count": 28,
     "aliases": [
      "taco"
     ]
    },
    {
     "label": "wings",
     "count": 23,
     "aliases": [
      "chicken wings",
      "hot wings"
     ]
    },
    {
     "label": "spaghetti",
     "count": 17,
     "aliases": [
      "pasta",
      "noodles"
     ]
    },
    {
     "label": "ribs",
     "count": 13,
     "aliases": [
      "bbq ribs"
     ]
    },
    {
     "label": "corn on the cob",
     "count": 9,
     "aliases": [
      "corn"
     ]
    },
    {
     "label": "burger",
     "count": 6,
     "aliases": [
      "big burger",
      "hamburger"
     ]
    },
    {
     "label": "soup dumplings",
     "count": 4,
     "aliases": [
      "dumplings"
     ]
    }
   ]
  },
  {
   "prompt": "Name something that makes a long drive bearable",
   "responses": [
    {
     "label": "music",
     "count": 26,
     "aliases": [
      "playlist",
      "songs",
      "radio"
     ]
    },
    {
     "label": "podcasts",
     "count": 21,
     "aliases": [
      "podcast",
      "audiobook"
     ]
    },
    {
     "label": "snacks",
     "count": 17,
     "aliases": [
      "road snacks",
      "jerky"
     ]
    },
    {
     "label": "good company",
     "count": 14,
     "aliases": [
      "passenger",
      "friend"
     ]
    },
    {
     "label": "coffee",
     "count": 10,
     "aliases": [
      "energy drink",
      "soda"
     ]
    },
    {
     "label": "stops",
     "count": 7,
     "aliases": [
      "rest stops",
      "gas station snacks"
     ]
    },
    {
     "label": "cruise control",
     "count": 5,
     "aliases": [
      "comfortable seat"
     ]
    }
   ]
  },
  {
   "prompt": "Name a celebrity who aged really well",
   "responses": [
    {
     "label": "Paul Rudd",
     "count": 24,
     "aliases": [
      "rudd",
      "paul"
     ]
    },
    {
     "label": "Jennifer Aniston",
     "count": 19,
     "aliases": [
      "aniston",
      "jennifer"
     ]
    },
    {
     "label": "Keanu Reeves",
     "count": 16,
     "aliases": [
      "keanu",
      "reeves"
     ]
    },
    {
     "label": "Halle Berry",
     "count": 14,
     "aliases": [
      "halle",
      "berry"
     ]
    },
    {
     "label": "Tom Cruise",
     "count": 11,
     "aliases": [
      "cruise",
      "tom"
     ]
    },
    {
     "label": "Angela Bassett",
     "count": 9,
     "aliases": [
      "angela",
      "bassett"
     ]
    },
    {
     "label": "Pharrell Williams",
     "count": 7,
     "aliases": [
      "pharrell",
      "williams"
     ]
    }
   ]
  },
  {
   "prompt": "Name something people keep in their car just in case",
   "responses": [
    {
     "label": "jumper cables",
     "count": 20,
     "aliases": [
      "jump cables",
      "booster cables"
     ]
    },
    {
     "label": "blanket",
     "count": 17,
     "aliases": [
      "emergency blanket"
     ]
    },
    {
     "label": "flashlight",
     "count": 15,
     "aliases": [
      "torch"
     ]
    },
    {
     "label": "first aid kit",
     "count": 14,
     "aliases": [
      "bandages"
     ]
    },
    {
     "label": "spare tire",
     "count": 12,
     "aliases": [
      "donut tire"
     ]
    },
    {
     "label": "water bottles",
     "count": 11,
     "aliases": [
      "water",
      "snacks"
     ]
    },
    {
     "label": "phone charger",
     "count": 11,
     "aliases": [
      "charging cable"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name a food that is better homemade than store bought",
   "responses": [
    {
     "label": "cookies",
     "count": 36,
     "aliases": [
      "chocolate chip cookies"
     ]
    },
    {
     "label": "bread",
     "count": 22,
     "aliases": [
      "fresh bread",
      "sourdough"
     ]
    },
    {
     "label": "soup",
     "count": 16,
     "aliases": [
      "chicken soup",
      "homemade soup"
     ]
    },
    {
     "label": "pie",
     "count": 11,
     "aliases": [
      "apple pie"
     ]
    },
    {
     "label": "jam",
     "count": 7,
     "aliases": [
      "jelly",
      "preserves"
     ]
    },
    {
     "label": "pasta sauce",
     "count": 5,
     "aliases": [
      "tomato sauce",
      "marinara"
     ]
    },
    {
     "label": "ice cream",
     "count": 3,
     "aliases": [
      "homemade ice cream"
     ]
    }
   ]
  },
  {
   "prompt": "Name something a new parent always runs out of",
   "responses": [
    {
     "label": "diapers",
     "count": 33,
     "aliases": [
      "diaper",
      "wipes"
     ]
    },
    {
     "label": "sleep",
     "count": 23,
     "aliases": [
      "rest",
      "energy"
     ]
    },
    {
     "label": "clean clothes",
     "count": 16,
     "aliases": [
      "onesies",
      "shirts"
     ]
    },
    {
     "label": "formula",
     "count": 11,
     "aliases": [
      "baby formula",
      "milk"
     ]
    },
    {
     "label": "patience",
     "count": 8,
     "aliases": [
      "sanity"
     ]
    },
    {
     "label": "coffee",
     "count": 6,
     "aliases": [
      "caffeine"
     ]
    },
    {
     "label": "burp cloths",
     "count": 3,
     "aliases": [
      "blankets",
      "towels"
     ]
    }
   ]
  },
  {
   "prompt": "Name a reason someone returns a gift",
   "responses": [
    {
     "label": "wrong size",
     "count": 30,
     "aliases": [
      "size",
      "doesnt fit"
     ]
    },
    {
     "label": "duplicate",
     "count": 22,
     "aliases": [
      "already have it",
      "got two"
     ]
    },
    {
     "label": "not their style",
     "count": 18,
     "aliases": [
      "ugly",
      "not my taste"
     ]
    },
    {
     "label": "broken",
     "count": 12,
     "aliases": [
      "damaged",
      "defective"
     ]
    },
    {
     "label": "need money",
     "count": 8,
     "aliases": [
      "cash instead",
      "store credit"
     ]
    },
    {
     "label": "wrong color",
     "count": 6,
     "aliases": [
      "color"
     ]
    },
    {
     "label": "allergic",
     "count": 4,
     "aliases": [
      "allergy",
      "scent"
     ]
    }
   ]
  },
  {
   "prompt": "Name a game people play on their phone in waiting rooms",
   "responses": [
    {
     "label": "Candy Crush",
     "count": 27,
     "aliases": [
      "candy crush saga",
      "candy crush game"
     ]
    },
    {
     "label": "Wordle",
     "count": 22,
     "aliases": [
      "wordle game",
      "daily wordle"
     ]
    },
    {
     "label": "solitaire",
     "count": 18,
     "aliases": [
      "phone solitaire",
      "card game"
     ]
    },
    {
     "label": "Angry Birds",
     "count": 13,
     "aliases": [
      "angry birds game",
      "birds game"
     ]
    },
    {
     "label": "Sudoku",
     "count": 9,
     "aliases": [
      "sudoku app",
      "number puzzle"
     ]
    },
    {
     "label": "Tetris",
     "count": 6,
     "aliases": [
      "tetris game",
      "blocks game"
     ]
    },
    {
     "label": "Pokémon Go",
     "count": 5,
     "aliases": [
      "pokemon go",
      "pokemongo"
     ]
    }
   ]
  },
  {
   "prompt": "Name a sport that is mostly standing around waiting",
   "responses": [
    {
     "label": "baseball",
     "count": 25,
     "aliases": [
      "mlb",
      "watching baseball"
     ]
    },
    {
     "label": "golf",
     "count": 20,
     "aliases": [
      "golfing",
      "watching golf"
     ]
    },
    {
     "label": "fishing",
     "count": 17,
     "aliases": [
      "fishing trip",
      "waiting for fish"
     ]
    },
    {
     "label": "cricket",
     "count": 15,
     "aliases": [
      "cricket match",
      "test cricket"
     ]
    },
    {
     "label": "bowling",
     "count": 11,
     "aliases": [
      "bowling league",
      "bowling alley"
     ]
    },
    {
     "label": "curling",
     "count": 7,
     "aliases": [
      "curling match",
      "shuffleboard on ice"
     ]
    },
    {
     "label": "hunting",
     "count": 5,
     "aliases": [
      "deer hunting",
      "sitting in a blind"
     ]
    }
   ]
  },
  {
   "prompt": "Name something people do before a big presentation",
   "responses": [
    {
     "label": "practice out loud",
     "count": 23,
     "aliases": [
      "rehearse",
      "practice"
     ]
    },
    {
     "label": "check slides",
     "count": 19,
     "aliases": [
      "review slides",
      "slides"
     ]
    },
    {
     "label": "deep breaths",
     "count": 17,
     "aliases": [
      "breathe",
      "calm down"
     ]
    },
    {
     "label": "coffee",
     "count": 14,
     "aliases": [
      "caffeine",
      "water"
     ]
    },
    {
     "label": "bathroom trip",
     "count": 11,
     "aliases": [
      "pee",
      "restroom"
     ]
    },
    {
     "label": "visualize success",
     "count": 9,
     "aliases": [
      "visualize",
      "pep talk"
     ]
    },
    {
     "label": "check outfit",
     "count": 7,
     "aliases": [
      "mirror",
      "teeth check"
     ]
    }
   ]
  },
  {
   "prompt": "Name a movie people pretend they've seen",
   "responses": [
    {
     "label": "The Godfather",
     "count": 20,
     "aliases": [
      "godfather",
      "godfather movie"
     ]
    },
    {
     "label": "Casablanca",
     "count": 17,
     "aliases": [
      "casablanca movie",
      "bogart casablanca"
     ]
    },
    {
     "label": "Citizen Kane",
     "count": 15,
     "aliases": [
      "citizen kane movie",
      "rosebud"
     ]
    },
    {
     "label": "Star Wars",
     "count": 14,
     "aliases": [
      "star wars movie",
      "a new hope"
     ]
    },
    {
     "label": "Titanic",
     "count": 12,
     "aliases": [
      "titanic movie",
      "jack and rose"
     ]
    },
    {
     "label": "The Shawshank Redemption",
     "count": 11,
     "aliases": [
      "shawshank",
      "shawshank redemption"
     ]
    },
    {
     "label": "Pulp Fiction",
     "count": 11,
     "aliases": [
      "pulp fiction movie",
      "tarantino pulp fiction"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name a food that smells better than it tastes",
   "responses": [
    {
     "label": "coffee beans",
     "count": 35,
     "aliases": [
      "coffee",
      "ground coffee"
     ]
    },
    {
     "label": "bacon cooking",
     "count": 23,
     "aliases": [
      "bacon"
     ]
    },
    {
     "label": "cinnamon rolls at mall",
     "count": 16,
     "aliases": [
      "cinnamon buns",
      "bakery smell"
     ]
    },
    {
     "label": "popcorn",
     "count": 11,
     "aliases": [
      "movie popcorn"
     ]
    },
    {
     "label": "garlic bread",
     "count": 7,
     "aliases": [
      "garlic",
      "roasted garlic"
     ]
    },
    {
     "label": "vanilla extract",
     "count": 5,
     "aliases": [
      "vanilla"
     ]
    },
    {
     "label": "barbecue smoke",
     "count": 3,
     "aliases": [
      "grill smoke",
      "smoke"
     ]
    }
   ]
  },
  {
   "prompt": "Name something people do with their phone at the dinner table",
   "responses": [
    {
     "label": "check texts",
     "count": 32,
     "aliases": [
      "texting",
      "read messages"
     ]
    },
    {
     "label": "scroll social media",
     "count": 24,
     "aliases": [
      "scrolling",
      "check instagram"
     ]
    },
    {
     "label": "take food photos",
     "count": 16,
     "aliases": [
      "photograph food",
      "food pics"
     ]
    },
    {
     "label": "check email",
     "count": 11,
     "aliases": [
      "read email",
      "work email"
     ]
    },
    {
     "label": "show videos",
     "count": 8,
     "aliases": [
      "show memes",
      "pass phone around"
     ]
    },
    {
     "label": "play games",
     "count": 5,
     "aliases": [
      "phone games",
      "mobile games"
     ]
    },
    {
     "label": "put it face down",
     "count": 4,
     "aliases": [
      "face down on table",
      "leave it alone"
     ]
    }
   ]
  },
  {
   "prompt": "Name a reason a birthday cake flops",
   "responses": [
    {
     "label": "forgot sugar",
     "count": 30,
     "aliases": [
      "no sugar",
      "salt instead of sugar"
     ]
    },
    {
     "label": "oven too hot",
     "count": 22,
     "aliases": [
      "burnt edges",
      "sunken middle"
     ]
    },
    {
     "label": "frosting melted",
     "count": 18,
     "aliases": [
      "melted frosting",
      "warm cake"
     ]
    },
    {
     "label": "dropped it",
     "count": 12,
     "aliases": [
      "dropped cake",
      "slid off plate"
     ]
    },
    {
     "label": "wrong pan size",
     "count": 8,
     "aliases": [
      "overflow",
      "pan too small"
     ]
    },
    {
     "label": "candles melted wax",
     "count": 6,
     "aliases": [
      "wax everywhere"
     ]
    },
    {
     "label": "name misspelled",
     "count": 4,
     "aliases": [
      "spelling",
      "wrong name"
     ]
    }
   ]
  },
  {
   "prompt": "Name something people do while a toddler naps",
   "responses": [
    {
     "label": "chores fast",
     "count": 27,
     "aliases": [
      "clean quickly",
      "laundry"
     ]
    },
    {
     "label": "nap too",
     "count": 22,
     "aliases": [
      "sleep",
      "rest"
     ]
    },
    {
     "label": "scroll phone in silence",
     "count": 18,
     "aliases": [
      "phone",
      "quiet scrolling"
     ]
    },
    {
     "label": "eat snacks in hiding",
     "count": 13,
     "aliases": [
      "secret snacks",
      "hide and eat"
     ]
    },
    {
     "label": "shower",
     "count": 9,
     "aliases": [
      "quick shower"
     ]
    },
    {
     "label": "work emails",
     "count": 6,
     "aliases": [
      "emails",
      "laptop"
     ]
    },
    {
     "label": "stare at wall",
     "count": 5,
     "aliases": [
      "nothing",
      "sit quietly"
     ]
    }
   ]
  },
  {
   "prompt": "Name a singer whose voice you recognize instantly",
   "responses": [
    {
     "label": "Adele",
     "count": 25,
     "aliases": [
      "adele singer",
      "adele adkins"
     ]
    },
    {
     "label": "Whitney Houston",
     "count": 20,
     "aliases": [
      "whitney",
      "houston"
     ]
    },
    {
     "label": "Freddie Mercury",
     "count": 17,
     "aliases": [
      "freddie",
      "mercury"
     ]
    },
    {
     "label": "Beyoncé",
     "count": 15,
     "aliases": [
      "beyonce",
      "queen bey"
     ]
    },
    {
     "label": "Johnny Cash",
     "count": 11,
     "aliases": [
      "cash",
      "man in black"
     ]
    },
    {
     "label": "Mariah Carey",
     "count": 7,
     "aliases": [
      "mariah",
      "carey"
     ]
    },
    {
     "label": "Elvis Presley",
     "count": 5,
     "aliases": [
      "elvis",
      "presley"
     ]
    }
   ]
  },
  {
   "prompt": "Name something athletes do before a big game for luck",
   "responses": [
    {
     "label": "wear lucky socks",
     "count": 23,
     "aliases": [
      "lucky socks",
      "lucky clothing"
     ]
    },
    {
     "label": "listen to music",
     "count": 19,
     "aliases": [
      "hype music",
      "same playlist"
     ]
    },
    {
     "label": "pray",
     "count": 17,
     "aliases": [
      "say a prayer",
      "prayer"
     ]
    },
    {
     "label": "eat the same meal",
     "count": 14,
     "aliases": [
      "same pregame meal",
      "lucky meal"
     ]
    },
    {
     "label": "visualize winning",
     "count": 11,
     "aliases": [
      "visualize",
      "meditate"
     ]
    },
    {
     "label": "same routine",
     "count": 9,
     "aliases": [
      "pregame routine",
      "ritual"
     ]
    },
    {
     "label": "take a nap",
     "count": 7,
     "aliases": [
      "nap",
      "sleep"
     ]
    }
   ]
  },
  {
   "prompt": "Name a reason a song gets skipped",
   "responses": [
    {
     "label": "overplayed",
     "count": 20,
     "aliases": [
      "heard too much",
      "radio overplay"
     ]
    },
    {
     "label": "sad lyrics",
     "count": 17,
     "aliases": [
      "too sad",
      "mood"
     ]
    },
    {
     "label": "intro too long",
     "count": 15,
     "aliases": [
      "long intro",
      "slow start"
     ]
    },
    {
     "label": "ex's song",
     "count": 14,
     "aliases": [
      "reminds of ex",
      "memory"
     ]
    },
    {
     "label": "explicit with kids in car",
     "count": 12,
     "aliases": [
      "kids present",
      "swearing"
     ]
    },
    {
     "label": "wrong vibe",
     "count": 11,
     "aliases": [
      "mood mismatch",
      "energy"
     ]
    },
    {
     "label": "ads",
     "count": 11,
     "aliases": [
      "commercial break",
      "ad"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name a topping that divides pizza lovers",
   "responses": [
    {
     "label": "pineapple",
     "count": 35,
     "aliases": [
      "hawaiian"
     ]
    },
    {
     "label": "anchovies",
     "count": 23,
     "aliases": [
      "anchovy"
     ]
    },
    {
     "label": "mushrooms",
     "count": 16,
     "aliases": [
      "mushroom"
     ]
    },
    {
     "label": "olives",
     "count": 11,
     "aliases": [
      "black olives"
     ]
    },
    {
     "label": "onions",
     "count": 7,
     "aliases": [
      "red onion"
     ]
    },
    {
     "label": "jalapenos",
     "count": 5,
     "aliases": [
      "peppers"
     ]
    },
    {
     "label": "sausage",
     "count": 3,
     "aliases": [
      "pepperoni"
     ]
    }
   ]
  },
  {
   "prompt": "Name a movie genre people watch when they can't sleep",
   "responses": [
    {
     "label": "comedy",
     "count": 33,
     "aliases": [
      "comedies",
      "funny movies"
     ]
    },
    {
     "label": "drama",
     "count": 22,
     "aliases": [
      "dramas",
      "dramatic movies"
     ]
    },
    {
     "label": "documentary",
     "count": 17,
     "aliases": [
      "documentaries",
      "nature documentary"
     ]
    },
    {
     "label": "action",
     "count": 12,
     "aliases": [
      "action movies",
      "action films"
     ]
    },
    {
     "label": "horror",
     "count": 8,
     "aliases": [
      "horror movies",
      "scary movies"
     ]
    },
    {
     "label": "romance",
     "count": 5,
     "aliases": [
      "romance movies",
      "rom coms"
     ]
    },
    {
     "label": "animated movies",
     "count": 3,
     "aliases": [
      "animation",
      "cartoons"
     ]
    }
   ]
  },
  {
   "prompt": "Name a sport parents get way too competitive about",
   "responses": [
    {
     "label": "youth soccer",
     "count": 30,
     "aliases": [
      "soccer",
      "travel soccer"
     ]
    },
    {
     "label": "youth baseball",
     "count": 22,
     "aliases": [
      "baseball",
      "little league"
     ]
    },
    {
     "label": "youth football",
     "count": 18,
     "aliases": [
      "football",
      "pee wee football"
     ]
    },
    {
     "label": "youth basketball",
     "count": 12,
     "aliases": [
      "basketball",
      "aau basketball"
     ]
    },
    {
     "label": "youth hockey",
     "count": 8,
     "aliases": [
      "hockey",
      "travel hockey"
     ]
    },
    {
     "label": "gymnastics",
     "count": 6,
     "aliases": [
      "competitive gymnastics",
      "gymnast"
     ]
    },
    {
     "label": "cheerleading",
     "count": 4,
     "aliases": [
      "competitive cheer",
      "cheer"
     ]
    }
   ]
  },
  {
   "prompt": "Name something that gets lost in couch cushions",
   "responses": [
    {
     "label": "remote",
     "count": 27,
     "aliases": [
      "tv remote",
      "remote control"
     ]
    },
    {
     "label": "coins",
     "count": 22,
     "aliases": [
      "change",
      "quarters"
     ]
    },
    {
     "label": "phone",
     "count": 18,
     "aliases": [
      "cell phone"
     ]
    },
    {
     "label": "crumbs",
     "count": 13,
     "aliases": [
      "food crumbs",
      "popcorn"
     ]
    },
    {
     "label": "earrings",
     "count": 9,
     "aliases": [
      "jewelry",
      "earring"
     ]
    },
    {
     "label": "socks",
     "count": 6,
     "aliases": [
      "sock"
     ]
    },
    {
     "label": "toys",
     "count": 5,
     "aliases": [
      "lego",
      "small toys"
     ]
    }
   ]
  },
  {
   "prompt": "Name a famous person with a signature hairstyle",
   "responses": [
    {
     "label": "Dolly Parton",
     "count": 26,
     "aliases": [
      "dolly",
      "parton"
     ]
    },
    {
     "label": "Albert Einstein",
     "count": 20,
     "aliases": [
      "einstein",
      "albert"
     ]
    },
    {
     "label": "Elvis Presley",
     "count": 17,
     "aliases": [
      "elvis",
      "presley"
     ]
    },
    {
     "label": "Bob Ross",
     "count": 15,
     "aliases": [
      "bob ross painter",
      "ross"
     ]
    },
    {
     "label": "Ariana Grande",
     "count": 11,
     "aliases": [
      "ariana",
      "grande"
     ]
    },
    {
     "label": "Marge Simpson",
     "count": 7,
     "aliases": [
      "marge",
      "marge simpson hair"
     ]
    },
    {
     "label": "The Weeknd",
     "count": 4,
     "aliases": [
      "weeknd",
      "abel tesfaye"
     ]
    }
   ]
  },
  {
   "prompt": "Name something people do when the power goes out",
   "responses": [
    {
     "label": "light candles",
     "count": 23,
     "aliases": [
      "candles",
      "flashlight"
     ]
    },
    {
     "label": "check phone",
     "count": 19,
     "aliases": [
      "scroll phone"
     ]
    },
    {
     "label": "play board games",
     "count": 17,
     "aliases": [
      "cards",
      "board game"
     ]
    },
    {
     "label": "go to bed early",
     "count": 14,
     "aliases": [
      "sleep"
     ]
    },
    {
     "label": "look outside",
     "count": 11,
     "aliases": [
      "check neighbors"
     ]
    },
    {
     "label": "eat ice cream",
     "count": 9,
     "aliases": [
      "raid fridge"
     ]
    },
    {
     "label": "tell stories",
     "count": 7,
     "aliases": [
      "talk"
     ]
    }
   ]
  },
  {
   "prompt": "Name a word people mispronounce all the time",
   "responses": [
    {
     "label": "espresso",
     "count": 19,
     "aliases": [
      "expresso"
     ]
    },
    {
     "label": "library",
     "count": 17,
     "aliases": [
      "libary"
     ]
    },
    {
     "label": "nuclear",
     "count": 16,
     "aliases": [
      "nucular"
     ]
    },
    {
     "label": "February",
     "count": 14,
     "aliases": [
      "febuary"
     ]
    },
    {
     "label": "caramel",
     "count": 12,
     "aliases": [
      "car mel"
     ]
    },
    {
     "label": "gif",
     "count": 11,
     "aliases": [
      "jif"
     ]
    },
    {
     "label": "sherbet",
     "count": 11,
     "aliases": [
      "sherbert"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name something people check on their phone before getting out of bed",
   "responses": [
    {
     "label": "text messages",
     "count": 34,
     "aliases": [
      "texts",
      "messages"
     ]
    },
    {
     "label": "social media",
     "count": 24,
     "aliases": [
      "instagram",
      "scrolling"
     ]
    },
    {
     "label": "email",
     "count": 15,
     "aliases": [
      "inbox",
      "work email"
     ]
    },
    {
     "label": "weather",
     "count": 11,
     "aliases": [
      "forecast",
      "weather app"
     ]
    },
    {
     "label": "news",
     "count": 7,
     "aliases": [
      "headlines",
      "news app"
     ]
    },
    {
     "label": "the time",
     "count": 5,
     "aliases": [
      "alarm",
      "clock"
     ]
    },
    {
     "label": "calendar",
     "count": 4,
     "aliases": [
      "schedule",
      "todays calendar"
     ]
    }
   ]
  },
  {
   "prompt": "Name a reason a recipe fails",
   "responses": [
    {
     "label": "wrong oven temp",
     "count": 31,
     "aliases": [
      "oven temperature",
      "too hot"
     ]
    },
    {
     "label": "missing ingredient",
     "count": 24,
     "aliases": [
      "forgot ingredient",
      "substitution"
     ]
    },
    {
     "label": "measuring wrong",
     "count": 16,
     "aliases": [
      "measurements",
      "cups vs grams"
     ]
    },
    {
     "label": "overmixing",
     "count": 11,
     "aliases": [
      "overmixed",
      "overcooked"
     ]
    },
    {
     "label": "expired baking soda",
     "count": 8,
     "aliases": [
      "old yeast",
      "dead yeast"
     ]
    },
    {
     "label": "distractions",
     "count": 6,
     "aliases": [
      "phone",
      "forgot timer"
     ]
    },
    {
     "label": "pan size",
     "count": 4,
     "aliases": [
      "wrong pan"
     ]
    }
   ]
  },
  {
   "prompt": "Name something that makes a wedding memorable",
   "responses": [
    {
     "label": "great music",
     "count": 30,
     "aliases": [
      "dancing",
      "dj",
      "band"
     ]
    },
    {
     "label": "funny vows",
     "count": 22,
     "aliases": [
      "vows",
      "speeches",
      "toasts"
     ]
    },
    {
     "label": "amazing food",
     "count": 18,
     "aliases": [
      "dinner",
      "cake"
     ]
    },
    {
     "label": "weather disaster",
     "count": 12,
     "aliases": [
      "rain",
      "storm"
     ]
    },
    {
     "label": "drunk uncle",
     "count": 8,
     "aliases": [
      "uncle dancing",
      "drunk guest"
     ]
    },
    {
     "label": "beautiful venue",
     "count": 6,
     "aliases": [
      "venue",
      "flowers"
     ]
    },
    {
     "label": "grandma dancing",
     "count": 4,
     "aliases": [
      "grandma",
      "flower girl"
     ]
    }
   ]
  },
  {
   "prompt": "Name a thing people do with old phones",
   "responses": [
    {
     "label": "drawer",
     "count": 27,
     "aliases": [
      "junk drawer",
      "keep in drawer"
     ]
    },
    {
     "label": "trade in",
     "count": 22,
     "aliases": [
      "trade-in",
      "upgrade"
     ]
    },
    {
     "label": "give to kid",
     "count": 18,
     "aliases": [
      "hand me down",
      "kids phone"
     ]
    },
    {
     "label": "sell",
     "count": 13,
     "aliases": [
      "sell online"
     ]
    },
    {
     "label": "backup camera",
     "count": 9,
     "aliases": [
      "spare phone",
      "emergency phone"
     ]
    },
    {
     "label": "recycle",
     "count": 6,
     "aliases": [
      "e waste",
      "donate"
     ]
    },
    {
     "label": "alarm clock",
     "count": 5,
     "aliases": [
      "music player",
      "mp3 player"
     ]
    }
   ]
  },
  {
   "prompt": "Name a TV show that went on way too long",
   "responses": [
    {
     "label": "Grey's Anatomy",
     "count": 25,
     "aliases": [
      "greys anatomy",
      "grey anatomy"
     ]
    },
    {
     "label": "The Simpsons",
     "count": 20,
     "aliases": [
      "simpsons",
      "simpsons show"
     ]
    },
    {
     "label": "NCIS",
     "count": 17,
     "aliases": [
      "ncis show",
      "ncis tv"
     ]
    },
    {
     "label": "Law & Order: SVU",
     "count": 15,
     "aliases": [
      "svu",
      "law and order svu"
     ]
    },
    {
     "label": "Supernatural",
     "count": 11,
     "aliases": [
      "supernatural show",
      "winchester brothers"
     ]
    },
    {
     "label": "The Walking Dead",
     "count": 7,
     "aliases": [
      "walking dead",
      "twd"
     ]
    },
    {
     "label": "Family Guy",
     "count": 5,
     "aliases": [
      "family guy show",
      "peter griffin show"
     ]
    }
   ]
  },
  {
   "prompt": "Name a trophy athletes dream of winning",
   "responses": [
    {
     "label": "Olympic gold medal",
     "count": 23,
     "aliases": [
      "gold medal",
      "olympic gold"
     ]
    },
    {
     "label": "Super Bowl",
     "count": 19,
     "aliases": [
      "super bowl ring",
      "lombardi trophy"
     ]
    },
    {
     "label": "World Cup",
     "count": 17,
     "aliases": [
      "fifa world cup",
      "world cup trophy"
     ]
    },
    {
     "label": "World Series",
     "count": 14,
     "aliases": [
      "world series ring",
      "commissioners trophy"
     ]
    },
    {
     "label": "Stanley Cup",
     "count": 11,
     "aliases": [
      "stanley cup trophy",
      "the cup"
     ]
    },
    {
     "label": "NBA championship",
     "count": 9,
     "aliases": [
      "nba title",
      "larry obrien trophy"
     ]
    },
    {
     "label": "Masters green jacket",
     "count": 7,
     "aliases": [
      "green jacket",
      "masters title"
     ]
    }
   ]
  },
  {
   "prompt": "Name something people collect at the beach",
   "responses": [
    {
     "label": "shells",
     "count": 20,
     "aliases": [
      "seashells",
      "shell"
     ]
    },
    {
     "label": "sand in shoes",
     "count": 17,
     "aliases": [
      "sand",
      "sand everywhere"
     ]
    },
    {
     "label": "sunburn",
     "count": 15,
     "aliases": [
      "tan",
      "burn"
     ]
    },
    {
     "label": "sea glass",
     "count": 14,
     "aliases": [
      "glass",
      "driftwood"
     ]
    },
    {
     "label": "photos",
     "count": 12,
     "aliases": [
      "pictures",
      "selfies"
     ]
    },
    {
     "label": "rocks",
     "count": 11,
     "aliases": [
      "pebbles",
      "stones"
     ]
    },
    {
     "label": "memories",
     "count": 11,
     "aliases": [
      "relaxation"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name something you'd find in a lost and found",
   "responses": [
    {
     "label": "single glove",
     "count": 34,
     "aliases": [
      "one glove",
      "gloves"
     ]
    },
    {
     "label": "umbrella",
     "count": 24,
     "aliases": [
      "umbrellas"
     ]
    },
    {
     "label": "water bottle",
     "count": 15,
     "aliases": [
      "bottles",
      "bottle"
     ]
    },
    {
     "label": "sunglasses",
     "count": 11,
     "aliases": [
      "shades",
      "glasses"
     ]
    },
    {
     "label": "lunchbox",
     "count": 7,
     "aliases": [
      "lunch box",
      "containers"
     ]
    },
    {
     "label": "homework",
     "count": 5,
     "aliases": [
      "papers",
      "notebooks"
     ]
    },
    {
     "label": "one shoe",
     "count": 4,
     "aliases": [
      "single shoe",
      "sneaker"
     ]
    }
   ]
  },
  {
   "prompt": "Name a famous athlete turned actor",
   "responses": [
    {
     "label": "Dwayne Johnson",
     "count": 32,
     "aliases": [
      "the rock",
      "dwayne the rock johnson"
     ]
    },
    {
     "label": "Arnold Schwarzenegger",
     "count": 24,
     "aliases": [
      "arnold",
      "schwarzenegger"
     ]
    },
    {
     "label": "John Cena",
     "count": 16,
     "aliases": [
      "cena",
      "john"
     ]
    },
    {
     "label": "Shaquille O'Neal",
     "count": 11,
     "aliases": [
      "shaq",
      "oneal"
     ]
    },
    {
     "label": "Dave Bautista",
     "count": 8,
     "aliases": [
      "bautista",
      "dave"
     ]
    },
    {
     "label": "Terry Crews",
     "count": 5,
     "aliases": [
      "terry",
      "crews"
     ]
    },
    {
     "label": "Jason Statham",
     "count": 4,
     "aliases": [
      "statham",
      "jason"
     ]
    }
   ]
  },
  {
   "prompt": "Name something that makes a farmers market stall stand out",
   "responses": [
    {
     "label": "free samples",
     "count": 30,
     "aliases": [
      "samples",
      "tastings"
     ]
    },
    {
     "label": "colorful produce",
     "count": 22,
     "aliases": [
      "bright vegetables",
      "display"
     ]
    },
    {
     "label": "handwritten signs",
     "count": 18,
     "aliases": [
      "chalkboard signs",
      "signs"
     ]
    },
    {
     "label": "flowers",
     "count": 12,
     "aliases": [
      "fresh flowers",
      "bouquets"
     ]
    },
    {
     "label": "live music nearby",
     "count": 8,
     "aliases": [
      "musician",
      "music"
     ]
    },
    {
     "label": "dog water bowl",
     "count": 6,
     "aliases": [
      "dog friendly",
      "water bowl"
     ]
    },
    {
     "label": "long line",
     "count": 4,
     "aliases": [
      "line",
      "crowd"
     ]
    }
   ]
  },
  {
   "prompt": "Name a karaoke song everyone picks",
   "responses": [
    {
     "label": "Don't Stop Believin'",
     "count": 27,
     "aliases": [
      "dont stop believin",
      "journey dont stop believing"
     ]
    },
    {
     "label": "Mr. Brightside",
     "count": 22,
     "aliases": [
      "mr brightside",
      "mister brightside"
     ]
    },
    {
     "label": "Sweet Caroline",
     "count": 18,
     "aliases": [
      "sweet caroline song",
      "neil diamond sweet caroline"
     ]
    },
    {
     "label": "Bohemian Rhapsody",
     "count": 13,
     "aliases": [
      "bohemian rhapsody queen",
      "queen bohemian rhapsody"
     ]
    },
    {
     "label": "I Will Survive",
     "count": 9,
     "aliases": [
      "i will survive song",
      "gloria gaynor"
     ]
    },
    {
     "label": "Friends in Low Places",
     "count": 6,
     "aliases": [
      "friends in low places garth",
      "garth brooks friends"
     ]
    },
    {
     "label": "Livin' on a Prayer",
     "count": 5,
     "aliases": [
      "livin on a prayer",
      "bon jovi prayer"
     ]
    }
   ]
  },
  {
   "prompt": "Name something that gets celebrated with cake",
   "responses": [
    {
     "label": "birthdays",
     "count": 25,
     "aliases": [
      "birthday"
     ]
    },
    {
     "label": "weddings",
     "count": 20,
     "aliases": [
      "wedding"
     ]
    },
    {
     "label": "retirements",
     "count": 17,
     "aliases": [
      "retirement party"
     ]
    },
    {
     "label": "baby showers",
     "count": 15,
     "aliases": [
      "baby shower",
      "gender reveal"
     ]
    },
    {
     "label": "graduations",
     "count": 11,
     "aliases": [
      "graduation"
     ]
    },
    {
     "label": "office anniversaries",
     "count": 7,
     "aliases": [
      "work anniversary",
      "promotion"
     ]
    },
    {
     "label": "just because friday",
     "count": 5,
     "aliases": [
      "friday",
      "any excuse"
     ]
    }
   ]
  },
  {
   "prompt": "Name something people do when a group photo gets posted",
   "responses": [
    {
     "label": "zoom in on themselves",
     "count": 24,
     "aliases": [
      "zoom in",
      "check how they look"
     ]
    },
    {
     "label": "untag themselves",
     "count": 19,
     "aliases": [
      "untag",
      "remove tag"
     ]
    },
    {
     "label": "like it",
     "count": 16,
     "aliases": [
      "hit like",
      "heart it"
     ]
    },
    {
     "label": "comment on it",
     "count": 14,
     "aliases": [
      "leave a comment",
      "comment"
     ]
    },
    {
     "label": "screenshot it",
     "count": 11,
     "aliases": [
      "take a screenshot",
      "save it"
     ]
    },
    {
     "label": "ask for it to be deleted",
     "count": 9,
     "aliases": [
      "ask to retake",
      "delete that photo"
     ]
    },
    {
     "label": "share it",
     "count": 7,
     "aliases": [
      "repost it",
      "post it themselves"
     ]
    }
   ]
  },
  {
   "prompt": "Name something people do with a spare key",
   "responses": [
    {
     "label": "give to neighbor",
     "count": 20,
     "aliases": [
      "neighbor",
      "friend nearby"
     ]
    },
    {
     "label": "hide under mat",
     "count": 17,
     "aliases": [
      "under mat",
      "rock",
      "hide a key"
     ]
    },
    {
     "label": "keep in car",
     "count": 15,
     "aliases": [
      "glove box",
      "wallet"
     ]
    },
    {
     "label": "give to family",
     "count": 14,
     "aliases": [
      "parents",
      "sibling"
     ]
    },
    {
     "label": "lockbox",
     "count": 12,
     "aliases": [
      "code box",
      "lock box"
     ]
    },
    {
     "label": "junk drawer",
     "count": 11,
     "aliases": [
      "drawer",
      "kitchen drawer"
     ]
    },
    {
     "label": "bury in yard",
     "count": 11,
     "aliases": [
      "garden hiding spot",
      "fake rock"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name something that makes a Monday worse",
   "responses": [
    {
     "label": "traffic",
     "count": 35,
     "aliases": [
      "bad traffic",
      "commute"
     ]
    },
    {
     "label": "rain",
     "count": 24,
     "aliases": [
      "bad weather",
      "storm"
     ]
    },
    {
     "label": "early meeting",
     "count": 15,
     "aliases": [
      "meeting",
      "work meeting"
     ]
    },
    {
     "label": "no coffee",
     "count": 11,
     "aliases": [
      "out of coffee"
     ]
    },
    {
     "label": "alarm not going off",
     "count": 7,
     "aliases": [
      "oversleeping",
      "overslept"
     ]
    },
    {
     "label": "inbox full of emails",
     "count": 5,
     "aliases": [
      "emails",
      "work emails"
     ]
    },
    {
     "label": "flat tire",
     "count": 3,
     "aliases": [
      "car trouble"
     ]
    }
   ]
  },
  {
   "prompt": "Name a food you only eat at a fair",
   "responses": [
    {
     "label": "funnel cake",
     "count": 33,
     "aliases": [
      "funnel cakes"
     ]
    },
    {
     "label": "corn dog",
     "count": 22,
     "aliases": [
      "corndog"
     ]
    },
    {
     "label": "fried oreos",
     "count": 17,
     "aliases": [
      "deep fried oreos",
      "fried twinkies"
     ]
    },
    {
     "label": "turkey leg",
     "count": 12,
     "aliases": [
      "giant turkey leg"
     ]
    },
    {
     "label": "cotton candy",
     "count": 8,
     "aliases": [
      "candy floss"
     ]
    },
    {
     "label": "lemonade",
     "count": 5,
     "aliases": [
      "fresh lemonade"
     ]
    },
    {
     "label": "kettle corn",
     "count": 3,
     "aliases": [
      "popcorn"
     ]
    }
   ]
  },
  {
   "prompt": "Name a sport you can play well into old age",
   "responses": [
    {
     "label": "golf",
     "count": 30,
     "aliases": [
      "golfing",
      "playing golf"
     ]
    },
    {
     "label": "bowling",
     "count": 22,
     "aliases": [
      "bowling league",
      "bowling alley"
     ]
    },
    {
     "label": "pickleball",
     "count": 18,
     "aliases": [
      "pickle ball",
      "playing pickleball"
     ]
    },
    {
     "label": "tennis",
     "count": 12,
     "aliases": [
      "playing tennis",
      "doubles tennis"
     ]
    },
    {
     "label": "swimming",
     "count": 8,
     "aliases": [
      "swim laps",
      "lap swimming"
     ]
    },
    {
     "label": "fishing",
     "count": 6,
     "aliases": [
      "fishing trip",
      "go fishing"
     ]
    },
    {
     "label": "running",
     "count": 4,
     "aliases": [
      "jogging",
      "marathons"
     ]
    }
   ]
  },
  {
   "prompt": "Name a reason a dog barks at nothing",
   "responses": [
    {
     "label": "squirrel",
     "count": 28,
     "aliases": [
      "squirrels",
      "cat outside"
     ]
    },
    {
     "label": "doorbell on tv",
     "count": 22,
     "aliases": [
      "tv doorbell",
      "sound on tv"
     ]
    },
    {
     "label": "mailman",
     "count": 17,
     "aliases": [
      "delivery driver",
      "mail truck"
     ]
    },
    {
     "label": "shadows",
     "count": 13,
     "aliases": [
      "reflection"
     ]
    },
    {
     "label": "boredom",
     "count": 9,
     "aliases": [
      "attention",
      "wants attention"
     ]
    },
    {
     "label": "other dogs",
     "count": 6,
     "aliases": [
      "neighbor dog"
     ]
    },
    {
     "label": "ghosts",
     "count": 5,
     "aliases": [
      "nothing"
     ]
    }
   ]
  },
  {
   "prompt": "Name a movie monster everyone recognizes",
   "responses": [
    {
     "label": "Godzilla",
     "count": 26,
     "aliases": [
      "godzilla monster",
      "king of monsters"
     ]
    },
    {
     "label": "King Kong",
     "count": 20,
     "aliases": [
      "kong",
      "king kong ape"
     ]
    },
    {
     "label": "Dracula",
     "count": 17,
     "aliases": [
      "count dracula",
      "dracula vampire"
     ]
    },
    {
     "label": "Frankenstein's monster",
     "count": 15,
     "aliases": [
      "frankenstein",
      "frankenstein monster"
     ]
    },
    {
     "label": "Jaws",
     "count": 11,
     "aliases": [
      "jaws shark",
      "the shark from jaws"
     ]
    },
    {
     "label": "Alien",
     "count": 7,
     "aliases": [
      "xenomorph",
      "alien creature"
     ]
    },
    {
     "label": "werewolf",
     "count": 4,
     "aliases": [
      "wolfman",
      "werewolves"
     ]
    }
   ]
  },
  {
   "prompt": "Name a thing you always forget at the grocery store",
   "responses": [
    {
     "label": "milk",
     "count": 24,
     "aliases": [
      "gallon of milk"
     ]
    },
    {
     "label": "eggs",
     "count": 19,
     "aliases": [
      "dozen eggs"
     ]
    },
    {
     "label": "bread",
     "count": 16,
     "aliases": [
      "loaf of bread"
     ]
    },
    {
     "label": "toilet paper",
     "count": 14,
     "aliases": [
      "paper towels"
     ]
    },
    {
     "label": "onions",
     "count": 11,
     "aliases": [
      "garlic"
     ]
    },
    {
     "label": "butter",
     "count": 9,
     "aliases": [
      "margarine"
     ]
    },
    {
     "label": "the one thing you came for",
     "count": 7,
     "aliases": [
      "main item",
      "list",
      "what i came for",
      "the thing on the list"
     ]
    }
   ]
  },
  {
   "prompt": "Name a celebrity known for one iconic outfit",
   "responses": [
    {
     "label": "Lady Gaga",
     "count": 21,
     "aliases": [
      "gaga",
      "meat dress"
     ]
    },
    {
     "label": "Michael Jackson",
     "count": 18,
     "aliases": [
      "michael",
      "single glove"
     ]
    },
    {
     "label": "Elvis Presley",
     "count": 16,
     "aliases": [
      "elvis",
      "jumpsuit"
     ]
    },
    {
     "label": "Audrey Hepburn",
     "count": 14,
     "aliases": [
      "audrey",
      "little black dress"
     ]
    },
    {
     "label": "Marilyn Monroe",
     "count": 12,
     "aliases": [
      "marilyn",
      "white dress"
     ]
    },
    {
     "label": "Madonna",
     "count": 10,
     "aliases": [
      "madonna singer",
      "cone bra"
     ]
    },
    {
     "label": "Prince",
     "count": 9,
     "aliases": [
      "prince singer",
      "purple suit"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name a breakfast that keeps you full",
   "responses": [
    {
     "label": "eggs and bacon",
     "count": 35,
     "aliases": [
      "bacon and eggs",
      "omelet"
     ]
    },
    {
     "label": "oatmeal",
     "count": 23,
     "aliases": [
      "oats",
      "porridge"
     ]
    },
    {
     "label": "breakfast burrito",
     "count": 16,
     "aliases": [
      "burrito"
     ]
    },
    {
     "label": "greek yogurt",
     "count": 11,
     "aliases": [
      "yogurt",
      "parfait"
     ]
    },
    {
     "label": "pancakes",
     "count": 7,
     "aliases": [
      "waffles",
      "french toast"
     ]
    },
    {
     "label": "avocado toast",
     "count": 5,
     "aliases": [
      "toast"
     ]
    },
    {
     "label": "smoothie",
     "count": 3,
     "aliases": [
      "protein shake"
     ]
    }
   ]
  },
  {
   "prompt": "Name a show people fall asleep watching",
   "responses": [
    {
     "label": "The Office",
     "count": 32,
     "aliases": [
      "office",
      "dunder mifflin"
     ]
    },
    {
     "label": "Friends",
     "count": 24,
     "aliases": [
      "friends show",
      "central perk"
     ]
    },
    {
     "label": "Seinfeld",
     "count": 16,
     "aliases": [
      "seinfeld show",
      "jerry seinfeld"
     ]
    },
    {
     "label": "nature documentaries",
     "count": 11,
     "aliases": [
      "planet earth",
      "nature shows"
     ]
    },
    {
     "label": "Bob's Burgers",
     "count": 8,
     "aliases": [
      "bobs burgers",
      "bob burgers"
     ]
    },
    {
     "label": "Frasier",
     "count": 5,
     "aliases": [
      "frasier show",
      "frasier crane"
     ]
    },
    {
     "label": "The Golden Girls",
     "count": 4,
     "aliases": [
      "golden girls",
      "golden girls show"
     ]
    }
   ]
  },
  {
   "prompt": "Name a sport where weather changes everything",
   "responses": [
    {
     "label": "golf",
     "count": 30,
     "aliases": [
      "golfing",
      "playing golf"
     ]
    },
    {
     "label": "football",
     "count": 22,
     "aliases": [
      "nfl",
      "american football"
     ]
    },
    {
     "label": "baseball",
     "count": 18,
     "aliases": [
      "mlb",
      "rain delay baseball"
     ]
    },
    {
     "label": "tennis",
     "count": 12,
     "aliases": [
      "tennis match",
      "wimbledon rain"
     ]
    },
    {
     "label": "skiing",
     "count": 8,
     "aliases": [
      "ski slopes",
      "downhill skiing"
     ]
    },
    {
     "label": "surfing",
     "count": 6,
     "aliases": [
      "surf",
      "catching waves"
     ]
    },
    {
     "label": "auto racing",
     "count": 4,
     "aliases": [
      "nascar",
      "racing"
     ]
    }
   ]
  },
  {
   "prompt": "Name something people do at a county fair",
   "responses": [
    {
     "label": "eat fried food",
     "count": 27,
     "aliases": [
      "funnel cake",
      "corn dog"
     ]
    },
    {
     "label": "ride ferris wheel",
     "count": 22,
     "aliases": [
      "ferris wheel",
      "rides"
     ]
    },
    {
     "label": "see livestock",
     "count": 18,
     "aliases": [
      "animals",
      "pigs",
      "cows"
     ]
    },
    {
     "label": "play carnival games",
     "count": 13,
     "aliases": [
      "games",
      "ring toss"
     ]
    },
    {
     "label": "watch demolition derby",
     "count": 9,
     "aliases": [
      "tractor pull",
      "derby"
     ]
    },
    {
     "label": "buy crafts",
     "count": 6,
     "aliases": [
      "crafts",
      "jam"
     ]
    },
    {
     "label": "people watch",
     "count": 5,
     "aliases": [
      "watch people"
     ]
    }
   ]
  },
  {
   "prompt": "Name a thing that is always in a first aid kit",
   "responses": [
    {
     "label": "bandages",
     "count": 26,
     "aliases": [
      "bandaids",
      "band aids"
     ]
    },
    {
     "label": "antiseptic",
     "count": 20,
     "aliases": [
      "antibiotic ointment"
     ]
    },
    {
     "label": "gauze",
     "count": 17,
     "aliases": [
      "gauze pads"
     ]
    },
    {
     "label": "tweezers",
     "count": 15,
     "aliases": [
      "tweezer"
     ]
    },
    {
     "label": "pain relievers",
     "count": 11,
     "aliases": [
      "ibuprofen",
      "acetaminophen"
     ]
    },
    {
     "label": "tape",
     "count": 7,
     "aliases": [
      "medical tape"
     ]
    },
    {
     "label": "gloves",
     "count": 4,
     "aliases": [
      "disposable gloves"
     ]
    }
   ]
  },
  {
   "prompt": "Name something that makes a song stuck in your head",
   "responses": [
    {
     "label": "catchy chorus",
     "count": 24,
     "aliases": [
      "chorus",
      "hook"
     ]
    },
    {
     "label": "repetition",
     "count": 19,
     "aliases": [
      "repeating lyrics"
     ]
    },
    {
     "label": "hearing it in a store",
     "count": 16,
     "aliases": [
      "store music",
      "commercial"
     ]
    },
    {
     "label": "alarm tone",
     "count": 14,
     "aliases": [
      "ringtone"
     ]
    },
    {
     "label": "kids song",
     "count": 11,
     "aliases": [
      "children song",
      "nursery rhyme"
     ]
    },
    {
     "label": "jingle",
     "count": 9,
     "aliases": [
      "ad jingle",
      "commercial jingle"
     ]
    },
    {
     "label": "whistling it",
     "count": 7,
     "aliases": [
      "someone humming",
      "humming"
     ]
    }
   ]
  },
  {
   "prompt": "Name a toy from childhood people still collect",
   "responses": [
    {
     "label": "Pokémon cards",
     "count": 21,
     "aliases": [
      "pokemon cards",
      "trading cards"
     ]
    },
    {
     "label": "Hot Wheels",
     "count": 18,
     "aliases": [
      "hot wheels cars",
      "toy cars"
     ]
    },
    {
     "label": "Barbie",
     "count": 16,
     "aliases": [
      "barbie dolls",
      "barbies"
     ]
    },
    {
     "label": "LEGO",
     "count": 14,
     "aliases": [
      "lego sets",
      "legos"
     ]
    },
    {
     "label": "baseball cards",
     "count": 12,
     "aliases": [
      "sports cards",
      "trading card packs"
     ]
    },
    {
     "label": "Beanie Babies",
     "count": 10,
     "aliases": [
      "beanie baby",
      "beanies"
     ]
    },
    {
     "label": "action figures",
     "count": 9,
     "aliases": [
      "action figure",
      "figurines"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name a celebrity everyone recognizes by just their first name",
   "responses": [
    {
     "label": "Beyoncé",
     "count": 35,
     "aliases": [
      "beyonce",
      "queen bey"
     ]
    },
    {
     "label": "Madonna",
     "count": 23,
     "aliases": [
      "madonna singer",
      "material girl"
     ]
    },
    {
     "label": "Elvis Presley",
     "count": 16,
     "aliases": [
      "elvis",
      "presley"
     ]
    },
    {
     "label": "Oprah Winfrey",
     "count": 11,
     "aliases": [
      "oprah",
      "winfrey"
     ]
    },
    {
     "label": "Cher",
     "count": 7,
     "aliases": [
      "cher singer",
      "cherilyn"
     ]
    },
    {
     "label": "Drake",
     "count": 5,
     "aliases": [
      "drake rapper",
      "aubrey graham"
     ]
    },
    {
     "label": "Adele",
     "count": 3,
     "aliases": [
      "adele singer",
      "adele adkins"
     ]
    }
   ]
  },
  {
   "prompt": "Name something that makes a tent uncomfortable",
   "responses": [
    {
     "label": "rock under sleeping pad",
     "count": 32,
     "aliases": [
      "rock",
      "roots",
      "bumpy ground"
     ]
    },
    {
     "label": "condensation drip",
     "count": 24,
     "aliases": [
      "dripping tent",
      "wet walls"
     ]
    },
    {
     "label": "too hot at sunrise",
     "count": 16,
     "aliases": [
      "hot tent",
      "morning heat"
     ]
    },
    {
     "label": "zipper stuck",
     "count": 11,
     "aliases": [
      "broken zipper"
     ]
    },
    {
     "label": "snoring tentmate",
     "count": 8,
     "aliases": [
      "snoring"
     ]
    },
    {
     "label": "ants",
     "count": 5,
     "aliases": [
      "bugs in tent",
      "mosquitoes"
     ]
    },
    {
     "label": "deflated air mattress",
     "count": 4,
     "aliases": [
      "flat mattress",
      "air bed"
     ]
    }
   ]
  },
  {
   "prompt": "Name something people do when they get a new phone",
   "responses": [
    {
     "label": "transfer photos and data",
     "count": 30,
     "aliases": [
      "transfer data",
      "move everything over"
     ]
    },
    {
     "label": "buy a case",
     "count": 22,
     "aliases": [
      "get a phone case",
      "case and screen protector"
     ]
    },
    {
     "label": "set a new wallpaper",
     "count": 18,
     "aliases": [
      "change wallpaper",
      "wallpaper"
     ]
    },
    {
     "label": "download apps",
     "count": 12,
     "aliases": [
      "reinstall apps",
      "set up apps"
     ]
    },
    {
     "label": "take a test selfie",
     "count": 8,
     "aliases": [
      "test the camera",
      "selfie test"
     ]
    },
    {
     "label": "charge it fully",
     "count": 6,
     "aliases": [
      "charge it",
      "plug it in"
     ]
    },
    {
     "label": "sell the old one",
     "count": 4,
     "aliases": [
      "trade in old phone",
      "sell old phone"
     ]
    }
   ]
  },
  {
   "prompt": "Name something people do with a day off in the middle of the week",
   "responses": [
    {
     "label": "errands",
     "count": 27,
     "aliases": [
      "appointments",
      "shopping"
     ]
    },
    {
     "label": "sleep in",
     "count": 22,
     "aliases": [
      "lazy morning",
      "rest"
     ]
    },
    {
     "label": "day trip",
     "count": 18,
     "aliases": [
      "drive somewhere",
      "hike"
     ]
    },
    {
     "label": "house projects",
     "count": 13,
     "aliases": [
      "repairs",
      "organizing"
     ]
    },
    {
     "label": "matinee movie",
     "count": 9,
     "aliases": [
      "movie",
      "lunch out"
     ]
    },
    {
     "label": "nothing planned",
     "count": 6,
     "aliases": [
      "pajamas all day"
     ]
    },
    {
     "label": "volunteer",
     "count": 5,
     "aliases": [
      "help out",
      "community"
     ]
    }
   ]
  },
  {
   "prompt": "Name a thing that is always in a junk email folder",
   "responses": [
    {
     "label": "miracle cures",
     "count": 25,
     "aliases": [
      "health scams",
      "supplements"
     ]
    },
    {
     "label": "prize notifications",
     "count": 20,
     "aliases": [
      "you won",
      "lottery scams"
     ]
    },
    {
     "label": "fake invoices",
     "count": 17,
     "aliases": [
      "invoice scams",
      "billing"
     ]
    },
    {
     "label": "dating spam",
     "count": 15,
     "aliases": [
      "dating sites",
      "singles"
     ]
    },
    {
     "label": "crypto schemes",
     "count": 11,
     "aliases": [
      "crypto",
      "investment scams"
     ]
    },
    {
     "label": "password reset fakes",
     "count": 7,
     "aliases": [
      "phishing",
      "account alerts"
     ]
    },
    {
     "label": "extended warranty",
     "count": 5,
     "aliases": [
      "car warranty",
      "warranty"
     ]
    }
   ]
  },
  {
   "prompt": "Name something that makes a sandwich soggy",
   "responses": [
    {
     "label": "tomatoes",
     "count": 24,
     "aliases": [
      "tomato slices"
     ]
    },
    {
     "label": "dressing soaking bread",
     "count": 19,
     "aliases": [
      "mayo",
      "oil and vinegar",
      "sauce"
     ]
    },
    {
     "label": "packed too early",
     "count": 16,
     "aliases": [
      "made ahead",
      "lunchbox hours"
     ]
    },
    {
     "label": "hot filling steaming",
     "count": 14,
     "aliases": [
      "steam",
      "hot meat"
     ]
    },
    {
     "label": "pickles",
     "count": 11,
     "aliases": [
      "pickle juice"
     ]
    },
    {
     "label": "lettuce wet",
     "count": 9,
     "aliases": [
      "wet lettuce",
      "unwashed greens"
     ]
    },
    {
     "label": "microwave reheating",
     "count": 7,
     "aliases": [
      "reheated sandwich"
     ]
    }
   ]
  },
  {
   "prompt": "Name a sport with the most confusing rules for beginners",
   "responses": [
    {
     "label": "cricket",
     "count": 20,
     "aliases": [
      "cricket match",
      "test cricket"
     ]
    },
    {
     "label": "football",
     "count": 17,
     "aliases": [
      "nfl",
      "american football"
     ]
    },
    {
     "label": "rugby",
     "count": 15,
     "aliases": [
      "rugby match",
      "rugby union"
     ]
    },
    {
     "label": "golf",
     "count": 14,
     "aliases": [
      "golf scoring",
      "golfing"
     ]
    },
    {
     "label": "hockey",
     "count": 12,
     "aliases": [
      "ice hockey",
      "offsides hockey"
     ]
    },
    {
     "label": "tennis",
     "count": 11,
     "aliases": [
      "tennis scoring",
      "tennis match"
     ]
    },
    {
     "label": "baseball",
     "count": 11,
     "aliases": [
      "mlb",
      "baseball rules"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name a snack that disappears fast at a party",
   "responses": [
    {
     "label": "chips and dip",
     "count": 34,
     "aliases": [
      "chips",
      "guacamole",
      "queso"
     ]
    },
    {
     "label": "wings",
     "count": 23,
     "aliases": [
      "chicken wings"
     ]
    },
    {
     "label": "pizza rolls",
     "count": 16,
     "aliases": [
      "pizza bites"
     ]
    },
    {
     "label": "cookies",
     "count": 12,
     "aliases": [
      "cookie tray"
     ]
    },
    {
     "label": "meatballs",
     "count": 7,
     "aliases": [
      "cocktail meatballs"
     ]
    },
    {
     "label": "deviled eggs",
     "count": 5,
     "aliases": [
      "deviled egg"
     ]
    },
    {
     "label": "nuts",
     "count": 3,
     "aliases": [
      "mixed nuts"
     ]
    }
   ]
  },
  {
   "prompt": "Name something that makes a road trip feel official",
   "responses": [
    {
     "label": "gas station snacks",
     "count": 32,
     "aliases": [
      "snacks",
      "jerky"
     ]
    },
    {
     "label": "playlist",
     "count": 24,
     "aliases": [
      "road trip playlist",
      "music"
     ]
    },
    {
     "label": "leaving before sunrise",
     "count": 15,
     "aliases": [
      "early start"
     ]
    },
    {
     "label": "cooler in back",
     "count": 12,
     "aliases": [
      "cooler",
      "drinks cooler"
     ]
    },
    {
     "label": "paper map",
     "count": 8,
     "aliases": [
      "map",
      "gps"
     ]
    },
    {
     "label": "matching shirts",
     "count": 5,
     "aliases": [
      "group photo",
      "photo stop"
     ]
    },
    {
     "label": "first rest stop",
     "count": 4,
     "aliases": [
      "rest area"
     ]
    }
   ]
  },
  {
   "prompt": "Name a movie people can quote start to finish",
   "responses": [
    {
     "label": "Mean Girls",
     "count": 30,
     "aliases": [
      "mean girls movie",
      "so fetch"
     ]
    },
    {
     "label": "The Princess Bride",
     "count": 22,
     "aliases": [
      "princess bride",
      "inconceivable"
     ]
    },
    {
     "label": "Anchorman",
     "count": 18,
     "aliases": [
      "anchorman movie",
      "ron burgundy"
     ]
    },
    {
     "label": "Dumb and Dumber",
     "count": 12,
     "aliases": [
      "dumb and dumber movie",
      "lloyd christmas"
     ]
    },
    {
     "label": "Monty Python and the Holy Grail",
     "count": 8,
     "aliases": [
      "holy grail",
      "monty python"
     ]
    },
    {
     "label": "Elf",
     "count": 6,
     "aliases": [
      "elf movie",
      "buddy the elf"
     ]
    },
    {
     "label": "Step Brothers",
     "count": 4,
     "aliases": [
      "step brothers movie",
      "prestige worldwide"
     ]
    }
   ]
  },
  {
   "prompt": "Name something people do with the last slice of pizza",
   "responses": [
    {
     "label": "split it",
     "count": 27,
     "aliases": [
      "share it",
      "cut it in half"
     ]
    },
    {
     "label": "fight over it",
     "count": 22,
     "aliases": [
      "argue",
      "rock paper scissors"
     ]
    },
    {
     "label": "save for breakfast",
     "count": 18,
     "aliases": [
      "cold pizza tomorrow"
     ]
    },
    {
     "label": "eat it fast",
     "count": 13,
     "aliases": [
      "grab it first"
     ]
    },
    {
     "label": "offer it around",
     "count": 10,
     "aliases": [
      "ask who wants it"
     ]
    },
    {
     "label": "leave it",
     "count": 6,
     "aliases": [
      "nobody takes it"
     ]
    },
    {
     "label": "give to dog",
     "count": 4,
     "aliases": [
      "feed dog"
     ]
    }
   ]
  },
  {
   "prompt": "Name a celebrity twin people can't tell apart",
   "responses": [
    {
     "label": "Mary-Kate and Ashley Olsen",
     "count": 25,
     "aliases": [
      "olsen twins",
      "mary kate and ashley"
     ]
    },
    {
     "label": "the Property Brothers",
     "count": 20,
     "aliases": [
      "property brothers",
      "drew and jonathan scott"
     ]
    },
    {
     "label": "Tia and Tamera Mowry",
     "count": 17,
     "aliases": [
      "mowry twins",
      "tia and tamera"
     ]
    },
    {
     "label": "Dylan and Cole Sprouse",
     "count": 15,
     "aliases": [
      "sprouse twins",
      "cole and dylan"
     ]
    },
    {
     "label": "the Winklevoss twins",
     "count": 11,
     "aliases": [
      "winklevoss",
      "winklevii"
     ]
    },
    {
     "label": "James and Oliver Phelps",
     "count": 7,
     "aliases": [
      "phelps twins",
      "weasley twins"
     ]
    },
    {
     "label": "Joel and Benji Madden",
     "count": 5,
     "aliases": [
      "madden twins",
      "good charlotte twins"
     ]
    }
   ]
  },
  {
   "prompt": "Name something people do while a video buffers",
   "responses": [
    {
     "label": "check the wifi",
     "count": 23,
     "aliases": [
      "check wifi connection",
      "test internet"
     ]
    },
    {
     "label": "refresh the page",
     "count": 19,
     "aliases": [
      "reload",
      "refresh"
     ]
    },
    {
     "label": "scroll their phone",
     "count": 17,
     "aliases": [
      "look at phone",
      "check phone"
     ]
    },
    {
     "label": "complain",
     "count": 14,
     "aliases": [
      "yell at the tv",
      "get annoyed"
     ]
    },
    {
     "label": "lower the quality",
     "count": 11,
     "aliases": [
      "drop resolution",
      "change quality settings"
     ]
    },
    {
     "label": "restart the app",
     "count": 9,
     "aliases": [
      "close and reopen app",
      "reopen app"
     ]
    },
    {
     "label": "get a snack",
     "count": 7,
     "aliases": [
      "grab food",
      "go to kitchen"
     ]
    }
   ]
  },
  {
   "prompt": "Name a thing that looks better in photos than real life",
   "responses": [
    {
     "label": "hotel rooms",
     "count": 20,
     "aliases": [
      "hotel",
      "airbnb"
     ]
    },
    {
     "label": "food",
     "count": 17,
     "aliases": [
      "burgers",
      "menu photos"
     ]
    },
    {
     "label": "sunsets",
     "count": 15,
     "aliases": [
      "sunset"
     ]
    },
    {
     "label": "real estate listings",
     "count": 14,
     "aliases": [
      "houses",
      "apartments"
     ]
    },
    {
     "label": "makeup",
     "count": 12,
     "aliases": [
      "makeup looks"
     ]
    },
    {
     "label": "vacation spots",
     "count": 11,
     "aliases": [
      "beaches",
      "tourist spots"
     ]
    },
    {
     "label": "haircuts",
     "count": 11,
     "aliases": [
      "new haircut"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name a sport people watch mainly for the final minutes",
   "responses": [
    {
     "label": "basketball",
     "count": 34,
     "aliases": [
      "nba",
      "college basketball"
     ]
    },
    {
     "label": "football",
     "count": 24,
     "aliases": [
      "nfl",
      "american football"
     ]
    },
    {
     "label": "hockey",
     "count": 15,
     "aliases": [
      "ice hockey",
      "nhl"
     ]
    },
    {
     "label": "soccer",
     "count": 11,
     "aliases": [
      "world cup soccer",
      "futbol"
     ]
    },
    {
     "label": "baseball",
     "count": 7,
     "aliases": [
      "mlb",
      "ninth inning"
     ]
    },
    {
     "label": "golf",
     "count": 5,
     "aliases": [
      "golfing",
      "final holes"
     ]
    },
    {
     "label": "auto racing",
     "count": 4,
     "aliases": [
      "nascar",
      "final laps"
     ]
    }
   ]
  },
  {
   "prompt": "Name a food that needs a napkin",
   "responses": [
    {
     "label": "ribs",
     "count": 32,
     "aliases": [
      "bbq ribs"
     ]
    },
    {
     "label": "wings",
     "count": 24,
     "aliases": [
      "hot wings",
      "chicken wings"
     ]
    },
    {
     "label": "burger",
     "count": 16,
     "aliases": [
      "cheeseburger",
      "hamburger"
     ]
    },
    {
     "label": "tacos",
     "count": 11,
     "aliases": [
      "taco"
     ]
    },
    {
     "label": "watermelon",
     "count": 8,
     "aliases": [
      "melon"
     ]
    },
    {
     "label": "corn on cob",
     "count": 5,
     "aliases": [
      "corn"
     ]
    },
    {
     "label": "pizza",
     "count": 4,
     "aliases": [
      "greasy pizza"
     ]
    }
   ]
  },
  {
   "prompt": "Name something people do when they can't sleep",
   "responses": [
    {
     "label": "scroll phone",
     "count": 30,
     "aliases": [
      "phone",
      "social media"
     ]
    },
    {
     "label": "count sheep",
     "count": 22,
     "aliases": [
      "counting"
     ]
    },
    {
     "label": "read",
     "count": 18,
     "aliases": [
      "book",
      "reading"
     ]
    },
    {
     "label": "get water",
     "count": 12,
     "aliases": [
      "glass of water",
      "snack"
     ]
    },
    {
     "label": "watch tv",
     "count": 8,
     "aliases": [
      "tv",
      "shows"
     ]
    },
    {
     "label": "think about everything",
     "count": 6,
     "aliases": [
      "worry",
      "overthink"
     ]
    },
    {
     "label": "take melatonin",
     "count": 4,
     "aliases": [
      "sleep aid",
      "tea"
     ]
    }
   ]
  },
  {
   "prompt": "Name a TV show everyone watched but nobody talks about now",
   "responses": [
    {
     "label": "Lost",
     "count": 27,
     "aliases": [
      "lost show",
      "lost island"
     ]
    },
    {
     "label": "The Walking Dead",
     "count": 22,
     "aliases": [
      "walking dead",
      "twd"
     ]
    },
    {
     "label": "Glee",
     "count": 18,
     "aliases": [
      "glee show",
      "glee club"
     ]
    },
    {
     "label": "Heroes",
     "count": 13,
     "aliases": [
      "heroes show",
      "save the cheerleader"
     ]
    },
    {
     "label": "Desperate Housewives",
     "count": 9,
     "aliases": [
      "desperate housewives show",
      "wisteria lane"
     ]
    },
    {
     "label": "True Blood",
     "count": 6,
     "aliases": [
      "true blood show",
      "sookie stackhouse"
     ]
    },
    {
     "label": "Game of Thrones",
     "count": 5,
     "aliases": [
      "got",
      "thrones"
     ]
    }
   ]
  },
  {
   "prompt": "Name something that makes a workout harder",
   "responses": [
    {
     "label": "heat",
     "count": 25,
     "aliases": [
      "hot weather",
      "humidity"
     ]
    },
    {
     "label": "sore muscles",
     "count": 20,
     "aliases": [
      "soreness",
      "leg day"
     ]
    },
    {
     "label": "bad sleep",
     "count": 17,
     "aliases": [
      "tired",
      "no sleep"
     ]
    },
    {
     "label": "crowds at gym",
     "count": 15,
     "aliases": [
      "busy gym",
      "waiting for equipment"
     ]
    },
    {
     "label": "wrong shoes",
     "count": 11,
     "aliases": [
      "shoes",
      "gear"
     ]
    },
    {
     "label": "hungry",
     "count": 7,
     "aliases": [
      "empty stomach"
     ]
    },
    {
     "label": "music died",
     "count": 5,
     "aliases": [
      "dead headphones",
      "no music"
     ]
    }
   ]
  },
  {
   "prompt": "Name an instrument that makes any song sound fancy",
   "responses": [
    {
     "label": "violin",
     "count": 23,
     "aliases": [
      "violins",
      "fiddle"
     ]
    },
    {
     "label": "piano",
     "count": 19,
     "aliases": [
      "grand piano",
      "pianos"
     ]
    },
    {
     "label": "cello",
     "count": 17,
     "aliases": [
      "cellos",
      "violoncello"
     ]
    },
    {
     "label": "saxophone",
     "count": 14,
     "aliases": [
      "sax",
      "saxophones"
     ]
    },
    {
     "label": "harp",
     "count": 11,
     "aliases": [
      "harps",
      "harpist"
     ]
    },
    {
     "label": "trumpet",
     "count": 9,
     "aliases": [
      "trumpets",
      "horn"
     ]
    },
    {
     "label": "flute",
     "count": 7,
     "aliases": [
      "flutes",
      "flutist"
     ]
    }
   ]
  },
  {
   "prompt": "Name something people do with leftover Halloween candy",
   "responses": [
    {
     "label": "eat it all",
     "count": 20,
     "aliases": [
      "eat it",
      "snack"
     ]
    },
    {
     "label": "take to work",
     "count": 17,
     "aliases": [
      "office candy bowl",
      "share at work"
     ]
    },
    {
     "label": "freeze it",
     "count": 15,
     "aliases": [
      "freezer"
     ]
    },
    {
     "label": "bake with it",
     "count": 14,
     "aliases": [
      "cookies",
      "brownies"
     ]
    },
    {
     "label": "give away",
     "count": 12,
     "aliases": [
      "donate",
      "food bank"
     ]
    },
    {
     "label": "save for gingerbread",
     "count": 11,
     "aliases": [
      "gingerbread houses"
     ]
    },
    {
     "label": "forget in pantry",
     "count": 11,
     "aliases": [
      "pantry",
      "drawer"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name a famous person known for giving away lots of money",
   "responses": [
    {
     "label": "MrBeast",
     "count": 34,
     "aliases": [
      "mr beast",
      "jimmy donaldson"
     ]
    },
    {
     "label": "Oprah Winfrey",
     "count": 24,
     "aliases": [
      "oprah",
      "winfrey"
     ]
    },
    {
     "label": "Bill Gates",
     "count": 15,
     "aliases": [
      "gates",
      "bill"
     ]
    },
    {
     "label": "Dolly Parton",
     "count": 11,
     "aliases": [
      "dolly",
      "parton"
     ]
    },
    {
     "label": "Taylor Swift",
     "count": 7,
     "aliases": [
      "taylor",
      "swift"
     ]
    },
    {
     "label": "LeBron James",
     "count": 5,
     "aliases": [
      "lebron",
      "king james"
     ]
    },
    {
     "label": "Warren Buffett",
     "count": 4,
     "aliases": [
      "buffett",
      "warren"
     ]
    }
   ]
  },
  {
   "prompt": "Name a sport where one player can take over the whole game",
   "responses": [
    {
     "label": "basketball",
     "count": 32,
     "aliases": [
      "nba",
      "college basketball"
     ]
    },
    {
     "label": "football",
     "count": 24,
     "aliases": [
      "nfl",
      "quarterback takes over"
     ]
    },
    {
     "label": "soccer",
     "count": 16,
     "aliases": [
      "world cup soccer",
      "futbol"
     ]
    },
    {
     "label": "baseball",
     "count": 11,
     "aliases": [
      "mlb",
      "pitcher dominates"
     ]
    },
    {
     "label": "hockey",
     "count": 8,
     "aliases": [
      "ice hockey",
      "goalie stands on head"
     ]
    },
    {
     "label": "tennis",
     "count": 5,
     "aliases": [
      "tennis match",
      "singles tennis"
     ]
    },
    {
     "label": "golf",
     "count": 4,
     "aliases": [
      "golfing",
      "playing golf"
     ]
    }
   ]
  },
  {
   "prompt": "Name something that makes a smoothie too thick",
   "responses": [
    {
     "label": "frozen banana",
     "count": 30,
     "aliases": [
      "frozen fruit",
      "banana"
     ]
    },
    {
     "label": "too much ice",
     "count": 22,
     "aliases": [
      "ice",
      "ice cubes"
     ]
    },
    {
     "label": "yogurt overload",
     "count": 18,
     "aliases": [
      "greek yogurt",
      "yogurt"
     ]
    },
    {
     "label": "nut butter",
     "count": 12,
     "aliases": [
      "peanut butter",
      "almond butter"
     ]
    },
    {
     "label": "chia seeds",
     "count": 8,
     "aliases": [
      "flax seeds",
      "seeds"
     ]
    },
    {
     "label": "not enough liquid",
     "count": 6,
     "aliases": [
      "milk shortage",
      "juice"
     ]
    },
    {
     "label": "protein powder",
     "count": 4,
     "aliases": [
      "powder",
      "supplements"
     ]
    }
   ]
  },
  {
   "prompt": "Name a video game people rage-quit",
   "responses": [
    {
     "label": "Call of Duty",
     "count": 27,
     "aliases": [
      "cod",
      "call of duty game"
     ]
    },
    {
     "label": "Fortnite",
     "count": 22,
     "aliases": [
      "fortnite game",
      "battle royale fortnite"
     ]
    },
    {
     "label": "Mario Kart",
     "count": 18,
     "aliases": [
      "mario kart game",
      "kart racing"
     ]
    },
    {
     "label": "Elden Ring",
     "count": 13,
     "aliases": [
      "elden ring game",
      "dark souls"
     ]
    },
    {
     "label": "EA FC",
     "count": 9,
     "aliases": [
      "fifa",
      "fifa game"
     ]
    },
    {
     "label": "League of Legends",
     "count": 6,
     "aliases": [
      "league",
      "lol game"
     ]
    },
    {
     "label": "Rocket League",
     "count": 5,
     "aliases": [
      "rocket league game",
      "car soccer"
     ]
    }
   ]
  },
  {
   "prompt": "Name something that gets passed at a family dinner",
   "responses": [
    {
     "label": "bread basket",
     "count": 25,
     "aliases": [
      "rolls",
      "bread"
     ]
    },
    {
     "label": "salad bowl",
     "count": 20,
     "aliases": [
      "salad"
     ]
    },
    {
     "label": "stories",
     "count": 17,
     "aliases": [
      "family stories",
      "updates"
     ]
    },
    {
     "label": "serving spoons",
     "count": 15,
     "aliases": [
      "utensils",
      "gravy boat"
     ]
    },
    {
     "label": "photos on phone",
     "count": 11,
     "aliases": [
      "phone photos",
      "baby pictures"
     ]
    },
    {
     "label": "leftovers containers",
     "count": 7,
     "aliases": [
      "containers",
      "to go boxes"
     ]
    },
    {
     "label": "compliments to cook",
     "count": 5,
     "aliases": [
      "praise",
      "recipe requests"
     ]
    }
   ]
  },
  {
   "prompt": "Name a reason a flashlight fails when needed",
   "responses": [
    {
     "label": "dead batteries",
     "count": 24,
     "aliases": [
      "batteries",
      "corroded batteries"
     ]
    },
    {
     "label": "bulb burnt out",
     "count": 19,
     "aliases": [
      "bulb",
      "led dead"
     ]
    },
    {
     "label": "switch broken",
     "count": 16,
     "aliases": [
      "broken switch",
      "loose connection"
     ]
    },
    {
     "label": "borrowed and not returned",
     "count": 14,
     "aliases": [
      "missing",
      "loaned out"
     ]
    },
    {
     "label": "wrong drawer memory",
     "count": 11,
     "aliases": [
      "cant find it",
      "lost"
     ]
    },
    {
     "label": "water damage",
     "count": 9,
     "aliases": [
      "rust",
      "corrosion"
     ]
    },
    {
     "label": "kids drained it playing",
     "count": 7,
     "aliases": [
      "kids used it",
      "left on"
     ]
    }
   ]
  },
  {
   "prompt": "Name something people keep by the front door",
   "responses": [
    {
     "label": "shoes",
     "count": 20,
     "aliases": [
      "shoe rack",
      "shoes pile"
     ]
    },
    {
     "label": "keys bowl",
     "count": 17,
     "aliases": [
      "key bowl",
      "keys"
     ]
    },
    {
     "label": "coats",
     "count": 15,
     "aliases": [
      "coat rack",
      "jackets"
     ]
    },
    {
     "label": "umbrella stand",
     "count": 14,
     "aliases": [
      "umbrellas",
      "umbrella"
     ]
    },
    {
     "label": "mail pile",
     "count": 12,
     "aliases": [
      "mail",
      "packages"
     ]
    },
    {
     "label": "dog leash",
     "count": 11,
     "aliases": [
      "leash",
      "poop bags"
     ]
    },
    {
     "label": "reusable bags",
     "count": 11,
     "aliases": [
      "grocery bags",
      "tote bags"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name something you'd do with an extra hour in the day",
   "responses": [
    {
     "label": "sleep",
     "count": 34,
     "aliases": [
      "nap",
      "sleep in"
     ]
    },
    {
     "label": "exercise",
     "count": 23,
     "aliases": [
      "workout",
      "walk"
     ]
    },
    {
     "label": "read",
     "count": 16,
     "aliases": [
      "reading",
      "book"
     ]
    },
    {
     "label": "cook",
     "count": 11,
     "aliases": [
      "cook dinner",
      "bake"
     ]
    },
    {
     "label": "call family",
     "count": 7,
     "aliases": [
      "call mom",
      "call friend"
     ]
    },
    {
     "label": "clean",
     "count": 5,
     "aliases": [
      "tidy up"
     ]
    },
    {
     "label": "nothing",
     "count": 4,
     "aliases": [
      "relax",
      "do nothing"
     ]
    }
   ]
  },
  {
   "prompt": "Name a movie that makes grown adults cry",
   "responses": [
    {
     "label": "Up",
     "count": 32,
     "aliases": [
      "up movie",
      "pixar up"
     ]
    },
    {
     "label": "Titanic",
     "count": 24,
     "aliases": [
      "titanic movie",
      "jack and rose"
     ]
    },
    {
     "label": "The Notebook",
     "count": 16,
     "aliases": [
      "notebook movie",
      "noah and allie"
     ]
    },
    {
     "label": "Toy Story 3",
     "count": 11,
     "aliases": [
      "toy story three",
      "toy story"
     ]
    },
    {
     "label": "Coco",
     "count": 8,
     "aliases": [
      "coco movie",
      "pixar coco"
     ]
    },
    {
     "label": "Forrest Gump",
     "count": 5,
     "aliases": [
      "forrest gump movie",
      "run forrest run"
     ]
    },
    {
     "label": "Marley & Me",
     "count": 4,
     "aliases": [
      "marley and me",
      "marley movie"
     ]
    }
   ]
  },
  {
   "prompt": "Name something people blame on the weather",
   "responses": [
    {
     "label": "bad mood",
     "count": 30,
     "aliases": [
      "grumpiness",
      "mood"
     ]
    },
    {
     "label": "headaches",
     "count": 22,
     "aliases": [
      "migraine",
      "headache"
     ]
    },
    {
     "label": "traffic",
     "count": 18,
     "aliases": [
      "slow traffic",
      "accidents"
     ]
    },
    {
     "label": "cancelled plans",
     "count": 12,
     "aliases": [
      "staying home"
     ]
    },
    {
     "label": "hair frizz",
     "count": 8,
     "aliases": [
      "bad hair day",
      "frizzy hair"
     ]
    },
    {
     "label": "achy joints",
     "count": 6,
     "aliases": [
      "knee pain",
      "joints"
     ]
    },
    {
     "label": "being late",
     "count": 4,
     "aliases": [
      "running late"
     ]
    }
   ]
  },
  {
   "prompt": "Name a place where you have to take a number",
   "responses": [
    {
     "label": "deli counter",
     "count": 28,
     "aliases": [
      "deli",
      "butcher"
     ]
    },
    {
     "label": "dmv",
     "count": 23,
     "aliases": [
      "license office",
      "department of motor vehicles"
     ]
    },
    {
     "label": "bakery",
     "count": 17,
     "aliases": [
      "bakery counter"
     ]
    },
    {
     "label": "pharmacy",
     "count": 13,
     "aliases": [
      "drugstore"
     ]
    },
    {
     "label": "post office",
     "count": 9,
     "aliases": [
      "mail counter"
     ]
    },
    {
     "label": "meat counter",
     "count": 6,
     "aliases": [
      "seafood counter"
     ]
    },
    {
     "label": "urgent care",
     "count": 4,
     "aliases": [
      "clinic"
     ]
    }
   ]
  },
  {
   "prompt": "Name something people do when they can't find their phone",
   "responses": [
    {
     "label": "call it from another phone",
     "count": 26,
     "aliases": [
      "call it",
      "ring it"
     ]
    },
    {
     "label": "retrace their steps",
     "count": 20,
     "aliases": [
      "retrace steps",
      "think where they left it"
     ]
    },
    {
     "label": "check their pockets",
     "count": 17,
     "aliases": [
      "pat pockets",
      "check pocket"
     ]
    },
    {
     "label": "use Find My Phone",
     "count": 15,
     "aliases": [
      "find my",
      "track it"
     ]
    },
    {
     "label": "ask someone to call it",
     "count": 11,
     "aliases": [
      "have someone call",
      "ask for help finding it"
     ]
    },
    {
     "label": "panic",
     "count": 7,
     "aliases": [
      "freak out",
      "stress out"
     ]
    },
    {
     "label": "check the couch cushions",
     "count": 4,
     "aliases": [
      "look in couch",
      "search sofa"
     ]
    }
   ]
  },
  {
   "prompt": "Name a reason to wear a hat",
   "responses": [
    {
     "label": "sun",
     "count": 24,
     "aliases": [
      "sun protection",
      "shade"
     ]
    },
    {
     "label": "cold",
     "count": 19,
     "aliases": [
      "warmth",
      "winter cold"
     ]
    },
    {
     "label": "bad hair day",
     "count": 16,
     "aliases": [
      "hair",
      "bed head"
     ]
    },
    {
     "label": "sports team",
     "count": 14,
     "aliases": [
      "team cap",
      "baseball cap"
     ]
    },
    {
     "label": "fashion",
     "count": 11,
     "aliases": [
      "style",
      "looks"
     ]
    },
    {
     "label": "bald spot",
     "count": 9,
     "aliases": [
      "balding",
      "hair loss"
     ]
    },
    {
     "label": "rain",
     "count": 7,
     "aliases": [
      "keep dry"
     ]
    }
   ]
  },
  {
   "prompt": "Name a celebrity with a famous laugh",
   "responses": [
    {
     "label": "Seth Rogen",
     "count": 20,
     "aliases": [
      "rogen",
      "seth"
     ]
    },
    {
     "label": "Eddie Murphy",
     "count": 17,
     "aliases": [
      "eddie",
      "murphy"
     ]
    },
    {
     "label": "Julia Roberts",
     "count": 15,
     "aliases": [
      "julia",
      "roberts"
     ]
    },
    {
     "label": "Fran Drescher",
     "count": 14,
     "aliases": [
      "fran",
      "drescher"
     ]
    },
    {
     "label": "Jimmy Carr",
     "count": 12,
     "aliases": [
      "carr",
      "jimmy"
     ]
    },
    {
     "label": "Adele",
     "count": 11,
     "aliases": [
      "adele singer",
      "adele adkins"
     ]
    },
    {
     "label": "Ricky Gervais",
     "count": 11,
     "aliases": [
      "ricky",
      "gervais"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name a sport where fans paint their faces",
   "responses": [
    {
     "label": "football",
     "count": 35,
     "aliases": [
      "nfl",
      "american football"
     ]
    },
    {
     "label": "hockey",
     "count": 23,
     "aliases": [
      "ice hockey",
      "nhl"
     ]
    },
    {
     "label": "soccer",
     "count": 16,
     "aliases": [
      "world cup soccer",
      "futbol"
     ]
    },
    {
     "label": "baseball",
     "count": 11,
     "aliases": [
      "mlb",
      "world series"
     ]
    },
    {
     "label": "basketball",
     "count": 7,
     "aliases": [
      "nba",
      "college basketball"
     ]
    },
    {
     "label": "auto racing",
     "count": 5,
     "aliases": [
      "nascar",
      "racing"
     ]
    },
    {
     "label": "rugby",
     "count": 3,
     "aliases": [
      "rugby match",
      "rugby union"
     ]
    }
   ]
  },
  {
   "prompt": "Name something people check before leaving on vacation",
   "responses": [
    {
     "label": "locks",
     "count": 32,
     "aliases": [
      "doors locked",
      "windows"
     ]
    },
    {
     "label": "stove off",
     "count": 24,
     "aliases": [
      "oven off",
      "appliances"
     ]
    },
    {
     "label": "mail hold",
     "count": 16,
     "aliases": [
      "mail",
      "packages"
     ]
    },
    {
     "label": "thermostat",
     "count": 11,
     "aliases": [
      "ac",
      "heat setting"
     ]
    },
    {
     "label": "pet care",
     "count": 8,
     "aliases": [
      "pet sitter",
      "dog boarding"
     ]
    },
    {
     "label": "lights timer",
     "count": 5,
     "aliases": [
      "lights",
      "lamps"
     ]
    },
    {
     "label": "passport",
     "count": 4,
     "aliases": [
      "id",
      "documents"
     ]
    }
   ]
  },
  {
   "prompt": "Name a reality show people are embarrassed to love",
   "responses": [
    {
     "label": "Love Island",
     "count": 30,
     "aliases": [
      "love island show",
      "love island usa"
     ]
    },
    {
     "label": "The Bachelor",
     "count": 22,
     "aliases": [
      "bachelor",
      "bachelorette"
     ]
    },
    {
     "label": "The Real Housewives",
     "count": 18,
     "aliases": [
      "real housewives",
      "housewives"
     ]
    },
    {
     "label": "Keeping Up with the Kardashians",
     "count": 12,
     "aliases": [
      "kardashians",
      "kuwtk"
     ]
    },
    {
     "label": "Jersey Shore",
     "count": 8,
     "aliases": [
      "jersey shore show",
      "snooki show"
     ]
    },
    {
     "label": "Too Hot to Handle",
     "count": 6,
     "aliases": [
      "too hot to handle show",
      "thth"
     ]
    },
    {
     "label": "Selling Sunset",
     "count": 4,
     "aliases": [
      "selling sunset show",
      "oppenheim group"
     ]
    }
   ]
  },
  {
   "prompt": "Name something that makes a tailgate party work",
   "responses": [
    {
     "label": "grill",
     "count": 27,
     "aliases": [
      "grilling",
      "burgers"
     ]
    },
    {
     "label": "cooler of drinks",
     "count": 22,
     "aliases": [
      "cooler",
      "beer",
      "soda"
     ]
    },
    {
     "label": "cornhole",
     "count": 18,
     "aliases": [
      "corn hole",
      "bags"
     ]
    },
    {
     "label": "canopy tent",
     "count": 13,
     "aliases": [
      "tent",
      "shade"
     ]
    },
    {
     "label": "music",
     "count": 9,
     "aliases": [
      "speaker",
      "playlist"
     ]
    },
    {
     "label": "chairs",
     "count": 6,
     "aliases": [
      "folding chairs"
     ]
    },
    {
     "label": "team colors",
     "count": 5,
     "aliases": [
      "jerseys",
      "face paint"
     ]
    }
   ]
  },
  {
   "prompt": "Name a thing people do with a snow day",
   "responses": [
    {
     "label": "sledding",
     "count": 25,
     "aliases": [
      "sled",
      "snow tubing"
     ]
    },
    {
     "label": "build snowman",
     "count": 20,
     "aliases": [
      "snowman",
      "snow fort"
     ]
    },
    {
     "label": "hot chocolate",
     "count": 17,
     "aliases": [
      "cocoa",
      "hot cocoa"
     ]
    },
    {
     "label": "stay in pajamas",
     "count": 15,
     "aliases": [
      "pajamas",
      "movies"
     ]
    },
    {
     "label": "shovel driveway",
     "count": 11,
     "aliases": [
      "shoveling",
      "clear driveway"
     ]
    },
    {
     "label": "bake",
     "count": 7,
     "aliases": [
      "baking",
      "soup"
     ]
    },
    {
     "label": "work from home",
     "count": 5,
     "aliases": [
      "emails",
      "laptop"
     ]
    }
   ]
  },
  {
   "prompt": "Name a genre of music people pretend to like",
   "responses": [
    {
     "label": "jazz",
     "count": 23,
     "aliases": [
      "jazz music",
      "smooth jazz"
     ]
    },
    {
     "label": "classical music",
     "count": 19,
     "aliases": [
      "classical",
      "orchestra music"
     ]
    },
    {
     "label": "opera",
     "count": 17,
     "aliases": [
      "opera music",
      "operas"
     ]
    },
    {
     "label": "country music",
     "count": 14,
     "aliases": [
      "country",
      "country songs"
     ]
    },
    {
     "label": "heavy metal",
     "count": 11,
     "aliases": [
      "metal",
      "metal music"
     ]
    },
    {
     "label": "indie music",
     "count": 9,
     "aliases": [
      "indie",
      "indie rock"
     ]
    },
    {
     "label": "EDM",
     "count": 7,
     "aliases": [
      "electronic dance music",
      "techno"
     ]
    }
   ]
  },
  {
   "prompt": "Name a reason a haircut goes wrong",
   "responses": [
    {
     "label": "miscommunication",
     "count": 20,
     "aliases": [
      "didnt explain",
      "photo mismatch"
     ]
    },
    {
     "label": "too short",
     "count": 17,
     "aliases": [
      "cut too much",
      "short"
     ]
    },
    {
     "label": "uneven",
     "count": 15,
     "aliases": [
      "lopsided",
      "uneven sides"
     ]
    },
    {
     "label": "bangs",
     "count": 14,
     "aliases": [
      "fringe",
      "bad bangs"
     ]
    },
    {
     "label": "rushed stylist",
     "count": 12,
     "aliases": [
      "rushed",
      "distracted"
     ]
    },
    {
     "label": "home attempt",
     "count": 11,
     "aliases": [
      "diy haircut",
      "cut own hair"
     ]
    },
    {
     "label": "cowlick",
     "count": 11,
     "aliases": [
      "cow lick",
      "hair texture"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name a thing that is hard to eat in a car",
   "responses": [
    {
     "label": "soup",
     "count": 35,
     "aliases": [
      "hot soup",
      "bowl of soup"
     ]
    },
    {
     "label": "salad",
     "count": 23,
     "aliases": [
      "big salad",
      "leafy salad"
     ]
    },
    {
     "label": "tacos",
     "count": 16,
     "aliases": [
      "taco",
      "crunchy tacos"
     ]
    },
    {
     "label": "ice cream cone",
     "count": 11,
     "aliases": [
      "cone",
      "melting cone"
     ]
    },
    {
     "label": "spaghetti",
     "count": 7,
     "aliases": [
      "pasta",
      "noodles"
     ]
    },
    {
     "label": "watermelon slices",
     "count": 5,
     "aliases": [
      "watermelon"
     ]
    },
    {
     "label": "corn on the cob",
     "count": 3,
     "aliases": [
      "corn"
     ]
    }
   ]
  },
  {
   "prompt": "Name an actor known for playing the same type of character",
   "responses": [
    {
     "label": "Jason Statham",
     "count": 32,
     "aliases": [
      "statham",
      "jason"
     ]
    },
    {
     "label": "Dwayne Johnson",
     "count": 24,
     "aliases": [
      "the rock",
      "dwayne the rock johnson"
     ]
    },
    {
     "label": "Adam Sandler",
     "count": 16,
     "aliases": [
      "sandler",
      "adam"
     ]
    },
    {
     "label": "Liam Neeson",
     "count": 11,
     "aliases": [
      "liam",
      "neeson"
     ]
    },
    {
     "label": "Tom Cruise",
     "count": 8,
     "aliases": [
      "cruise",
      "tom"
     ]
    },
    {
     "label": "Samuel L. Jackson",
     "count": 5,
     "aliases": [
      "samuel l jackson",
      "sam jackson"
     ]
    },
    {
     "label": "Jennifer Aniston",
     "count": 4,
     "aliases": [
      "aniston",
      "jennifer"
     ]
    }
   ]
  },
  {
   "prompt": "Name a reason a suitcase zipper breaks",
   "responses": [
    {
     "label": "overpacked",
     "count": 30,
     "aliases": [
      "stuffed too much",
      "too much stuff"
     ]
    },
    {
     "label": "cheap zipper",
     "count": 22,
     "aliases": [
      "flimsy zipper",
      "weak zipper"
     ]
    },
    {
     "label": "sitting on it to close",
     "count": 18,
     "aliases": [
      "sitting on suitcase",
      "forcing it shut"
     ]
    },
    {
     "label": "fabric caught",
     "count": 12,
     "aliases": [
      "clothes caught",
      "caught fabric"
     ]
    },
    {
     "label": "worn out teeth",
     "count": 8,
     "aliases": [
      "old zipper",
      "worn teeth"
     ]
    },
    {
     "label": "airport handling",
     "count": 6,
     "aliases": [
      "baggage handlers",
      "rough handling"
     ]
    },
    {
     "label": "expansion zipper misuse",
     "count": 4,
     "aliases": [
      "expansion zipper",
      "overstuffed expansion"
     ]
    }
   ]
  },
  {
   "prompt": "Name a sport where trash talk is part of the fun",
   "responses": [
    {
     "label": "basketball",
     "count": 27,
     "aliases": [
      "nba",
      "college basketball"
     ]
    },
    {
     "label": "football",
     "count": 22,
     "aliases": [
      "nfl",
      "american football"
     ]
    },
    {
     "label": "boxing",
     "count": 18,
     "aliases": [
      "boxers",
      "prize fighting"
     ]
    },
    {
     "label": "MMA",
     "count": 13,
     "aliases": [
      "ufc",
      "mixed martial arts"
     ]
    },
    {
     "label": "hockey",
     "count": 9,
     "aliases": [
      "ice hockey",
      "nhl"
     ]
    },
    {
     "label": "soccer",
     "count": 6,
     "aliases": [
      "world cup soccer",
      "futbol"
     ]
    },
    {
     "label": "tennis",
     "count": 5,
     "aliases": [
      "tennis match",
      "wimbledon"
     ]
    }
   ]
  },
  {
   "prompt": "Name a thing that is always in a school backpack",
   "responses": [
    {
     "label": "crumpled papers",
     "count": 25,
     "aliases": [
      "worksheets",
      "homework papers"
     ]
    },
    {
     "label": "water bottle",
     "count": 20,
     "aliases": [
      "bottle",
      "leaky bottle"
     ]
    },
    {
     "label": "snack wrappers",
     "count": 17,
     "aliases": [
      "wrappers",
      "crumbs"
     ]
    },
    {
     "label": "pencils without erasers",
     "count": 15,
     "aliases": [
      "pencils",
      "broken pencils"
     ]
    },
    {
     "label": "library book overdue",
     "count": 11,
     "aliases": [
      "library book",
      "book"
     ]
    },
    {
     "label": "gym clothes",
     "count": 7,
     "aliases": [
      "pe clothes",
      "sweaty shirt"
     ]
    },
    {
     "label": "mysterious sticky spot",
     "count": 5,
     "aliases": [
      "sticky residue",
      "spill"
     ]
    }
   ]
  },
  {
   "prompt": "Name something that makes a campfire smoke too much",
   "responses": [
    {
     "label": "wet wood",
     "count": 24,
     "aliases": [
      "damp logs",
      "green wood"
     ]
    },
    {
     "label": "leaves in fire",
     "count": 19,
     "aliases": [
      "leaves",
      "pine needles"
     ]
    },
    {
     "label": "no airflow",
     "count": 16,
     "aliases": [
      "smothered fire",
      "packed logs"
     ]
    },
    {
     "label": "trash burning",
     "count": 14,
     "aliases": [
      "cardboard",
      "garbage"
     ]
    },
    {
     "label": "wind shifting",
     "count": 11,
     "aliases": [
      "smoke follows you",
      "wind"
     ]
    },
    {
     "label": "sap heavy pine",
     "count": 9,
     "aliases": [
      "pine sap",
      "resin"
     ]
    },
    {
     "label": "starting with paper only",
     "count": 7,
     "aliases": [
      "too much paper",
      "kindling"
     ]
    }
   ]
  },
  {
   "prompt": "Name something people do when autocorrect betrays them",
   "responses": [
    {
     "label": "send a correction",
     "count": 20,
     "aliases": [
      "follow up correction",
      "asterisk correction"
     ]
    },
    {
     "label": "laugh it off",
     "count": 17,
     "aliases": [
      "laugh",
      "send laughing emoji"
     ]
    },
    {
     "label": "blame the phone",
     "count": 15,
     "aliases": [
      "blame autocorrect",
      "stupid autocorrect"
     ]
    },
    {
     "label": "delete the message",
     "count": 14,
     "aliases": [
      "unsend it",
      "delete text"
     ]
    },
    {
     "label": "screenshot it",
     "count": 12,
     "aliases": [
      "take a screenshot",
      "save screenshot"
     ]
    },
    {
     "label": "pretend it was intentional",
     "count": 11,
     "aliases": [
      "play it off",
      "act normal"
     ]
    },
    {
     "label": "turn autocorrect off",
     "count": 11,
     "aliases": [
      "disable autocorrect",
      "turn off autocorrect"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name a movie franchise people will watch forever",
   "responses": [
    {
     "label": "Marvel movies",
     "count": 35,
     "aliases": [
      "marvel",
      "mcu"
     ]
    },
    {
     "label": "Star Wars",
     "count": 23,
     "aliases": [
      "star wars movies",
      "star wars saga"
     ]
    },
    {
     "label": "Harry Potter",
     "count": 16,
     "aliases": [
      "harry potter movies",
      "wizarding world"
     ]
    },
    {
     "label": "Fast & Furious",
     "count": 11,
     "aliases": [
      "fast and furious",
      "fast furious"
     ]
    },
    {
     "label": "Jurassic Park",
     "count": 7,
     "aliases": [
      "jurassic world",
      "jurassic park movies"
     ]
    },
    {
     "label": "James Bond",
     "count": 5,
     "aliases": [
      "bond movies",
      "007"
     ]
    },
    {
     "label": "Toy Story",
     "count": 3,
     "aliases": [
      "toy story movies",
      "pixar toy story"
     ]
    }
   ]
  },
  {
   "prompt": "Name something people do on a plane to pass time",
   "responses": [
    {
     "label": "watch movies",
     "count": 32,
     "aliases": [
      "movies",
      "films",
      "inflight movie"
     ]
    },
    {
     "label": "sleep",
     "count": 24,
     "aliases": [
      "nap",
      "doze"
     ]
    },
    {
     "label": "read",
     "count": 15,
     "aliases": [
      "book",
      "reading"
     ]
    },
    {
     "label": "listen to music",
     "count": 12,
     "aliases": [
      "music",
      "podcasts"
     ]
    },
    {
     "label": "work",
     "count": 8,
     "aliases": [
      "laptop",
      "emails"
     ]
    },
    {
     "label": "look out window",
     "count": 5,
     "aliases": [
      "window watching",
      "clouds"
     ]
    },
    {
     "label": "talk to neighbor",
     "count": 4,
     "aliases": [
      "chat"
     ]
    }
   ]
  },
  {
   "prompt": "Name a food that comes in a can that people actually like",
   "responses": [
    {
     "label": "soup",
     "count": 30,
     "aliases": [
      "canned soup",
      "tomato soup"
     ]
    },
    {
     "label": "tuna",
     "count": 22,
     "aliases": [
      "canned tuna"
     ]
    },
    {
     "label": "beans",
     "count": 18,
     "aliases": [
      "black beans",
      "baked beans"
     ]
    },
    {
     "label": "corn",
     "count": 12,
     "aliases": [
      "sweet corn"
     ]
    },
    {
     "label": "peaches",
     "count": 8,
     "aliases": [
      "canned peaches",
      "fruit"
     ]
    },
    {
     "label": "chili",
     "count": 6,
     "aliases": [
      "canned chili"
     ]
    },
    {
     "label": "whipped cream",
     "count": 4,
     "aliases": [
      "spray cream"
     ]
    }
   ]
  },
  {
   "prompt": "Name something that makes a campfire better",
   "responses": [
    {
     "label": "marshmallows",
     "count": 27,
     "aliases": [
      "smores",
      "s'mores"
     ]
    },
    {
     "label": "stories",
     "count": 22,
     "aliases": [
      "ghost stories"
     ]
    },
    {
     "label": "guitar",
     "count": 18,
     "aliases": [
      "singing",
      "songs"
     ]
    },
    {
     "label": "friends",
     "count": 13,
     "aliases": [
      "good company"
     ]
    },
    {
     "label": "hot dogs",
     "count": 9,
     "aliases": [
      "roasting hot dogs"
     ]
    },
    {
     "label": "stars",
     "count": 6,
     "aliases": [
      "clear sky",
      "stargazing"
     ]
    },
    {
     "label": "beer",
     "count": 5,
     "aliases": [
      "drinks"
     ]
    }
   ]
  },
  {
   "prompt": "Name an athlete known for a signature celebration",
   "responses": [
    {
     "label": "Stephen Curry",
     "count": 26,
     "aliases": [
      "curry",
      "night night celebration"
     ]
    },
    {
     "label": "Cristiano Ronaldo",
     "count": 20,
     "aliases": [
      "ronaldo",
      "siu celebration"
     ]
    },
    {
     "label": "LeBron James",
     "count": 17,
     "aliases": [
      "lebron",
      "silencer celebration"
     ]
    },
    {
     "label": "Usain Bolt",
     "count": 15,
     "aliases": [
      "bolt",
      "lightning pose"
     ]
    },
    {
     "label": "Tiger Woods",
     "count": 11,
     "aliases": [
      "tiger",
      "fist pump"
     ]
    },
    {
     "label": "Aaron Rodgers",
     "count": 7,
     "aliases": [
      "rodgers",
      "discount double check belt"
     ]
    },
    {
     "label": "Tim Tebow",
     "count": 4,
     "aliases": [
      "tebow",
      "tebowing"
     ]
    }
   ]
  },
  {
   "prompt": "Name something people keep on top of the fridge",
   "responses": [
    {
     "label": "cereal boxes",
     "count": 24,
     "aliases": [
      "cereal"
     ]
    },
    {
     "label": "cookbooks",
     "count": 18,
     "aliases": [
      "recipes",
      "cookbook"
     ]
    },
    {
     "label": "baskets",
     "count": 16,
     "aliases": [
      "storage basket"
     ]
    },
    {
     "label": "liquor bottles",
     "count": 14,
     "aliases": [
      "alcohol",
      "wine bottles"
     ]
    },
    {
     "label": "pet food",
     "count": 11,
     "aliases": [
      "cat food",
      "dog treats"
     ]
    },
    {
     "label": "plants",
     "count": 9,
     "aliases": [
      "houseplant"
     ]
    },
    {
     "label": "cookie jar",
     "count": 8,
     "aliases": [
      "cookies"
     ]
    }
   ]
  },
  {
   "prompt": "Name a celebrity known for oversharing online",
   "responses": [
    {
     "label": "Chrissy Teigen",
     "count": 20,
     "aliases": [
      "chrissy",
      "teigen"
     ]
    },
    {
     "label": "Cardi B",
     "count": 17,
     "aliases": [
      "cardi",
      "cardi b rapper"
     ]
    },
    {
     "label": "Kim Kardashian",
     "count": 15,
     "aliases": [
      "kim",
      "kardashian"
     ]
    },
    {
     "label": "Doja Cat",
     "count": 14,
     "aliases": [
      "doja",
      "doja cat singer"
     ]
    },
    {
     "label": "Lizzo",
     "count": 12,
     "aliases": [
      "lizzo singer",
      "lizzo rapper"
     ]
    },
    {
     "label": "Paris Hilton",
     "count": 11,
     "aliases": [
      "paris",
      "hilton"
     ]
    },
    {
     "label": "Snooki",
     "count": 11,
     "aliases": [
      "snooki jersey shore",
      "nicole polizzi"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name something you'd find in a garage that isn't a car",
   "responses": [
    {
     "label": "bikes",
     "count": 34,
     "aliases": [
      "bicycles",
      "bike"
     ]
    },
    {
     "label": "tools",
     "count": 24,
     "aliases": [
      "toolbox",
      "wrenches"
     ]
    },
    {
     "label": "lawn mower",
     "count": 15,
     "aliases": [
      "mower",
      "yard tools"
     ]
    },
    {
     "label": "boxes of stuff",
     "count": 11,
     "aliases": [
      "storage boxes",
      "christmas decorations"
     ]
    },
    {
     "label": "freezer",
     "count": 7,
     "aliases": [
      "chest freezer",
      "extra fridge"
     ]
    },
    {
     "label": "sports gear",
     "count": 5,
     "aliases": [
      "golf clubs",
      "balls"
     ]
    },
    {
     "label": "paint cans",
     "count": 4,
     "aliases": [
      "paint",
      "chemicals"
     ]
    }
   ]
  },
  {
   "prompt": "Name something people do the second a flight lands",
   "responses": [
    {
     "label": "turn their phone back on",
     "count": 32,
     "aliases": [
      "check phone",
      "turn off airplane mode"
     ]
    },
    {
     "label": "stand up in the aisle",
     "count": 24,
     "aliases": [
      "stand up",
      "jump up"
     ]
    },
    {
     "label": "grab their bags",
     "count": 16,
     "aliases": [
      "get carry on",
      "grab luggage"
     ]
    },
    {
     "label": "text family they landed",
     "count": 11,
     "aliases": [
      "text landed",
      "message family"
     ]
    },
    {
     "label": "check email",
     "count": 8,
     "aliases": [
      "read email",
      "work email"
     ]
    },
    {
     "label": "clap",
     "count": 5,
     "aliases": [
      "applaud",
      "clap for landing"
     ]
    },
    {
     "label": "rush to the bathroom",
     "count": 4,
     "aliases": [
      "run to bathroom",
      "bathroom break"
     ]
    }
   ]
  },
  {
   "prompt": "Name something that makes a commute better",
   "responses": [
    {
     "label": "audiobooks",
     "count": 30,
     "aliases": [
      "podcasts",
      "audiobook",
      "podcast"
     ]
    },
    {
     "label": "coffee",
     "count": 22,
     "aliases": [
      "travel mug",
      "coffee cup"
     ]
    },
    {
     "label": "good traffic",
     "count": 18,
     "aliases": [
      "no traffic",
      "green lights"
     ]
    },
    {
     "label": "music",
     "count": 12,
     "aliases": [
      "playlist",
      "radio"
     ]
    },
    {
     "label": "comfortable shoes",
     "count": 8,
     "aliases": [
      "walking shoes"
     ]
    },
    {
     "label": "seat on train",
     "count": 6,
     "aliases": [
      "empty seat",
      "window seat"
     ]
    },
    {
     "label": "sunrise",
     "count": 4,
     "aliases": [
      "scenery",
      "view"
     ]
    }
   ]
  },
  {
   "prompt": "Name a celebrity who launched a makeup or beauty brand",
   "responses": [
    {
     "label": "Rihanna",
     "count": 27,
     "aliases": [
      "rihanna fenty",
      "fenty beauty"
     ]
    },
    {
     "label": "Selena Gomez",
     "count": 22,
     "aliases": [
      "selena",
      "rare beauty"
     ]
    },
    {
     "label": "Kylie Jenner",
     "count": 18,
     "aliases": [
      "kylie",
      "kylie cosmetics"
     ]
    },
    {
     "label": "Lady Gaga",
     "count": 13,
     "aliases": [
      "gaga",
      "haus labs"
     ]
    },
    {
     "label": "Ariana Grande",
     "count": 9,
     "aliases": [
      "ariana",
      "rem beauty"
     ]
    },
    {
     "label": "Hailey Bieber",
     "count": 6,
     "aliases": [
      "hailey",
      "rhode skin"
     ]
    },
    {
     "label": "Kim Kardashian",
     "count": 5,
     "aliases": [
      "kim",
      "skkn"
     ]
    }
   ]
  },
  {
   "prompt": "Name something people do while waiting for a table at a restaurant",
   "responses": [
    {
     "label": "look at menu",
     "count": 25,
     "aliases": [
      "menu",
      "decide order"
     ]
    },
    {
     "label": "bar drink",
     "count": 20,
     "aliases": [
      "drink at bar",
      "cocktail"
     ]
    },
    {
     "label": "scroll phone",
     "count": 17,
     "aliases": [
      "phone",
      "text"
     ]
    },
    {
     "label": "people watch",
     "count": 15,
     "aliases": [
      "watch people",
      "chat"
     ]
    },
    {
     "label": "walk around block",
     "count": 11,
     "aliases": [
      "stroll",
      "shops nearby"
     ]
    },
    {
     "label": "complain about wait",
     "count": 7,
     "aliases": [
      "ask host",
      "check wait time"
     ]
    },
    {
     "label": "sit in car",
     "count": 5,
     "aliases": [
      "wait in car"
     ]
    }
   ]
  },
  {
   "prompt": "Name a sport that's better live than on TV",
   "responses": [
    {
     "label": "hockey",
     "count": 23,
     "aliases": [
      "ice hockey",
      "nhl"
     ]
    },
    {
     "label": "baseball",
     "count": 19,
     "aliases": [
      "mlb",
      "ballpark baseball"
     ]
    },
    {
     "label": "soccer",
     "count": 17,
     "aliases": [
      "world cup soccer",
      "futbol"
     ]
    },
    {
     "label": "basketball",
     "count": 14,
     "aliases": [
      "nba",
      "college basketball"
     ]
    },
    {
     "label": "football",
     "count": 11,
     "aliases": [
      "nfl",
      "american football"
     ]
    },
    {
     "label": "auto racing",
     "count": 9,
     "aliases": [
      "nascar",
      "racing"
     ]
    },
    {
     "label": "tennis",
     "count": 7,
     "aliases": [
      "tennis match",
      "wimbledon"
     ]
    }
   ]
  },
  {
   "prompt": "Name something people name their wifi after",
   "responses": [
    {
     "label": "funny puns",
     "count": 20,
     "aliases": [
      "pun names",
      "jokes"
     ]
    },
    {
     "label": "family name",
     "count": 17,
     "aliases": [
      "last name",
      "household name"
     ]
    },
    {
     "label": "address",
     "count": 15,
     "aliases": [
      "street",
      "apartment number"
     ]
    },
    {
     "label": "router default",
     "count": 14,
     "aliases": [
      "default name",
      "provider"
     ]
    },
    {
     "label": "pets",
     "count": 12,
     "aliases": [
      "dog name",
      "cat name"
     ]
    },
    {
     "label": "movies",
     "count": 11,
     "aliases": [
      "movie references",
      "shows"
     ]
    },
    {
     "label": "neighbors",
     "count": 11,
     "aliases": [
      "keep out",
      "free wifi jokes"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name something you'd find in a beach bag besides a towel",
   "responses": [
    {
     "label": "sunscreen",
     "count": 34,
     "aliases": [
      "sunblock",
      "spf"
     ]
    },
    {
     "label": "sunglasses",
     "count": 24,
     "aliases": [
      "shades",
      "extra sunglasses"
     ]
    },
    {
     "label": "snacks",
     "count": 15,
     "aliases": [
      "chips",
      "fruit"
     ]
    },
    {
     "label": "book",
     "count": 11,
     "aliases": [
      "novel",
      "magazine"
     ]
    },
    {
     "label": "water bottle",
     "count": 7,
     "aliases": [
      "water",
      "drinks"
     ]
    },
    {
     "label": "sand toys",
     "count": 5,
     "aliases": [
      "bucket",
      "shovel"
     ]
    },
    {
     "label": "phone in zip bag",
     "count": 4,
     "aliases": [
      "waterproof pouch",
      "phone"
     ]
    }
   ]
  },
  {
   "prompt": "Name a singer people belt out in the car",
   "responses": [
    {
     "label": "Adele",
     "count": 32,
     "aliases": [
      "adele singer",
      "adele adkins"
     ]
    },
    {
     "label": "Whitney Houston",
     "count": 24,
     "aliases": [
      "whitney",
      "houston"
     ]
    },
    {
     "label": "Mariah Carey",
     "count": 16,
     "aliases": [
      "mariah",
      "carey"
     ]
    },
    {
     "label": "Taylor Swift",
     "count": 11,
     "aliases": [
      "taylor",
      "swift"
     ]
    },
    {
     "label": "Beyoncé",
     "count": 8,
     "aliases": [
      "beyonce",
      "queen bey"
     ]
    },
    {
     "label": "Celine Dion",
     "count": 5,
     "aliases": [
      "celine",
      "dion"
     ]
    },
    {
     "label": "Kelly Clarkson",
     "count": 4,
     "aliases": [
      "kelly",
      "clarkson"
     ]
    }
   ]
  },
  {
   "prompt": "Name something that makes a roadside diner charming",
   "responses": [
    {
     "label": "pie case",
     "count": 30,
     "aliases": [
      "rotating pies",
      "pie display"
     ]
    },
    {
     "label": "counter stools",
     "count": 22,
     "aliases": [
      "counter seats",
      "stools"
     ]
    },
    {
     "label": "jukebox",
     "count": 18,
     "aliases": [
      "jukebox music"
     ]
    },
    {
     "label": "waitress who knows regulars",
     "count": 12,
     "aliases": [
      "regulars",
      "friendly staff"
     ]
    },
    {
     "label": "neon sign",
     "count": 8,
     "aliases": [
      "neon",
      "sign"
     ]
    },
    {
     "label": "bottomless coffee",
     "count": 6,
     "aliases": [
      "coffee refills",
      "coffee pot"
     ]
    },
    {
     "label": "booths",
     "count": 4,
     "aliases": [
      "vinyl booths",
      "booth"
     ]
    }
   ]
  },
  {
   "prompt": "Name a movie soundtrack people still listen to",
   "responses": [
    {
     "label": "Guardians of the Galaxy",
     "count": 27,
     "aliases": [
      "guardians soundtrack",
      "awesome mix"
     ]
    },
    {
     "label": "Top Gun",
     "count": 22,
     "aliases": [
      "top gun soundtrack",
      "danger zone"
     ]
    },
    {
     "label": "Grease",
     "count": 18,
     "aliases": [
      "grease soundtrack",
      "grease songs"
     ]
    },
    {
     "label": "Dirty Dancing",
     "count": 13,
     "aliases": [
      "dirty dancing soundtrack",
      "time of my life"
     ]
    },
    {
     "label": "Titanic",
     "count": 9,
     "aliases": [
      "titanic soundtrack",
      "my heart will go on"
     ]
    },
    {
     "label": "Encanto",
     "count": 6,
     "aliases": [
      "encanto soundtrack",
      "we dont talk about bruno"
     ]
    },
    {
     "label": "Mamma Mia",
     "count": 5,
     "aliases": [
      "mamma mia soundtrack",
      "abba mamma mia"
     ]
    }
   ]
  },
  {
   "prompt": "Name something that gets left at a playground",
   "responses": [
    {
     "label": "water bottles",
     "count": 25,
     "aliases": [
      "bottles",
      "bottle"
     ]
    },
    {
     "label": "jackets",
     "count": 20,
     "aliases": [
      "hoodies",
      "sweaters"
     ]
    },
    {
     "label": "single shoe",
     "count": 17,
     "aliases": [
      "one shoe",
      "sock"
     ]
    },
    {
     "label": "toys",
     "count": 15,
     "aliases": [
      "ball",
      "sand toys"
     ]
    },
    {
     "label": "snack containers",
     "count": 11,
     "aliases": [
      "lunch boxes",
      "containers"
     ]
    },
    {
     "label": "hats",
     "count": 7,
     "aliases": [
      "caps",
      "sun hats"
     ]
    },
    {
     "label": "homework folder",
     "count": 5,
     "aliases": [
      "folder",
      "papers"
     ]
    }
   ]
  },
  {
   "prompt": "Name a reason a porch light stays on all night",
   "responses": [
    {
     "label": "waiting for someone home",
     "count": 23,
     "aliases": [
      "teen curfew",
      "family coming home"
     ]
    },
    {
     "label": "security",
     "count": 19,
     "aliases": [
      "safety",
      "deterrent"
     ]
    },
    {
     "label": "forgot to turn off",
     "count": 16,
     "aliases": [
      "forgot",
      "left on"
     ]
    },
    {
     "label": "moths entertainment",
     "count": 14,
     "aliases": [
      "bugs",
      "moths"
     ]
    },
    {
     "label": "delivery expected",
     "count": 11,
     "aliases": [
      "packages",
      "late delivery"
     ]
    },
    {
     "label": "neighborly signal",
     "count": 9,
     "aliases": [
      "friendly house",
      "welcome"
     ]
    },
    {
     "label": "broken switch",
     "count": 8,
     "aliases": [
      "stuck switch",
      "timer broken"
     ]
    }
   ]
  },
  {
   "prompt": "Name a game show people yell answers at",
   "responses": [
    {
     "label": "Jeopardy!",
     "count": 20,
     "aliases": [
      "jeopardy",
      "jeopardy game show"
     ]
    },
    {
     "label": "Family Feud",
     "count": 17,
     "aliases": [
      "family feud show",
      "survey says"
     ]
    },
    {
     "label": "Wheel of Fortune",
     "count": 15,
     "aliases": [
      "wheel of fortune show",
      "buy a vowel"
     ]
    },
    {
     "label": "The Price Is Right",
     "count": 14,
     "aliases": [
      "price is right",
      "come on down"
     ]
    },
    {
     "label": "Who Wants to Be a Millionaire",
     "count": 12,
     "aliases": [
      "millionaire",
      "who wants to be a millionaire show"
     ]
    },
    {
     "label": "The Chase",
     "count": 11,
     "aliases": [
      "the chase show",
      "chase game show"
     ]
    },
    {
     "label": "Password",
     "count": 11,
     "aliases": [
      "password game show",
      "password show"
     ]
    }
   ]
  }
 ]
];
