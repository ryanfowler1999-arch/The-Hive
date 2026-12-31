// LLM-estimated boards — 97 boards / 679 prompts.
// Original 27 boards (189 prompts): v4 pop-culture pass, Dec 28, 2026.
// Expansion 70 boards (490 prompts): added Dec 31, 2026 after Ryan
// reported repeats and asked for new material every single day, taking
// the rotation from 30 boards to 100 (with the 3 ProtoQA boards).
//
// Provenance: prompts and answer distributions are LLM-generated estimates
// of what a US audience would most commonly say (Krillion-style
// precomputation, inverted for consensus), NOT surveyed responses. Counts
// are estimated percentage shares out of 100. They are priors: a later phase
// replaces/blends them with real player guess data as it accumulates.
//
// Difficulty design (Ryan: old boards too basic, top answer too obvious):
// specific scenario prompts with several plausible rivals, flatter
// distributions (top share 19-36%, mean ~28%), 6-8 answer clusters per
// prompt, generous aliases, and a difficulty ramp inside every board
// (top share non-increasing across the seven questions). Enforced by
// scripts/validate-boards.mjs.
//
// Topic mix (Ryan: questions "a bit odd, not super easy" — more
// celebrities, sports, current events): celebrities / sports / movies-TV /
// music / games / current-life prompts are 301 of 700 overall (~43%);
// the expansion boards carry exactly 3 such prompts per board, the rest
// everyday life, food, travel, work, school, tech, and home. Topics are
// evergreen (established stars/athletes, no politics, nothing that
// expires in weeks) and celebrity clusters carry first/last/full-name
// aliases. See docs-estimated-boards-qa.md.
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
 ],
 [
  {
   "prompt": "Name a hot drink you'd make after shoveling snow",
   "responses": [
    {
     "label": "hot chocolate",
     "count": 36,
     "aliases": [
      "cocoa",
      "hot cocoa"
     ]
    },
    {
     "label": "coffee",
     "count": 25,
     "aliases": [
      "cup of coffee"
     ]
    },
    {
     "label": "tea",
     "count": 14,
     "aliases": [
      "hot tea"
     ]
    },
    {
     "label": "apple cider",
     "count": 10,
     "aliases": [
      "cider"
     ]
    },
    {
     "label": "latte",
     "count": 7,
     "aliases": [
      "cafe latte"
     ]
    },
    {
     "label": "chai",
     "count": 5,
     "aliases": [
      "chai latte"
     ]
    },
    {
     "label": "eggnog",
     "count": 2,
     "aliases": [
      "egg nog"
     ]
    },
    {
     "label": "mulled wine",
     "count": 1,
     "aliases": [
      "spiced wine"
     ]
    }
   ]
  },
  {
   "prompt": "Name something students doodle in a notebook margin",
   "responses": [
    {
     "label": "Stars",
     "count": 33,
     "aliases": [
      "star shapes"
     ]
    },
    {
     "label": "Hearts",
     "count": 21,
     "aliases": [
      "heart shapes"
     ]
    },
    {
     "label": "Cartoon faces",
     "count": 16,
     "aliases": [
      "faces"
     ]
    },
    {
     "label": "Bubble letters",
     "count": 12,
     "aliases": [
      "block letters"
     ]
    },
    {
     "label": "Spirals",
     "count": 8,
     "aliases": [
      "swirls"
     ]
    },
    {
     "label": "Flowers",
     "count": 6,
     "aliases": [
      "flower doodles"
     ]
    },
    {
     "label": "Checker pattern",
     "count": 4,
     "aliases": [
      "checkered squares"
     ]
    }
   ]
  },
  {
   "prompt": "Name a famous parent-child pair who are both actors",
   "responses": [
    {
     "label": "Will Smith and Jaden Smith",
     "count": 29,
     "aliases": [
      "Will and Jaden",
      "Jaden and Will Smith",
      "Smith father son",
      "Will Smith son Jaden"
     ]
    },
    {
     "label": "Tom Hanks and Colin Hanks",
     "count": 24,
     "aliases": [
      "Tom and Colin Hanks",
      "Colin and Tom Hanks",
      "Hanks father son",
      "Tom Hanks son Colin"
     ]
    },
    {
     "label": "Donald Sutherland and Kiefer Sutherland",
     "count": 18,
     "aliases": [
      "Donald and Kiefer",
      "Kiefer and Donald Sutherland",
      "Sutherland father son",
      "Donald Sutherland son Kiefer"
     ]
    },
    {
     "label": "Meryl Streep and Mamie Gummer",
     "count": 13,
     "aliases": [
      "Meryl and Mamie",
      "Mamie Gummer and Meryl Streep",
      "Streep daughter Mamie",
      "Meryl Streep daughter"
     ]
    },
    {
     "label": "Clint Eastwood and Scott Eastwood",
     "count": 9,
     "aliases": [
      "Clint and Scott Eastwood",
      "Scott and Clint Eastwood",
      "Eastwood father son",
      "Clint Eastwood son Scott"
     ]
    },
    {
     "label": "Jon Voight and Angelina Jolie",
     "count": 7,
     "aliases": [
      "Jon Voight and Angelina",
      "Angelina Jolie and Jon Voight",
      "Voight father daughter",
      "Angelina father Jon"
     ]
    }
   ]
  },
  {
   "prompt": "Name a cooking competition show people watch for the judges",
   "responses": [
    {
     "label": "top chef",
     "count": 28,
     "aliases": [
      "top chef tv show"
     ]
    },
    {
     "label": "chopped",
     "count": 23,
     "aliases": [
      "chopped tv show"
     ]
    },
    {
     "label": "masterchef",
     "count": 18,
     "aliases": []
    },
    {
     "label": "the great british baking show",
     "count": 13,
     "aliases": [
      "great british bake off",
      "bake off"
     ]
    },
    {
     "label": "iron chef",
     "count": 9,
     "aliases": []
    },
    {
     "label": "hell's kitchen",
     "count": 6,
     "aliases": []
    },
    {
     "label": "beat bobby flay",
     "count": 3,
     "aliases": []
    }
   ]
  },
  {
   "prompt": "Name something you check before leaving a hotel room for good",
   "responses": [
    {
     "label": "phone charger",
     "count": 26,
     "aliases": [
      "charger"
     ]
    },
    {
     "label": "toiletries in the shower",
     "count": 22,
     "aliases": [
      "shampoo in shower"
     ]
    },
    {
     "label": "clothes in drawers",
     "count": 18,
     "aliases": [
      "drawers"
     ]
    },
    {
     "label": "jewelry on the nightstand",
     "count": 14,
     "aliases": [
      "jewelry"
     ]
    },
    {
     "label": "passport in the safe",
     "count": 10,
     "aliases": [
      "passport",
      "safe"
     ]
    },
    {
     "label": "under the bed",
     "count": 6,
     "aliases": [
      "under bed"
     ]
    },
    {
     "label": "leftovers in the mini fridge",
     "count": 4,
     "aliases": [
      "mini fridge"
     ]
    }
   ]
  },
  {
   "prompt": "Name a genre people binge when they're sick in bed",
   "responses": [
    {
     "label": "sitcoms",
     "count": 24,
     "aliases": [
      "comedy shows",
      "funny shows"
     ]
    },
    {
     "label": "true crime",
     "count": 16,
     "aliases": [
      "crime documentaries",
      "murder shows"
     ]
    },
    {
     "label": "reality tv",
     "count": 15,
     "aliases": [
      "reality shows",
      "trash tv"
     ]
    },
    {
     "label": "drama series",
     "count": 14,
     "aliases": [
      "dramas",
      "serious shows"
     ]
    },
    {
     "label": "kids movies",
     "count": 12,
     "aliases": [
      "animated movies",
      "family films"
     ]
    },
    {
     "label": "romantic comedies",
     "count": 10,
     "aliases": [
      "rom coms",
      "romcom movies"
     ]
    },
    {
     "label": "nature documentaries",
     "count": 9,
     "aliases": [
      "planet earth",
      "animal documentaries"
     ]
    }
   ]
  },
  {
   "prompt": "Name something a profile bio tells you instantly about a person",
   "responses": [
    {
     "label": "job",
     "count": 20,
     "aliases": [
      "occupation"
     ]
    },
    {
     "label": "city",
     "count": 18,
     "aliases": [
      "location"
     ]
    },
    {
     "label": "school",
     "count": 16,
     "aliases": [
      "university"
     ]
    },
    {
     "label": "relationship status",
     "count": 14,
     "aliases": [
      "partner"
     ]
    },
    {
     "label": "hobby",
     "count": 12,
     "aliases": [
      "interest"
     ]
    },
    {
     "label": "zodiac sign",
     "count": 11,
     "aliases": [
      "astrology sign"
     ]
    },
    {
     "label": "favorite team",
     "count": 9,
     "aliases": [
      "sports team"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name a food-truck item you'd order when the line is long but moving",
   "responses": [
    {
     "label": "tacos",
     "count": 36,
     "aliases": [
      "taco"
     ]
    },
    {
     "label": "burger",
     "count": 25,
     "aliases": [
      "cheeseburger"
     ]
    },
    {
     "label": "burrito",
     "count": 14,
     "aliases": [
      "burritos"
     ]
    },
    {
     "label": "barbecue sandwich",
     "count": 10,
     "aliases": [
      "bbq sandwich",
      "barbeque sandwich"
     ]
    },
    {
     "label": "loaded fries",
     "count": 7,
     "aliases": [
      "fries"
     ]
    },
    {
     "label": "grilled cheese",
     "count": 5,
     "aliases": [
      "grilled cheese sandwich"
     ]
    },
    {
     "label": "pizza slice",
     "count": 3,
     "aliases": [
      "pizza"
     ]
    }
   ]
  },
  {
   "prompt": "Name an NFL team named for an animal",
   "responses": [
    {
     "label": "Philadelphia Eagles",
     "count": 33,
     "aliases": [
      "Eagles"
     ]
    },
    {
     "label": "Chicago Bears",
     "count": 21,
     "aliases": [
      "Bears"
     ]
    },
    {
     "label": "Baltimore Ravens",
     "count": 16,
     "aliases": [
      "Ravens"
     ]
    },
    {
     "label": "Miami Dolphins",
     "count": 12,
     "aliases": [
      "Dolphins"
     ]
    },
    {
     "label": "Carolina Panthers",
     "count": 8,
     "aliases": [
      "Panthers"
     ]
    },
    {
     "label": "Denver Broncos",
     "count": 6,
     "aliases": [
      "Broncos"
     ]
    },
    {
     "label": "Jacksonville Jaguars",
     "count": 4,
     "aliases": [
      "Jaguars"
     ]
    }
   ]
  },
  {
   "prompt": "Name a sign a heat wave is affecting a neighborhood",
   "responses": [
    {
     "label": "Brown lawns",
     "count": 29,
     "aliases": [
      "dry brown grass",
      "scorched lawns",
      "dead grass",
      "yellowed yards"
     ]
    },
    {
     "label": "Air conditioners running constantly",
     "count": 23,
     "aliases": [
      "AC units humming",
      "air conditioning nonstop",
      "condensers running",
      "AC everywhere"
     ]
    },
    {
     "label": "Empty playgrounds",
     "count": 19,
     "aliases": [
      "no kids at park",
      "deserted playground",
      "empty parks midday",
      "playgrounds abandoned"
     ]
    },
    {
     "label": "Sprinklers running at dawn",
     "count": 13,
     "aliases": [
      "early sprinklers",
      "watering lawns early",
      "sprinkler systems on",
      "dawn watering"
     ]
    },
    {
     "label": "People staying indoors",
     "count": 9,
     "aliases": [
      "everyone inside",
      "empty sidewalks",
      "neighbors indoors",
      "streets quiet from heat"
     ]
    },
    {
     "label": "Lines at ice cream shops",
     "count": 7,
     "aliases": [
      "ice cream line",
      "crowded ice cream parlor",
      "queue for ice cream",
      "busy snow cone stand"
     ]
    }
   ]
  },
  {
   "prompt": "Name an athlete whose poster hung on kids' bedroom walls",
   "responses": [
    {
     "label": "michael jordan",
     "count": 28,
     "aliases": [
      "jordan"
     ]
    },
    {
     "label": "lebron james",
     "count": 23,
     "aliases": [
      "lebron"
     ]
    },
    {
     "label": "lionel messi",
     "count": 18,
     "aliases": [
      "messi"
     ]
    },
    {
     "label": "serena williams",
     "count": 13,
     "aliases": [
      "serena"
     ]
    },
    {
     "label": "simone biles",
     "count": 9,
     "aliases": []
    },
    {
     "label": "tom brady",
     "count": 6,
     "aliases": [
      "brady"
     ]
    },
    {
     "label": "kobe bryant",
     "count": 3,
     "aliases": [
      "kobe"
     ]
    }
   ]
  },
  {
   "prompt": "Name a grocery item that always seems to be on sale",
   "responses": [
    {
     "label": "rotisserie chicken",
     "count": 26,
     "aliases": [
      "roast chicken"
     ]
    },
    {
     "label": "bananas",
     "count": 22,
     "aliases": [
      "banana"
     ]
    },
    {
     "label": "ground beef",
     "count": 18,
     "aliases": [
      "hamburger meat"
     ]
    },
    {
     "label": "soda",
     "count": 14,
     "aliases": [
      "pop"
     ]
    },
    {
     "label": "cereal",
     "count": 10,
     "aliases": []
    },
    {
     "label": "chips",
     "count": 6,
     "aliases": [
      "potato chips"
     ]
    },
    {
     "label": "eggs",
     "count": 4,
     "aliases": [
      "egg"
     ]
    }
   ]
  },
  {
   "prompt": "Name a video game level or section players groan at seeing on the map",
   "responses": [
    {
     "label": "water level",
     "count": 24,
     "aliases": [
      "underwater level",
      "swimming level"
     ]
    },
    {
     "label": "ice level",
     "count": 20,
     "aliases": [
      "slippery ice level",
      "snow level"
     ]
    },
    {
     "label": "escort mission",
     "count": 17,
     "aliases": [
      "escort quest",
      "protect the NPC mission"
     ]
    },
    {
     "label": "stealth section",
     "count": 14,
     "aliases": [
      "forced stealth",
      "sneaking section"
     ]
    },
    {
     "label": "sewer level",
     "count": 11,
     "aliases": [
      "sewers",
      "underground sewer stage"
     ]
    },
    {
     "label": "lava level",
     "count": 8,
     "aliases": [
      "volcano level",
      "fire level"
     ]
    },
    {
     "label": "maze level",
     "count": 6,
     "aliases": [
      "labyrinth level",
      "maze stage"
     ]
    }
   ]
  },
  {
   "prompt": "Name something fans do the week after a beloved show ends",
   "responses": [
    {
     "label": "rewatch pilot",
     "count": 20,
     "aliases": [
      "start over"
     ]
    },
    {
     "label": "read recaps",
     "count": 18,
     "aliases": [
      "read reviews"
     ]
    },
    {
     "label": "start similar show",
     "count": 16,
     "aliases": [
      "find replacement show"
     ]
    },
    {
     "label": "post tribute",
     "count": 14,
     "aliases": [
      "post about it"
     ]
    },
    {
     "label": "listen to podcast",
     "count": 13,
     "aliases": [
      "finale podcast"
     ]
    },
    {
     "label": "buy merch",
     "count": 10,
     "aliases": [
      "buy merchandise"
     ]
    },
    {
     "label": "cancel subscription",
     "count": 9,
     "aliases": [
      "cancel streaming"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name a sound in a house at night that makes you get up to check",
   "responses": [
    {
     "label": "dripping faucet",
     "count": 36,
     "aliases": [
      "dripping water",
      "faucet"
     ]
    },
    {
     "label": "creaking floor",
     "count": 25,
     "aliases": [
      "floor creaking",
      "creaks"
     ]
    },
    {
     "label": "fridge hum",
     "count": 14,
     "aliases": [
      "refrigerator hum",
      "fridge"
     ]
    },
    {
     "label": "wind rattling a window",
     "count": 10,
     "aliases": [
      "rattling window",
      "wind"
     ]
    },
    {
     "label": "pet scratching",
     "count": 7,
     "aliases": [
      "scratching"
     ]
    },
    {
     "label": "furnace clicking",
     "count": 5,
     "aliases": [
      "furnace",
      "heater clicking"
     ]
    },
    {
     "label": "ice maker",
     "count": 3,
     "aliases": [
      "ice dropping"
     ]
    }
   ]
  },
  {
   "prompt": "Name a photo displayed at a grandparents' house",
   "responses": [
    {
     "label": "Wedding photo",
     "count": 33,
     "aliases": [
      "wedding portrait"
     ]
    },
    {
     "label": "School portrait",
     "count": 21,
     "aliases": [
      "school picture"
     ]
    },
    {
     "label": "Baby photo",
     "count": 16,
     "aliases": [
      "baby picture"
     ]
    },
    {
     "label": "Family reunion photo",
     "count": 12,
     "aliases": [
      "reunion picture"
     ]
    },
    {
     "label": "Military portrait",
     "count": 8,
     "aliases": [
      "service photo"
     ]
    },
    {
     "label": "Vacation photo",
     "count": 6,
     "aliases": [
      "trip picture"
     ]
    },
    {
     "label": "Graduation photo",
     "count": 4,
     "aliases": [
      "grad picture"
     ]
    }
   ]
  },
  {
   "prompt": "Name a celebrity sibling pair who have co-starred together",
   "responses": [
    {
     "label": "Mary-Kate and Ashley Olsen",
     "count": 29,
     "aliases": [
      "Olsen twins",
      "Ashley and Mary Kate Olsen",
      "Olsen sisters pair",
      "Mary Kate Ashley"
     ]
    },
    {
     "label": "Jake and Maggie Gyllenhaal",
     "count": 24,
     "aliases": [
      "Gyllenhaal siblings",
      "Maggie and Jake Gyllenhaal",
      "Jake Maggie pair",
      "Gyllenhaal brother sister"
     ]
    },
    {
     "label": "Dakota and Elle Fanning",
     "count": 18,
     "aliases": [
      "Fanning sisters",
      "Elle and Dakota Fanning",
      "Dakota Elle pair",
      "Fanning siblings"
     ]
    },
    {
     "label": "Luke and Owen Wilson",
     "count": 13,
     "aliases": [
      "Wilson brothers",
      "Owen and Luke Wilson",
      "Luke Owen pair",
      "Wilson siblings"
     ]
    },
    {
     "label": "Ben and Casey Affleck",
     "count": 9,
     "aliases": [
      "Affleck brothers",
      "Casey and Ben Affleck",
      "Ben Casey pair",
      "Affleck siblings"
     ]
    },
    {
     "label": "Kate and Oliver Hudson",
     "count": 7,
     "aliases": [
      "Hudson siblings",
      "Oliver and Kate Hudson",
      "Kate Oliver pair",
      "Hudson brother sister"
     ]
    }
   ]
  },
  {
   "prompt": "Name a video game adaptation people actually liked",
   "responses": [
    {
     "label": "the last of us",
     "count": 28,
     "aliases": [
      "last of us"
     ]
    },
    {
     "label": "fallout",
     "count": 23,
     "aliases": []
    },
    {
     "label": "arcane",
     "count": 18,
     "aliases": []
    },
    {
     "label": "sonic the hedgehog",
     "count": 13,
     "aliases": [
      "sonic movie"
     ]
    },
    {
     "label": "the super mario bros movie",
     "count": 9,
     "aliases": [
      "mario movie",
      "super mario movie"
     ]
    },
    {
     "label": "detective pikachu",
     "count": 6,
     "aliases": [
      "pokemon detective pikachu"
     ]
    },
    {
     "label": "mortal kombat",
     "count": 3,
     "aliases": [
      "mortal kombat movie"
     ]
    }
   ]
  },
  {
   "prompt": "Name something parents find in a kid's backpack months later",
   "responses": [
    {
     "label": "crumpled permission slip",
     "count": 26,
     "aliases": [
      "permission slip"
     ]
    },
    {
     "label": "old lunch",
     "count": 22,
     "aliases": [
      "rotten lunch"
     ]
    },
    {
     "label": "broken crayons",
     "count": 18,
     "aliases": [
      "crayon pieces"
     ]
    },
    {
     "label": "overdue library book",
     "count": 14,
     "aliases": [
      "library book"
     ]
    },
    {
     "label": "rock collection",
     "count": 10,
     "aliases": [
      "rocks"
     ]
    },
    {
     "label": "melted candy",
     "count": 6,
     "aliases": [
      "candy"
     ]
    },
    {
     "label": "single glove",
     "count": 4,
     "aliases": [
      "one glove"
     ]
    }
   ]
  },
  {
   "prompt": "Name a famous athlete who became a broadcaster",
   "responses": [
    {
     "label": "charles barkley",
     "count": 24,
     "aliases": [
      "barkley",
      "chuck barkley"
     ]
    },
    {
     "label": "tony romo",
     "count": 18,
     "aliases": [
      "romo",
      "romo predictions"
     ]
    },
    {
     "label": "peyton manning",
     "count": 16,
     "aliases": [
      "peyton broadcast",
      "manningcast"
     ]
    },
    {
     "label": "shaquille o'neal",
     "count": 14,
     "aliases": [
      "shaq broadcast",
      "inside the nba shaq"
     ]
    },
    {
     "label": "john madden",
     "count": 12,
     "aliases": [
      "madden",
      "madden football voice"
     ]
    },
    {
     "label": "troy aikman",
     "count": 9,
     "aliases": [
      "aikman",
      "aikman broadcast"
     ]
    },
    {
     "label": "pat mcafee",
     "count": 7,
     "aliases": [
      "mcafee",
      "mcafee show"
     ]
    }
   ]
  },
  {
   "prompt": "Name a reason someone books a conference room for one person",
   "responses": [
    {
     "label": "private call",
     "count": 20,
     "aliases": [
      "phone call"
     ]
    },
    {
     "label": "focus work",
     "count": 18,
     "aliases": [
      "deep focus"
     ]
    },
    {
     "label": "interview",
     "count": 16,
     "aliases": [
      "job interview"
     ]
    },
    {
     "label": "video meeting",
     "count": 14,
     "aliases": [
      "zoom call"
     ]
    },
    {
     "label": "nap",
     "count": 12,
     "aliases": [
      "quick nap"
     ]
    },
    {
     "label": "cry",
     "count": 11,
     "aliases": [
      "emotional break"
     ]
    },
    {
     "label": "escape desk",
     "count": 9,
     "aliases": [
      "get away from desk"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name something roommates fight over in a dorm bathroom",
   "responses": [
    {
     "label": "shower time",
     "count": 36,
     "aliases": [
      "long showers"
     ]
    },
    {
     "label": "hair in drain",
     "count": 25,
     "aliases": [
      "hair clogging drain"
     ]
    },
    {
     "label": "toilet paper",
     "count": 15,
     "aliases": [
      "using last toilet paper"
     ]
    },
    {
     "label": "cleaning",
     "count": 11,
     "aliases": [
      "who cleans"
     ]
    },
    {
     "label": "mirror time",
     "count": 7,
     "aliases": [
      "hogging mirror"
     ]
    },
    {
     "label": "toothpaste",
     "count": 4,
     "aliases": [
      "using toothpaste"
     ]
    },
    {
     "label": "hot water",
     "count": 2,
     "aliases": [
      "using all hot water"
     ]
    }
   ]
  },
  {
   "prompt": "Name a sound heard in a classroom right before a test",
   "responses": [
    {
     "label": "Pencil tapping",
     "count": 33,
     "aliases": [
      "tapping pencil"
     ]
    },
    {
     "label": "Pages flipping",
     "count": 21,
     "aliases": [
      "page turns"
     ]
    },
    {
     "label": "Clock ticking",
     "count": 16,
     "aliases": [
      "ticking clock"
     ]
    },
    {
     "label": "Chair squeaking",
     "count": 12,
     "aliases": [
      "squeaky chair"
     ]
    },
    {
     "label": "Coughing",
     "count": 8,
     "aliases": [
      "nervous cough"
     ]
    },
    {
     "label": "Whispering",
     "count": 6,
     "aliases": [
      "quiet whispers"
     ]
    },
    {
     "label": "Backpack zippers",
     "count": 4,
     "aliases": [
      "zipper sounds"
     ]
    }
   ]
  },
  {
   "prompt": "Name a power couple where both partners are musicians",
   "responses": [
    {
     "label": "Beyonce and Jay-Z",
     "count": 29,
     "aliases": [
      "Beyonce and Jay Z",
      "Jay-Z and Beyonce",
      "Carters musicians",
      "Bey and Jay musicians"
     ]
    },
    {
     "label": "Rihanna and A$AP Rocky",
     "count": 23,
     "aliases": [
      "Rihanna and ASAP Rocky",
      "Rocky and Rihanna",
      "Riri and Rocky musicians",
      "A$AP and Rihanna"
     ]
    },
    {
     "label": "Jennifer Lopez and Marc Anthony",
     "count": 19,
     "aliases": [
      "Lopez and Anthony",
      "Marc Anthony and Jennifer Lopez",
      "JLo and Marc",
      "Lopez Anthony musicians"
     ]
    },
    {
     "label": "Alicia Keys and Swizz Beatz",
     "count": 13,
     "aliases": [
      "Keys and Swizz Beatz",
      "Swizz Beatz and Alicia Keys",
      "Alicia and Swizz",
      "Keys Beatz couple"
     ]
    },
    {
     "label": "Gwen Stefani and Blake Shelton",
     "count": 9,
     "aliases": [
      "Stefani and Shelton",
      "Blake Shelton and Gwen Stefani",
      "Gwen and Blake",
      "Shelton Stefani couple"
     ]
    },
    {
     "label": "Tim McGraw and Faith Hill",
     "count": 7,
     "aliases": [
      "McGraw and Hill",
      "Faith Hill and Tim McGraw",
      "Tim and Faith",
      "country music couple McGraw Hill"
     ]
    }
   ]
  },
  {
   "prompt": "Name an actor whose voice alone sells an animated movie",
   "responses": [
    {
     "label": "tom hanks",
     "count": 28,
     "aliases": [
      "hanks"
     ]
    },
    {
     "label": "robin williams",
     "count": 23,
     "aliases": [
      "williams"
     ]
    },
    {
     "label": "eddie murphy",
     "count": 18,
     "aliases": [
      "murphy"
     ]
    },
    {
     "label": "scarlett johansson",
     "count": 13,
     "aliases": []
    },
    {
     "label": "chris pratt",
     "count": 9,
     "aliases": []
    },
    {
     "label": "jack black",
     "count": 6,
     "aliases": [
      "black"
     ]
    },
    {
     "label": "idris elba",
     "count": 3,
     "aliases": []
    }
   ]
  },
  {
   "prompt": "Name something that makes a controller feel worn out",
   "responses": [
    {
     "label": "sticky buttons",
     "count": 26,
     "aliases": [
      "stuck buttons"
     ]
    },
    {
     "label": "drifting joystick",
     "count": 22,
     "aliases": [
      "stick drift",
      "joystick drift"
     ]
    },
    {
     "label": "worn thumbstick grips",
     "count": 18,
     "aliases": [
      "worn thumbsticks"
     ]
    },
    {
     "label": "loose trigger",
     "count": 14,
     "aliases": [
      "loose triggers"
     ]
    },
    {
     "label": "battery dies quickly",
     "count": 10,
     "aliases": [
      "bad battery"
     ]
    },
    {
     "label": "cracked shell",
     "count": 6,
     "aliases": [
      "cracked controller"
     ]
    },
    {
     "label": "squeaky button",
     "count": 4,
     "aliases": [
      "squeaky buttons"
     ]
    }
   ]
  },
  {
   "prompt": "Name a reality show prize people would actually want",
   "responses": [
    {
     "label": "a million dollars",
     "count": 24,
     "aliases": [
      "million dollar prize",
      "cash prize"
     ]
    },
    {
     "label": "a house",
     "count": 16,
     "aliases": [
      "dream home",
      "free house"
     ]
    },
    {
     "label": "a record deal",
     "count": 15,
     "aliases": [
      "music contract",
      "singing deal"
     ]
    },
    {
     "label": "their own restaurant",
     "count": 14,
     "aliases": [
      "restaurant prize",
      "chef prize"
     ]
    },
    {
     "label": "a new car",
     "count": 12,
     "aliases": [
      "car prize",
      "free car"
     ]
    },
    {
     "label": "a dream wedding",
     "count": 10,
     "aliases": [
      "paid wedding",
      "wedding prize"
     ]
    },
    {
     "label": "a business investment",
     "count": 9,
     "aliases": [
      "shark tank deal",
      "investor money"
     ]
    }
   ]
  },
  {
   "prompt": "Name a swimming event at the Olympics",
   "responses": [
    {
     "label": "Freestyle",
     "count": 20,
     "aliases": [
      "front crawl"
     ]
    },
    {
     "label": "Butterfly",
     "count": 18,
     "aliases": [
      "fly"
     ]
    },
    {
     "label": "Backstroke",
     "count": 16,
     "aliases": [
      "back crawl"
     ]
    },
    {
     "label": "Breaststroke",
     "count": 14,
     "aliases": [
      "breast stroke"
     ]
    },
    {
     "label": "Medley relay",
     "count": 12,
     "aliases": [
      "IM relay"
     ]
    },
    {
     "label": "Freestyle relay",
     "count": 11,
     "aliases": [
      "free relay"
     ]
    },
    {
     "label": "Open-water swim",
     "count": 9,
     "aliases": [
      "marathon swim"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name something people stock up on before a finale watch party",
   "responses": [
    {
     "label": "snacks",
     "count": 36,
     "aliases": [
      "chips and dip"
     ]
    },
    {
     "label": "pizza",
     "count": 22,
     "aliases": [
      "pizzas"
     ]
    },
    {
     "label": "drinks",
     "count": 15,
     "aliases": [
      "soda and beer"
     ]
    },
    {
     "label": "popcorn",
     "count": 11,
     "aliases": [
      "popcorn bowl"
     ]
    },
    {
     "label": "tissues",
     "count": 6,
     "aliases": [
      "tissue box"
     ]
    },
    {
     "label": "blankets",
     "count": 5,
     "aliases": [
      "blanket"
     ]
    },
    {
     "label": "dessert",
     "count": 3,
     "aliases": [
      "cake"
     ]
    },
    {
     "label": "ice",
     "count": 2,
     "aliases": [
      "bag of ice"
     ]
    }
   ]
  },
  {
   "prompt": "Name a fictional family from a TV sitcom",
   "responses": [
    {
     "label": "The Simpsons",
     "count": 33,
     "aliases": [
      "Simpson family"
     ]
    },
    {
     "label": "The Bradys",
     "count": 21,
     "aliases": [
      "Brady Bunch"
     ]
    },
    {
     "label": "The Addams Family",
     "count": 16,
     "aliases": [
      "Addams family"
     ]
    },
    {
     "label": "The Flintstones",
     "count": 12,
     "aliases": [
      "Flintstone family"
     ]
    },
    {
     "label": "The Jetsons",
     "count": 8,
     "aliases": [
      "Jetson family"
     ]
    },
    {
     "label": "The Banks family",
     "count": 6,
     "aliases": [
      "Fresh Prince family"
     ]
    },
    {
     "label": "The Tanners",
     "count": 4,
     "aliases": [
      "Full House family"
     ]
    }
   ]
  },
  {
   "prompt": "Name a reason you abandon a show after the first episode",
   "responses": [
    {
     "label": "slow start",
     "count": 28,
     "aliases": [
      "too slow",
      "slow pacing"
     ]
    },
    {
     "label": "bad acting",
     "count": 21,
     "aliases": [
      "acting"
     ]
    },
    {
     "label": "confusing plot",
     "count": 18,
     "aliases": [
      "confusing storyline",
      "plot"
     ]
    },
    {
     "label": "unlikable characters",
     "count": 14,
     "aliases": [
      "characters"
     ]
    },
    {
     "label": "too many episodes",
     "count": 8,
     "aliases": [
      "too long a series"
     ]
    },
    {
     "label": "wrong genre for you",
     "count": 6,
     "aliases": [
      "genre"
     ]
    },
    {
     "label": "bad dialogue",
     "count": 5,
     "aliases": [
      "dialogue",
      "writing"
     ]
    }
   ]
  },
  {
   "prompt": "Name an NBA rivalry that defined an era",
   "responses": [
    {
     "label": "lakers vs celtics",
     "count": 28,
     "aliases": [
      "celtics lakers",
      "lakers celtics rivalry"
     ]
    },
    {
     "label": "bulls vs pistons",
     "count": 23,
     "aliases": [
      "bulls pistons rivalry"
     ]
    },
    {
     "label": "warriors vs cavaliers",
     "count": 18,
     "aliases": [
      "cavs warriors"
     ]
    },
    {
     "label": "knicks vs heat",
     "count": 13,
     "aliases": []
    },
    {
     "label": "spurs vs lakers",
     "count": 9,
     "aliases": []
    },
    {
     "label": "rockets vs warriors",
     "count": 6,
     "aliases": []
    },
    {
     "label": "pacers vs knicks",
     "count": 3,
     "aliases": []
    }
   ]
  },
  {
   "prompt": "Name something actors do between takes on a cold set",
   "responses": [
    {
     "label": "wear a heavy coat",
     "count": 26,
     "aliases": [
      "big coat",
      "parka"
     ]
    },
    {
     "label": "drink hot coffee",
     "count": 22,
     "aliases": [
      "hot drink",
      "coffee"
     ]
    },
    {
     "label": "sit by a heater",
     "count": 18,
     "aliases": [
      "heater"
     ]
    },
    {
     "label": "keep hands in pockets",
     "count": 14,
     "aliases": [
      "hands in pockets"
     ]
    },
    {
     "label": "wear warm slippers",
     "count": 10,
     "aliases": [
      "slippers"
     ]
    },
    {
     "label": "do jumping jacks",
     "count": 6,
     "aliases": [
      "jump around"
     ]
    },
    {
     "label": "hug a hot water bottle",
     "count": 4,
     "aliases": [
      "hot water bottle"
     ]
    }
   ]
  },
  {
   "prompt": "Name a tool people borrow from a neighbor for a weekend project",
   "responses": [
    {
     "label": "Drill",
     "count": 24,
     "aliases": [
      "power drill",
      "cordless drill"
     ]
    },
    {
     "label": "Ladder",
     "count": 21,
     "aliases": [
      "extension ladder",
      "step ladder"
     ]
    },
    {
     "label": "Hammer",
     "count": 18,
     "aliases": [
      "mallet",
      "claw hammer"
     ]
    },
    {
     "label": "Saw",
     "count": 15,
     "aliases": [
      "circular saw",
      "handsaw"
     ]
    },
    {
     "label": "Level",
     "count": 10,
     "aliases": [
      "spirit level",
      "bubble level"
     ]
    },
    {
     "label": "Stud finder",
     "count": 7,
     "aliases": [
      "stud detector",
      "wall scanner"
     ]
    },
    {
     "label": "Pressure washer",
     "count": 5,
     "aliases": [
      "power washer",
      "jet washer"
     ]
    }
   ]
  },
  {
   "prompt": "Name a celebrity known by a famous nickname",
   "responses": [
    {
     "label": "The Rock (Dwayne Johnson)",
     "count": 20,
     "aliases": [
      "Dwayne Johnson"
     ]
    },
    {
     "label": "Queen Bey (Beyoncé)",
     "count": 18,
     "aliases": [
      "Beyoncé"
     ]
    },
    {
     "label": "Shaq (Shaquille O'Neal)",
     "count": 16,
     "aliases": [
      "Shaquille O'Neal"
     ]
    },
    {
     "label": "J.Lo (Jennifer Lopez)",
     "count": 14,
     "aliases": [
      "Jennifer Lopez"
     ]
    },
    {
     "label": "Queen of Pop (Madonna)",
     "count": 12,
     "aliases": [
      "Madonna"
     ]
    },
    {
     "label": "King of Pop (Michael Jackson)",
     "count": 11,
     "aliases": [
      "Michael Jackson"
     ]
    },
    {
     "label": "Slim Shady (Eminem)",
     "count": 9,
     "aliases": [
      "Eminem"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name something people forget at a rest stop",
   "responses": [
    {
     "label": "Phone charger",
     "count": 36,
     "aliases": [
      "charger"
     ]
    },
    {
     "label": "Sunglasses",
     "count": 22,
     "aliases": [
      "shades"
     ]
    },
    {
     "label": "Water bottle",
     "count": 16,
     "aliases": [
      "reusable bottle"
     ]
    },
    {
     "label": "Hoodie",
     "count": 11,
     "aliases": [
      "jacket"
     ]
    },
    {
     "label": "Wallet",
     "count": 7,
     "aliases": [
      "purse"
     ]
    },
    {
     "label": "Bag of snacks",
     "count": 5,
     "aliases": [
      "snacks"
     ]
    },
    {
     "label": "Paperback book",
     "count": 3,
     "aliases": [
      "book"
     ]
    }
   ]
  },
  {
   "prompt": "Name a movie sequel people argue is better than the original",
   "responses": [
    {
     "label": "The Dark Knight",
     "count": 33,
     "aliases": [
      "Batman sequel",
      "Dark Knight"
     ]
    },
    {
     "label": "Terminator 2",
     "count": 25,
     "aliases": [
      "T2",
      "Judgment Day"
     ]
    },
    {
     "label": "The Empire Strikes Back",
     "count": 17,
     "aliases": [
      "Empire",
      "Star Wars sequel"
     ]
    },
    {
     "label": "The Godfather Part II",
     "count": 11,
     "aliases": [
      "Godfather 2",
      "Godfather sequel"
     ]
    },
    {
     "label": "Toy Story 2",
     "count": 7,
     "aliases": [
      "Toy Story sequel",
      "second Toy Story"
     ]
    },
    {
     "label": "Shrek 2",
     "count": 4,
     "aliases": [
      "Shrek sequel",
      "second Shrek"
     ]
    },
    {
     "label": "Paddington 2",
     "count": 3,
     "aliases": [
      "Paddington sequel",
      "second Paddington"
     ]
    }
   ]
  },
  {
   "prompt": "Name something that gets moved to make room for holiday guests",
   "responses": [
    {
     "label": "coffee table",
     "count": 28,
     "aliases": []
    },
    {
     "label": "exercise bike",
     "count": 21,
     "aliases": [
      "treadmill"
     ]
    },
    {
     "label": "houseplants",
     "count": 18,
     "aliases": [
      "plants"
     ]
    },
    {
     "label": "toys",
     "count": 14,
     "aliases": [
      "kids toys"
     ]
    },
    {
     "label": "desk",
     "count": 8,
     "aliases": [
      "home office desk"
     ]
    },
    {
     "label": "laundry baskets",
     "count": 6,
     "aliases": [
      "laundry basket"
     ]
    },
    {
     "label": "extra chairs",
     "count": 5,
     "aliases": [
      "chairs"
     ]
    }
   ]
  },
  {
   "prompt": "Name a one-hit wonder song everyone still knows the chorus to",
   "responses": [
    {
     "label": "ice ice baby",
     "count": 28,
     "aliases": [
      "vanilla ice"
     ]
    },
    {
     "label": "macarena",
     "count": 23,
     "aliases": [
      "los del rio macarena"
     ]
    },
    {
     "label": "who let the dogs out",
     "count": 18,
     "aliases": [
      "baha men"
     ]
    },
    {
     "label": "cotton eye joe",
     "count": 13,
     "aliases": [
      "rednex cotton eye joe"
     ]
    },
    {
     "label": "barbie girl",
     "count": 9,
     "aliases": [
      "aqua barbie girl"
     ]
    },
    {
     "label": "mmmbop",
     "count": 6,
     "aliases": []
    },
    {
     "label": "tubthumping",
     "count": 3,
     "aliases": []
    }
   ]
  },
  {
   "prompt": "Name a reason a rivalry game gets extra chippy",
   "responses": [
    {
     "label": "trash talk all week",
     "count": 26,
     "aliases": [
      "trash talk"
     ]
    },
    {
     "label": "controversial call last meeting",
     "count": 22,
     "aliases": [
      "bad call last time"
     ]
    },
    {
     "label": "playoff spot on the line",
     "count": 18,
     "aliases": [
      "playoff implications"
     ]
    },
    {
     "label": "a player switched sides",
     "count": 14,
     "aliases": [
      "former player returns"
     ]
    },
    {
     "label": "fans taunting",
     "count": 10,
     "aliases": [
      "fan taunts"
     ]
    },
    {
     "label": "coaches feud",
     "count": 6,
     "aliases": [
      "coaches dislike each other"
     ]
    },
    {
     "label": "championship rematch",
     "count": 4,
     "aliases": [
      "title rematch"
     ]
    }
   ]
  },
  {
   "prompt": "Name a room people repaint first when they move into a house",
   "responses": [
    {
     "label": "Living room",
     "count": 24,
     "aliases": [
      "lounge",
      "family room"
     ]
    },
    {
     "label": "Bedroom",
     "count": 21,
     "aliases": [
      "primary bedroom",
      "master bedroom"
     ]
    },
    {
     "label": "Kitchen",
     "count": 18,
     "aliases": [
      "kitchen walls",
      "cooking area"
     ]
    },
    {
     "label": "Bathroom",
     "count": 15,
     "aliases": [
      "bath",
      "powder room"
     ]
    },
    {
     "label": "Kids' room",
     "count": 10,
     "aliases": [
      "nursery",
      "childs bedroom"
     ]
    },
    {
     "label": "Home office",
     "count": 7,
     "aliases": [
      "office",
      "study"
     ]
    },
    {
     "label": "Hallway",
     "count": 5,
     "aliases": [
      "entryway",
      "foyer"
     ]
    }
   ]
  },
  {
   "prompt": "Name a band with a number in its name",
   "responses": [
    {
     "label": "Maroon 5",
     "count": 20,
     "aliases": [
      "Maroon Five"
     ]
    },
    {
     "label": "Blink-182",
     "count": 18,
     "aliases": [
      "Blink 182"
     ]
    },
    {
     "label": "Twenty One Pilots",
     "count": 16,
     "aliases": [
      "21 Pilots"
     ]
    },
    {
     "label": "5 Seconds of Summer",
     "count": 14,
     "aliases": [
      "5SOS"
     ]
    },
    {
     "label": "Matchbox Twenty",
     "count": 12,
     "aliases": [
      "Matchbox 20"
     ]
    },
    {
     "label": "Sum 41",
     "count": 11,
     "aliases": [
      "Sum Forty-One"
     ]
    },
    {
     "label": "Three Days Grace",
     "count": 9,
     "aliases": [
      "3 Days Grace"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name something a grandmother keeps in her purse",
   "responses": [
    {
     "label": "Tissues",
     "count": 36,
     "aliases": [
      "Kleenex"
     ]
    },
    {
     "label": "Mints",
     "count": 22,
     "aliases": [
      "hard candy"
     ]
    },
    {
     "label": "Family photos",
     "count": 16,
     "aliases": [
      "pictures"
     ]
    },
    {
     "label": "Lipstick",
     "count": 11,
     "aliases": [
      "lip balm"
     ]
    },
    {
     "label": "Hand sanitizer",
     "count": 7,
     "aliases": [
      "sanitizer"
     ]
    },
    {
     "label": "Coupons",
     "count": 5,
     "aliases": [
      "coupon clippings"
     ]
    },
    {
     "label": "Reading glasses",
     "count": 3,
     "aliases": [
      "glasses"
     ]
    }
   ]
  },
  {
   "prompt": "Name a TV character known for a catchphrase everyone imitates",
   "responses": [
    {
     "label": "Homer Simpson",
     "count": 33,
     "aliases": [
      "Homer",
      "Doh guy"
     ]
    },
    {
     "label": "Sheldon Cooper",
     "count": 25,
     "aliases": [
      "Sheldon",
      "Bazinga guy"
     ]
    },
    {
     "label": "Joey Tribbiani",
     "count": 17,
     "aliases": [
      "Joey",
      "How you doin guy"
     ]
    },
    {
     "label": "Michael Scott",
     "count": 11,
     "aliases": [
      "Michael",
      "Worlds Best Boss"
     ]
    },
    {
     "label": "Steve Urkel",
     "count": 7,
     "aliases": [
      "Urkel",
      "Did I do that guy"
     ]
    },
    {
     "label": "Bart Simpson",
     "count": 4,
     "aliases": [
      "Bart",
      "Eat my shorts kid"
     ]
    },
    {
     "label": "Dwight Schrute",
     "count": 3,
     "aliases": [
      "Dwight",
      "Assistant to the Regional Manager"
     ]
    }
   ]
  },
  {
   "prompt": "Name something that ends up on the floor after a concert",
   "responses": [
    {
     "label": "confetti",
     "count": 28,
     "aliases": [
      "confetti pieces"
     ]
    },
    {
     "label": "cups",
     "count": 21,
     "aliases": [
      "plastic cups"
     ]
    },
    {
     "label": "ticket stubs",
     "count": 17,
     "aliases": [
      "ticket stub"
     ]
    },
    {
     "label": "earplugs",
     "count": 14,
     "aliases": [
      "earplug"
     ]
    },
    {
     "label": "glow sticks",
     "count": 8,
     "aliases": [
      "glow stick"
     ]
    },
    {
     "label": "spilled drinks",
     "count": 7,
     "aliases": [
      "spilled beer"
     ]
    },
    {
     "label": "lost phone",
     "count": 5,
     "aliases": [
      "dropped phone"
     ]
    }
   ]
  },
  {
   "prompt": "Name a movie about feuding or nosy neighbors",
   "responses": [
    {
     "label": "neighbors",
     "count": 28,
     "aliases": [
      "neighbors movie"
     ]
    },
    {
     "label": "the burbs",
     "count": 23,
     "aliases": []
    },
    {
     "label": "gran torino",
     "count": 18,
     "aliases": [
      "gran torino movie"
     ]
    },
    {
     "label": "rear window",
     "count": 13,
     "aliases": [
      "hitchcock rear window"
     ]
    },
    {
     "label": "disturbia",
     "count": 9,
     "aliases": [
      "disturbia movie"
     ]
    },
    {
     "label": "dennis the menace",
     "count": 6,
     "aliases": []
    },
    {
     "label": "a man called otto",
     "count": 3,
     "aliases": []
    }
   ]
  },
  {
   "prompt": "Name something that makes a vinyl record sound bad",
   "responses": [
    {
     "label": "scratches",
     "count": 26,
     "aliases": [
      "scratch"
     ]
    },
    {
     "label": "dust",
     "count": 22,
     "aliases": [
      "dusty record"
     ]
    },
    {
     "label": "warped vinyl",
     "count": 18,
     "aliases": [
      "warped record"
     ]
    },
    {
     "label": "worn needle",
     "count": 14,
     "aliases": [
      "bad needle"
     ]
    },
    {
     "label": "skipping",
     "count": 10,
     "aliases": [
      "skips"
     ]
    },
    {
     "label": "fingerprints",
     "count": 6,
     "aliases": [
      "fingerprint smudges"
     ]
    },
    {
     "label": "playing at the wrong speed",
     "count": 4,
     "aliases": [
      "wrong speed"
     ]
    }
   ]
  },
  {
   "prompt": "Name a TV series people watch specifically for its Halloween episodes",
   "responses": [
    {
     "label": "The Simpsons",
     "count": 24,
     "aliases": [
      "Simpsons",
      "Treehouse of Horror show"
     ]
    },
    {
     "label": "Brooklyn Nine-Nine",
     "count": 20,
     "aliases": [
      "Brooklyn 99",
      "B99"
     ]
    },
    {
     "label": "Community",
     "count": 17,
     "aliases": [
      "Community Halloween",
      "Greendale show"
     ]
    },
    {
     "label": "Buffy the Vampire Slayer",
     "count": 14,
     "aliases": [
      "Buffy",
      "Buffy Halloween episodes"
     ]
    },
    {
     "label": "Bob's Burgers",
     "count": 11,
     "aliases": [
      "Bobs Burgers",
      "Belcher family show"
     ]
    },
    {
     "label": "Parks and Recreation",
     "count": 8,
     "aliases": [
      "Parks and Rec",
      "Pawnee show"
     ]
    },
    {
     "label": "Friends",
     "count": 6,
     "aliases": [
      "Friends Halloween episode",
      "Central Perk show"
     ]
    }
   ]
  },
  {
   "prompt": "Name a singer known by a one-name stage name",
   "responses": [
    {
     "label": "Beyoncé",
     "count": 20,
     "aliases": [
      "Queen Bey"
     ]
    },
    {
     "label": "Adele",
     "count": 18,
     "aliases": [
      "Adele Adkins"
     ]
    },
    {
     "label": "Madonna",
     "count": 16,
     "aliases": [
      "Madonna Ciccone"
     ]
    },
    {
     "label": "Prince",
     "count": 14,
     "aliases": [
      "The Artist"
     ]
    },
    {
     "label": "Cher",
     "count": 12,
     "aliases": [
      "Cherilyn Sarkisian"
     ]
    },
    {
     "label": "Drake",
     "count": 11,
     "aliases": [
      "Aubrey Graham"
     ]
    },
    {
     "label": "Lizzo",
     "count": 9,
     "aliases": [
      "Melissa Jefferson"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name a store section where people get lost looking around",
   "responses": [
    {
     "label": "Electronics",
     "count": 36,
     "aliases": [
      "tech aisle"
     ]
    },
    {
     "label": "Clothing",
     "count": 22,
     "aliases": [
      "apparel"
     ]
    },
    {
     "label": "Home goods",
     "count": 16,
     "aliases": [
      "housewares"
     ]
    },
    {
     "label": "Toys",
     "count": 11,
     "aliases": [
      "toy aisle"
     ]
    },
    {
     "label": "Makeup",
     "count": 7,
     "aliases": [
      "beauty aisle"
     ]
    },
    {
     "label": "Sporting goods",
     "count": 5,
     "aliases": [
      "sports gear"
     ]
    },
    {
     "label": "Clearance",
     "count": 3,
     "aliases": [
      "discount racks"
     ]
    }
   ]
  },
  {
   "prompt": "Name a background sound that gives away someone is working from home on a call",
   "responses": [
    {
     "label": "Dog barking",
     "count": 33,
     "aliases": [
      "barking dog",
      "dog in background"
     ]
    },
    {
     "label": "Doorbell ringing",
     "count": 25,
     "aliases": [
      "doorbell",
      "delivery at door"
     ]
    },
    {
     "label": "Kids playing or yelling",
     "count": 17,
     "aliases": [
      "children in background",
      "kids screaming"
     ]
    },
    {
     "label": "Lawn mower",
     "count": 11,
     "aliases": [
      "mowing",
      "yard work noise"
     ]
    },
    {
     "label": "Washing machine or dishwasher",
     "count": 7,
     "aliases": [
      "laundry noise",
      "dishwasher running"
     ]
    },
    {
     "label": "Partner talking nearby",
     "count": 4,
     "aliases": [
      "spouse talking",
      "roommate talking"
     ]
    },
    {
     "label": "Cat meowing",
     "count": 3,
     "aliases": [
      "meowing cat",
      "cat in background"
     ]
    }
   ]
  },
  {
   "prompt": "Name a reason you choose an aisle seat at a theater",
   "responses": [
    {
     "label": "bathroom breaks",
     "count": 32,
     "aliases": [
      "bathroom",
      "easy bathroom access"
     ]
    },
    {
     "label": "legroom",
     "count": 23,
     "aliases": [
      "more legroom",
      "stretch legs"
     ]
    },
    {
     "label": "easy exit",
     "count": 16,
     "aliases": [
      "getting out easily",
      "exit"
     ]
    },
    {
     "label": "not climbing over people",
     "count": 12,
     "aliases": [
      "climbing over people"
     ]
    },
    {
     "label": "popcorn refills",
     "count": 7,
     "aliases": [
      "refills",
      "snack runs"
     ]
    },
    {
     "label": "feeling less trapped",
     "count": 6,
     "aliases": [
      "claustrophobia"
     ]
    },
    {
     "label": "arriving late",
     "count": 4,
     "aliases": [
      "late arrival"
     ]
    }
   ]
  },
  {
   "prompt": "Name a video game item players spend real money on",
   "responses": [
    {
     "label": "character skins",
     "count": 28,
     "aliases": [
      "skins"
     ]
    },
    {
     "label": "battle pass",
     "count": 23,
     "aliases": []
    },
    {
     "label": "v-bucks",
     "count": 18,
     "aliases": [
      "v bucks"
     ]
    },
    {
     "label": "loot boxes",
     "count": 13,
     "aliases": [
      "loot box"
     ]
    },
    {
     "label": "extra lives",
     "count": 9,
     "aliases": [
      "lives"
     ]
    },
    {
     "label": "downloadable content",
     "count": 6,
     "aliases": [
      "dlc"
     ]
    },
    {
     "label": "in-game currency",
     "count": 3,
     "aliases": [
      "game currency"
     ]
    }
   ]
  },
  {
   "prompt": "Name something that makes a shared driveway tense",
   "responses": [
    {
     "label": "blocking each other in",
     "count": 26,
     "aliases": [
      "blocked driveway"
     ]
    },
    {
     "label": "parking over the line",
     "count": 22,
     "aliases": [
      "parking on the line"
     ]
    },
    {
     "label": "basketball hoop placement",
     "count": 18,
     "aliases": [
      "hoop in the way"
     ]
    },
    {
     "label": "snow piled on the other side",
     "count": 14,
     "aliases": [
      "snow pile"
     ]
    },
    {
     "label": "oil stains",
     "count": 10,
     "aliases": [
      "oil stain"
     ]
    },
    {
     "label": "guests taking spots",
     "count": 6,
     "aliases": [
      "guest parking"
     ]
    },
    {
     "label": "trash bins left out",
     "count": 4,
     "aliases": [
      "bins in driveway"
     ]
    }
   ]
  },
  {
   "prompt": "Name a thing people buy for a Fourth of July cookout but run out of before dark",
   "responses": [
    {
     "label": "ice",
     "count": 24,
     "aliases": [
      "bag of ice",
      "bags of ice"
     ]
    },
    {
     "label": "charcoal",
     "count": 20,
     "aliases": [
      "charcoal briquettes",
      "grill charcoal"
     ]
    },
    {
     "label": "hot dog buns",
     "count": 17,
     "aliases": [
      "buns for hot dogs",
      "hotdog buns"
     ]
    },
    {
     "label": "sunscreen",
     "count": 14,
     "aliases": [
      "sunblock",
      "SPF sunscreen"
     ]
    },
    {
     "label": "paper plates",
     "count": 11,
     "aliases": [
      "disposable plates",
      "picnic plates"
     ]
    },
    {
     "label": "bug spray",
     "count": 8,
     "aliases": [
      "insect repellent",
      "mosquito spray"
     ]
    },
    {
     "label": "sparklers",
     "count": 6,
     "aliases": [
      "sparkler sticks",
      "handheld sparklers"
     ]
    }
   ]
  },
  {
   "prompt": "Name a Winter Olympic sport scored by judges",
   "responses": [
    {
     "label": "Figure skating",
     "count": 20,
     "aliases": [
      "singles skating"
     ]
    },
    {
     "label": "Snowboard halfpipe",
     "count": 18,
     "aliases": [
      "halfpipe"
     ]
    },
    {
     "label": "Ski jumping",
     "count": 16,
     "aliases": [
      "ski jump"
     ]
    },
    {
     "label": "Freestyle skiing",
     "count": 14,
     "aliases": [
      "slopestyle"
     ]
    },
    {
     "label": "Ice dancing",
     "count": 12,
     "aliases": [
      "ice dance"
     ]
    },
    {
     "label": "Moguls",
     "count": 11,
     "aliases": [
      "mogul skiing"
     ]
    },
    {
     "label": "Aerials",
     "count": 9,
     "aliases": [
      "aerial skiing"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name something a teacher confiscates from a student",
   "responses": [
    {
     "label": "Phone",
     "count": 36,
     "aliases": [
      "cell phone"
     ]
    },
    {
     "label": "Passed note",
     "count": 22,
     "aliases": [
      "note"
     ]
    },
    {
     "label": "Toy",
     "count": 16,
     "aliases": [
      "fidget toy"
     ]
    },
    {
     "label": "Earbuds",
     "count": 11,
     "aliases": [
      "headphones"
     ]
    },
    {
     "label": "Hat",
     "count": 7,
     "aliases": [
      "baseball cap"
     ]
    },
    {
     "label": "Trading cards",
     "count": 5,
     "aliases": [
      "cards"
     ]
    },
    {
     "label": "Gum",
     "count": 3,
     "aliases": [
      "chewing gum"
     ]
    }
   ]
  },
  {
   "prompt": "Name something people do when their phone screen cracks",
   "responses": [
    {
     "label": "Keep using it anyway",
     "count": 33,
     "aliases": [
      "ignore it",
      "use it cracked"
     ]
    },
    {
     "label": "Get the screen replaced",
     "count": 25,
     "aliases": [
      "repair screen",
      "fix display"
     ]
    },
    {
     "label": "Add a case or protector",
     "count": 17,
     "aliases": [
      "buy a case",
      "screen protector"
     ]
    },
    {
     "label": "Buy a new phone",
     "count": 11,
     "aliases": [
      "upgrade phone",
      "replace phone"
     ]
    },
    {
     "label": "Tape over the crack",
     "count": 7,
     "aliases": [
      "clear tape",
      "tape fix"
     ]
    },
    {
     "label": "Check if touch still works",
     "count": 4,
     "aliases": [
      "test touchscreen",
      "tap around crack"
     ]
    },
    {
     "label": "Hide it from parents or partner",
     "count": 3,
     "aliases": [
      "hide damage",
      "pretend nothing happened"
     ]
    }
   ]
  },
  {
   "prompt": "Name a reason a school cafeteria line moves slowly",
   "responses": [
    {
     "label": "paying at the register",
     "count": 31,
     "aliases": [
      "paying",
      "register"
     ]
    },
    {
     "label": "deciding what to get",
     "count": 22,
     "aliases": [
      "deciding",
      "choosing food"
     ]
    },
    {
     "label": "friends talking",
     "count": 17,
     "aliases": [
      "talking with friends"
     ]
    },
    {
     "label": "only one cashier",
     "count": 12,
     "aliases": [
      "one cashier",
      "cashier"
     ]
    },
    {
     "label": "waiting on hot food",
     "count": 8,
     "aliases": [
      "hot food"
     ]
    },
    {
     "label": "entering a PIN",
     "count": 6,
     "aliases": [
      "pin number"
     ]
    },
    {
     "label": "tray shortages",
     "count": 4,
     "aliases": [
      "no trays",
      "trays"
     ]
    }
   ]
  },
  {
   "prompt": "Name a Disney animated villain who sings their own song",
   "responses": [
    {
     "label": "Scar",
     "count": 28,
     "aliases": [
      "Scar from Lion King",
      "Lion King villain",
      "Be Prepared singer",
      "Uncle Scar"
     ]
    },
    {
     "label": "Ursula",
     "count": 21,
     "aliases": [
      "Ursula the sea witch",
      "Little Mermaid villain",
      "Poor Unfortunate Souls singer",
      "sea witch Ursula"
     ]
    },
    {
     "label": "Gaston",
     "count": 19,
     "aliases": [
      "Gaston from Beauty and the Beast",
      "Beauty and the Beast villain",
      "Gaston song singer",
      "village hero Gaston"
     ]
    },
    {
     "label": "Mother Gothel",
     "count": 14,
     "aliases": [
      "Gothel",
      "Tangled villain",
      "Mother Knows Best singer",
      "Rapunzel villain"
     ]
    },
    {
     "label": "Dr. Facilier",
     "count": 10,
     "aliases": [
      "Facilier",
      "Shadow Man",
      "Princess and the Frog villain",
      "Friends on the Other Side singer"
     ]
    },
    {
     "label": "Captain Hook",
     "count": 8,
     "aliases": [
      "Hook",
      "Peter Pan villain",
      "Captain James Hook",
      "pirate captain Hook"
     ]
    }
   ]
  },
  {
   "prompt": "Name something people buy in bulk and regret",
   "responses": [
    {
     "label": "toilet paper",
     "count": 26,
     "aliases": []
    },
    {
     "label": "paper towels",
     "count": 22,
     "aliases": []
    },
    {
     "label": "bottled water",
     "count": 18,
     "aliases": [
      "water bottles"
     ]
    },
    {
     "label": "snacks",
     "count": 14,
     "aliases": [
      "chips"
     ]
    },
    {
     "label": "cleaning supplies",
     "count": 10,
     "aliases": [
      "cleaner"
     ]
    },
    {
     "label": "batteries",
     "count": 6,
     "aliases": []
    },
    {
     "label": "frozen meat",
     "count": 4,
     "aliases": [
      "meat"
     ]
    }
   ]
  },
  {
   "prompt": "Name something people put in a suitcase pocket and forget about until unpacking",
   "responses": [
    {
     "label": "Dirty socks",
     "count": 24,
     "aliases": [
      "worn socks",
      "dirty laundry"
     ]
    },
    {
     "label": "Receipts",
     "count": 21,
     "aliases": [
      "paper receipts",
      "ticket stubs"
     ]
    },
    {
     "label": "Loose change",
     "count": 18,
     "aliases": [
      "coins",
      "spare change"
     ]
    },
    {
     "label": "Hotel key card",
     "count": 15,
     "aliases": [
      "room key",
      "keycard"
     ]
    },
    {
     "label": "Chargers and cables",
     "count": 10,
     "aliases": [
      "cords",
      "charging cables"
     ]
    },
    {
     "label": "Souvenirs",
     "count": 7,
     "aliases": [
      "gift shop items",
      "magnets"
     ]
    },
    {
     "label": "Snacks",
     "count": 5,
     "aliases": [
      "candy",
      "granola bars"
     ]
    }
   ]
  },
  {
   "prompt": "Name something bought in bulk that lasts for years",
   "responses": [
    {
     "label": "Toilet paper",
     "count": 20,
     "aliases": [
      "bathroom tissue"
     ]
    },
    {
     "label": "Paper towels",
     "count": 18,
     "aliases": [
      "kitchen towels"
     ]
    },
    {
     "label": "Batteries",
     "count": 16,
     "aliases": [
      "AA batteries"
     ]
    },
    {
     "label": "Rice",
     "count": 14,
     "aliases": [
      "bag of rice"
     ]
    },
    {
     "label": "Laundry detergent",
     "count": 12,
     "aliases": [
      "detergent"
     ]
    },
    {
     "label": "Trash bags",
     "count": 11,
     "aliases": [
      "garbage bags"
     ]
    },
    {
     "label": "Toothpaste",
     "count": 9,
     "aliases": [
      "toothpaste tubes"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name something always on a grandparents' coffee table",
   "responses": [
    {
     "label": "TV remote",
     "count": 36,
     "aliases": [
      "remote control"
     ]
    },
    {
     "label": "Candy dish",
     "count": 22,
     "aliases": [
      "dish of candy"
     ]
    },
    {
     "label": "Magazines",
     "count": 16,
     "aliases": [
      "magazine stack"
     ]
    },
    {
     "label": "Coasters",
     "count": 11,
     "aliases": [
      "drink coasters"
     ]
    },
    {
     "label": "Family photos",
     "count": 7,
     "aliases": [
      "framed photos"
     ]
    },
    {
     "label": "Tissue box",
     "count": 5,
     "aliases": [
      "tissues"
     ]
    },
    {
     "label": "Reading glasses",
     "count": 3,
     "aliases": [
      "glasses"
     ]
    }
   ]
  },
  {
   "prompt": "Name a musician fans dress up as for Halloween",
   "responses": [
    {
     "label": "Michael Jackson",
     "count": 33,
     "aliases": [
      "MJ",
      "Thriller costume"
     ]
    },
    {
     "label": "Elvis Presley",
     "count": 25,
     "aliases": [
      "Elvis",
      "jumpsuit Elvis"
     ]
    },
    {
     "label": "Madonna",
     "count": 17,
     "aliases": [
      "Material Girl",
      "cone bra Madonna"
     ]
    },
    {
     "label": "Beyoncé",
     "count": 11,
     "aliases": [
      "Beyonce",
      "Queen Bey"
     ]
    },
    {
     "label": "Freddie Mercury",
     "count": 7,
     "aliases": [
      "Freddie",
      "Queen frontman"
     ]
    },
    {
     "label": "Dolly Parton",
     "count": 4,
     "aliases": [
      "Dolly",
      "blonde wig Dolly"
     ]
    },
    {
     "label": "Prince",
     "count": 3,
     "aliases": [
      "Purple Rain Prince",
      "the Artist"
     ]
    }
   ]
  },
  {
   "prompt": "Name something you taste-test while cooking dinner for guests",
   "responses": [
    {
     "label": "the sauce",
     "count": 31,
     "aliases": [
      "sauce"
     ]
    },
    {
     "label": "pasta doneness",
     "count": 22,
     "aliases": [
      "pasta"
     ]
    },
    {
     "label": "seasoning",
     "count": 17,
     "aliases": [
      "salt level",
      "salt"
     ]
    },
    {
     "label": "meat temperature",
     "count": 12,
     "aliases": [
      "meat"
     ]
    },
    {
     "label": "salad dressing",
     "count": 8,
     "aliases": [
      "dressing"
     ]
    },
    {
     "label": "the bread",
     "count": 6,
     "aliases": [
      "bread"
     ]
    },
    {
     "label": "dessert batter",
     "count": 4,
     "aliases": [
      "batter"
     ]
    }
   ]
  },
  {
   "prompt": "Name a fall activity that requires a reservation in some towns",
   "responses": [
    {
     "label": "Apple picking",
     "count": 28,
     "aliases": [
      "picking apples",
      "orchard visit",
      "apple orchard trip",
      "pick your own apples"
     ]
    },
    {
     "label": "Pumpkin patch visit",
     "count": 21,
     "aliases": [
      "pumpkin patch",
      "picking pumpkins",
      "pumpkin farm",
      "pumpkin picking"
     ]
    },
    {
     "label": "Hayride",
     "count": 19,
     "aliases": [
      "hay ride",
      "wagon hayride",
      "fall hayride",
      "tractor hayride"
     ]
    },
    {
     "label": "Corn maze",
     "count": 14,
     "aliases": [
      "maize maze",
      "cornfield maze",
      "fall corn maze",
      "maze in corn"
     ]
    },
    {
     "label": "Haunted house",
     "count": 10,
     "aliases": [
      "haunted attraction",
      "scary house tour",
      "Halloween haunted house",
      "haunt visit"
     ]
    },
    {
     "label": "Leaf-peeping train ride",
     "count": 8,
     "aliases": [
      "fall foliage train",
      "autumn train tour",
      "scenic leaf train",
      "foliage railway trip"
     ]
    }
   ]
  },
  {
   "prompt": "Name a stretch people do after sitting at a desk all day",
   "responses": [
    {
     "label": "Neck stretch",
     "count": 26,
     "aliases": [
      "neck rolls",
      "stretching neck",
      "neck mobility",
      "side neck stretch"
     ]
    },
    {
     "label": "Shoulder rolls",
     "count": 21,
     "aliases": [
      "roll shoulders",
      "shoulder stretch",
      "shoulder shrugs and rolls",
      "loosening shoulders"
     ]
    },
    {
     "label": "Hamstring stretch",
     "count": 19,
     "aliases": [
      "stretch hamstrings",
      "toe touch stretch",
      "back of leg stretch",
      "forward fold"
     ]
    },
    {
     "label": "Chest opener",
     "count": 15,
     "aliases": [
      "chest stretch",
      "open chest stretch",
      "doorway chest stretch",
      "pectoral stretch"
     ]
    },
    {
     "label": "Hip flexor stretch",
     "count": 11,
     "aliases": [
      "hip stretch",
      "stretch hip flexors",
      "lunge stretch",
      "psoas stretch"
     ]
    },
    {
     "label": "Cat-cow stretch",
     "count": 8,
     "aliases": [
      "cat cow",
      "cat and cow pose",
      "spinal stretch",
      "back arch stretch"
     ]
    }
   ]
  },
  {
   "prompt": "Name a song title that includes a day of the week",
   "responses": [
    {
     "label": "Sunday Morning",
     "count": 24,
     "aliases": [
      "Sunday Morning Maroon 5",
      "Sunday Morning Velvet Underground"
     ]
    },
    {
     "label": "Manic Monday",
     "count": 20,
     "aliases": [
      "Manic Monday Bangles",
      "Manic Monday Prince"
     ]
    },
    {
     "label": "Friday I'm in Love",
     "count": 17,
     "aliases": [
      "Friday Im in Love",
      "Friday I'm in Love Cure"
     ]
    },
    {
     "label": "Saturday Night's Alright for Fighting",
     "count": 14,
     "aliases": [
      "Saturday Nights Alright",
      "Saturday Night Elton John"
     ]
    },
    {
     "label": "Ruby Tuesday",
     "count": 11,
     "aliases": [
      "Ruby Tuesday Rolling Stones",
      "Ruby Tuesday Stones"
     ]
    },
    {
     "label": "Wednesday Morning, 3 A.M.",
     "count": 8,
     "aliases": [
      "Wednesday Morning 3 AM",
      "Wednesday Morning Simon and Garfunkel"
     ]
    },
    {
     "label": "Thursday",
     "count": 6,
     "aliases": [
      "Thursday Jess Glynne",
      "Thursday song"
     ]
    }
   ]
  },
  {
   "prompt": "Name a Pokémon that evolves using a stone",
   "responses": [
    {
     "label": "Pikachu",
     "count": 20,
     "aliases": [
      "Thunder Stone Pikachu"
     ]
    },
    {
     "label": "Eevee",
     "count": 18,
     "aliases": [
      "Eeveelution"
     ]
    },
    {
     "label": "Growlithe",
     "count": 16,
     "aliases": [
      "Fire Stone Growlithe"
     ]
    },
    {
     "label": "Vulpix",
     "count": 14,
     "aliases": [
      "Fire Stone Vulpix"
     ]
    },
    {
     "label": "Jigglypuff",
     "count": 12,
     "aliases": [
      "Moon Stone Jigglypuff"
     ]
    },
    {
     "label": "Clefairy",
     "count": 11,
     "aliases": [
      "Moon Stone Clefairy"
     ]
    },
    {
     "label": "Gloom",
     "count": 9,
     "aliases": [
      "Leaf Stone Gloom"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name a band known for elaborate stage costumes",
   "responses": [
    {
     "label": "KISS",
     "count": 36,
     "aliases": [
      "Kiss band"
     ]
    },
    {
     "label": "Daft Punk",
     "count": 22,
     "aliases": [
      "robot duo"
     ]
    },
    {
     "label": "Slipknot",
     "count": 16,
     "aliases": [
      "masked band"
     ]
    },
    {
     "label": "GWAR",
     "count": 11,
     "aliases": [
      "GWAR band"
     ]
    },
    {
     "label": "Devo",
     "count": 7,
     "aliases": [
      "Devo band"
     ]
    },
    {
     "label": "Ghost",
     "count": 5,
     "aliases": [
      "Ghost band"
     ]
    },
    {
     "label": "Insane Clown Posse",
     "count": 3,
     "aliases": [
      "ICP"
     ]
    }
   ]
  },
  {
   "prompt": "Name something people do with leftover wrapping paper after the holidays",
   "responses": [
    {
     "label": "Save it for next year",
     "count": 33,
     "aliases": [
      "reuse it",
      "store wrapping paper"
     ]
    },
    {
     "label": "Throw it away",
     "count": 25,
     "aliases": [
      "trash it",
      "toss scraps"
     ]
    },
    {
     "label": "Line drawers with it",
     "count": 17,
     "aliases": [
      "drawer liner",
      "shelf liner"
     ]
    },
    {
     "label": "Use it for crafts",
     "count": 11,
     "aliases": [
      "craft projects",
      "kids crafts"
     ]
    },
    {
     "label": "Wrap birthday gifts",
     "count": 7,
     "aliases": [
      "small gifts",
      "reuse for birthdays"
     ]
    },
    {
     "label": "Let kids play with it",
     "count": 4,
     "aliases": [
      "kids draw on back",
      "paper play"
     ]
    },
    {
     "label": "Recycle it",
     "count": 3,
     "aliases": [
      "recycling bin",
      "paper recycling"
     ]
    }
   ]
  },
  {
   "prompt": "Name something you check before jumping into a lake",
   "responses": [
    {
     "label": "water temperature",
     "count": 31,
     "aliases": [
      "how cold it is"
     ]
    },
    {
     "label": "depth",
     "count": 20,
     "aliases": [
      "how deep it is"
     ]
    },
    {
     "label": "rocks",
     "count": 16,
     "aliases": [
      "rocks below"
     ]
    },
    {
     "label": "snakes",
     "count": 10,
     "aliases": [
      "snakes in the water"
     ]
    },
    {
     "label": "current",
     "count": 8,
     "aliases": [
      "river current"
     ]
    },
    {
     "label": "other swimmers",
     "count": 6,
     "aliases": [
      "people in the way"
     ]
    },
    {
     "label": "algae",
     "count": 5,
     "aliases": [
      "green water"
     ]
    },
    {
     "label": "leeches",
     "count": 4,
     "aliases": [
      "leeches in lake"
     ]
    }
   ]
  },
  {
   "prompt": "Name a video game item players hoard but rarely use",
   "responses": [
    {
     "label": "Healing potions",
     "count": 28,
     "aliases": [
      "health potions",
      "potions",
      "healing items",
      "HP potions"
     ]
    },
    {
     "label": "Elixirs",
     "count": 21,
     "aliases": [
      "full restore elixirs",
      "rare elixirs",
      "mega elixirs",
      "elixir items"
     ]
    },
    {
     "label": "Rare ammunition",
     "count": 19,
     "aliases": [
      "special ammo",
      "powerful bullets",
      "rare bullets",
      "heavy ammo"
     ]
    },
    {
     "label": "Phoenix Downs",
     "count": 14,
     "aliases": [
      "Phoenix Down items",
      "revive items",
      "resurrection items",
      "party revive feathers"
     ]
    },
    {
     "label": "Bombs",
     "count": 10,
     "aliases": [
      "explosive items",
      "grenades in inventory",
      "bomb items",
      "throwable explosives"
     ]
    },
    {
     "label": "Stat-boost items",
     "count": 8,
     "aliases": [
      "permanent stat boosts",
      "rare candies style boosts",
      "ability boosters",
      "stat increase items"
     ]
    }
   ]
  },
  {
   "prompt": "Name who or what a championship MVP usually thanks in a postgame interview",
   "responses": [
    {
     "label": "Teammates",
     "count": 26,
     "aliases": [
      "my teammates",
      "the team",
      "fellow players",
      "team members"
     ]
    },
    {
     "label": "Coaches",
     "count": 21,
     "aliases": [
      "coaching staff",
      "head coach",
      "my coach",
      "coaches and staff"
     ]
    },
    {
     "label": "Family",
     "count": 19,
     "aliases": [
      "my family",
      "parents and family",
      "wife and kids",
      "family support"
     ]
    },
    {
     "label": "Fans",
     "count": 15,
     "aliases": [
      "the fans",
      "supporters",
      "crowd",
      "fan base"
     ]
    },
    {
     "label": "God or faith",
     "count": 11,
     "aliases": [
      "God",
      "my faith",
      "higher power",
      "blessings"
     ]
    },
    {
     "label": "The organization",
     "count": 8,
     "aliases": [
      "front office",
      "team organization",
      "ownership and staff",
      "club staff"
     ]
    }
   ]
  },
  {
   "prompt": "Name a word students avoid because a teacher banned it from essays",
   "responses": [
    {
     "label": "Very",
     "count": 24,
     "aliases": [
      "really very",
      "intensifier"
     ]
    },
    {
     "label": "Thing",
     "count": 21,
     "aliases": [
      "things",
      "vague thing"
     ]
    },
    {
     "label": "Stuff",
     "count": 18,
     "aliases": [
      "stuff like that",
      "vague stuff word"
     ]
    },
    {
     "label": "Good",
     "count": 15,
     "aliases": [
      "great instead",
      "good is banned"
     ]
    },
    {
     "label": "A lot",
     "count": 10,
     "aliases": [
      "lots",
      "lots of"
     ]
    },
    {
     "label": "Said",
     "count": 7,
     "aliases": [
      "dialogue tag said",
      "overused dialogue word"
     ]
    },
    {
     "label": "You",
     "count": 5,
     "aliases": [
      "second person",
      "you the reader"
     ]
    }
   ]
  },
  {
   "prompt": "Name a movie hero who wears a mask",
   "responses": [
    {
     "label": "Spider-Man",
     "count": 20,
     "aliases": [
      "Peter Parker"
     ]
    },
    {
     "label": "Batman",
     "count": 18,
     "aliases": [
      "Bruce Wayne"
     ]
    },
    {
     "label": "Iron Man",
     "count": 16,
     "aliases": [
      "Tony Stark"
     ]
    },
    {
     "label": "Black Panther",
     "count": 14,
     "aliases": [
      "T'Challa"
     ]
    },
    {
     "label": "Zorro",
     "count": 12,
     "aliases": [
      "Don Diego"
     ]
    },
    {
     "label": "Deadpool",
     "count": 11,
     "aliases": [
      "Wade Wilson"
     ]
    },
    {
     "label": "Ant-Man",
     "count": 9,
     "aliases": [
      "Scott Lang"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name a campsite chore nobody wants",
   "responses": [
    {
     "label": "Washing dishes",
     "count": 36,
     "aliases": [
      "dish duty"
     ]
    },
    {
     "label": "Taking out trash",
     "count": 22,
     "aliases": [
      "trash run"
     ]
    },
    {
     "label": "Setting up the tent",
     "count": 16,
     "aliases": [
      "tent setup"
     ]
    },
    {
     "label": "Cleaning the cooler",
     "count": 11,
     "aliases": [
      "cooler cleanup"
     ]
    },
    {
     "label": "Packing the car",
     "count": 7,
     "aliases": [
      "loading the car"
     ]
    },
    {
     "label": "Fetching water",
     "count": 5,
     "aliases": [
      "water run"
     ]
    },
    {
     "label": "Shaking out the tarp",
     "count": 3,
     "aliases": [
      "tarp cleanup"
     ]
    }
   ]
  },
  {
   "prompt": "Name a movie sequel that took more than ten years to arrive",
   "responses": [
    {
     "label": "Top Gun: Maverick",
     "count": 33,
     "aliases": [
      "Maverick",
      "Top Gun sequel"
     ]
    },
    {
     "label": "Avatar: The Way of Water",
     "count": 25,
     "aliases": [
      "Avatar 2",
      "Way of Water"
     ]
    },
    {
     "label": "Incredibles 2",
     "count": 17,
     "aliases": [
      "Incredibles sequel",
      "Pixar superhero sequel"
     ]
    },
    {
     "label": "Finding Dory",
     "count": 11,
     "aliases": [
      "Finding Nemo sequel",
      "Dory movie"
     ]
    },
    {
     "label": "Blade Runner 2049",
     "count": 7,
     "aliases": [
      "Blade Runner sequel",
      "2049 sequel"
     ]
    },
    {
     "label": "Beetlejuice Beetlejuice",
     "count": 4,
     "aliases": [
      "Beetlejuice sequel",
      "second Beetlejuice"
     ]
    },
    {
     "label": "Doctor Sleep",
     "count": 3,
     "aliases": [
      "Shining sequel",
      "Stephen King Shining sequel"
     ]
    }
   ]
  },
  {
   "prompt": "Name a food students cook in a dorm microwave at 1 a.m.",
   "responses": [
    {
     "label": "ramen",
     "count": 31,
     "aliases": [
      "instant ramen",
      "ramen noodles"
     ]
    },
    {
     "label": "mac and cheese",
     "count": 22,
     "aliases": [
      "mac n cheese"
     ]
    },
    {
     "label": "popcorn",
     "count": 17,
     "aliases": [
      "microwave popcorn"
     ]
    },
    {
     "label": "burrito",
     "count": 13,
     "aliases": [
      "frozen burrito"
     ]
    },
    {
     "label": "oatmeal",
     "count": 7,
     "aliases": [
      "instant oatmeal"
     ]
    },
    {
     "label": "mug cake",
     "count": 6,
     "aliases": [
      "cake in a mug"
     ]
    },
    {
     "label": "leftovers",
     "count": 4,
     "aliases": [
      "leftover takeout"
     ]
    }
   ]
  },
  {
   "prompt": "Name an athlete known as much for commercials as for their sport",
   "responses": [
    {
     "label": "shaquille o'neal",
     "count": 28,
     "aliases": [
      "shaq",
      "shaquille"
     ]
    },
    {
     "label": "peyton manning",
     "count": 19,
     "aliases": [
      "peyton",
      "manning"
     ]
    },
    {
     "label": "michael jordan",
     "count": 15,
     "aliases": [
      "jordan",
      "mj"
     ]
    },
    {
     "label": "patrick mahomes",
     "count": 13,
     "aliases": [
      "mahomes",
      "pat mahomes"
     ]
    },
    {
     "label": "serena williams",
     "count": 10,
     "aliases": [
      "serena",
      "williams"
     ]
    },
    {
     "label": "tiger woods",
     "count": 8,
     "aliases": [
      "tiger",
      "woods"
     ]
    },
    {
     "label": "stephen curry",
     "count": 7,
     "aliases": [
      "curry",
      "steph curry"
     ]
    }
   ]
  },
  {
   "prompt": "Name an animated character known for a catchphrase",
   "responses": [
    {
     "label": "Buzz Lightyear",
     "count": 26,
     "aliases": [
      "Buzz",
      "To infinity and beyond character",
      "Space Ranger Buzz",
      "Toy Story Buzz"
     ]
    },
    {
     "label": "Homer Simpson",
     "count": 21,
     "aliases": [
      "Homer",
      "Doh character",
      "Simpsons dad",
      "Homer J Simpson"
     ]
    },
    {
     "label": "SpongeBob SquarePants",
     "count": 19,
     "aliases": [
      "SpongeBob",
      "Bikini Bottom sponge",
      "Sponge Bob",
      "pineapple house sponge"
     ]
    },
    {
     "label": "Bugs Bunny",
     "count": 15,
     "aliases": [
      "Bugs",
      "Whats up doc bunny",
      "Looney Tunes rabbit",
      "Bugs rabbit"
     ]
    },
    {
     "label": "Scooby-Doo",
     "count": 11,
     "aliases": [
      "Scooby",
      "mystery dog",
      "Great Dane Scooby",
      "Scooby Doo dog"
     ]
    },
    {
     "label": "Pikachu",
     "count": 8,
     "aliases": [
      "Pika Pikachu",
      "electric mouse Pokemon",
      "Ash Pikachu",
      "Pokemon mascot Pikachu"
     ]
    }
   ]
  },
  {
   "prompt": "Name a chore involving a ladder that people put off the longest",
   "responses": [
    {
     "label": "Cleaning gutters",
     "count": 24,
     "aliases": [
      "gutter cleaning",
      "clearing gutters"
     ]
    },
    {
     "label": "Changing a high light bulb",
     "count": 21,
     "aliases": [
      "ceiling bulb",
      "porch light"
     ]
    },
    {
     "label": "Trimming tree branches",
     "count": 18,
     "aliases": [
      "tree trimming",
      "cutting branches"
     ]
    },
    {
     "label": "Washing second-story windows",
     "count": 15,
     "aliases": [
      "upper windows",
      "outside windows"
     ]
    },
    {
     "label": "Painting eaves or ceiling",
     "count": 10,
     "aliases": [
      "painting trim",
      "ceiling paint"
     ]
    },
    {
     "label": "Hanging holiday lights",
     "count": 7,
     "aliases": [
      "Christmas lights",
      "roof lights"
     ]
    },
    {
     "label": "Cleaning a ceiling fan",
     "count": 5,
     "aliases": [
      "dusting fan blades",
      "fan cleaning"
     ]
    }
   ]
  },
  {
   "prompt": "Name a Grand Slam tennis champion",
   "responses": [
    {
     "label": "Serena Williams",
     "count": 20,
     "aliases": [
      "Serena"
     ]
    },
    {
     "label": "Roger Federer",
     "count": 18,
     "aliases": [
      "Federer"
     ]
    },
    {
     "label": "Rafael Nadal",
     "count": 16,
     "aliases": [
      "Nadal"
     ]
    },
    {
     "label": "Novak Djokovic",
     "count": 14,
     "aliases": [
      "Djokovic"
     ]
    },
    {
     "label": "Venus Williams",
     "count": 12,
     "aliases": [
      "Venus"
     ]
    },
    {
     "label": "Pete Sampras",
     "count": 11,
     "aliases": [
      "Sampras"
     ]
    },
    {
     "label": "Andre Agassi",
     "count": 9,
     "aliases": [
      "Agassi"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name something a cashier asks at checkout",
   "responses": [
    {
     "label": "Did you bring a reusable bag",
     "count": 36,
     "aliases": [
      "reusable bag"
     ]
    },
    {
     "label": "Want a gift receipt",
     "count": 22,
     "aliases": [
      "gift receipt"
     ]
    },
    {
     "label": "Are you a loyalty member",
     "count": 16,
     "aliases": [
      "loyalty card"
     ]
    },
    {
     "label": "Want the warranty",
     "count": 11,
     "aliases": [
      "extended warranty"
     ]
    },
    {
     "label": "Want to donate",
     "count": 7,
     "aliases": [
      "round up donation"
     ]
    },
    {
     "label": "Paper or plastic",
     "count": 5,
     "aliases": [
      "bag type"
     ]
    },
    {
     "label": "Receipt in the bag",
     "count": 3,
     "aliases": [
      "receipt placement"
     ]
    }
   ]
  },
  {
   "prompt": "Name a stadium food tradition fans look forward to",
   "responses": [
    {
     "label": "Peanuts and Cracker Jack",
     "count": 33,
     "aliases": [
      "Cracker Jack",
      "ballpark peanuts"
     ]
    },
    {
     "label": "Hot dog race",
     "count": 25,
     "aliases": [
      "racing hot dogs",
      "wiener race"
     ]
    },
    {
     "label": "Sausage race",
     "count": 17,
     "aliases": [
      "racing sausages",
      "brat race"
     ]
    },
    {
     "label": "Beer snake",
     "count": 11,
     "aliases": [
      "cup snake",
      "beer cup tower"
     ]
    },
    {
     "label": "Nachos in a helmet",
     "count": 7,
     "aliases": [
      "helmet nachos",
      "nacho helmet"
     ]
    },
    {
     "label": "Cotton candy vendor",
     "count": 4,
     "aliases": [
      "cotton candy",
      "pink cotton candy"
     ]
    },
    {
     "label": "Garlic fries",
     "count": 3,
     "aliases": [
      "stadium garlic fries",
      "ballpark fries"
     ]
    }
   ]
  },
  {
   "prompt": "Name something a watch party host does during commercial breaks",
   "responses": [
    {
     "label": "refill drinks",
     "count": 31,
     "aliases": [
      "get drinks"
     ]
    },
    {
     "label": "bathroom break",
     "count": 22,
     "aliases": [
      "use bathroom"
     ]
    },
    {
     "label": "recap theories",
     "count": 17,
     "aliases": [
      "discuss theories"
     ]
    },
    {
     "label": "check phone",
     "count": 12,
     "aliases": [
      "look at phones"
     ]
    },
    {
     "label": "serve snacks",
     "count": 8,
     "aliases": [
      "pass snacks"
     ]
    },
    {
     "label": "mute commercials",
     "count": 6,
     "aliases": [
      "mute ads"
     ]
    },
    {
     "label": "stretch",
     "count": 4,
     "aliases": [
      "stand up"
     ]
    }
   ]
  },
  {
   "prompt": "Name a reality competition people think they could win",
   "responses": [
    {
     "label": "survivor",
     "count": 28,
     "aliases": [
      "survivor island",
      "outwit outplay"
     ]
    },
    {
     "label": "the amazing race",
     "count": 20,
     "aliases": [
      "amazing race",
      "race around the world"
     ]
    },
    {
     "label": "the great british bake off",
     "count": 16,
     "aliases": [
      "bake off",
      "baking show"
     ]
    },
    {
     "label": "masterchef",
     "count": 12,
     "aliases": [
      "master chef",
      "cooking competition"
     ]
    },
    {
     "label": "american idol",
     "count": 10,
     "aliases": [
      "idol",
      "singing idol"
     ]
    },
    {
     "label": "the voice",
     "count": 8,
     "aliases": [
      "voice coaches",
      "singing chairs"
     ]
    },
    {
     "label": "shark tank",
     "count": 6,
     "aliases": [
      "shark tank pitch",
      "business pitch"
     ]
    }
   ]
  },
  {
   "prompt": "Name something roommates split besides rent",
   "responses": [
    {
     "label": "utilities",
     "count": 26,
     "aliases": [
      "utility bills",
      "electric and water"
     ]
    },
    {
     "label": "groceries",
     "count": 19,
     "aliases": [
      "food",
      "shared groceries"
     ]
    },
    {
     "label": "toilet paper",
     "count": 16,
     "aliases": [
      "tp",
      "bathroom tissue"
     ]
    },
    {
     "label": "cleaning supplies",
     "count": 13,
     "aliases": [
      "cleaners",
      "dish soap"
     ]
    },
    {
     "label": "internet",
     "count": 11,
     "aliases": [
      "wifi",
      "internet bill"
     ]
    },
    {
     "label": "furniture",
     "count": 8,
     "aliases": [
      "couch",
      "shared furniture"
     ]
    },
    {
     "label": "streaming services",
     "count": 7,
     "aliases": [
      "netflix account",
      "shared subscriptions"
     ]
    }
   ]
  },
  {
   "prompt": "Name a championship celebration tradition tied to one sport",
   "responses": [
    {
     "label": "Drinking from the Stanley Cup",
     "count": 24,
     "aliases": [
      "Stanley Cup drink",
      "hockey cup"
     ]
    },
    {
     "label": "The Masters green jacket ceremony",
     "count": 21,
     "aliases": [
      "green jacket",
      "Masters jacket"
     ]
    },
    {
     "label": "Cutting down the nets",
     "count": 18,
     "aliases": [
      "net cutting",
      "basketball nets"
     ]
    },
    {
     "label": "The Gatorade shower",
     "count": 15,
     "aliases": [
      "Gatorade dump",
      "cooler dump"
     ]
    },
    {
     "label": "Drinking milk at the Indy 500",
     "count": 10,
     "aliases": [
      "Indy milk",
      "victory milk"
     ]
    },
    {
     "label": "Throwing hats for a hat trick",
     "count": 7,
     "aliases": [
      "hat trick hats",
      "hats on ice"
     ]
    },
    {
     "label": "Spraying champagne on the podium",
     "count": 5,
     "aliases": [
      "podium champagne",
      "F1 champagne"
     ]
    }
   ]
  },
  {
   "prompt": "Name a role someone plays in a group chat",
   "responses": [
    {
     "label": "Meme sender",
     "count": 20,
     "aliases": [
      "meme person"
     ]
    },
    {
     "label": "Organizer",
     "count": 18,
     "aliases": [
      "plan maker"
     ]
    },
    {
     "label": "Lurker",
     "count": 16,
     "aliases": [
      "silent reader"
     ]
    },
    {
     "label": "Never replies",
     "count": 14,
     "aliases": [
      "ghost"
     ]
    },
    {
     "label": "Grammar corrector",
     "count": 12,
     "aliases": [
      "spelling police"
     ]
    },
    {
     "label": "Screenshot sender",
     "count": 11,
     "aliases": [
      "screenshot person"
     ]
    },
    {
     "label": "Voice-note sender",
     "count": 9,
     "aliases": [
      "voice memo person"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name a celebrity famous for loving their pet",
   "responses": [
    {
     "label": "Taylor Swift",
     "count": 36,
     "aliases": [
      "Taylor's cats"
     ]
    },
    {
     "label": "Paris Hilton",
     "count": 22,
     "aliases": [
      "Paris's dog"
     ]
    },
    {
     "label": "Ariana Grande",
     "count": 16,
     "aliases": [
      "Ariana's dogs"
     ]
    },
    {
     "label": "Dwayne Johnson",
     "count": 11,
     "aliases": [
      "The Rock's dogs"
     ]
    },
    {
     "label": "Selena Gomez",
     "count": 7,
     "aliases": [
      "Selena's dogs"
     ]
    },
    {
     "label": "Ed Sheeran",
     "count": 5,
     "aliases": [
      "Ed's cats"
     ]
    },
    {
     "label": "Miley Cyrus",
     "count": 3,
     "aliases": [
      "Miley's dogs"
     ]
    }
   ]
  },
  {
   "prompt": "Name something students put in a class time capsule",
   "responses": [
    {
     "label": "Class photo",
     "count": 33,
     "aliases": [
      "photo of class",
      "group picture"
     ]
    },
    {
     "label": "Letter to their future self",
     "count": 25,
     "aliases": [
      "future letter",
      "note to self"
     ]
    },
    {
     "label": "Newspaper",
     "count": 17,
     "aliases": [
      "front page",
      "local paper"
     ]
    },
    {
     "label": "Coins or money",
     "count": 11,
     "aliases": [
      "coins",
      "dollar bill"
     ]
    },
    {
     "label": "List of favorite songs",
     "count": 7,
     "aliases": [
      "playlist",
      "top songs list"
     ]
    },
    {
     "label": "School supplies",
     "count": 4,
     "aliases": [
      "pencil",
      "eraser"
     ]
    },
    {
     "label": "Predictions for the future",
     "count": 3,
     "aliases": [
      "future predictions",
      "guesses about future"
     ]
    }
   ]
  },
  {
   "prompt": "Name something people pack in a carry-on in case checked luggage gets lost",
   "responses": [
    {
     "label": "A change of clothes",
     "count": 31,
     "aliases": [
      "extra outfit",
      "spare clothes"
     ]
    },
    {
     "label": "Toothbrush and toiletries",
     "count": 24,
     "aliases": [
      "toiletries",
      "toothbrush"
     ]
    },
    {
     "label": "Phone charger",
     "count": 18,
     "aliases": [
      "charger",
      "charging cable"
     ]
    },
    {
     "label": "Medication",
     "count": 12,
     "aliases": [
      "medicine",
      "prescription pills"
     ]
    },
    {
     "label": "Underwear",
     "count": 8,
     "aliases": [
      "extra underwear",
      "spare underwear"
     ]
    },
    {
     "label": "Snacks",
     "count": 4,
     "aliases": [
      "granola bars",
      "trail mix"
     ]
    },
    {
     "label": "Important documents",
     "count": 3,
     "aliases": [
      "passport",
      "travel documents"
     ]
    }
   ]
  },
  {
   "prompt": "Name a video game people play with friends who don't normally game",
   "responses": [
    {
     "label": "mario kart",
     "count": 28,
     "aliases": [
      "mario racing",
      "kart racing"
     ]
    },
    {
     "label": "wii sports",
     "count": 18,
     "aliases": [
      "wii bowling",
      "wii tennis"
     ]
    },
    {
     "label": "just dance",
     "count": 16,
     "aliases": [
      "dance game",
      "just dance game"
     ]
    },
    {
     "label": "jackbox",
     "count": 14,
     "aliases": [
      "jackbox party pack",
      "party pack games"
     ]
    },
    {
     "label": "among us",
     "count": 11,
     "aliases": [
      "among us game",
      "impostor game"
     ]
    },
    {
     "label": "tetris",
     "count": 8,
     "aliases": [
      "tetris blocks",
      "falling blocks"
     ]
    },
    {
     "label": "overcooked",
     "count": 5,
     "aliases": [
      "overcooked kitchen",
      "cooking chaos game"
     ]
    }
   ]
  },
  {
   "prompt": "Name something lifeguards blow their whistle for",
   "responses": [
    {
     "label": "running on the deck",
     "count": 26,
     "aliases": [
      "no running",
      "running"
     ]
    },
    {
     "label": "diving in the shallow end",
     "count": 17,
     "aliases": [
      "shallow diving",
      "no diving"
     ]
    },
    {
     "label": "horseplay",
     "count": 16,
     "aliases": [
      "roughhousing",
      "wrestling in the pool"
     ]
    },
    {
     "label": "splashing",
     "count": 14,
     "aliases": [
      "big splashes",
      "splashing others"
     ]
    },
    {
     "label": "dunking",
     "count": 12,
     "aliases": [
      "holding someone under",
      "dunking friends"
     ]
    },
    {
     "label": "hanging on the lane line",
     "count": 9,
     "aliases": [
      "lane rope",
      "climbing the rope"
     ]
    },
    {
     "label": "going past the rope",
     "count": 6,
     "aliases": [
      "past the buoys",
      "too deep"
     ]
    }
   ]
  },
  {
   "prompt": "Name something people wear on a plane to save suitcase space",
   "responses": [
    {
     "label": "Their heaviest jacket",
     "count": 24,
     "aliases": [
      "bulky coat",
      "winter jacket"
     ]
    },
    {
     "label": "Boots",
     "count": 21,
     "aliases": [
      "heavy boots",
      "snow boots"
     ]
    },
    {
     "label": "A hoodie",
     "count": 18,
     "aliases": [
      "sweatshirt",
      "hooded sweatshirt"
     ]
    },
    {
     "label": "Multiple layers",
     "count": 15,
     "aliases": [
      "layered shirts",
      "extra layers"
     ]
    },
    {
     "label": "A hat",
     "count": 10,
     "aliases": [
      "baseball cap",
      "winter hat"
     ]
    },
    {
     "label": "Jeans",
     "count": 7,
     "aliases": [
      "denim",
      "heavy pants"
     ]
    },
    {
     "label": "Sneakers",
     "count": 5,
     "aliases": [
      "bulky shoes",
      "running shoes"
     ]
    }
   ]
  },
  {
   "prompt": "Name a song you'd put on a playlist for driving through the desert at sunset",
   "responses": [
    {
     "label": "Hotel California",
     "count": 19,
     "aliases": [
      "the Eagles Hotel California"
     ]
    },
    {
     "label": "Life Is a Highway",
     "count": 18,
     "aliases": [
      "Life is a Highway song"
     ]
    },
    {
     "label": "Take It Easy",
     "count": 16,
     "aliases": [
      "Take it Easy Eagles"
     ]
    },
    {
     "label": "Born to Run",
     "count": 15,
     "aliases": [
      "Born to Run Springsteen"
     ]
    },
    {
     "label": "A Horse with No Name",
     "count": 13,
     "aliases": [
      "Horse with No Name"
     ]
    },
    {
     "label": "On the Road Again",
     "count": 10,
     "aliases": [
      "On the Road Again Willie"
     ]
    },
    {
     "label": "Road Trippin",
     "count": 9,
     "aliases": [
      "Road Trippin Chili Peppers"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name something cooks taste to check the seasoning",
   "responses": [
    {
     "label": "Sauce",
     "count": 36,
     "aliases": [
      "pan sauce"
     ]
    },
    {
     "label": "Soup",
     "count": 22,
     "aliases": [
      "soup broth"
     ]
    },
    {
     "label": "Gravy",
     "count": 16,
     "aliases": [
      "gravy ladle"
     ]
    },
    {
     "label": "Mashed potatoes",
     "count": 11,
     "aliases": [
      "potato mash"
     ]
    },
    {
     "label": "Salad dressing",
     "count": 7,
     "aliases": [
      "dressing"
     ]
    },
    {
     "label": "Chili",
     "count": 5,
     "aliases": [
      "chili pot"
     ]
    },
    {
     "label": "Pasta sauce",
     "count": 3,
     "aliases": [
      "tomato sauce"
     ]
    }
   ]
  },
  {
   "prompt": "Name a duet pairing fans still talk about years later",
   "responses": [
    {
     "label": "Freddie Mercury and David Bowie",
     "count": 33,
     "aliases": [
      "Bowie and Freddie",
      "Under Pressure duo"
     ]
    },
    {
     "label": "Beyoncé and Jay-Z",
     "count": 25,
     "aliases": [
      "Beyonce and Jay Z",
      "Crazy in Love duo"
     ]
    },
    {
     "label": "Dolly Parton and Kenny Rogers",
     "count": 17,
     "aliases": [
      "Dolly and Kenny",
      "Islands in the Stream duo"
     ]
    },
    {
     "label": "Lady Gaga and Bradley Cooper",
     "count": 11,
     "aliases": [
      "Gaga and Cooper",
      "Shallow duo"
     ]
    },
    {
     "label": "Elton John and Kiki Dee",
     "count": 7,
     "aliases": [
      "Elton and Kiki",
      "Dont Go Breaking duo"
     ]
    },
    {
     "label": "Sonny and Cher",
     "count": 4,
     "aliases": [
      "Sonny & Cher",
      "I Got You Babe duo"
     ]
    },
    {
     "label": "Johnny Cash and June Carter",
     "count": 3,
     "aliases": [
      "Johnny and June",
      "Cash duo"
     ]
    }
   ]
  },
  {
   "prompt": "Name something students glue onto a science fair poster board",
   "responses": [
    {
     "label": "Photos",
     "count": 31,
     "aliases": [
      "pictures",
      "printed photos"
     ]
    },
    {
     "label": "Charts and graphs",
     "count": 24,
     "aliases": [
      "graphs",
      "data charts"
     ]
    },
    {
     "label": "Title letters",
     "count": 18,
     "aliases": [
      "big title",
      "letter cutouts"
     ]
    },
    {
     "label": "Glitter",
     "count": 12,
     "aliases": [
      "sparkles",
      "glitter glue"
     ]
    },
    {
     "label": "Printed text",
     "count": 8,
     "aliases": [
      "typed paragraphs",
      "report text"
     ]
    },
    {
     "label": "Diagrams",
     "count": 4,
     "aliases": [
      "drawings",
      "labeled diagrams"
     ]
    },
    {
     "label": "Borders and trim",
     "count": 3,
     "aliases": [
      "border",
      "decorative trim"
     ]
    }
   ]
  },
  {
   "prompt": "Name a classic movie people finally watch because it is leaving a streaming service soon",
   "responses": [
    {
     "label": "the godfather",
     "count": 28,
     "aliases": [
      "godfather",
      "corleone movie"
     ]
    },
    {
     "label": "casablanca",
     "count": 19,
     "aliases": [
      "casablanca movie",
      "bogart classic"
     ]
    },
    {
     "label": "titanic",
     "count": 15,
     "aliases": [
      "titanic movie",
      "ship movie"
     ]
    },
    {
     "label": "the shawshank redemption",
     "count": 13,
     "aliases": [
      "shawshank",
      "prison escape movie"
     ]
    },
    {
     "label": "jurassic park",
     "count": 10,
     "aliases": [
      "dinosaur movie",
      "jurassic film"
     ]
    },
    {
     "label": "forrest gump",
     "count": 8,
     "aliases": [
      "gump",
      "tom hanks gump"
     ]
    },
    {
     "label": "the wizard of oz",
     "count": 7,
     "aliases": [
      "wizard of oz",
      "oz movie"
     ]
    }
   ]
  },
  {
   "prompt": "Name something city people miss about small-town life",
   "responses": [
    {
     "label": "knowing their neighbors",
     "count": 26,
     "aliases": [
      "community",
      "everyone knows each other"
     ]
    },
    {
     "label": "less traffic",
     "count": 18,
     "aliases": [
      "no traffic",
      "short drives"
     ]
    },
    {
     "label": "quiet nights",
     "count": 15,
     "aliases": [
      "peace and quiet",
      "less noise"
     ]
    },
    {
     "label": "lower cost of living",
     "count": 13,
     "aliases": [
      "cheaper rent",
      "affordable housing"
     ]
    },
    {
     "label": "open space and nature",
     "count": 11,
     "aliases": [
      "fields and trees",
      "room to breathe"
     ]
    },
    {
     "label": "local events",
     "count": 9,
     "aliases": [
      "town festivals",
      "friday night games"
     ]
    },
    {
     "label": "slower pace",
     "count": 8,
     "aliases": [
      "less rushing",
      "relaxed pace"
     ]
    }
   ]
  },
  {
   "prompt": "Name a part of a group project nobody volunteers for",
   "responses": [
    {
     "label": "presenting",
     "count": 23,
     "aliases": [
      "giving the presentation"
     ]
    },
    {
     "label": "making the slides",
     "count": 19,
     "aliases": [
      "slides",
      "powerpoint"
     ]
    },
    {
     "label": "citations",
     "count": 18,
     "aliases": [
      "bibliography",
      "works cited"
     ]
    },
    {
     "label": "scheduling meetings",
     "count": 15,
     "aliases": [
      "scheduling"
     ]
    },
    {
     "label": "editing the final draft",
     "count": 11,
     "aliases": [
      "editing",
      "proofreading"
     ]
    },
    {
     "label": "researching sources",
     "count": 8,
     "aliases": [
      "research"
     ]
    },
    {
     "label": "printing it out",
     "count": 6,
     "aliases": [
      "printing"
     ]
    }
   ]
  },
  {
   "prompt": "Name a topping that makes food-truck fries worth the extra money",
   "responses": [
    {
     "label": "cheese sauce",
     "count": 19,
     "aliases": [
      "cheese",
      "queso"
     ]
    },
    {
     "label": "bacon bits",
     "count": 18,
     "aliases": [
      "bacon"
     ]
    },
    {
     "label": "chili",
     "count": 16,
     "aliases": [
      "chili sauce"
     ]
    },
    {
     "label": "garlic aioli",
     "count": 15,
     "aliases": [
      "aioli"
     ]
    },
    {
     "label": "pulled pork",
     "count": 13,
     "aliases": [
      "pork"
     ]
    },
    {
     "label": "jalapenos",
     "count": 10,
     "aliases": [
      "jalapeno"
     ]
    },
    {
     "label": "truffle oil",
     "count": 9,
     "aliases": [
      "truffle"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name something you realize you forgot once you're already at the airport",
   "responses": [
    {
     "label": "phone charger",
     "count": 35,
     "aliases": [
      "charger"
     ]
    },
    {
     "label": "headphones",
     "count": 24,
     "aliases": [
      "earbuds"
     ]
    },
    {
     "label": "toothbrush",
     "count": 15,
     "aliases": [
      "toothpaste"
     ]
    },
    {
     "label": "medication",
     "count": 10,
     "aliases": [
      "medicine",
      "pills"
     ]
    },
    {
     "label": "travel pillow",
     "count": 7,
     "aliases": [
      "neck pillow"
     ]
    },
    {
     "label": "a book",
     "count": 4,
     "aliases": [
      "book"
     ]
    },
    {
     "label": "sunglasses",
     "count": 3,
     "aliases": [
      "shades"
     ]
    },
    {
     "label": "jacket",
     "count": 2,
     "aliases": [
      "coat"
     ]
    }
   ]
  },
  {
   "prompt": "Name a celebrity you'd hope is seated next to you on a long flight",
   "responses": [
    {
     "label": "Tom Hanks",
     "count": 32,
     "aliases": [
      "Tom",
      "Hanks"
     ]
    },
    {
     "label": "Taylor Swift",
     "count": 23,
     "aliases": [
      "Taylor",
      "Swift"
     ]
    },
    {
     "label": "Dwayne Johnson",
     "count": 16,
     "aliases": [
      "The Rock",
      "Dwayne",
      "Johnson"
     ]
    },
    {
     "label": "Dolly Parton",
     "count": 12,
     "aliases": [
      "Dolly",
      "Parton"
     ]
    },
    {
     "label": "Ryan Reynolds",
     "count": 7,
     "aliases": [
      "Ryan",
      "Reynolds"
     ]
    },
    {
     "label": "Keanu Reeves",
     "count": 6,
     "aliases": [
      "Keanu",
      "Reeves"
     ]
    },
    {
     "label": "Beyonce Knowles",
     "count": 4,
     "aliases": [
      "Beyonce",
      "Knowles"
     ]
    }
   ]
  },
  {
   "prompt": "Name a New Year's resolution people abandon by February",
   "responses": [
    {
     "label": "Exercise more",
     "count": 31,
     "aliases": [
      "go to gym",
      "work out"
     ]
    },
    {
     "label": "Eat healthier",
     "count": 22,
     "aliases": [
      "diet",
      "lose weight"
     ]
    },
    {
     "label": "Save money",
     "count": 16,
     "aliases": [
      "budget better",
      "spend less"
     ]
    },
    {
     "label": "Quit smoking",
     "count": 12,
     "aliases": [
      "stop smoking",
      "quit vaping"
     ]
    },
    {
     "label": "Drink less alcohol",
     "count": 8,
     "aliases": [
      "cut back drinking",
      "dry January forever"
     ]
    },
    {
     "label": "Wake up earlier",
     "count": 5,
     "aliases": [
      "get up early",
      "morning routine"
     ]
    },
    {
     "label": "Read more books",
     "count": 4,
     "aliases": [
      "read daily",
      "finish books"
     ]
    },
    {
     "label": "Learn a new language",
     "count": 2,
     "aliases": [
      "study Spanish",
      "language app streak"
     ]
    }
   ]
  },
  {
   "prompt": "Name a song people use as a workout anthem",
   "responses": [
    {
     "label": "eye of the tiger",
     "count": 28,
     "aliases": [
      "rocky song",
      "survivor tiger song"
     ]
    },
    {
     "label": "lose yourself",
     "count": 20,
     "aliases": [
      "eminem song",
      "one shot song"
     ]
    },
    {
     "label": "stronger",
     "count": 16,
     "aliases": [
      "kanye stronger",
      "daft punk stronger"
     ]
    },
    {
     "label": "till i collapse",
     "count": 12,
     "aliases": [
      "eminem collapse",
      "collapse song"
     ]
    },
    {
     "label": "survivor",
     "count": 10,
     "aliases": [
      "destiny's child survivor",
      "i'm a survivor"
     ]
    },
    {
     "label": "can't hold us",
     "count": 8,
     "aliases": [
      "macklemore song",
      "hold us song"
     ]
    },
    {
     "label": "remember the name",
     "count": 6,
     "aliases": [
      "fort minor song",
      "ten percent luck"
     ]
    }
   ]
  },
  {
   "prompt": "Name a milestone birthday people make a big deal about",
   "responses": [
    {
     "label": "21st",
     "count": 26,
     "aliases": [
      "twenty-first",
      "21st birthday"
     ]
    },
    {
     "label": "30th",
     "count": 19,
     "aliases": [
      "thirtieth",
      "dirty thirty"
     ]
    },
    {
     "label": "40th",
     "count": 16,
     "aliases": [
      "fortieth",
      "over the hill 40"
     ]
    },
    {
     "label": "50th",
     "count": 13,
     "aliases": [
      "fiftieth",
      "half century"
     ]
    },
    {
     "label": "16th",
     "count": 11,
     "aliases": [
      "sixteenth",
      "sweet sixteen"
     ]
    },
    {
     "label": "18th",
     "count": 8,
     "aliases": [
      "eighteenth",
      "legal adult"
     ]
    },
    {
     "label": "100th",
     "count": 7,
     "aliases": [
      "one hundredth",
      "century birthday"
     ]
    }
   ]
  },
  {
   "prompt": "Name an athlete you'd pick first for a charity softball game",
   "responses": [
    {
     "label": "Shohei Ohtani",
     "count": 23,
     "aliases": [
      "Shohei",
      "Ohtani"
     ]
    },
    {
     "label": "Patrick Mahomes",
     "count": 19,
     "aliases": [
      "Patrick",
      "Mahomes"
     ]
    },
    {
     "label": "Serena Williams",
     "count": 18,
     "aliases": [
      "Serena",
      "Williams"
     ]
    },
    {
     "label": "LeBron James",
     "count": 15,
     "aliases": [
      "LeBron",
      "James"
     ]
    },
    {
     "label": "Simone Biles",
     "count": 11,
     "aliases": [
      "Simone",
      "Biles"
     ]
    },
    {
     "label": "Aaron Judge",
     "count": 8,
     "aliases": [
      "Aaron",
      "Judge"
     ]
    },
    {
     "label": "Caitlin Clark",
     "count": 6,
     "aliases": [
      "Caitlin",
      "Clark"
     ]
    }
   ]
  },
  {
   "prompt": "Name a room you clean first when guests are coming in an hour",
   "responses": [
    {
     "label": "bathroom",
     "count": 19,
     "aliases": [
      "guest bathroom"
     ]
    },
    {
     "label": "kitchen",
     "count": 18,
     "aliases": []
    },
    {
     "label": "living room",
     "count": 16,
     "aliases": [
      "living area"
     ]
    },
    {
     "label": "entryway",
     "count": 15,
     "aliases": [
      "front hall",
      "foyer"
     ]
    },
    {
     "label": "bedroom",
     "count": 13,
     "aliases": [
      "guest bedroom"
     ]
    },
    {
     "label": "dining room",
     "count": 10,
     "aliases": []
    },
    {
     "label": "porch",
     "count": 9,
     "aliases": [
      "front porch"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name a stadium snack you'd buy even at an inflated price",
   "responses": [
    {
     "label": "hot dog",
     "count": 35,
     "aliases": [
      "hot dogs"
     ]
    },
    {
     "label": "nachos",
     "count": 24,
     "aliases": [
      "nacho"
     ]
    },
    {
     "label": "popcorn",
     "count": 15,
     "aliases": []
    },
    {
     "label": "pretzel",
     "count": 10,
     "aliases": [
      "soft pretzel"
     ]
    },
    {
     "label": "peanuts",
     "count": 7,
     "aliases": [
      "peanut"
     ]
    },
    {
     "label": "chicken tenders",
     "count": 4,
     "aliases": [
      "chicken strips"
     ]
    },
    {
     "label": "ice cream",
     "count": 3,
     "aliases": [
      "ice cream cup"
     ]
    },
    {
     "label": "funnel cake",
     "count": 2,
     "aliases": [
      "fried dough"
     ]
    }
   ]
  },
  {
   "prompt": "Name a movie sidekick you'd want along on a road trip",
   "responses": [
    {
     "label": "Donkey",
     "count": 32,
     "aliases": [
      "Donkey from Shrek"
     ]
    },
    {
     "label": "Olaf",
     "count": 23,
     "aliases": [
      "Olaf the snowman"
     ]
    },
    {
     "label": "Chewbacca",
     "count": 16,
     "aliases": [
      "Chewie"
     ]
    },
    {
     "label": "Samwise Gamgee",
     "count": 12,
     "aliases": [
      "Sam Gamgee",
      "Samwise"
     ]
    },
    {
     "label": "Mushu",
     "count": 7,
     "aliases": []
    },
    {
     "label": "Dory",
     "count": 6,
     "aliases": []
    },
    {
     "label": "Groot",
     "count": 4,
     "aliases": [
      "Baby Groot"
     ]
    }
   ]
  },
  {
   "prompt": "Name a toiletry people decant into a tiny bottle before a carry-on-only trip",
   "responses": [
    {
     "label": "shampoo",
     "count": 31,
     "aliases": [
      "travel shampoo",
      "shampoo bottle"
     ]
    },
    {
     "label": "sunscreen",
     "count": 23,
     "aliases": [
      "sunblock",
      "travel sunscreen"
     ]
    },
    {
     "label": "lotion",
     "count": 17,
     "aliases": [
      "body lotion",
      "moisturizer"
     ]
    },
    {
     "label": "conditioner",
     "count": 12,
     "aliases": [
      "hair conditioner",
      "travel conditioner"
     ]
    },
    {
     "label": "face wash",
     "count": 8,
     "aliases": [
      "facial cleanser",
      "cleanser"
     ]
    },
    {
     "label": "toothpaste",
     "count": 5,
     "aliases": [
      "travel toothpaste",
      "tooth paste"
     ]
    },
    {
     "label": "perfume",
     "count": 4,
     "aliases": [
      "cologne",
      "fragrance"
     ]
    }
   ]
  },
  {
   "prompt": "Name a famous athlete known for a comeback story",
   "responses": [
    {
     "label": "tiger woods",
     "count": 28,
     "aliases": [
      "tiger",
      "woods comeback"
     ]
    },
    {
     "label": "michael jordan",
     "count": 18,
     "aliases": [
      "jordan comeback",
      "mj return"
     ]
    },
    {
     "label": "serena williams",
     "count": 16,
     "aliases": [
      "serena comeback",
      "williams return"
     ]
    },
    {
     "label": "tom brady",
     "count": 14,
     "aliases": [
      "brady comeback",
      "tb12 return"
     ]
    },
    {
     "label": "simone biles",
     "count": 11,
     "aliases": [
      "biles comeback",
      "gymnastics return"
     ]
    },
    {
     "label": "alex smith",
     "count": 8,
     "aliases": [
      "smith comeback",
      "leg injury return"
     ]
    },
    {
     "label": "monica seles",
     "count": 5,
     "aliases": [
      "seles comeback",
      "tennis return"
     ]
    }
   ]
  },
  {
   "prompt": "Name a reason someone switches from coffee to tea",
   "responses": [
    {
     "label": "too much caffeine",
     "count": 26,
     "aliases": [
      "jitters",
      "caffeine anxiety"
     ]
    },
    {
     "label": "stomach issues",
     "count": 17,
     "aliases": [
      "acid reflux",
      "upset stomach"
     ]
    },
    {
     "label": "trouble sleeping",
     "count": 16,
     "aliases": [
      "sleep problems",
      "keeps them awake"
     ]
    },
    {
     "label": "taste preference",
     "count": 14,
     "aliases": [
      "likes tea better",
      "coffee tastes bitter"
     ]
    },
    {
     "label": "health reasons",
     "count": 12,
     "aliases": [
      "doctor's advice",
      "lower blood pressure"
     ]
    },
    {
     "label": "cost",
     "count": 9,
     "aliases": [
      "cheaper than coffee shop",
      "save money"
     ]
    },
    {
     "label": "teeth staining",
     "count": 6,
     "aliases": [
      "stained teeth",
      "dentist warned them"
     ]
    }
   ]
  },
  {
   "prompt": "Name a place relatives hide gifts from kids before the holidays",
   "responses": [
    {
     "label": "closet",
     "count": 23,
     "aliases": [
      "hall closet"
     ]
    },
    {
     "label": "under the bed",
     "count": 19,
     "aliases": [
      "under bed"
     ]
    },
    {
     "label": "car trunk",
     "count": 18,
     "aliases": [
      "trunk"
     ]
    },
    {
     "label": "garage",
     "count": 15,
     "aliases": []
    },
    {
     "label": "attic",
     "count": 11,
     "aliases": []
    },
    {
     "label": "neighbor's house",
     "count": 8,
     "aliases": [
      "next door"
     ]
    },
    {
     "label": "top shelf",
     "count": 6,
     "aliases": [
      "high shelf"
     ]
    }
   ]
  },
  {
   "prompt": "Name an athlete you'd invite to a family Thanksgiving touch-football game",
   "responses": [
    {
     "label": "Patrick Mahomes",
     "count": 19,
     "aliases": [
      "Patrick",
      "Mahomes"
     ]
    },
    {
     "label": "Josh Allen",
     "count": 18,
     "aliases": [
      "Josh",
      "Allen"
     ]
    },
    {
     "label": "Travis Kelce",
     "count": 16,
     "aliases": [
      "Travis",
      "Kelce"
     ]
    },
    {
     "label": "Lamar Jackson",
     "count": 15,
     "aliases": [
      "Lamar",
      "Jackson"
     ]
    },
    {
     "label": "Aaron Rodgers",
     "count": 13,
     "aliases": [
      "Aaron",
      "Rodgers"
     ]
    },
    {
     "label": "Tom Brady",
     "count": 10,
     "aliases": [
      "Tom",
      "Brady"
     ]
    },
    {
     "label": "Peyton Manning",
     "count": 9,
     "aliases": [
      "Peyton",
      "Manning"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name a holiday side dish that always has leftovers",
   "responses": [
    {
     "label": "cranberry sauce",
     "count": 35,
     "aliases": [
      "cranberries"
     ]
    },
    {
     "label": "green bean casserole",
     "count": 24,
     "aliases": []
    },
    {
     "label": "sweet potato casserole",
     "count": 15,
     "aliases": [
      "sweet potatoes"
     ]
    },
    {
     "label": "brussels sprouts",
     "count": 10,
     "aliases": [
      "brussel sprouts"
     ]
    },
    {
     "label": "dinner rolls",
     "count": 7,
     "aliases": [
      "rolls"
     ]
    },
    {
     "label": "gelatin salad",
     "count": 4,
     "aliases": [
      "jello salad"
     ]
    },
    {
     "label": "fruitcake",
     "count": 3,
     "aliases": [
      "fruit cake"
     ]
    },
    {
     "label": "mac and cheese",
     "count": 2,
     "aliases": [
      "macaroni and cheese"
     ]
    }
   ]
  },
  {
   "prompt": "Name something that rolls around under a car seat",
   "responses": [
    {
     "label": "water bottle",
     "count": 32,
     "aliases": [
      "empty bottle"
     ]
    },
    {
     "label": "french fries",
     "count": 22,
     "aliases": [
      "fries"
     ]
    },
    {
     "label": "coins",
     "count": 17,
     "aliases": [
      "loose change"
     ]
    },
    {
     "label": "pen",
     "count": 12,
     "aliases": [
      "pens"
     ]
    },
    {
     "label": "receipt",
     "count": 8,
     "aliases": [
      "receipts"
     ]
    },
    {
     "label": "toy",
     "count": 5,
     "aliases": [
      "kids toy"
     ]
    },
    {
     "label": "lip balm",
     "count": 4,
     "aliases": [
      "chapstick"
     ]
    }
   ]
  },
  {
   "prompt": "Name something in a house that always seems to need fixing",
   "responses": [
    {
     "label": "Leaky faucet",
     "count": 31,
     "aliases": [
      "dripping tap",
      "faucet leak"
     ]
    },
    {
     "label": "Running toilet",
     "count": 24,
     "aliases": [
      "toilet that wont stop",
      "flapper problem"
     ]
    },
    {
     "label": "Squeaky door",
     "count": 18,
     "aliases": [
      "creaky hinge",
      "door squeak"
     ]
    },
    {
     "label": "Cracked caulk or grout",
     "count": 12,
     "aliases": [
      "grout",
      "bathtub caulk"
     ]
    },
    {
     "label": "Burned-out light bulbs",
     "count": 8,
     "aliases": [
      "dead bulbs",
      "light bulb out"
     ]
    },
    {
     "label": "Clogged drain",
     "count": 4,
     "aliases": [
      "slow drain",
      "sink clog"
     ]
    },
    {
     "label": "Loose doorknob",
     "count": 3,
     "aliases": [
      "wobbly knob",
      "door handle"
     ]
    }
   ]
  },
  {
   "prompt": "Name a talk show host known for giving away prizes",
   "responses": [
    {
     "label": "oprah winfrey",
     "count": 28,
     "aliases": [
      "oprah",
      "you get a car"
     ]
    },
    {
     "label": "ellen degeneres",
     "count": 19,
     "aliases": [
      "ellen",
      "ellen giveaways"
     ]
    },
    {
     "label": "drew carey",
     "count": 15,
     "aliases": [
      "price is right host",
      "come on down"
     ]
    },
    {
     "label": "steve harvey",
     "count": 13,
     "aliases": [
      "steve harvey show",
      "family feud host"
     ]
    },
    {
     "label": "kelly clarkson",
     "count": 10,
     "aliases": [
      "kelly show host",
      "clarkson"
     ]
    },
    {
     "label": "wayne brady",
     "count": 8,
     "aliases": [
      "lets make a deal host",
      "brady"
     ]
    },
    {
     "label": "monty hall",
     "count": 7,
     "aliases": [
      "lets make a deal original",
      "monty"
     ]
    }
   ]
  },
  {
   "prompt": "Name a sound you hear more in the country than in the city",
   "responses": [
    {
     "label": "crickets",
     "count": 26,
     "aliases": [
      "night crickets",
      "chirping crickets"
     ]
    },
    {
     "label": "roosters",
     "count": 18,
     "aliases": [
      "rooster crowing",
      "morning rooster"
     ]
    },
    {
     "label": "cows",
     "count": 15,
     "aliases": [
      "mooing",
      "cattle"
     ]
    },
    {
     "label": "frogs",
     "count": 13,
     "aliases": [
      "croaking frogs",
      "pond frogs"
     ]
    },
    {
     "label": "birdsong",
     "count": 11,
     "aliases": [
      "birds chirping",
      "morning birds"
     ]
    },
    {
     "label": "coyotes",
     "count": 9,
     "aliases": [
      "coyote howls",
      "howling"
     ]
    },
    {
     "label": "train whistles",
     "count": 8,
     "aliases": [
      "distant train",
      "freight train"
     ]
    }
   ]
  },
  {
   "prompt": "Name a baseball team people associate with a summer road trip",
   "responses": [
    {
     "label": "chicago cubs",
     "count": 23,
     "aliases": [
      "cubs"
     ]
    },
    {
     "label": "new york yankees",
     "count": 19,
     "aliases": [
      "yankees"
     ]
    },
    {
     "label": "boston red sox",
     "count": 16,
     "aliases": [
      "red sox"
     ]
    },
    {
     "label": "los angeles dodgers",
     "count": 14,
     "aliases": [
      "dodgers"
     ]
    },
    {
     "label": "st louis cardinals",
     "count": 11,
     "aliases": [
      "cardinals"
     ]
    },
    {
     "label": "atlanta braves",
     "count": 10,
     "aliases": [
      "braves"
     ]
    },
    {
     "label": "san francisco giants",
     "count": 7,
     "aliases": [
      "giants"
     ]
    }
   ]
  },
  {
   "prompt": "Name a menu word that makes a dish sound fancier",
   "responses": [
    {
     "label": "artisan",
     "count": 19,
     "aliases": [
      "artisanal"
     ]
    },
    {
     "label": "house-made",
     "count": 17,
     "aliases": [
      "house made"
     ]
    },
    {
     "label": "seared",
     "count": 16,
     "aliases": [
      "pan-seared"
     ]
    },
    {
     "label": "infused",
     "count": 14,
     "aliases": [
      "infusion"
     ]
    },
    {
     "label": "truffle",
     "count": 13,
     "aliases": [
      "truffle oil"
     ]
    },
    {
     "label": "locally sourced",
     "count": 11,
     "aliases": [
      "farm to table"
     ]
    },
    {
     "label": "deconstructed",
     "count": 10,
     "aliases": [
      "deconstructed dish"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name something that melts in your car during a July grocery run",
   "responses": [
    {
     "label": "ice cream",
     "count": 35,
     "aliases": [
      "icecream"
     ]
    },
    {
     "label": "chocolate",
     "count": 23,
     "aliases": [
      "chocolate bar"
     ]
    },
    {
     "label": "butter",
     "count": 16,
     "aliases": [
      "stick of butter"
     ]
    },
    {
     "label": "popsicles",
     "count": 11,
     "aliases": [
      "popsicle",
      "ice pops"
     ]
    },
    {
     "label": "cheese",
     "count": 7,
     "aliases": [
      "cheese slices"
     ]
    },
    {
     "label": "lip balm",
     "count": 5,
     "aliases": [
      "chapstick"
     ]
    },
    {
     "label": "candles",
     "count": 3,
     "aliases": [
      "candle"
     ]
    }
   ]
  },
  {
   "prompt": "Name a side dish that steals the show from the main course",
   "responses": [
    {
     "label": "fries",
     "count": 32,
     "aliases": [
      "french fries"
     ]
    },
    {
     "label": "mac and cheese",
     "count": 20,
     "aliases": [
      "mac n cheese"
     ]
    },
    {
     "label": "garlic bread",
     "count": 15,
     "aliases": [
      "garlic toast"
     ]
    },
    {
     "label": "mashed potatoes",
     "count": 11,
     "aliases": [
      "mashed potato"
     ]
    },
    {
     "label": "onion rings",
     "count": 8,
     "aliases": [
      "onion ring"
     ]
    },
    {
     "label": "brussels sprouts",
     "count": 6,
     "aliases": [
      "brussel sprouts"
     ]
    },
    {
     "label": "coleslaw",
     "count": 5,
     "aliases": [
      "slaw"
     ]
    },
    {
     "label": "creamed spinach",
     "count": 3,
     "aliases": [
      "spinach side"
     ]
    }
   ]
  },
  {
   "prompt": "Name a spot in a house where a small leak hides longest before anyone notices",
   "responses": [
    {
     "label": "under the kitchen sink",
     "count": 31,
     "aliases": [
      "kitchen sink cabinet",
      "below kitchen sink"
     ]
    },
    {
     "label": "behind the toilet",
     "count": 23,
     "aliases": [
      "toilet supply line",
      "behind toilet tank"
     ]
    },
    {
     "label": "water heater closet",
     "count": 17,
     "aliases": [
      "around the water heater",
      "water heater area"
     ]
    },
    {
     "label": "attic roof",
     "count": 12,
     "aliases": [
      "roof leak in attic",
      "attic ceiling"
     ]
    },
    {
     "label": "under the dishwasher",
     "count": 8,
     "aliases": [
      "dishwasher leak",
      "below dishwasher"
     ]
    },
    {
     "label": "basement wall",
     "count": 5,
     "aliases": [
      "foundation wall",
      "basement foundation"
     ]
    },
    {
     "label": "behind the washing machine",
     "count": 4,
     "aliases": [
      "washer hoses",
      "behind washer"
     ]
    }
   ]
  },
  {
   "prompt": "Name an athlete people compare every newcomer to",
   "responses": [
    {
     "label": "michael jordan",
     "count": 28,
     "aliases": [
      "jordan",
      "mj comparison"
     ]
    },
    {
     "label": "tom brady",
     "count": 20,
     "aliases": [
      "brady",
      "next brady"
     ]
    },
    {
     "label": "serena williams",
     "count": 16,
     "aliases": [
      "serena",
      "next serena"
     ]
    },
    {
     "label": "tiger woods",
     "count": 12,
     "aliases": [
      "tiger",
      "next tiger"
     ]
    },
    {
     "label": "wayne gretzky",
     "count": 10,
     "aliases": [
      "gretzky",
      "next gretzky"
     ]
    },
    {
     "label": "babe ruth",
     "count": 8,
     "aliases": [
      "ruth",
      "next babe ruth"
     ]
    },
    {
     "label": "usain bolt",
     "count": 6,
     "aliases": [
      "bolt",
      "fastest man"
     ]
    }
   ]
  },
  {
   "prompt": "Name something people bring to a pool party",
   "responses": [
    {
     "label": "pool float",
     "count": 26,
     "aliases": [
      "inflatable float",
      "floatie"
     ]
    },
    {
     "label": "sunscreen",
     "count": 19,
     "aliases": [
      "sunblock",
      "spf lotion"
     ]
    },
    {
     "label": "cooler of drinks",
     "count": 16,
     "aliases": [
      "drinks cooler",
      "beverages"
     ]
    },
    {
     "label": "snacks",
     "count": 13,
     "aliases": [
      "chips and dip",
      "party snacks"
     ]
    },
    {
     "label": "towel",
     "count": 11,
     "aliases": [
      "beach towel",
      "pool towel"
     ]
    },
    {
     "label": "speaker",
     "count": 8,
     "aliases": [
      "bluetooth speaker",
      "music speaker"
     ]
    },
    {
     "label": "pool toys",
     "count": 7,
     "aliases": [
      "water guns",
      "beach ball"
     ]
    }
   ]
  },
  {
   "prompt": "Name a university known for its student section at basketball games",
   "responses": [
    {
     "label": "duke",
     "count": 23,
     "aliases": [
      "duke blue devils",
      "cameron crazies"
     ]
    },
    {
     "label": "kentucky",
     "count": 20,
     "aliases": [
      "kentucky wildcats"
     ]
    },
    {
     "label": "north carolina",
     "count": 15,
     "aliases": [
      "unc",
      "tar heels"
     ]
    },
    {
     "label": "kansas",
     "count": 14,
     "aliases": [
      "kansas jayhawks"
     ]
    },
    {
     "label": "michigan state",
     "count": 11,
     "aliases": [
      "michigan state spartans"
     ]
    },
    {
     "label": "gonzaga",
     "count": 10,
     "aliases": [
      "gonzaga bulldogs"
     ]
    },
    {
     "label": "arizona",
     "count": 7,
     "aliases": [
      "arizona wildcats"
     ]
    }
   ]
  },
  {
   "prompt": "Name something that is sore the day after trying a new sport",
   "responses": [
    {
     "label": "legs",
     "count": 19,
     "aliases": [
      "quads"
     ]
    },
    {
     "label": "shoulders",
     "count": 18,
     "aliases": [
      "shoulder"
     ]
    },
    {
     "label": "back",
     "count": 15,
     "aliases": [
      "lower back"
     ]
    },
    {
     "label": "arms",
     "count": 14,
     "aliases": [
      "biceps"
     ]
    },
    {
     "label": "glutes",
     "count": 13,
     "aliases": [
      "butt muscles"
     ]
    },
    {
     "label": "neck",
     "count": 11,
     "aliases": [
      "sore neck"
     ]
    },
    {
     "label": "hands",
     "count": 10,
     "aliases": [
      "grip"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name a reason someone archives an old social media post",
   "responses": [
    {
     "label": "ex in photo",
     "count": 35,
     "aliases": [
      "photo with ex"
     ]
    },
    {
     "label": "embarrassing haircut",
     "count": 23,
     "aliases": [
      "bad haircut"
     ]
    },
    {
     "label": "cringe caption",
     "count": 17,
     "aliases": [
      "embarrassing caption"
     ]
    },
    {
     "label": "old job",
     "count": 10,
     "aliases": [
      "former job"
     ]
    },
    {
     "label": "changed appearance",
     "count": 7,
     "aliases": [
      "look different now"
     ]
    },
    {
     "label": "privacy",
     "count": 5,
     "aliases": [
      "too personal"
     ]
    },
    {
     "label": "outdated opinion",
     "count": 3,
     "aliases": [
      "old take"
     ]
    }
   ]
  },
  {
   "prompt": "Name a celebrity whose posts fans screenshot immediately",
   "responses": [
    {
     "label": "taylor swift",
     "count": 32,
     "aliases": [
      "taylor",
      "swift"
     ]
    },
    {
     "label": "beyoncé",
     "count": 22,
     "aliases": [
      "beyonce"
     ]
    },
    {
     "label": "kim kardashian",
     "count": 17,
     "aliases": [
      "kim",
      "kardashian"
     ]
    },
    {
     "label": "rihanna",
     "count": 13,
     "aliases": [
      "riri"
     ]
    },
    {
     "label": "selena gomez",
     "count": 7,
     "aliases": [
      "selena",
      "gomez"
     ]
    },
    {
     "label": "dwayne johnson",
     "count": 5,
     "aliases": [
      "dwayne",
      "johnson",
      "the rock"
     ]
    },
    {
     "label": "billie eilish",
     "count": 4,
     "aliases": [
      "billie",
      "eilish"
     ]
    }
   ]
  },
  {
   "prompt": "Name a Fourth of July food people eat standing up outside",
   "responses": [
    {
     "label": "Hot dog",
     "count": 31,
     "aliases": [
      "hot dogs",
      "frankfurter"
     ]
    },
    {
     "label": "Hamburger",
     "count": 25,
     "aliases": [
      "burger",
      "cheeseburger"
     ]
    },
    {
     "label": "Corn on the cob",
     "count": 19,
     "aliases": [
      "corn",
      "corn cob"
     ]
    },
    {
     "label": "Watermelon",
     "count": 12,
     "aliases": [
      "watermelon slice",
      "melon"
     ]
    },
    {
     "label": "Popsicle",
     "count": 8,
     "aliases": [
      "ice pop",
      "bomb pop"
     ]
    },
    {
     "label": "Ribs",
     "count": 5,
     "aliases": [
      "barbecue ribs",
      "BBQ ribs"
     ]
    }
   ]
  },
  {
   "prompt": "Name something people check before starting a new streaming series",
   "responses": [
    {
     "label": "number of seasons",
     "count": 28,
     "aliases": [
      "how many seasons",
      "season count"
     ]
    },
    {
     "label": "episode length",
     "count": 18,
     "aliases": [
      "how long episodes are",
      "runtime"
     ]
    },
    {
     "label": "ratings and reviews",
     "count": 16,
     "aliases": [
      "rotten tomatoes score",
      "imdb rating"
     ]
    },
    {
     "label": "cast",
     "count": 14,
     "aliases": [
      "who stars in it",
      "actors"
     ]
    },
    {
     "label": "genre",
     "count": 11,
     "aliases": [
      "type of show",
      "comedy or drama"
     ]
    },
    {
     "label": "whether it was cancelled",
     "count": 8,
     "aliases": [
      "cancelled ending",
      "cliffhanger ending"
     ]
    },
    {
     "label": "language and subtitles",
     "count": 5,
     "aliases": [
      "subtitled show",
      "dubbed or subbed"
     ]
    }
   ]
  },
  {
   "prompt": "Name something people do the week before a big birthday party",
   "responses": [
    {
     "label": "order the cake",
     "count": 26,
     "aliases": [
      "cake order",
      "bakery order"
     ]
    },
    {
     "label": "send invitations",
     "count": 17,
     "aliases": [
      "invites",
      "rsvp texts"
     ]
    },
    {
     "label": "buy decorations",
     "count": 16,
     "aliases": [
      "balloons and banners",
      "party decor"
     ]
    },
    {
     "label": "clean the house",
     "count": 14,
     "aliases": [
      "deep clean",
      "tidy up"
     ]
    },
    {
     "label": "plan the menu",
     "count": 12,
     "aliases": [
      "food planning",
      "grocery list"
     ]
    },
    {
     "label": "book the venue",
     "count": 9,
     "aliases": [
      "reserve a space",
      "rent a hall"
     ]
    },
    {
     "label": "buy an outfit",
     "count": 6,
     "aliases": [
      "party outfit",
      "new clothes"
     ]
    }
   ]
  },
  {
   "prompt": "Name a TV show that got a movie connected to it after its finale",
   "responses": [
    {
     "label": "downton abbey",
     "count": 23,
     "aliases": [
      "downton abbey movie"
     ]
    },
    {
     "label": "sex and the city",
     "count": 19,
     "aliases": [
      "sex and the city movie"
     ]
    },
    {
     "label": "psych",
     "count": 16,
     "aliases": [
      "psych movie"
     ]
    },
    {
     "label": "deadwood",
     "count": 14,
     "aliases": [
      "deadwood movie"
     ]
    },
    {
     "label": "firefly",
     "count": 11,
     "aliases": [
      "serenity"
     ]
    },
    {
     "label": "veronica mars",
     "count": 10,
     "aliases": [
      "veronica mars movie"
     ]
    },
    {
     "label": "the sopranos",
     "count": 7,
     "aliases": [
      "sopranos movie"
     ]
    }
   ]
  },
  {
   "prompt": "Name a reason concert phone videos are unwatchable later",
   "responses": [
    {
     "label": "shaky camera",
     "count": 19,
     "aliases": [
      "shaking"
     ]
    },
    {
     "label": "muffled audio",
     "count": 17,
     "aliases": [
      "bad sound"
     ]
    },
    {
     "label": "blocked view",
     "count": 16,
     "aliases": [
      "heads in way"
     ]
    },
    {
     "label": "zoomed too far",
     "count": 14,
     "aliases": [
      "too zoomed in"
     ]
    },
    {
     "label": "bright lights",
     "count": 13,
     "aliases": [
      "blown out lights"
     ]
    },
    {
     "label": "singing along",
     "count": 11,
     "aliases": [
      "own singing"
     ]
    },
    {
     "label": "vertical video",
     "count": 10,
     "aliases": [
      "portrait mode"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name a note people leave on the office fridge",
   "responses": [
    {
     "label": "don't eat my lunch",
     "count": 35,
     "aliases": [
      "do not eat"
     ]
    },
    {
     "label": "clean your dishes",
     "count": 23,
     "aliases": [
      "wash your dishes"
     ]
    },
    {
     "label": "label your food",
     "count": 16,
     "aliases": [
      "put your name on it"
     ]
    },
    {
     "label": "fridge cleaned friday",
     "count": 11,
     "aliases": [
      "cleanout friday"
     ]
    },
    {
     "label": "no fish",
     "count": 8,
     "aliases": [
      "no fish in microwave"
     ]
    },
    {
     "label": "take leftovers home",
     "count": 4,
     "aliases": [
      "remove old food"
     ]
    },
    {
     "label": "close the door",
     "count": 3,
     "aliases": [
      "shut fridge door"
     ]
    }
   ]
  },
  {
   "prompt": "Name an animated pet sidekick who steals every scene",
   "responses": [
    {
     "label": "dug",
     "count": 32,
     "aliases": [
      "dug from up"
     ]
    },
    {
     "label": "scooby-doo",
     "count": 22,
     "aliases": [
      "scooby doo",
      "scooby"
     ]
    },
    {
     "label": "snoopy",
     "count": 17,
     "aliases": [
      "snoopy dog"
     ]
    },
    {
     "label": "garfield",
     "count": 13,
     "aliases": [
      "garfield cat"
     ]
    },
    {
     "label": "pascal",
     "count": 7,
     "aliases": [
      "pascal from tangled"
     ]
    },
    {
     "label": "puss in boots",
     "count": 5,
     "aliases": [
      "puss"
     ]
    },
    {
     "label": "max",
     "count": 4,
     "aliases": [
      "max from secret life of pets"
     ]
    }
   ]
  },
  {
   "prompt": "Name a packing mistake people discover when they reach the hotel",
   "responses": [
    {
     "label": "Forgot toothbrush",
     "count": 31,
     "aliases": [
      "no toothbrush",
      "left toothbrush"
     ]
    },
    {
     "label": "No phone charger",
     "count": 24,
     "aliases": [
      "forgot charger",
      "left cable"
     ]
    },
    {
     "label": "Mismatched or single shoe",
     "count": 18,
     "aliases": [
      "one shoe",
      "wrong shoes"
     ]
    },
    {
     "label": "Forgot underwear",
     "count": 12,
     "aliases": [
      "no underwear",
      "left underpants"
     ]
    },
    {
     "label": "Wrong clothes for the weather",
     "count": 8,
     "aliases": [
      "packed shorts for cold",
      "no jacket"
     ]
    },
    {
     "label": "Left medication at home",
     "count": 4,
     "aliases": [
      "forgot medicine",
      "no pills"
     ]
    },
    {
     "label": "Forgot a swimsuit",
     "count": 3,
     "aliases": [
      "no bathing suit",
      "left swim trunks"
     ]
    }
   ]
  },
  {
   "prompt": "Name a hit song people request from a DJ at a party",
   "responses": [
    {
     "label": "mr. brightside",
     "count": 28,
     "aliases": [
      "killers brightside",
      "brightside request"
     ]
    },
    {
     "label": "yeah!",
     "count": 19,
     "aliases": [
      "usher yeah",
      "yeah song"
     ]
    },
    {
     "label": "dancing queen",
     "count": 15,
     "aliases": [
      "abba queen",
      "abba song"
     ]
    },
    {
     "label": "uptown funk",
     "count": 13,
     "aliases": [
      "bruno mars funk",
      "funk song"
     ]
    },
    {
     "label": "september",
     "count": 10,
     "aliases": [
      "earth wind and fire september",
      "ba de ya"
     ]
    },
    {
     "label": "shut up and dance",
     "count": 8,
     "aliases": [
      "walk the moon song",
      "dance with me song"
     ]
    },
    {
     "label": "i gotta feeling",
     "count": 7,
     "aliases": [
      "black eyed peas feeling",
      "good night song"
     ]
    }
   ]
  },
  {
   "prompt": "Name a coffee shop sound people find relaxing",
   "responses": [
    {
     "label": "soft background music",
     "count": 26,
     "aliases": [
      "cafe music",
      "jazz playlist"
     ]
    },
    {
     "label": "quiet chatter",
     "count": 18,
     "aliases": [
      "murmured conversations",
      "people talking softly"
     ]
    },
    {
     "label": "cups clinking",
     "count": 15,
     "aliases": [
      "ceramic cups",
      "spoons clinking"
     ]
    },
    {
     "label": "espresso machine steaming",
     "count": 13,
     "aliases": [
      "milk steaming",
      "steam wand"
     ]
    },
    {
     "label": "rain on the windows",
     "count": 11,
     "aliases": [
      "rain outside",
      "window rain"
     ]
    },
    {
     "label": "coffee grinder",
     "count": 9,
     "aliases": [
      "beans grinding",
      "grinder whir"
     ]
    },
    {
     "label": "keyboard typing",
     "count": 8,
     "aliases": [
      "laptop typing",
      "typing sounds"
     ]
    }
   ]
  },
  {
   "prompt": "Name a board game that can ruin a family game night",
   "responses": [
    {
     "label": "Monopoly",
     "count": 23,
     "aliases": [
      "Monopoly game",
      "property trading game",
      "Monopoly board game",
      "landlord game"
     ]
    },
    {
     "label": "Risk",
     "count": 21,
     "aliases": [
      "Risk game",
      "world domination board game",
      "Risk board game",
      "territory conquest game"
     ]
    },
    {
     "label": "Uno",
     "count": 19,
     "aliases": [
      "Uno card game",
      "Uno game",
      "color matching card game",
      "draw four game"
     ]
    },
    {
     "label": "Scrabble",
     "count": 15,
     "aliases": [
      "Scrabble game",
      "word tile game",
      "Scrabble board game",
      "crossword board game"
     ]
    },
    {
     "label": "Catan",
     "count": 12,
     "aliases": [
      "Settlers of Catan",
      "Catan game",
      "resource trading game",
      "Settlers game"
     ]
    },
    {
     "label": "Clue",
     "count": 10,
     "aliases": [
      "Cluedo",
      "Clue game",
      "murder mystery board game",
      "who did it game"
     ]
    }
   ]
  },
  {
   "prompt": "Name a reason a fish tank gets cloudy",
   "responses": [
    {
     "label": "overfeeding",
     "count": 19,
     "aliases": [
      "too much food"
     ]
    },
    {
     "label": "algae",
     "count": 17,
     "aliases": [
      "algae bloom"
     ]
    },
    {
     "label": "dirty filter",
     "count": 16,
     "aliases": [
      "clogged filter"
     ]
    },
    {
     "label": "new gravel",
     "count": 15,
     "aliases": [
      "gravel dust"
     ]
    },
    {
     "label": "too many fish",
     "count": 12,
     "aliases": [
      "overstocked tank"
     ]
    },
    {
     "label": "missed water change",
     "count": 11,
     "aliases": [
      "old water"
     ]
    },
    {
     "label": "bacteria bloom",
     "count": 10,
     "aliases": [
      "bacterial bloom"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name something people put on a Thanksgiving table besides the turkey",
   "responses": [
    {
     "label": "Mashed potatoes",
     "count": 35,
     "aliases": [
      "mashed potato",
      "potatoes"
     ]
    },
    {
     "label": "Stuffing",
     "count": 22,
     "aliases": [
      "dressing",
      "bread stuffing"
     ]
    },
    {
     "label": "Cranberry sauce",
     "count": 15,
     "aliases": [
      "cranberries",
      "cranberry relish"
     ]
    },
    {
     "label": "Green bean casserole",
     "count": 11,
     "aliases": [
      "green beans",
      "bean casserole"
     ]
    },
    {
     "label": "Dinner rolls",
     "count": 7,
     "aliases": [
      "rolls",
      "bread rolls"
     ]
    },
    {
     "label": "Pumpkin pie",
     "count": 5,
     "aliases": [
      "pie",
      "pumpkin dessert"
     ]
    },
    {
     "label": "Gravy",
     "count": 3,
     "aliases": [
      "turkey gravy",
      "sauce boat"
     ]
    },
    {
     "label": "Mac and cheese",
     "count": 2,
     "aliases": [
      "macaroni and cheese",
      "mac n cheese"
     ]
    }
   ]
  },
  {
   "prompt": "Name a Taylor Swift song guests request at a wedding reception",
   "responses": [
    {
     "label": "love story",
     "count": 32,
     "aliases": [
      "love story song"
     ]
    },
    {
     "label": "shake it off",
     "count": 24,
     "aliases": [
      "shake it off song"
     ]
    },
    {
     "label": "you belong with me",
     "count": 18,
     "aliases": [
      "you belong with me song"
     ]
    },
    {
     "label": "lover",
     "count": 12,
     "aliases": [
      "lover song"
     ]
    },
    {
     "label": "paper rings",
     "count": 7,
     "aliases": []
    },
    {
     "label": "cruel summer",
     "count": 4,
     "aliases": []
    },
    {
     "label": "blank space",
     "count": 3,
     "aliases": []
    }
   ]
  },
  {
   "prompt": "Name a perk of working from home people mention first",
   "responses": [
    {
     "label": "No commute",
     "count": 31,
     "aliases": [
      "skip traffic",
      "no driving"
     ]
    },
    {
     "label": "Comfortable clothes",
     "count": 24,
     "aliases": [
      "pajama pants",
      "sweatpants all day"
     ]
    },
    {
     "label": "Own coffee and bathroom",
     "count": 18,
     "aliases": [
      "home coffee",
      "private bathroom"
     ]
    },
    {
     "label": "Flexible schedule",
     "count": 12,
     "aliases": [
      "flex hours",
      "start when ready"
     ]
    },
    {
     "label": "Lunch from their own fridge",
     "count": 8,
     "aliases": [
      "home lunch",
      "leftovers"
     ]
    },
    {
     "label": "Nap on a break",
     "count": 4,
     "aliases": [
      "lunch nap",
      "power nap"
     ]
    },
    {
     "label": "No office small talk",
     "count": 3,
     "aliases": [
      "no coworkers chatting",
      "quiet house"
     ]
    }
   ]
  },
  {
   "prompt": "Name something about a hotel shower that catches guests off guard",
   "responses": [
    {
     "label": "confusing knobs",
     "count": 27,
     "aliases": [
      "shower controls",
      "knobs"
     ]
    },
    {
     "label": "water pressure",
     "count": 20,
     "aliases": [
      "pressure"
     ]
    },
    {
     "label": "slow hot water",
     "count": 19,
     "aliases": [
      "cold water",
      "hot water"
     ]
    },
    {
     "label": "slippery floor",
     "count": 15,
     "aliases": [
      "slippery tub"
     ]
    },
    {
     "label": "weak showerhead",
     "count": 11,
     "aliases": [
      "showerhead"
     ]
    },
    {
     "label": "leaky curtain",
     "count": 8,
     "aliases": [
      "shower curtain"
     ]
    }
   ]
  },
  {
   "prompt": "Name something first apartments usually lack",
   "responses": [
    {
     "label": "furniture",
     "count": 26,
     "aliases": [
      "a couch",
      "places to sit"
     ]
    },
    {
     "label": "curtains",
     "count": 19,
     "aliases": [
      "window curtains",
      "blinds"
     ]
    },
    {
     "label": "cooking supplies",
     "count": 16,
     "aliases": [
      "pots and pans",
      "kitchen basics"
     ]
    },
    {
     "label": "a vacuum",
     "count": 13,
     "aliases": [
      "vacuum cleaner",
      "broom"
     ]
    },
    {
     "label": "a toilet plunger",
     "count": 11,
     "aliases": [
      "plunger",
      "bathroom plunger"
     ]
    },
    {
     "label": "a shower curtain",
     "count": 8,
     "aliases": [
      "shower liner",
      "bath curtain"
     ]
    },
    {
     "label": "storage",
     "count": 7,
     "aliases": [
      "closet space",
      "shelves"
     ]
    }
   ]
  },
  {
   "prompt": "Name a skill every new manager has to learn quickly",
   "responses": [
    {
     "label": "Delegating work",
     "count": 23,
     "aliases": [
      "delegation",
      "assigning tasks",
      "letting go of tasks",
      "sharing workload"
     ]
    },
    {
     "label": "Giving feedback",
     "count": 22,
     "aliases": [
      "constructive feedback",
      "performance feedback",
      "coaching employees",
      "telling staff how they did"
     ]
    },
    {
     "label": "Scheduling",
     "count": 18,
     "aliases": [
      "making schedules",
      "shift planning",
      "calendar management",
      "planning team time"
     ]
    },
    {
     "label": "Listening",
     "count": 15,
     "aliases": [
      "active listening",
      "hearing employees out",
      "listening skills",
      "paying attention to staff"
     ]
    },
    {
     "label": "Resolving conflict",
     "count": 12,
     "aliases": [
      "conflict resolution",
      "handling disagreements",
      "mediating disputes",
      "settling team fights"
     ]
    },
    {
     "label": "Running meetings",
     "count": 10,
     "aliases": [
      "leading meetings",
      "meeting management",
      "facilitating meetings",
      "keeping meetings on track"
     ]
    }
   ]
  },
  {
   "prompt": "Name something that can go wrong with a wedding cake before it is cut",
   "responses": [
    {
     "label": "frosting melts",
     "count": 22,
     "aliases": [
      "melts",
      "melting frosting"
     ]
    },
    {
     "label": "cake leans",
     "count": 20,
     "aliases": [
      "leans over",
      "tilts"
     ]
    },
    {
     "label": "topper falls off",
     "count": 18,
     "aliases": [
      "topper falls"
     ]
    },
    {
     "label": "wrong flavor inside",
     "count": 16,
     "aliases": [
      "wrong flavor"
     ]
    },
    {
     "label": "frosting gets smudged",
     "count": 11,
     "aliases": [
      "smudged frosting"
     ]
    },
    {
     "label": "cake is dropped",
     "count": 8,
     "aliases": [
      "dropped cake"
     ]
    },
    {
     "label": "flowers wilt on it",
     "count": 5,
     "aliases": [
      "wilted flowers"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name something people always overpack for a beach trip",
   "responses": [
    {
     "label": "Swimsuits",
     "count": 35,
     "aliases": [
      "bathing suits",
      "swimwear"
     ]
    },
    {
     "label": "T-shirts",
     "count": 24,
     "aliases": [
      "shirts",
      "tees"
     ]
    },
    {
     "label": "Underwear",
     "count": 16,
     "aliases": [
      "underpants",
      "briefs"
     ]
    },
    {
     "label": "Sandals and shoes",
     "count": 11,
     "aliases": [
      "flip flops",
      "extra shoes"
     ]
    },
    {
     "label": "Towels",
     "count": 7,
     "aliases": [
      "beach towels",
      "extra towels"
     ]
    },
    {
     "label": "Sunscreen",
     "count": 4,
     "aliases": [
      "sunblock",
      "SPF lotion"
     ]
    },
    {
     "label": "Books",
     "count": 3,
     "aliases": [
      "novels",
      "beach reads"
     ]
    }
   ]
  },
  {
   "prompt": "Name a movie set mostly in an airport or on a plane",
   "responses": [
    {
     "label": "the terminal",
     "count": 32,
     "aliases": [
      "terminal"
     ]
    },
    {
     "label": "airplane",
     "count": 24,
     "aliases": [
      "airplane movie"
     ]
    },
    {
     "label": "snakes on a plane",
     "count": 18,
     "aliases": []
    },
    {
     "label": "up in the air",
     "count": 12,
     "aliases": []
    },
    {
     "label": "flightplan",
     "count": 7,
     "aliases": [
      "flight plan"
     ]
    },
    {
     "label": "non-stop",
     "count": 4,
     "aliases": [
      "nonstop movie"
     ]
    },
    {
     "label": "sully",
     "count": 3,
     "aliases": [
      "sully movie"
     ]
    }
   ]
  },
  {
   "prompt": "Name a spring chore people do on the first warm weekend",
   "responses": [
    {
     "label": "Mow the lawn",
     "count": 31,
     "aliases": [
      "yard work",
      "first mow"
     ]
    },
    {
     "label": "Clean the garage",
     "count": 24,
     "aliases": [
      "garage cleanout",
      "organize garage"
     ]
    },
    {
     "label": "Plant flowers or a garden",
     "count": 18,
     "aliases": [
      "gardening",
      "planting"
     ]
    },
    {
     "label": "Wash the car",
     "count": 12,
     "aliases": [
      "car wash",
      "detail car"
     ]
    },
    {
     "label": "Open windows to air out the house",
     "count": 8,
     "aliases": [
      "air out house",
      "spring breeze"
     ]
    },
    {
     "label": "Clean the grill",
     "count": 4,
     "aliases": [
      "grill cleaning",
      "prep grill"
     ]
    },
    {
     "label": "Put away winter clothes",
     "count": 3,
     "aliases": [
      "swap closets",
      "store coats"
     ]
    }
   ]
  },
  {
   "prompt": "Name a sport you'd buy season tickets for if money were no object",
   "responses": [
    {
     "label": "football",
     "count": 27,
     "aliases": [
      "NFL football",
      "pro football"
     ]
    },
    {
     "label": "baseball",
     "count": 20,
     "aliases": [
      "MLB baseball"
     ]
    },
    {
     "label": "basketball",
     "count": 18,
     "aliases": [
      "NBA basketball"
     ]
    },
    {
     "label": "hockey",
     "count": 14,
     "aliases": [
      "NHL hockey"
     ]
    },
    {
     "label": "soccer",
     "count": 9,
     "aliases": [
      "MLS soccer"
     ]
    },
    {
     "label": "auto racing",
     "count": 7,
     "aliases": [
      "NASCAR"
     ]
    },
    {
     "label": "golf",
     "count": 5,
     "aliases": [
      "PGA golf"
     ]
    }
   ]
  },
  {
   "prompt": "Name a reason a house feels drafty in winter",
   "responses": [
    {
     "label": "drafty windows",
     "count": 25,
     "aliases": [
      "old windows",
      "windows"
     ]
    },
    {
     "label": "gaps under doors",
     "count": 20,
     "aliases": [
      "door gaps",
      "doors"
     ]
    },
    {
     "label": "poor insulation",
     "count": 18,
     "aliases": [
      "insulation"
     ]
    },
    {
     "label": "fireplace damper left open",
     "count": 16,
     "aliases": [
      "fireplace",
      "damper"
     ]
    },
    {
     "label": "vents",
     "count": 12,
     "aliases": [
      "air vents"
     ]
    },
    {
     "label": "thin walls",
     "count": 9,
     "aliases": [
      "walls"
     ]
    }
   ]
  },
  {
   "prompt": "Name a famous couple known for matching red-carpet outfits",
   "responses": [
    {
     "label": "Beyonce and Jay-Z",
     "count": 23,
     "aliases": [
      "Beyonce and Jay Z",
      "Jay-Z and Beyonce",
      "Bey and Jay",
      "Carters couple"
     ]
    },
    {
     "label": "Blake Lively and Ryan Reynolds",
     "count": 21,
     "aliases": [
      "Lively and Reynolds",
      "Ryan Reynolds and Blake Lively",
      "Blake and Ryan",
      "Ryan and Blake"
     ]
    },
    {
     "label": "Victoria and David Beckham",
     "count": 19,
     "aliases": [
      "Beckhams",
      "David and Victoria Beckham",
      "Victoria Beckham and David",
      "Posh and Becks"
     ]
    },
    {
     "label": "Jennifer Lopez and Ben Affleck",
     "count": 15,
     "aliases": [
      "Lopez and Affleck",
      "Ben Affleck and Jennifer Lopez",
      "JLo and Ben",
      "Bennifer couple"
     ]
    },
    {
     "label": "Zendaya and Tom Holland",
     "count": 12,
     "aliases": [
      "Tom Holland and Zendaya",
      "Zendaya and Tom",
      "Holland and Zendaya",
      "Tomdaya"
     ]
    },
    {
     "label": "Rihanna and A$AP Rocky",
     "count": 10,
     "aliases": [
      "Rihanna and ASAP Rocky",
      "A$AP Rocky and Rihanna",
      "Riri and Rocky",
      "Rocky and Rihanna"
     ]
    }
   ]
  },
  {
   "prompt": "Name a reason a hotel elevator ride feels awkward",
   "responses": [
    {
     "label": "strangers standing silently",
     "count": 22,
     "aliases": [
      "awkward silence",
      "silence"
     ]
    },
    {
     "label": "someone presses every floor",
     "count": 20,
     "aliases": [
      "every floor button"
     ]
    },
    {
     "label": "packed with luggage",
     "count": 18,
     "aliases": [
      "luggage everywhere"
     ]
    },
    {
     "label": "wet swimsuit dripping",
     "count": 16,
     "aliases": [
      "dripping swimsuit"
     ]
    },
    {
     "label": "stops at every floor",
     "count": 11,
     "aliases": [
      "stops everywhere"
     ]
    },
    {
     "label": "someone talks loudly on the phone",
     "count": 8,
     "aliases": [
      "loud phone call"
     ]
    },
    {
     "label": "doors keep reopening",
     "count": 5,
     "aliases": [
      "doors wont close"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name something a winning team does with the championship trophy",
   "responses": [
    {
     "label": "Lifts it overhead",
     "count": 35,
     "aliases": [
      "hoist it",
      "raise the trophy"
     ]
    },
    {
     "label": "Kisses it",
     "count": 24,
     "aliases": [
      "kiss the trophy",
      "smooch the cup"
     ]
    },
    {
     "label": "Passes it around",
     "count": 16,
     "aliases": [
      "hand it player to player",
      "share it around"
     ]
    },
    {
     "label": "Sprays champagne",
     "count": 11,
     "aliases": [
      "champagne shower",
      "pop champagne"
     ]
    },
    {
     "label": "Takes photos with it",
     "count": 7,
     "aliases": [
      "selfies with trophy",
      "pose with it"
     ]
    },
    {
     "label": "Drinks from it",
     "count": 4,
     "aliases": [
      "drink out of the cup",
      "sip from trophy"
     ]
    },
    {
     "label": "Parades it for fans",
     "count": 3,
     "aliases": [
      "trophy parade",
      "victory parade"
     ]
    }
   ]
  },
  {
   "prompt": "Name a hit song with a food or drink in its title",
   "responses": [
    {
     "label": "watermelon sugar",
     "count": 32,
     "aliases": [
      "harry styles watermelon sugar"
     ]
    },
    {
     "label": "sugar",
     "count": 24,
     "aliases": [
      "maroon 5 sugar"
     ]
    },
    {
     "label": "peaches",
     "count": 18,
     "aliases": [
      "justin bieber peaches"
     ]
    },
    {
     "label": "espresso",
     "count": 12,
     "aliases": [
      "sabrina carpenter espresso"
     ]
    },
    {
     "label": "milkshake",
     "count": 7,
     "aliases": [
      "kelis milkshake"
     ]
    },
    {
     "label": "cake by the ocean",
     "count": 4,
     "aliases": []
    },
    {
     "label": "american pie",
     "count": 3,
     "aliases": []
    }
   ]
  },
  {
   "prompt": "Name something that always ends up in the coat closet by January",
   "responses": [
    {
     "label": "gloves",
     "count": 30,
     "aliases": [
      "mittens"
     ]
    },
    {
     "label": "scarves",
     "count": 22,
     "aliases": [
      "scarf"
     ]
    },
    {
     "label": "winter boots",
     "count": 17,
     "aliases": [
      "snow boots",
      "boots"
     ]
    },
    {
     "label": "hats",
     "count": 13,
     "aliases": [
      "winter hats",
      "beanies"
     ]
    },
    {
     "label": "heavy coats",
     "count": 8,
     "aliases": [
      "winter coats",
      "coats"
     ]
    },
    {
     "label": "umbrellas",
     "count": 6,
     "aliases": [
      "umbrella"
     ]
    },
    {
     "label": "gift wrap",
     "count": 4,
     "aliases": [
      "wrapping paper"
     ]
    }
   ]
  },
  {
   "prompt": "Name a meeting phrase that makes everyone look at the clock",
   "responses": [
    {
     "label": "one more thing",
     "count": 27,
     "aliases": [
      "just one more thing"
     ]
    },
    {
     "label": "quick question",
     "count": 20,
     "aliases": [
      "one quick question"
     ]
    },
    {
     "label": "let's circle back",
     "count": 18,
     "aliases": [
      "circle back"
     ]
    },
    {
     "label": "per my last email",
     "count": 14,
     "aliases": []
    },
    {
     "label": "synergy",
     "count": 9,
     "aliases": []
    },
    {
     "label": "take this offline",
     "count": 7,
     "aliases": [
      "lets take this offline"
     ]
    },
    {
     "label": "just to piggyback",
     "count": 5,
     "aliases": [
      "piggybacking on that"
     ]
    }
   ]
  },
  {
   "prompt": "Name something you screenshot but never look at again",
   "responses": [
    {
     "label": "recipes",
     "count": 25,
     "aliases": [
      "recipe"
     ]
    },
    {
     "label": "directions",
     "count": 20,
     "aliases": [
      "maps",
      "addresses"
     ]
    },
    {
     "label": "memes",
     "count": 18,
     "aliases": [
      "meme"
     ]
    },
    {
     "label": "confirmation numbers",
     "count": 15,
     "aliases": [
      "confirmation codes"
     ]
    },
    {
     "label": "outfit ideas",
     "count": 10,
     "aliases": [
      "outfits"
     ]
    },
    {
     "label": "articles",
     "count": 7,
     "aliases": [
      "article links"
     ]
    },
    {
     "label": "workout plans",
     "count": 5,
     "aliases": [
      "workouts"
     ]
    }
   ]
  },
  {
   "prompt": "Name something employees check before asking for a raise",
   "responses": [
    {
     "label": "Salary data for the role",
     "count": 23,
     "aliases": [
      "market salary",
      "pay benchmarks",
      "salary research",
      "going rate"
     ]
    },
    {
     "label": "Recent performance reviews",
     "count": 22,
     "aliases": [
      "performance rating",
      "review scores",
      "manager feedback",
      "annual review"
     ]
    },
    {
     "label": "Company budget health",
     "count": 18,
     "aliases": [
      "company finances",
      "budget availability",
      "business performance",
      "company profits"
     ]
    },
    {
     "label": "Timing of budget cycles",
     "count": 15,
     "aliases": [
      "raise cycle timing",
      "review season",
      "budget planning time",
      "right moment to ask"
     ]
    },
    {
     "label": "List of accomplishments",
     "count": 12,
     "aliases": [
      "wins list",
      "achievements summary",
      "results delivered",
      "accomplishment record"
     ]
    },
    {
     "label": "Manager mood and workload",
     "count": 10,
     "aliases": [
      "boss stress level",
      "manager timing",
      "supervisor mood",
      "boss availability"
     ]
    }
   ]
  },
  {
   "prompt": "Name something home cooks burn more often than they admit",
   "responses": [
    {
     "label": "garlic",
     "count": 22,
     "aliases": [
      "burnt garlic"
     ]
    },
    {
     "label": "toast",
     "count": 20,
     "aliases": [
      "burnt toast"
     ]
    },
    {
     "label": "grilled cheese",
     "count": 18,
     "aliases": []
    },
    {
     "label": "popcorn",
     "count": 16,
     "aliases": []
    },
    {
     "label": "bacon",
     "count": 11,
     "aliases": []
    },
    {
     "label": "rice on the bottom of the pot",
     "count": 8,
     "aliases": [
      "rice"
     ]
    },
    {
     "label": "cookie bottoms",
     "count": 5,
     "aliases": [
      "cookies"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name a DIY project that looks simple in a video but takes all weekend",
   "responses": [
    {
     "label": "Painting a room",
     "count": 35,
     "aliases": [
      "repainting walls",
      "paint job"
     ]
    },
    {
     "label": "Building shelves",
     "count": 24,
     "aliases": [
      "installing shelves",
      "bookshelf build"
     ]
    },
    {
     "label": "Tiling a backsplash",
     "count": 16,
     "aliases": [
      "backsplash tile",
      "kitchen tile"
     ]
    },
    {
     "label": "Refinishing furniture",
     "count": 11,
     "aliases": [
      "sanding furniture",
      "restoring a dresser"
     ]
    },
    {
     "label": "Installing flooring",
     "count": 7,
     "aliases": [
      "laying floors",
      "laminate flooring"
     ]
    },
    {
     "label": "Building a deck",
     "count": 4,
     "aliases": [
      "deck build",
      "patio deck"
     ]
    },
    {
     "label": "Hanging wallpaper",
     "count": 3,
     "aliases": [
      "wallpapering",
      "peel and stick wallpaper"
     ]
    }
   ]
  },
  {
   "prompt": "Name a cartoon character kids imitated at recess",
   "responses": [
    {
     "label": "spongebob squarepants",
     "count": 32,
     "aliases": [
      "spongebob"
     ]
    },
    {
     "label": "bugs bunny",
     "count": 24,
     "aliases": []
    },
    {
     "label": "pikachu",
     "count": 18,
     "aliases": []
    },
    {
     "label": "scooby-doo",
     "count": 12,
     "aliases": [
      "scooby doo"
     ]
    },
    {
     "label": "bart simpson",
     "count": 7,
     "aliases": [
      "bart"
     ]
    },
    {
     "label": "mickey mouse",
     "count": 4,
     "aliases": [
      "mickey"
     ]
    },
    {
     "label": "sonic the hedgehog",
     "count": 3,
     "aliases": [
      "sonic"
     ]
    }
   ]
  },
  {
   "prompt": "Name a dip that empties first at a watch party",
   "responses": [
    {
     "label": "queso",
     "count": 30,
     "aliases": [
      "cheese dip"
     ]
    },
    {
     "label": "guacamole",
     "count": 22,
     "aliases": [
      "guac"
     ]
    },
    {
     "label": "spinach artichoke dip",
     "count": 17,
     "aliases": [
      "spinach dip"
     ]
    },
    {
     "label": "buffalo chicken dip",
     "count": 13,
     "aliases": [
      "buffalo dip"
     ]
    },
    {
     "label": "salsa",
     "count": 8,
     "aliases": []
    },
    {
     "label": "hummus",
     "count": 6,
     "aliases": []
    },
    {
     "label": "french onion dip",
     "count": 4,
     "aliases": [
      "onion dip"
     ]
    }
   ]
  },
  {
   "prompt": "Name an actor who played a famous chef on screen",
   "responses": [
    {
     "label": "jon favreau",
     "count": 27,
     "aliases": [
      "jon",
      "favreau"
     ]
    },
    {
     "label": "jeremy allen white",
     "count": 20,
     "aliases": [
      "jeremy",
      "allen white"
     ]
    },
    {
     "label": "bradley cooper",
     "count": 18,
     "aliases": [
      "bradley",
      "cooper"
     ]
    },
    {
     "label": "meryl streep",
     "count": 13,
     "aliases": [
      "meryl",
      "streep"
     ]
    },
    {
     "label": "adam sandler",
     "count": 10,
     "aliases": [
      "adam",
      "sandler"
     ]
    },
    {
     "label": "catherine zeta-jones",
     "count": 7,
     "aliases": [
      "catherine",
      "zeta jones"
     ]
    },
    {
     "label": "oliver platt",
     "count": 5,
     "aliases": [
      "oliver",
      "platt"
     ]
    }
   ]
  },
  {
   "prompt": "Name something that gets spilled on a couch during a watch party",
   "responses": [
    {
     "label": "soda",
     "count": 25,
     "aliases": [
      "pop",
      "cola"
     ]
    },
    {
     "label": "beer",
     "count": 20,
     "aliases": [
      "brew"
     ]
    },
    {
     "label": "cheese dip",
     "count": 18,
     "aliases": [
      "queso dip"
     ]
    },
    {
     "label": "salsa",
     "count": 15,
     "aliases": [
      "chips and salsa"
     ]
    },
    {
     "label": "popcorn",
     "count": 10,
     "aliases": [
      "buttered popcorn"
     ]
    },
    {
     "label": "coffee",
     "count": 7,
     "aliases": [
      "iced coffee"
     ]
    },
    {
     "label": "wine",
     "count": 5,
     "aliases": [
      "red wine"
     ]
    }
   ]
  },
  {
   "prompt": "Name an animated film where music is central to the plot",
   "responses": [
    {
     "label": "Coco",
     "count": 23,
     "aliases": [
      "Coco Pixar film",
      "Miguel music movie",
      "Land of the Dead film",
      "Coco movie"
     ]
    },
    {
     "label": "Sing",
     "count": 21,
     "aliases": [
      "Sing movie",
      "animal singing contest film",
      "Illumination Sing",
      "Sing animated film"
     ]
    },
    {
     "label": "Moana",
     "count": 19,
     "aliases": [
      "Moana movie",
      "Disney ocean musical",
      "Vaiana",
      "Moana film"
     ]
    },
    {
     "label": "The Lion King",
     "count": 15,
     "aliases": [
      "Lion King musical film",
      "Simba musical movie",
      "Disney Lion King film",
      "Lion King animated"
     ]
    },
    {
     "label": "Frozen",
     "count": 12,
     "aliases": [
      "Frozen movie",
      "Elsa musical film",
      "Disney Frozen",
      "Frozen animated film"
     ]
    },
    {
     "label": "Encanto",
     "count": 10,
     "aliases": [
      "Encanto movie",
      "Madrigal family film",
      "Disney Encanto",
      "Encanto musical film"
     ]
    }
   ]
  },
  {
   "prompt": "Name a playground argument that never gets settled",
   "responses": [
    {
     "label": "whether the kickball runner was out",
     "count": 22,
     "aliases": [
      "kickball call"
     ]
    },
    {
     "label": "who gets the good swing",
     "count": 20,
     "aliases": [
      "the good swing",
      "best swing"
     ]
    },
    {
     "label": "whether the tag counted",
     "count": 18,
     "aliases": [
      "tag counted"
     ]
    },
    {
     "label": "who was first in line",
     "count": 16,
     "aliases": [
      "first in line"
     ]
    },
    {
     "label": "the rules of four square",
     "count": 11,
     "aliases": [
      "four square rules"
     ]
    },
    {
     "label": "who won at tetherball",
     "count": 8,
     "aliases": [
      "tetherball winner"
     ]
    },
    {
     "label": "whose turn it is on the slide",
     "count": 5,
     "aliases": [
      "turn on slide"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name a school project parents end up helping with at the last minute",
   "responses": [
    {
     "label": "Science fair project",
     "count": 35,
     "aliases": [
      "volcano project",
      "science board"
     ]
    },
    {
     "label": "Diorama",
     "count": 24,
     "aliases": [
      "shoebox diorama",
      "scene box"
     ]
    },
    {
     "label": "Book report poster",
     "count": 16,
     "aliases": [
      "reading poster",
      "book poster"
     ]
    },
    {
     "label": "Egg drop contraption",
     "count": 11,
     "aliases": [
      "egg drop",
      "egg protector"
     ]
    },
    {
     "label": "Model solar system",
     "count": 7,
     "aliases": [
      "planet model",
      "solar system model"
     ]
    },
    {
     "label": "Costume for a school play",
     "count": 4,
     "aliases": [
      "play costume",
      "dress up outfit"
     ]
    },
    {
     "label": "Printing a research paper",
     "count": 3,
     "aliases": [
      "printer emergency",
      "last minute printing"
     ]
    }
   ]
  },
  {
   "prompt": "Name a video game boss players dread fighting again",
   "responses": [
    {
     "label": "malenia",
     "count": 32,
     "aliases": [
      "malenia elden ring"
     ]
    },
    {
     "label": "sephiroth",
     "count": 24,
     "aliases": [
      "sephiroth final fantasy"
     ]
    },
    {
     "label": "bowser",
     "count": 18,
     "aliases": [
      "bowser mario"
     ]
    },
    {
     "label": "ganondorf",
     "count": 12,
     "aliases": [
      "ganondorf zelda"
     ]
    },
    {
     "label": "sans",
     "count": 7,
     "aliases": [
      "sans undertale"
     ]
    },
    {
     "label": "ornstein and smough",
     "count": 4,
     "aliases": []
    },
    {
     "label": "radahn",
     "count": 3,
     "aliases": [
      "starscourge radahn"
     ]
    }
   ]
  },
  {
   "prompt": "Name a dashboard warning light that makes drivers panic",
   "responses": [
    {
     "label": "check engine",
     "count": 30,
     "aliases": [
      "check engine light"
     ]
    },
    {
     "label": "oil pressure",
     "count": 23,
     "aliases": [
      "oil light"
     ]
    },
    {
     "label": "tire pressure",
     "count": 18,
     "aliases": [
      "tpms",
      "low tire"
     ]
    },
    {
     "label": "battery",
     "count": 13,
     "aliases": [
      "battery light"
     ]
    },
    {
     "label": "engine temperature",
     "count": 9,
     "aliases": [
      "overheating light"
     ]
    },
    {
     "label": "brake",
     "count": 7,
     "aliases": [
      "brake light"
     ]
    }
   ]
  },
  {
   "prompt": "Name a song that blew up because of a viral dance",
   "responses": [
    {
     "label": "old town road",
     "count": 27,
     "aliases": [
      "lil nas x old town road"
     ]
    },
    {
     "label": "savage",
     "count": 20,
     "aliases": [
      "megan thee stallion savage"
     ]
    },
    {
     "label": "lottery",
     "count": 17,
     "aliases": [
      "renegade song"
     ]
    },
    {
     "label": "say so",
     "count": 14,
     "aliases": [
      "doja cat say so"
     ]
    },
    {
     "label": "blinding lights",
     "count": 10,
     "aliases": [
      "weeknd blinding lights"
     ]
    },
    {
     "label": "wap",
     "count": 7,
     "aliases": [
      "cardi b wap"
     ]
    },
    {
     "label": "levitating",
     "count": 5,
     "aliases": [
      "dua lipa levitating"
     ]
    }
   ]
  },
  {
   "prompt": "Name something you keep in a desk drawer for an afternoon slump",
   "responses": [
    {
     "label": "snacks",
     "count": 25,
     "aliases": [
      "granola bars",
      "snack bars"
     ]
    },
    {
     "label": "mints",
     "count": 20,
     "aliases": [
      "breath mints"
     ]
    },
    {
     "label": "coffee pods",
     "count": 18,
     "aliases": [
      "coffee"
     ]
    },
    {
     "label": "pain reliever",
     "count": 15,
     "aliases": [
      "ibuprofen",
      "advil"
     ]
    },
    {
     "label": "phone charger",
     "count": 10,
     "aliases": [
      "charger"
     ]
    },
    {
     "label": "gum",
     "count": 7,
     "aliases": [
      "chewing gum"
     ]
    },
    {
     "label": "tea bags",
     "count": 5,
     "aliases": [
      "tea"
     ]
    }
   ]
  },
  {
   "prompt": "Name a game where bluffing matters as much as luck",
   "responses": [
    {
     "label": "Poker",
     "count": 23,
     "aliases": [
      "poker game",
      "Texas holdem",
      "card bluffing game",
      "poker hands"
     ]
    },
    {
     "label": "Coup",
     "count": 22,
     "aliases": [
      "Coup card game",
      "bluffing card game Coup",
      "influence card game",
      "Coup game"
     ]
    },
    {
     "label": "Sheriff of Nottingham",
     "count": 18,
     "aliases": [
      "Sheriff game",
      "contraband bluffing game",
      "Nottingham sheriff game",
      "merchant bluff game"
     ]
    },
    {
     "label": "Skull",
     "count": 15,
     "aliases": [
      "Skull card game",
      "Skull bluffing game",
      "coaster bluff game",
      "Skull and roses game"
     ]
    },
    {
     "label": "The Resistance: Avalon",
     "count": 12,
     "aliases": [
      "Avalon game",
      "Resistance Avalon",
      "social deduction Avalon",
      "Avalon bluffing game"
     ]
    },
    {
     "label": "Clue",
     "count": 10,
     "aliases": [
      "Cluedo bluffing",
      "Clue deduction game",
      "murder mystery bluff game",
      "Clue board game"
     ]
    }
   ]
  },
  {
   "prompt": "Name a house rule families add to Monopoly",
   "responses": [
    {
     "label": "free parking jackpot",
     "count": 22,
     "aliases": [
      "money on free parking"
     ]
    },
    {
     "label": "no auctions",
     "count": 20,
     "aliases": [
      "skip auctions"
     ]
    },
    {
     "label": "start with extra money",
     "count": 18,
     "aliases": [
      "extra starting money"
     ]
    },
    {
     "label": "loans between players",
     "count": 16,
     "aliases": [
      "player loans"
     ]
    },
    {
     "label": "double salary for landing on go",
     "count": 11,
     "aliases": [
      "double on go"
     ]
    },
    {
     "label": "no rent collected while in jail",
     "count": 8,
     "aliases": [
      "no rent in jail"
     ]
    },
    {
     "label": "game ends at a set time",
     "count": 5,
     "aliases": [
      "time limit"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name a TV detective with a signature way of solving cases",
   "responses": [
    {
     "label": "Sherlock Holmes",
     "count": 35,
     "aliases": [
      "Sherlock",
      "Benedict Cumberbatch detective"
     ]
    },
    {
     "label": "Columbo",
     "count": 24,
     "aliases": [
      "Lieutenant Columbo",
      "one more thing guy"
     ]
    },
    {
     "label": "Adrian Monk",
     "count": 16,
     "aliases": [
      "Monk",
      "OCD detective"
     ]
    },
    {
     "label": "Patrick Jane",
     "count": 11,
     "aliases": [
      "Jane",
      "the Mentalist"
     ]
    },
    {
     "label": "Jessica Fletcher",
     "count": 7,
     "aliases": [
      "Jessica",
      "Murder She Wrote lady"
     ]
    },
    {
     "label": "Veronica Mars",
     "count": 4,
     "aliases": [
      "Veronica",
      "teen detective"
     ]
    },
    {
     "label": "Shawn Spencer",
     "count": 3,
     "aliases": [
      "Shawn",
      "fake psychic detective"
     ]
    }
   ]
  },
  {
   "prompt": "Name an actor known for doing their own stunts",
   "responses": [
    {
     "label": "tom cruise",
     "count": 32,
     "aliases": [
      "cruise"
     ]
    },
    {
     "label": "jackie chan",
     "count": 24,
     "aliases": [
      "chan"
     ]
    },
    {
     "label": "keanu reeves",
     "count": 18,
     "aliases": [
      "keanu"
     ]
    },
    {
     "label": "harrison ford",
     "count": 12,
     "aliases": [
      "ford"
     ]
    },
    {
     "label": "angelina jolie",
     "count": 7,
     "aliases": [
      "jolie"
     ]
    },
    {
     "label": "michelle yeoh",
     "count": 4,
     "aliases": []
    },
    {
     "label": "jason statham",
     "count": 3,
     "aliases": []
    }
   ]
  },
  {
   "prompt": "Name something that makes you mute an account without unfollowing",
   "responses": [
    {
     "label": "spoilers",
     "count": 30,
     "aliases": [
      "show spoilers"
     ]
    },
    {
     "label": "constant ads",
     "count": 21,
     "aliases": [
      "sponsored posts"
     ]
    },
    {
     "label": "arguments",
     "count": 17,
     "aliases": [
      "constant arguing"
     ]
    },
    {
     "label": "gym selfies",
     "count": 13,
     "aliases": [
      "workout selfies"
     ]
    },
    {
     "label": "sales pitches",
     "count": 10,
     "aliases": [
      "selling stuff"
     ]
    },
    {
     "label": "vacation spam",
     "count": 5,
     "aliases": [
      "vacation photos"
     ]
    },
    {
     "label": "baby photos",
     "count": 4,
     "aliases": [
      "kid photos"
     ]
    }
   ]
  },
  {
   "prompt": "Name a boxer whose name still sells a fight poster",
   "responses": [
    {
     "label": "muhammad ali",
     "count": 27,
     "aliases": [
      "muhammad",
      "ali"
     ]
    },
    {
     "label": "mike tyson",
     "count": 20,
     "aliases": [
      "mike",
      "tyson"
     ]
    },
    {
     "label": "floyd mayweather",
     "count": 17,
     "aliases": [
      "floyd",
      "mayweather"
     ]
    },
    {
     "label": "manny pacquiao",
     "count": 15,
     "aliases": [
      "manny",
      "pacquiao"
     ]
    },
    {
     "label": "canelo alvarez",
     "count": 9,
     "aliases": [
      "canelo",
      "alvarez"
     ]
    },
    {
     "label": "tyson fury",
     "count": 7,
     "aliases": [
      "fury"
     ]
    },
    {
     "label": "george foreman",
     "count": 5,
     "aliases": [
      "george",
      "foreman"
     ]
    }
   ]
  },
  {
   "prompt": "Name a board game families play after holiday dinner that starts arguments",
   "responses": [
    {
     "label": "Monopoly",
     "count": 25,
     "aliases": [
      "Monopoly board game"
     ]
    },
    {
     "label": "Uno",
     "count": 20,
     "aliases": [
      "Uno card game"
     ]
    },
    {
     "label": "Scrabble",
     "count": 18,
     "aliases": [
      "Scrabble word game"
     ]
    },
    {
     "label": "Clue",
     "count": 15,
     "aliases": [
      "Clue board game"
     ]
    },
    {
     "label": "Risk",
     "count": 10,
     "aliases": [
      "Risk board game"
     ]
    },
    {
     "label": "Catan",
     "count": 7,
     "aliases": [
      "Settlers of Catan"
     ]
    },
    {
     "label": "Trivial Pursuit",
     "count": 5,
     "aliases": [
      "Trivial Pursuit game"
     ]
    }
   ]
  },
  {
   "prompt": "Name a cooperative game where players win or lose together",
   "responses": [
    {
     "label": "Pandemic",
     "count": 23,
     "aliases": [
      "Pandemic board game",
      "disease control game",
      "Pandemic cooperative game",
      "virus board game"
     ]
    },
    {
     "label": "Forbidden Island",
     "count": 21,
     "aliases": [
      "Forbidden Island game",
      "island escape game",
      "cooperative island game",
      "treasure island game"
     ]
    },
    {
     "label": "Overcooked",
     "count": 19,
     "aliases": [
      "Overcooked game",
      "cooperative cooking game",
      "kitchen chaos game",
      "Overcooked video game"
     ]
    },
    {
     "label": "It Takes Two",
     "count": 15,
     "aliases": [
      "It Takes Two game",
      "cooperative platformer",
      "two player adventure game",
      "Cody and May game"
     ]
    },
    {
     "label": "Gloomhaven",
     "count": 12,
     "aliases": [
      "Gloomhaven board game",
      "cooperative dungeon game",
      "Gloomhaven campaign",
      "tactical cooperative game"
     ]
    },
    {
     "label": "Hanabi",
     "count": 10,
     "aliases": [
      "Hanabi card game",
      "fireworks card game",
      "cooperative card game Hanabi",
      "Hanabi game"
     ]
    }
   ]
  },
  {
   "prompt": "Name a reason a movie star wears sunglasses indoors",
   "responses": [
    {
     "label": "avoiding photographers",
     "count": 22,
     "aliases": [
      "paparazzi"
     ]
    },
    {
     "label": "hiding tired eyes",
     "count": 20,
     "aliases": [
      "tired eyes"
     ]
    },
    {
     "label": "bright lights hurt",
     "count": 18,
     "aliases": [
      "light sensitivity"
     ]
    },
    {
     "label": "staying incognito",
     "count": 16,
     "aliases": [
      "not being recognized"
     ]
    },
    {
     "label": "fashion statement",
     "count": 11,
     "aliases": [
      "fashion"
     ]
    },
    {
     "label": "covering crying eyes",
     "count": 8,
     "aliases": [
      "been crying"
     ]
    },
    {
     "label": "eye infection",
     "count": 5,
     "aliases": [
      "pink eye"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name an item that takes up half a suitcase on a winter trip",
   "responses": [
    {
     "label": "Heavy coat",
     "count": 35,
     "aliases": [
      "parka",
      "winter jacket"
     ]
    },
    {
     "label": "Boots",
     "count": 24,
     "aliases": [
      "snow boots",
      "winter boots"
     ]
    },
    {
     "label": "Sweaters",
     "count": 16,
     "aliases": [
      "chunky sweaters",
      "knitwear"
     ]
    },
    {
     "label": "Jeans",
     "count": 11,
     "aliases": [
      "denim pants",
      "extra jeans"
     ]
    },
    {
     "label": "Blanket",
     "count": 7,
     "aliases": [
      "travel blanket",
      "throw blanket"
     ]
    },
    {
     "label": "Wrapped gifts",
     "count": 4,
     "aliases": [
      "presents",
      "holiday gifts"
     ]
    },
    {
     "label": "Ski gear",
     "count": 3,
     "aliases": [
      "snow pants",
      "ski clothes"
     ]
    }
   ]
  },
  {
   "prompt": "Name a college football rivalry fans plan their year around",
   "responses": [
    {
     "label": "michigan vs ohio state",
     "count": 32,
     "aliases": [
      "the game",
      "ohio state michigan"
     ]
    },
    {
     "label": "alabama vs auburn",
     "count": 24,
     "aliases": [
      "iron bowl"
     ]
    },
    {
     "label": "texas vs oklahoma",
     "count": 18,
     "aliases": [
      "red river rivalry"
     ]
    },
    {
     "label": "army vs navy",
     "count": 12,
     "aliases": [
      "army navy game"
     ]
    },
    {
     "label": "florida vs georgia",
     "count": 7,
     "aliases": []
    },
    {
     "label": "usc vs notre dame",
     "count": 4,
     "aliases": []
    },
    {
     "label": "harvard vs yale",
     "count": 3,
     "aliases": [
      "harvard yale"
     ]
    }
   ]
  },
  {
   "prompt": "Name something people pretend to understand in a work meeting",
   "responses": [
    {
     "label": "acronym",
     "count": 30,
     "aliases": [
      "acronyms"
     ]
    },
    {
     "label": "budget chart",
     "count": 22,
     "aliases": [
      "budget numbers"
     ]
    },
    {
     "label": "timeline",
     "count": 16,
     "aliases": [
      "project timeline"
     ]
    },
    {
     "label": "new software",
     "count": 13,
     "aliases": [
      "software demo"
     ]
    },
    {
     "label": "buzzwords",
     "count": 9,
     "aliases": [
      "strategy buzzwords"
     ]
    },
    {
     "label": "org chart",
     "count": 6,
     "aliases": [
      "reporting structure"
     ]
    },
    {
     "label": "sales forecast",
     "count": 4,
     "aliases": [
      "forecast"
     ]
    }
   ]
  },
  {
   "prompt": "Name a celebrity known for rescuing lots of animals",
   "responses": [
    {
     "label": "betty white",
     "count": 27,
     "aliases": [
      "betty",
      "white"
     ]
    },
    {
     "label": "bob barker",
     "count": 20,
     "aliases": [
      "bob",
      "barker"
     ]
    },
    {
     "label": "ellen degeneres",
     "count": 17,
     "aliases": [
      "ellen",
      "degeneres"
     ]
    },
    {
     "label": "kaley cuoco",
     "count": 14,
     "aliases": [
      "kaley",
      "cuoco"
     ]
    },
    {
     "label": "ian somerhalder",
     "count": 10,
     "aliases": [
      "ian",
      "somerhalder"
     ]
    },
    {
     "label": "simon cowell",
     "count": 7,
     "aliases": [
      "simon",
      "cowell"
     ]
    },
    {
     "label": "selena gomez",
     "count": 5,
     "aliases": [
      "selena",
      "gomez"
     ]
    }
   ]
  },
  {
   "prompt": "Name something a passenger does that annoys the driver on a commute",
   "responses": [
    {
     "label": "backseat driving",
     "count": 25,
     "aliases": [
      "criticizing driving"
     ]
    },
    {
     "label": "changing the music",
     "count": 20,
     "aliases": [
      "changing radio"
     ]
    },
    {
     "label": "feet on dashboard",
     "count": 18,
     "aliases": [
      "feet on dash"
     ]
    },
    {
     "label": "late directions",
     "count": 13,
     "aliases": [
      "telling turns too late"
     ]
    },
    {
     "label": "messy eating",
     "count": 10,
     "aliases": [
      "eating messy food"
     ]
    },
    {
     "label": "loud phone calls",
     "count": 8,
     "aliases": [
      "speakerphone"
     ]
    },
    {
     "label": "adjusting mirrors",
     "count": 6,
     "aliases": [
      "moving mirrors"
     ]
    }
   ]
  },
  {
   "prompt": "Name a winter Olympic sport you'd try once with an instructor beside you",
   "responses": [
    {
     "label": "skiing",
     "count": 22,
     "aliases": [
      "downhill skiing"
     ]
    },
    {
     "label": "ice skating",
     "count": 19,
     "aliases": [
      "figure skating",
      "skating"
     ]
    },
    {
     "label": "snowboarding",
     "count": 18,
     "aliases": [
      "snowboard"
     ]
    },
    {
     "label": "curling",
     "count": 15,
     "aliases": []
    },
    {
     "label": "bobsled",
     "count": 12,
     "aliases": [
      "bobsleigh"
     ]
    },
    {
     "label": "hockey",
     "count": 8,
     "aliases": [
      "ice hockey"
     ]
    },
    {
     "label": "luge",
     "count": 6,
     "aliases": []
    }
   ]
  },
  {
   "prompt": "Name something that happens when rival fans sit together",
   "responses": [
    {
     "label": "friendly trash talk",
     "count": 22,
     "aliases": [
      "trash talk"
     ]
    },
    {
     "label": "betting on the game",
     "count": 20,
     "aliases": [
      "side bet"
     ]
    },
    {
     "label": "arguing over calls",
     "count": 18,
     "aliases": [
      "arguing calls"
     ]
    },
    {
     "label": "sharing snacks",
     "count": 16,
     "aliases": [
      "share food"
     ]
    },
    {
     "label": "chanting over each other",
     "count": 11,
     "aliases": [
      "dueling chants"
     ]
    },
    {
     "label": "taking a group photo",
     "count": 8,
     "aliases": [
      "photo together"
     ]
    },
    {
     "label": "leaving early to avoid gloating",
     "count": 5,
     "aliases": [
      "avoid gloating"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name something that becomes a home office desk that wasn't meant to be one",
   "responses": [
    {
     "label": "Kitchen table",
     "count": 35,
     "aliases": [
      "dining table",
      "table"
     ]
    },
    {
     "label": "Couch",
     "count": 24,
     "aliases": [
      "sofa",
      "lap desk on couch"
     ]
    },
    {
     "label": "Bed",
     "count": 16,
     "aliases": [
      "laptop in bed",
      "mattress desk"
     ]
    },
    {
     "label": "Ironing board",
     "count": 11,
     "aliases": [
      "ironing board desk",
      "laundry board desk"
     ]
    },
    {
     "label": "Dresser",
     "count": 7,
     "aliases": [
      "bedroom dresser",
      "chest of drawers"
     ]
    },
    {
     "label": "Card table",
     "count": 4,
     "aliases": [
      "folding table",
      "TV tray"
     ]
    },
    {
     "label": "Kitchen counter",
     "count": 3,
     "aliases": [
      "countertop",
      "kitchen island"
     ]
    }
   ]
  },
  {
   "prompt": "Name an album people still play front to back",
   "responses": [
    {
     "label": "rumours",
     "count": 32,
     "aliases": [
      "fleetwood mac rumours"
     ]
    },
    {
     "label": "thriller",
     "count": 24,
     "aliases": [
      "michael jackson thriller"
     ]
    },
    {
     "label": "abbey road",
     "count": 18,
     "aliases": [
      "beatles abbey road"
     ]
    },
    {
     "label": "purple rain",
     "count": 12,
     "aliases": [
      "prince purple rain"
     ]
    },
    {
     "label": "the dark side of the moon",
     "count": 7,
     "aliases": [
      "dark side of the moon"
     ]
    },
    {
     "label": "back in black",
     "count": 4,
     "aliases": [
      "ac dc back in black"
     ]
    },
    {
     "label": "kind of blue",
     "count": 3,
     "aliases": [
      "miles davis kind of blue"
     ]
    }
   ]
  },
  {
   "prompt": "Name a way a best man speech can go sideways",
   "responses": [
    {
     "label": "runs too long",
     "count": 30,
     "aliases": [
      "too long",
      "long speech"
     ]
    },
    {
     "label": "mentions an ex",
     "count": 24,
     "aliases": [
      "talks about ex girlfriend"
     ]
    },
    {
     "label": "inside jokes nobody gets",
     "count": 18,
     "aliases": [
      "inside jokes"
     ]
    },
    {
     "label": "speaker is drunk",
     "count": 12,
     "aliases": [
      "drunk speech"
     ]
    },
    {
     "label": "roasts the groom too hard",
     "count": 8,
     "aliases": [
      "mean roast"
     ]
    },
    {
     "label": "microphone feedback",
     "count": 5,
     "aliases": [
      "mic feedback"
     ]
    },
    {
     "label": "cries through it",
     "count": 3,
     "aliases": [
      "gets emotional"
     ]
    }
   ]
  },
  {
   "prompt": "Name something players do the second a championship win is confirmed",
   "responses": [
    {
     "label": "Rush the field or court",
     "count": 27,
     "aliases": [
      "storm the field",
      "run onto the court",
      "pile onto the field",
      "rush out celebrating"
     ]
    },
    {
     "label": "Hug teammates",
     "count": 22,
     "aliases": [
      "embrace teammates",
      "group hug",
      "hug each other",
      "celebrate with teammates"
     ]
    },
    {
     "label": "Fall to their knees",
     "count": 19,
     "aliases": [
      "drop to knees",
      "collapse in relief",
      "kneel on the ground",
      "fall down celebrating"
     ]
    },
    {
     "label": "Throw gloves or hats",
     "count": 14,
     "aliases": [
      "toss gloves in air",
      "throw hats up",
      "fling equipment",
      "throw gear celebrating"
     ]
    },
    {
     "label": "Cry with joy",
     "count": 10,
     "aliases": [
      "happy tears",
      "tear up",
      "crying celebration",
      "emotional tears"
     ]
    },
    {
     "label": "Look for family in the stands",
     "count": 8,
     "aliases": [
      "find family",
      "search the crowd for family",
      "wave to family",
      "run to family"
     ]
    }
   ]
  },
  {
   "prompt": "Name something people do when the check arrives and nobody reaches for it",
   "responses": [
    {
     "label": "go to bathroom",
     "count": 25,
     "aliases": [
      "bathroom break"
     ]
    },
    {
     "label": "check phone",
     "count": 20,
     "aliases": [
      "look at phone"
     ]
    },
    {
     "label": "pretend to calculate",
     "count": 17,
     "aliases": [
      "study receipt"
     ]
    },
    {
     "label": "look away",
     "count": 15,
     "aliases": [
      "avoid eye contact"
     ]
    },
    {
     "label": "offer to venmo",
     "count": 9,
     "aliases": [
      "venmo someone"
     ]
    },
    {
     "label": "compliment the meal",
     "count": 8,
     "aliases": [
      "praise food"
     ]
    },
    {
     "label": "reach slowly",
     "count": 6,
     "aliases": [
      "slow reach"
     ]
    }
   ]
  },
  {
   "prompt": "Name a fictional restaurant you'd book a table at if it were real",
   "responses": [
    {
     "label": "The Krusty Krab",
     "count": 22,
     "aliases": [
      "Krusty Krab"
     ]
    },
    {
     "label": "Central Perk",
     "count": 19,
     "aliases": []
    },
    {
     "label": "Mos Eisley Cantina",
     "count": 18,
     "aliases": [
      "the Cantina",
      "Cantina"
     ]
    },
    {
     "label": "The Three Broomsticks",
     "count": 15,
     "aliases": [
      "Three Broomsticks"
     ]
    },
    {
     "label": "Gusteau's",
     "count": 12,
     "aliases": [
      "Gusteau restaurant"
     ]
    },
    {
     "label": "Bob's Burgers",
     "count": 8,
     "aliases": [
      "Bob Belcher restaurant"
     ]
    },
    {
     "label": "Cheers",
     "count": 6,
     "aliases": [
      "the Cheers bar"
     ]
    }
   ]
  },
  {
   "prompt": "Name something songwriters keep nearby when inspiration hits",
   "responses": [
    {
     "label": "phone voice memo",
     "count": 22,
     "aliases": [
      "voice memos"
     ]
    },
    {
     "label": "notebook",
     "count": 20,
     "aliases": [
      "notepad"
     ]
    },
    {
     "label": "guitar",
     "count": 18,
     "aliases": [
      "acoustic guitar"
     ]
    },
    {
     "label": "piano",
     "count": 16,
     "aliases": []
    },
    {
     "label": "pen",
     "count": 11,
     "aliases": [
      "pencil"
     ]
    },
    {
     "label": "coffee",
     "count": 8,
     "aliases": []
    },
    {
     "label": "recorder",
     "count": 5,
     "aliases": [
      "tape recorder"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name something people blame on autocorrect in a text",
   "responses": [
    {
     "label": "The wrong word got sent",
     "count": 35,
     "aliases": [
      "word swapped",
      "autocorrect changed it"
     ]
    },
    {
     "label": "A name got misspelled",
     "count": 24,
     "aliases": [
      "name changed",
      "mangled name"
     ]
    },
    {
     "label": "A swear became 'duck'",
     "count": 16,
     "aliases": [
      "ducking autocorrect",
      "duck instead"
     ]
    },
    {
     "label": "Gibberish got sent",
     "count": 11,
     "aliases": [
      "nonsense text",
      "random letters"
     ]
    },
    {
     "label": "Wrong pronoun",
     "count": 7,
     "aliases": [
      "he became she",
      "pronoun swap"
     ]
    },
    {
     "label": "Random capitalization",
     "count": 4,
     "aliases": [
      "ALL CAPS word",
      "capitalized mid sentence"
     ]
    },
    {
     "label": "A word became a different language",
     "count": 3,
     "aliases": [
      "foreign word",
      "Spanish autocorrect"
     ]
    }
   ]
  },
  {
   "prompt": "Name a TV neighbor everyone wishes lived next door",
   "responses": [
    {
     "label": "wilson",
     "count": 32,
     "aliases": [
      "wilson home improvement"
     ]
    },
    {
     "label": "mr rogers",
     "count": 24,
     "aliases": [
      "fred rogers"
     ]
    },
    {
     "label": "ned flanders",
     "count": 18,
     "aliases": [
      "flanders"
     ]
    },
    {
     "label": "kramer",
     "count": 12,
     "aliases": [
      "cosmo kramer"
     ]
    },
    {
     "label": "steve urkel",
     "count": 7,
     "aliases": [
      "urkel"
     ]
    },
    {
     "label": "mr feeny",
     "count": 4,
     "aliases": [
      "george feeny"
     ]
    },
    {
     "label": "winnie cooper",
     "count": 3,
     "aliases": []
    }
   ]
  },
  {
   "prompt": "Name something that makes a hotel shower annoying",
   "responses": [
    {
     "label": "weak water pressure",
     "count": 30,
     "aliases": [
      "low water pressure"
     ]
    },
    {
     "label": "water turns cold",
     "count": 24,
     "aliases": [
      "cold water"
     ]
    },
    {
     "label": "shower head too low",
     "count": 18,
     "aliases": [
      "low shower head"
     ]
    },
    {
     "label": "no shelf for shampoo",
     "count": 12,
     "aliases": [
      "nowhere to put shampoo"
     ]
    },
    {
     "label": "curtain sticks to you",
     "count": 8,
     "aliases": [
      "shower curtain sticks"
     ]
    },
    {
     "label": "slippery tub",
     "count": 5,
     "aliases": [
      "slippery floor"
     ]
    },
    {
     "label": "tiny towels",
     "count": 3,
     "aliases": [
      "small towels"
     ]
    }
   ]
  },
  {
   "prompt": "Name something people screenshot instead of saving properly",
   "responses": [
    {
     "label": "A recipe",
     "count": 27,
     "aliases": [
      "recipe screenshot",
      "cooking instructions",
      "recipe photo",
      "food recipe"
     ]
    },
    {
     "label": "An address or directions",
     "count": 23,
     "aliases": [
      "directions screenshot",
      "address photo",
      "map screenshot",
      "location details"
     ]
    },
    {
     "label": "A confirmation code",
     "count": 18,
     "aliases": [
      "confirmation number",
      "booking code",
      "ticket code",
      "order confirmation"
     ]
    },
    {
     "label": "A meme",
     "count": 14,
     "aliases": [
      "funny meme",
      "meme image",
      "joke screenshot",
      "viral meme"
     ]
    },
    {
     "label": "A coupon",
     "count": 10,
     "aliases": [
      "discount code",
      "coupon code",
      "promo code",
      "deal screenshot"
     ]
    },
    {
     "label": "A conversation",
     "count": 8,
     "aliases": [
      "text conversation",
      "chat screenshot",
      "message thread",
      "DM screenshot"
     ]
    }
   ]
  },
  {
   "prompt": "Name something that makes an open-plan office unbearable by 3 p.m.",
   "responses": [
    {
     "label": "loud calls",
     "count": 25,
     "aliases": [
      "speakerphone calls"
     ]
    },
    {
     "label": "food smells",
     "count": 20,
     "aliases": [
      "microwave smells"
     ]
    },
    {
     "label": "cold air conditioning",
     "count": 17,
     "aliases": [
      "freezing ac"
     ]
    },
    {
     "label": "chatty coworker",
     "count": 15,
     "aliases": [
      "talkative coworker"
     ]
    },
    {
     "label": "keyboard clicking",
     "count": 9,
     "aliases": [
      "loud typing"
     ]
    },
    {
     "label": "meetings spilling over",
     "count": 8,
     "aliases": [
      "nearby meetings"
     ]
    },
    {
     "label": "bright lights",
     "count": 6,
     "aliases": [
      "fluorescent lights"
     ]
    }
   ]
  },
  {
   "prompt": "Name an animated movie you'd show a kid who says old movies are boring",
   "responses": [
    {
     "label": "Toy Story",
     "count": 22,
     "aliases": [
      "Toy Story 1"
     ]
    },
    {
     "label": "Shrek",
     "count": 19,
     "aliases": [
      "Shrek 1"
     ]
    },
    {
     "label": "The Lion King",
     "count": 18,
     "aliases": [
      "Lion King"
     ]
    },
    {
     "label": "Finding Nemo",
     "count": 15,
     "aliases": []
    },
    {
     "label": "Spider-Man Into the Spider-Verse",
     "count": 12,
     "aliases": [
      "Spider-Verse",
      "Into the Spider-Verse"
     ]
    },
    {
     "label": "Coco",
     "count": 8,
     "aliases": [
      "Coco Pixar"
     ]
    },
    {
     "label": "Spirited Away",
     "count": 6,
     "aliases": [
      "Spirited Away Ghibli"
     ]
    }
   ]
  },
  {
   "prompt": "Name a small favor that makes neighbors like you",
   "responses": [
    {
     "label": "bring in their trash bins",
     "count": 22,
     "aliases": [
      "take bins in"
     ]
    },
    {
     "label": "water plants while they are away",
     "count": 20,
     "aliases": [
      "water plants"
     ]
    },
    {
     "label": "shovel their walkway",
     "count": 18,
     "aliases": [
      "shovel sidewalk"
     ]
    },
    {
     "label": "share baked goods",
     "count": 16,
     "aliases": [
      "bring cookies"
     ]
    },
    {
     "label": "watch for packages",
     "count": 11,
     "aliases": [
      "grab packages"
     ]
    },
    {
     "label": "lend a tool",
     "count": 8,
     "aliases": [
      "lend tools"
     ]
    },
    {
     "label": "jump start their car",
     "count": 5,
     "aliases": [
      "jump their car"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name something people buy at a hardware store and use only once",
   "responses": [
    {
     "label": "Stud finder",
     "count": 35,
     "aliases": [
      "stud detector",
      "wall scanner"
     ]
    },
    {
     "label": "Caulk gun",
     "count": 26,
     "aliases": [
      "caulking gun",
      "sealant gun"
     ]
    },
    {
     "label": "Paint roller tray",
     "count": 17,
     "aliases": [
      "roller tray",
      "paint tray"
     ]
    },
    {
     "label": "Allen wrench set",
     "count": 11,
     "aliases": [
      "hex keys",
      "Allen keys"
     ]
    },
    {
     "label": "Pipe wrench",
     "count": 7,
     "aliases": [
      "plumbing wrench",
      "monkey wrench"
     ]
    },
    {
     "label": "Tile cutter",
     "count": 4,
     "aliases": [
      "tile saw",
      "tile snapper"
     ]
    }
   ]
  },
  {
   "prompt": "Name a store whose fans defend it like a sports team",
   "responses": [
    {
     "label": "costco",
     "count": 32,
     "aliases": [
      "costco wholesale"
     ]
    },
    {
     "label": "trader joe's",
     "count": 24,
     "aliases": []
    },
    {
     "label": "target",
     "count": 18,
     "aliases": [
      "target store"
     ]
    },
    {
     "label": "ikea",
     "count": 12,
     "aliases": []
    },
    {
     "label": "apple store",
     "count": 7,
     "aliases": [
      "apple"
     ]
    },
    {
     "label": "aldi",
     "count": 4,
     "aliases": []
    },
    {
     "label": "buc-ee's",
     "count": 3,
     "aliases": [
      "buc ees"
     ]
    }
   ]
  },
  {
   "prompt": "Name something that ruins a cast iron skillet's seasoning",
   "responses": [
    {
     "label": "soaking it in the sink",
     "count": 30,
     "aliases": [
      "soaking in water"
     ]
    },
    {
     "label": "putting it in the dishwasher",
     "count": 24,
     "aliases": [
      "dishwasher"
     ]
    },
    {
     "label": "scrubbing with steel wool",
     "count": 18,
     "aliases": [
      "steel wool"
     ]
    },
    {
     "label": "cooking acidic tomatoes",
     "count": 12,
     "aliases": [
      "acidic food",
      "tomatoes"
     ]
    },
    {
     "label": "leaving it wet",
     "count": 8,
     "aliases": [
      "not drying it"
     ]
    },
    {
     "label": "harsh dish soap",
     "count": 5,
     "aliases": [
      "dish soap"
     ]
    },
    {
     "label": "letting rust sit on it",
     "count": 3,
     "aliases": [
      "rust"
     ]
    }
   ]
  },
  {
   "prompt": "Name a food people eat after a workout for protein",
   "responses": [
    {
     "label": "Chicken breast",
     "count": 27,
     "aliases": [
      "grilled chicken",
      "chicken",
      "lean chicken",
      "chicken meat"
     ]
    },
    {
     "label": "Protein shake",
     "count": 22,
     "aliases": [
      "protein drink",
      "whey shake",
      "shake after gym",
      "protein smoothie"
     ]
    },
    {
     "label": "Eggs",
     "count": 19,
     "aliases": [
      "boiled eggs",
      "scrambled eggs",
      "egg whites",
      "hard boiled eggs"
     ]
    },
    {
     "label": "Greek yogurt",
     "count": 14,
     "aliases": [
      "yogurt",
      "Greek yoghurt",
      "protein yogurt",
      "yogurt cup"
     ]
    },
    {
     "label": "Tuna",
     "count": 10,
     "aliases": [
      "canned tuna",
      "tuna packet",
      "tuna fish",
      "tuna salad"
     ]
    },
    {
     "label": "Cottage cheese",
     "count": 8,
     "aliases": [
      "cottage cheese cup",
      "curd cheese",
      "low fat cottage cheese",
      "cottage cheese bowl"
     ]
    }
   ]
  },
  {
   "prompt": "Name a tool homeowners borrow because they rarely use it",
   "responses": [
    {
     "label": "Ladder",
     "count": 25,
     "aliases": [
      "extension ladder",
      "step ladder",
      "tall ladder",
      "borrow a ladder"
     ]
    },
    {
     "label": "Pressure washer",
     "count": 22,
     "aliases": [
      "power washer",
      "pressure washing machine",
      "jet washer",
      "power washing tool"
     ]
    },
    {
     "label": "Stud finder",
     "count": 19,
     "aliases": [
      "wall stud detector",
      "stud sensor",
      "stud locator",
      "finding studs tool"
     ]
    },
    {
     "label": "Tile saw",
     "count": 15,
     "aliases": [
      "wet saw",
      "tile cutter",
      "tile cutting saw",
      "ceramic tile saw"
     ]
    },
    {
     "label": "Drain snake",
     "count": 11,
     "aliases": [
      "plumbing snake",
      "drain auger",
      "pipe snake",
      "clog snake"
     ]
    },
    {
     "label": "Carpet cleaner",
     "count": 8,
     "aliases": [
      "carpet shampooer",
      "rug cleaner",
      "steam cleaner for carpet",
      "carpet washing machine"
     ]
    }
   ]
  },
  {
   "prompt": "Name an item that disappears from an office break-room fridge",
   "responses": [
    {
     "label": "labeled leftovers",
     "count": 22,
     "aliases": [
      "leftovers"
     ]
    },
    {
     "label": "soda",
     "count": 19,
     "aliases": [
      "pop",
      "cans of soda"
     ]
    },
    {
     "label": "coffee creamer",
     "count": 18,
     "aliases": [
      "creamer"
     ]
    },
    {
     "label": "yogurt",
     "count": 15,
     "aliases": []
    },
    {
     "label": "someone's lunch bag",
     "count": 12,
     "aliases": [
      "lunch bag",
      "lunch"
     ]
    },
    {
     "label": "condiments",
     "count": 8,
     "aliases": [
      "hot sauce"
     ]
    },
    {
     "label": "birthday cake",
     "count": 6,
     "aliases": [
      "cake"
     ]
    }
   ]
  },
  {
   "prompt": "Name a purchase people hide the receipt for",
   "responses": [
    {
     "label": "expensive shoes",
     "count": 22,
     "aliases": [
      "shoes"
     ]
    },
    {
     "label": "video game",
     "count": 20,
     "aliases": [
      "game"
     ]
    },
    {
     "label": "jewelry",
     "count": 18,
     "aliases": []
    },
    {
     "label": "concert tickets",
     "count": 16,
     "aliases": [
      "tickets"
     ]
    },
    {
     "label": "designer bag",
     "count": 11,
     "aliases": [
      "handbag"
     ]
    },
    {
     "label": "hobby gear",
     "count": 8,
     "aliases": [
      "hobby equipment"
     ]
    },
    {
     "label": "fast food",
     "count": 5,
     "aliases": [
      "takeout"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name a class assignment students put off until the last weekend",
   "responses": [
    {
     "label": "research paper",
     "count": 34,
     "aliases": [
      "term paper",
      "paper"
     ]
    },
    {
     "label": "group project",
     "count": 24,
     "aliases": [
      "group presentation"
     ]
    },
    {
     "label": "assigned reading",
     "count": 15,
     "aliases": [
      "reading"
     ]
    },
    {
     "label": "presentation slides",
     "count": 11,
     "aliases": [
      "slides",
      "powerpoint"
     ]
    },
    {
     "label": "lab report",
     "count": 7,
     "aliases": [
      "lab writeup"
     ]
    },
    {
     "label": "book report",
     "count": 5,
     "aliases": [
      "book review"
     ]
    },
    {
     "label": "study guide",
     "count": 4,
     "aliases": [
      "studying"
     ]
    }
   ]
  },
  {
   "prompt": "Name a reason people mute a group chat",
   "responses": [
    {
     "label": "Too many messages",
     "count": 32,
     "aliases": [
      "message overload",
      "constant messages",
      "chat blowing up",
      "endless texts"
     ]
    },
    {
     "label": "Notifications at night",
     "count": 23,
     "aliases": [
      "late night pings",
      "buzzing at night",
      "overnight notifications",
      "messages while sleeping"
     ]
    },
    {
     "label": "Too many memes",
     "count": 18,
     "aliases": [
      "meme spam",
      "constant memes",
      "joke overload",
      "meme flood"
     ]
    },
    {
     "label": "Arguments in the chat",
     "count": 12,
     "aliases": [
      "people fighting",
      "chat drama",
      "heated arguments",
      "group conflict"
     ]
    },
    {
     "label": "Work messages after hours",
     "count": 9,
     "aliases": [
      "after hours work chat",
      "boss messaging late",
      "work talk at home",
      "off duty messages"
     ]
    },
    {
     "label": "Spoilers",
     "count": 6,
     "aliases": [
      "show spoilers",
      "game spoilers",
      "plot reveals",
      "spoiling results"
     ]
    }
   ]
  },
  {
   "prompt": "Name a reason a kid gets sent to the school nurse",
   "responses": [
    {
     "label": "stomachache",
     "count": 30,
     "aliases": [
      "stomach ache",
      "tummy ache"
     ]
    },
    {
     "label": "scraped knee",
     "count": 24,
     "aliases": [
      "scraped knees"
     ]
    },
    {
     "label": "headache",
     "count": 18,
     "aliases": []
    },
    {
     "label": "fever",
     "count": 12,
     "aliases": []
    },
    {
     "label": "nosebleed",
     "count": 8,
     "aliases": [
      "bloody nose"
     ]
    },
    {
     "label": "threw up",
     "count": 5,
     "aliases": [
      "vomiting"
     ]
    },
    {
     "label": "loose tooth",
     "count": 3,
     "aliases": [
      "lost tooth"
     ]
    }
   ]
  },
  {
   "prompt": "Name an animated movie set mostly underwater",
   "responses": [
    {
     "label": "Finding Nemo",
     "count": 27,
     "aliases": [
      "Nemo underwater film",
      "Pixar ocean film",
      "Marlin search movie",
      "Nemo movie"
     ]
    },
    {
     "label": "The Little Mermaid",
     "count": 23,
     "aliases": [
      "Little Mermaid",
      "Ariel movie",
      "Disney mermaid film",
      "Mermaid animated film"
     ]
    },
    {
     "label": "Finding Dory",
     "count": 18,
     "aliases": [
      "Dory underwater film",
      "Pixar Dory movie",
      "Dory sequel ocean",
      "Finding Dory film"
     ]
    },
    {
     "label": "Shark Tale",
     "count": 14,
     "aliases": [
      "Shark Tale movie",
      "DreamWorks shark film",
      "Oscar fish movie",
      "Shark Tale animated"
     ]
    },
    {
     "label": "The SpongeBob SquarePants Movie",
     "count": 10,
     "aliases": [
      "SpongeBob movie",
      "SpongeBob film",
      "Bikini Bottom movie",
      "SpongeBob SquarePants film"
     ]
    },
    {
     "label": "Atlantis: The Lost Empire",
     "count": 8,
     "aliases": [
      "Atlantis Disney film",
      "Lost Empire movie",
      "Disney Atlantis",
      "Atlantis animated movie"
     ]
    }
   ]
  },
  {
   "prompt": "Name a celebrity family with multiple famous siblings",
   "responses": [
    {
     "label": "The Kardashians",
     "count": 25,
     "aliases": [
      "Kardashian family",
      "Kardashian sisters",
      "Kardashian Jenner family",
      "Kim and sisters"
     ]
    },
    {
     "label": "The Hemsworth brothers",
     "count": 23,
     "aliases": [
      "Hemsworth brothers",
      "Chris and Liam Hemsworth",
      "Hemsworth siblings",
      "Thor brothers"
     ]
    },
    {
     "label": "The Jonas Brothers",
     "count": 18,
     "aliases": [
      "Jonas brothers",
      "Nick Joe and Kevin",
      "Jonas siblings",
      "Jo Bros"
     ]
    },
    {
     "label": "The Olsen sisters",
     "count": 15,
     "aliases": [
      "Olsen twins",
      "Mary Kate and Ashley",
      "Olsen siblings",
      "Elizabeth Olsen sisters"
     ]
    },
    {
     "label": "The Wayans family",
     "count": 11,
     "aliases": [
      "Wayans brothers",
      "Wayans siblings",
      "Marlon and Damon Wayans",
      "Wayans comedy family"
     ]
    },
    {
     "label": "The Baldwin brothers",
     "count": 8,
     "aliases": [
      "Baldwin brothers",
      "Alec and Stephen Baldwin",
      "Baldwin siblings",
      "Baldwin family"
     ]
    }
   ]
  },
  {
   "prompt": "Name a racing video game series people grew up playing",
   "responses": [
    {
     "label": "mario kart",
     "count": 22,
     "aliases": [
      "mario kart game"
     ]
    },
    {
     "label": "gran turismo",
     "count": 19,
     "aliases": [
      "gran turismo game"
     ]
    },
    {
     "label": "forza",
     "count": 16,
     "aliases": [
      "forza horizon",
      "forza motorsport"
     ]
    },
    {
     "label": "need for speed",
     "count": 15,
     "aliases": [
      "nfs"
     ]
    },
    {
     "label": "burnout",
     "count": 11,
     "aliases": [
      "burnout paradise"
     ]
    },
    {
     "label": "twisted metal",
     "count": 10,
     "aliases": [
      "twisted metal game"
     ]
    },
    {
     "label": "f-zero",
     "count": 7,
     "aliases": [
      "f zero"
     ]
    }
   ]
  },
  {
   "prompt": "Name something drivers do differently during the first icy morning of winter",
   "responses": [
    {
     "label": "Slow down",
     "count": 22,
     "aliases": [
      "drive slower",
      "reduce speed",
      "ease off gas",
      "take it slow"
     ]
    },
    {
     "label": "Leave earlier",
     "count": 19,
     "aliases": [
      "start earlier",
      "allow extra time",
      "head out early",
      "extra travel time"
     ]
    },
    {
     "label": "Scrape the windshield",
     "count": 18,
     "aliases": [
      "clear ice off windshield",
      "de-ice windshield",
      "scrape windows",
      "clear frost"
     ]
    },
    {
     "label": "Leave more following distance",
     "count": 16,
     "aliases": [
      "space between cars",
      "increase gap",
      "stay back from cars",
      "more room to stop"
     ]
    },
    {
     "label": "Avoid bridges",
     "count": 14,
     "aliases": [
      "skip icy bridges",
      "avoid overpasses",
      "stay off bridges",
      "route around bridges"
     ]
    },
    {
     "label": "Warm up the car",
     "count": 11,
     "aliases": [
      "idle car to warm",
      "defrost car",
      "heat car before driving",
      "warm engine"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name a snack you'd sneak into a theater in a coat pocket",
   "responses": [
    {
     "label": "candy",
     "count": 34,
     "aliases": [
      "movie candy"
     ]
    },
    {
     "label": "chocolate",
     "count": 24,
     "aliases": [
      "chocolate bar"
     ]
    },
    {
     "label": "granola bar",
     "count": 15,
     "aliases": [
      "protein bar"
     ]
    },
    {
     "label": "nuts",
     "count": 11,
     "aliases": [
      "trail mix"
     ]
    },
    {
     "label": "gum",
     "count": 7,
     "aliases": [
      "chewing gum"
     ]
    },
    {
     "label": "cookies",
     "count": 5,
     "aliases": [
      "cookie"
     ]
    },
    {
     "label": "a soda can",
     "count": 4,
     "aliases": [
      "soda",
      "can of soda"
     ]
    }
   ]
  },
  {
   "prompt": "Name a hand-drawn animated film families still put on for movie night",
   "responses": [
    {
     "label": "The Lion King",
     "count": 32,
     "aliases": [
      "Lion King",
      "Disney Lion King"
     ]
    },
    {
     "label": "Aladdin",
     "count": 23,
     "aliases": [
      "Disney Aladdin",
      "Aladdin animated"
     ]
    },
    {
     "label": "Beauty and the Beast",
     "count": 17,
     "aliases": [
      "Disney Beauty and the Beast",
      "Belle and Beast film"
     ]
    },
    {
     "label": "Mulan",
     "count": 12,
     "aliases": [
      "Disney Mulan",
      "Mulan animated"
     ]
    },
    {
     "label": "Lilo & Stitch",
     "count": 8,
     "aliases": [
      "Lilo and Stitch",
      "Stitch movie"
     ]
    },
    {
     "label": "The Princess and the Frog",
     "count": 5,
     "aliases": [
      "Princess and the Frog",
      "Tiana movie"
     ]
    },
    {
     "label": "Tarzan",
     "count": 3,
     "aliases": [
      "Disney Tarzan",
      "Tarzan animated"
     ]
    }
   ]
  },
  {
   "prompt": "Name a reason a board game night ends early",
   "responses": [
    {
     "label": "someone flips the board",
     "count": 30,
     "aliases": [
      "flipped board"
     ]
    },
    {
     "label": "argument over the rules",
     "count": 24,
     "aliases": [
      "rules argument"
     ]
    },
    {
     "label": "game runs too long",
     "count": 18,
     "aliases": [
      "too long"
     ]
    },
    {
     "label": "a player is eliminated early",
     "count": 12,
     "aliases": [
      "early elimination"
     ]
    },
    {
     "label": "someone has to leave",
     "count": 8,
     "aliases": [
      "someone leaves"
     ]
    },
    {
     "label": "pieces go missing",
     "count": 5,
     "aliases": [
      "missing pieces"
     ]
    },
    {
     "label": "a sore loser quits",
     "count": 3,
     "aliases": [
      "someone quits"
     ]
    }
   ]
  },
  {
   "prompt": "Name a celebrity couple who met on a film or TV set",
   "responses": [
    {
     "label": "Brad Pitt and Angelina Jolie",
     "count": 27,
     "aliases": [
      "Pitt and Jolie",
      "Angelina and Brad",
      "Mr and Mrs Smith couple",
      "Brangelina pair"
     ]
    },
    {
     "label": "Ryan Reynolds and Blake Lively",
     "count": 22,
     "aliases": [
      "Reynolds and Lively",
      "Blake and Ryan",
      "Green Lantern couple",
      "Ryan and Blake pair"
     ]
    },
    {
     "label": "Tom Holland and Zendaya",
     "count": 19,
     "aliases": [
      "Holland and Zendaya",
      "Zendaya and Tom",
      "Spider Man couple",
      "Tomdaya pair"
     ]
    },
    {
     "label": "Kit Harington and Rose Leslie",
     "count": 14,
     "aliases": [
      "Harington and Leslie",
      "Rose Leslie and Kit Harington",
      "Game of Thrones couple",
      "Jon and Ygritte actors"
     ]
    },
    {
     "label": "Penelope Cruz and Javier Bardem",
     "count": 10,
     "aliases": [
      "Cruz and Bardem",
      "Javier Bardem and Penelope Cruz",
      "Penelope and Javier",
      "Spanish actor couple"
     ]
    },
    {
     "label": "Ashton Kutcher and Mila Kunis",
     "count": 8,
     "aliases": [
      "Kutcher and Kunis",
      "Mila Kunis and Ashton Kutcher",
      "Ashton and Mila",
      "That 70s Show couple"
     ]
    }
   ]
  },
  {
   "prompt": "Name something in a bathroom that leaks more often than people expect",
   "responses": [
    {
     "label": "Toilet flapper or base",
     "count": 25,
     "aliases": [
      "toilet leak",
      "running toilet",
      "toilet seal",
      "flapper valve"
     ]
    },
    {
     "label": "Sink faucet",
     "count": 22,
     "aliases": [
      "bathroom faucet",
      "dripping sink tap",
      "faucet drip",
      "vanity faucet"
     ]
    },
    {
     "label": "Shower head",
     "count": 19,
     "aliases": [
      "showerhead leak",
      "dripping shower",
      "shower fixture",
      "leaky shower head"
     ]
    },
    {
     "label": "Tub drain",
     "count": 15,
     "aliases": [
      "bathtub drain",
      "tub drain leak",
      "drain under tub",
      "bath drain"
     ]
    },
    {
     "label": "Supply line",
     "count": 11,
     "aliases": [
      "water supply hose",
      "toilet supply line",
      "sink supply line",
      "flexible water line"
     ]
    },
    {
     "label": "Caulk seal around tub",
     "count": 8,
     "aliases": [
      "tub caulking",
      "shower caulk",
      "sealant around bath",
      "caulked edge"
     ]
    }
   ]
  },
  {
   "prompt": "Name a roadside food stop people drive out of their way for",
   "responses": [
    {
     "label": "in-n-out",
     "count": 22,
     "aliases": [
      "in n out",
      "in-n-out burger"
     ]
    },
    {
     "label": "chick-fil-a",
     "count": 19,
     "aliases": [
      "chick fil a"
     ]
    },
    {
     "label": "whataburger",
     "count": 16,
     "aliases": [
      "whataburger restaurant"
     ]
    },
    {
     "label": "culver's",
     "count": 14,
     "aliases": []
    },
    {
     "label": "raising cane's",
     "count": 13,
     "aliases": [
      "canes"
     ]
    },
    {
     "label": "shake shack",
     "count": 9,
     "aliases": [
      "shakeshack"
     ]
    },
    {
     "label": "buc-ee's",
     "count": 7,
     "aliases": [
      "buc ees"
     ]
    }
   ]
  },
  {
   "prompt": "Name a video game world players wish they could visit in real life",
   "responses": [
    {
     "label": "Hyrule",
     "count": 22,
     "aliases": [
      "Zelda world",
      "Kingdom of Hyrule",
      "Link world",
      "Hyrule kingdom"
     ]
    },
    {
     "label": "The Pokemon world",
     "count": 19,
     "aliases": [
      "Pokemon region",
      "Kanto",
      "world of Pokemon",
      "Pokemon universe"
     ]
    },
    {
     "label": "Mushroom Kingdom",
     "count": 18,
     "aliases": [
      "Mario world",
      "Mushroom Kingdom world",
      "Mario kingdom",
      "Princess Peach kingdom"
     ]
    },
    {
     "label": "Skyrim",
     "count": 16,
     "aliases": [
      "Skyrim province",
      "Elder Scrolls Skyrim",
      "Dragonborn world",
      "Tamriel Skyrim"
     ]
    },
    {
     "label": "Animal Crossing island",
     "count": 14,
     "aliases": [
      "Animal Crossing town",
      "AC island",
      "villager island",
      "Nook island"
     ]
    },
    {
     "label": "Pelican Town",
     "count": 11,
     "aliases": [
      "Stardew Valley town",
      "Stardew farm town",
      "Pelican Town Stardew",
      "Stardew Valley world"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name a movie car everyone recognizes on sight",
   "responses": [
    {
     "label": "batmobile",
     "count": 34,
     "aliases": [
      "batman car"
     ]
    },
    {
     "label": "delorean",
     "count": 22,
     "aliases": [
      "back to the future car"
     ]
    },
    {
     "label": "herbie",
     "count": 16,
     "aliases": [
      "herbie the love bug"
     ]
    },
    {
     "label": "mystery machine",
     "count": 12,
     "aliases": [
      "scooby doo van"
     ]
    },
    {
     "label": "ecto-1",
     "count": 7,
     "aliases": [
      "ghostbusters car",
      "ecto 1"
     ]
    },
    {
     "label": "kitt",
     "count": 5,
     "aliases": [
      "knight rider car"
     ]
    },
    {
     "label": "lightning mcqueen",
     "count": 4,
     "aliases": [
      "mcqueen"
     ]
    }
   ]
  },
  {
   "prompt": "Name a keepsake players take home from a championship win",
   "responses": [
    {
     "label": "Championship ring",
     "count": 32,
     "aliases": [
      "title ring",
      "winner ring",
      "championship jewelry",
      "ring ceremony ring"
     ]
    },
    {
     "label": "Game ball",
     "count": 23,
     "aliases": [
      "championship game ball",
      "final game ball",
      "winning ball",
      "match ball keepsake"
     ]
    },
    {
     "label": "Game-worn jersey",
     "count": 18,
     "aliases": [
      "winning jersey",
      "championship jersey",
      "worn uniform top",
      "finals jersey"
     ]
    },
    {
     "label": "Piece of the net",
     "count": 12,
     "aliases": [
      "cut net piece",
      "basketball net strand",
      "net cutting keepsake",
      "championship net"
     ]
    },
    {
     "label": "Champion hat",
     "count": 9,
     "aliases": [
      "championship cap",
      "title hat",
      "winner cap",
      "locker room hat"
     ]
    },
    {
     "label": "Confetti from the celebration",
     "count": 6,
     "aliases": [
      "championship confetti",
      "celebration confetti",
      "saved confetti",
      "title confetti"
     ]
    }
   ]
  },
  {
   "prompt": "Name something that ruins a movie theater seat experience",
   "responses": [
    {
     "label": "sticky floor",
     "count": 30,
     "aliases": [
      "sticky floors"
     ]
    },
    {
     "label": "seat that will not recline",
     "count": 24,
     "aliases": [
      "broken recliner"
     ]
    },
    {
     "label": "person kicking your seat",
     "count": 18,
     "aliases": [
      "seat kicker",
      "kicked seat"
     ]
    },
    {
     "label": "loud chewer nearby",
     "count": 12,
     "aliases": [
      "loud chewing"
     ]
    },
    {
     "label": "phone screen glowing",
     "count": 8,
     "aliases": [
      "phone light"
     ]
    },
    {
     "label": "armrest hog",
     "count": 5,
     "aliases": [
      "armrest hogging"
     ]
    },
    {
     "label": "tall person in front",
     "count": 3,
     "aliases": [
      "blocked view"
     ]
    }
   ]
  },
  {
   "prompt": "Name something a good boss does during a busy week",
   "responses": [
    {
     "label": "Prioritizes the task list",
     "count": 27,
     "aliases": [
      "sets priorities",
      "ranks urgent work",
      "clarifies top tasks",
      "focuses team workload"
     ]
    },
    {
     "label": "Shields team from extra meetings",
     "count": 23,
     "aliases": [
      "cancels meetings",
      "blocks meeting invites",
      "protects focus time",
      "reduces meeting load"
     ]
    },
    {
     "label": "Brings food for the team",
     "count": 18,
     "aliases": [
      "orders lunch",
      "brings snacks",
      "feeds staff",
      "coffee and food run"
     ]
    },
    {
     "label": "Checks in on workload",
     "count": 14,
     "aliases": [
      "asks about capacity",
      "workload check in",
      "monitors burnout",
      "checks stress levels"
     ]
    },
    {
     "label": "Approves extra help",
     "count": 10,
     "aliases": [
      "brings in support",
      "approves overtime help",
      "adds staff",
      "gets temporary help"
     ]
    },
    {
     "label": "Cancels nonessential work",
     "count": 8,
     "aliases": [
      "postpones low priority tasks",
      "cuts busywork",
      "delays optional projects",
      "removes extra tasks"
     ]
    }
   ]
  },
  {
   "prompt": "Name a small habit that can make a partner feel appreciated",
   "responses": [
    {
     "label": "Making their coffee",
     "count": 25,
     "aliases": [
      "coffee in morning",
      "bringing coffee",
      "making tea or coffee",
      "morning drink ready"
     ]
    },
    {
     "label": "Remembering their favorites",
     "count": 23,
     "aliases": [
      "remembering favorite food",
      "knowing preferences",
      "remembering small likes",
      "favorite snack remembered"
     ]
    },
    {
     "label": "Texting good morning",
     "count": 18,
     "aliases": [
      "morning text",
      "good morning message",
      "daily check in text",
      "wake up text"
     ]
    },
    {
     "label": "Doing a chore unasked",
     "count": 15,
     "aliases": [
      "helping without asking",
      "unprompted chore",
      "taking out trash unasked",
      "surprise help at home"
     ]
    },
    {
     "label": "Listening without checking a phone",
     "count": 11,
     "aliases": [
      "phone free listening",
      "full attention",
      "listening attentively",
      "being present in conversation"
     ]
    },
    {
     "label": "Leaving little notes",
     "count": 8,
     "aliases": [
      "love notes",
      "sticky notes",
      "handwritten notes",
      "notes in lunch"
     ]
    }
   ]
  },
  {
   "prompt": "Name a TV show fans kept alive by posting about it online",
   "responses": [
    {
     "label": "brooklyn nine-nine",
     "count": 22,
     "aliases": [
      "brooklyn 99"
     ]
    },
    {
     "label": "community",
     "count": 19,
     "aliases": [
      "community tv"
     ]
    },
    {
     "label": "lucifer",
     "count": 17,
     "aliases": [
      "lucifer tv"
     ]
    },
    {
     "label": "arrested development",
     "count": 13,
     "aliases": [
      "arrested development tv"
     ]
    },
    {
     "label": "firefly",
     "count": 12,
     "aliases": [
      "firefly tv"
     ]
    },
    {
     "label": "sense8",
     "count": 10,
     "aliases": [
      "sense 8"
     ]
    },
    {
     "label": "veronica mars",
     "count": 7,
     "aliases": [
      "veronica mars tv"
     ]
    }
   ]
  },
  {
   "prompt": "Name something people bring inside before a hard freeze",
   "responses": [
    {
     "label": "Potted plants",
     "count": 22,
     "aliases": [
      "houseplants outside",
      "potted flowers",
      "plant pots",
      "container plants"
     ]
    },
    {
     "label": "Pets",
     "count": 19,
     "aliases": [
      "dogs and cats",
      "outdoor pets",
      "animals inside",
      "pet animals"
     ]
    },
    {
     "label": "Garden hoses",
     "count": 18,
     "aliases": [
      "water hoses",
      "hose pipes",
      "outdoor hoses",
      "rubber hoses"
     ]
    },
    {
     "label": "Patio cushions",
     "count": 16,
     "aliases": [
      "outdoor cushions",
      "deck chair cushions",
      "patio furniture pads",
      "porch cushions"
     ]
    },
    {
     "label": "Sensitive herbs",
     "count": 14,
     "aliases": [
      "herb pots",
      "basil plants",
      "tender herbs",
      "herb containers"
     ]
    },
    {
     "label": "Water toys",
     "count": 11,
     "aliases": [
      "sprinkler toys",
      "pool toys",
      "water guns",
      "inflatable pool toys"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name something people eat before a morning workout",
   "responses": [
    {
     "label": "banana",
     "count": 34,
     "aliases": [
      "bananas"
     ]
    },
    {
     "label": "oatmeal",
     "count": 22,
     "aliases": [
      "oats"
     ]
    },
    {
     "label": "toast",
     "count": 16,
     "aliases": [
      "piece of toast"
     ]
    },
    {
     "label": "eggs",
     "count": 11,
     "aliases": [
      "scrambled eggs"
     ]
    },
    {
     "label": "protein shake",
     "count": 8,
     "aliases": [
      "protein drink"
     ]
    },
    {
     "label": "yogurt",
     "count": 5,
     "aliases": [
      "greek yogurt"
     ]
    },
    {
     "label": "coffee",
     "count": 4,
     "aliases": [
      "cup of coffee"
     ]
    }
   ]
  },
  {
   "prompt": "Name a reason people cancel a streaming service after a free trial",
   "responses": [
    {
     "label": "too expensive",
     "count": 32,
     "aliases": [
      "price",
      "cost too much"
     ]
    },
    {
     "label": "nothing good to watch",
     "count": 20,
     "aliases": [
      "no good shows",
      "boring selection"
     ]
    },
    {
     "label": "too many subscriptions",
     "count": 17,
     "aliases": [
      "too many services",
      "subscription overload"
     ]
    },
    {
     "label": "finished the show they wanted",
     "count": 13,
     "aliases": [
      "done with the series",
      "watched what they came for"
     ]
    },
    {
     "label": "too many ads",
     "count": 9,
     "aliases": [
      "commercials",
      "advertising"
     ]
    },
    {
     "label": "forgot they signed up",
     "count": 6,
     "aliases": [
      "forgot about it",
      "accidental signup"
     ]
    },
    {
     "label": "buffering and glitches",
     "count": 3,
     "aliases": [
      "poor quality",
      "app keeps crashing"
     ]
    }
   ]
  },
  {
   "prompt": "Name something fans wear to show they picked a side",
   "responses": [
    {
     "label": "team jersey",
     "count": 30,
     "aliases": [
      "jersey"
     ]
    },
    {
     "label": "face paint",
     "count": 24,
     "aliases": []
    },
    {
     "label": "team hat",
     "count": 18,
     "aliases": [
      "hat",
      "cap"
     ]
    },
    {
     "label": "foam finger",
     "count": 12,
     "aliases": []
    },
    {
     "label": "team scarf",
     "count": 8,
     "aliases": [
      "scarf"
     ]
    },
    {
     "label": "matching team shirt",
     "count": 5,
     "aliases": [
      "team shirt"
     ]
    },
    {
     "label": "temporary tattoo",
     "count": 3,
     "aliases": [
      "tattoo sticker"
     ]
    }
   ]
  },
  {
   "prompt": "Name a healthy habit people track with a smartwatch",
   "responses": [
    {
     "label": "Daily steps",
     "count": 27,
     "aliases": [
      "step count",
      "steps per day",
      "walking steps",
      "step goal"
     ]
    },
    {
     "label": "Sleep duration",
     "count": 22,
     "aliases": [
      "sleep tracking",
      "hours slept",
      "sleep quality",
      "bedtime tracking"
     ]
    },
    {
     "label": "Heart rate",
     "count": 19,
     "aliases": [
      "pulse tracking",
      "heart beats",
      "resting heart rate",
      "heart rate zones"
     ]
    },
    {
     "label": "Workouts",
     "count": 14,
     "aliases": [
      "exercise sessions",
      "workout tracking",
      "training activity",
      "fitness sessions"
     ]
    },
    {
     "label": "Calories burned",
     "count": 10,
     "aliases": [
      "calorie burn",
      "active calories",
      "energy burned",
      "calories expended"
     ]
    },
    {
     "label": "Standing hours",
     "count": 8,
     "aliases": [
      "stand goal",
      "hourly standing",
      "stand ring",
      "standing time"
     ]
    }
   ]
  },
  {
   "prompt": "Name an app notification people ignore until it becomes urgent",
   "responses": [
    {
     "label": "Storage almost full",
     "count": 25,
     "aliases": [
      "storage warning",
      "phone storage full",
      "out of space alert",
      "storage notification"
     ]
    },
    {
     "label": "Software update available",
     "count": 22,
     "aliases": [
      "update reminder",
      "system update alert",
      "new version available",
      "upgrade notification"
     ]
    },
    {
     "label": "Low battery warning",
     "count": 19,
     "aliases": [
      "battery low alert",
      "charge phone warning",
      "low power notice",
      "battery notification"
     ]
    },
    {
     "label": "Subscription renewal reminder",
     "count": 15,
     "aliases": [
      "renewal notice",
      "subscription expiring",
      "auto renew alert",
      "billing reminder"
     ]
    },
    {
     "label": "Screen time report",
     "count": 11,
     "aliases": [
      "weekly screen time",
      "usage report",
      "phone usage summary",
      "screen time notification"
     ]
    },
    {
     "label": "Password expiring soon",
     "count": 8,
     "aliases": [
      "password expiration alert",
      "change password reminder",
      "login expiring notice",
      "credential expiry"
     ]
    }
   ]
  },
  {
   "prompt": "Name a video game coworkers play together after work",
   "responses": [
    {
     "label": "mario kart",
     "count": 22,
     "aliases": [
      "mario kart game"
     ]
    },
    {
     "label": "fortnite",
     "count": 19,
     "aliases": [
      "fortnite game"
     ]
    },
    {
     "label": "call of duty",
     "count": 16,
     "aliases": [
      "cod"
     ]
    },
    {
     "label": "among us",
     "count": 14,
     "aliases": [
      "among us game"
     ]
    },
    {
     "label": "rocket league",
     "count": 13,
     "aliases": [
      "rocket league game"
     ]
    },
    {
     "label": "minecraft",
     "count": 9,
     "aliases": [
      "minecraft game"
     ]
    },
    {
     "label": "valorant",
     "count": 7,
     "aliases": [
      "valorant game"
     ]
    }
   ]
  },
  {
   "prompt": "Name something people add to coffee to make it taste like dessert",
   "responses": [
    {
     "label": "flavored syrup",
     "count": 22,
     "aliases": [
      "vanilla syrup",
      "caramel syrup"
     ]
    },
    {
     "label": "sugar",
     "count": 17,
     "aliases": [
      "sweetener",
      "spoonful of sugar"
     ]
    },
    {
     "label": "whipped cream",
     "count": 15,
     "aliases": [
      "whip",
      "whipped topping"
     ]
    },
    {
     "label": "caramel",
     "count": 13,
     "aliases": [
      "caramel drizzle",
      "caramel sauce"
     ]
    },
    {
     "label": "chocolate",
     "count": 12,
     "aliases": [
      "mocha",
      "cocoa"
     ]
    },
    {
     "label": "flavored creamer",
     "count": 11,
     "aliases": [
      "sweet creamer",
      "french vanilla creamer"
     ]
    },
    {
     "label": "cinnamon",
     "count": 10,
     "aliases": [
      "cinnamon sprinkle",
      "nutmeg"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name something a cat knocks off a counter on purpose",
   "responses": [
    {
     "label": "glass",
     "count": 34,
     "aliases": [
      "drinking glass"
     ]
    },
    {
     "label": "keys",
     "count": 22,
     "aliases": [
      "key ring"
     ]
    },
    {
     "label": "pen",
     "count": 17,
     "aliases": [
      "pens"
     ]
    },
    {
     "label": "phone",
     "count": 10,
     "aliases": [
      "cell phone"
     ]
    },
    {
     "label": "plant",
     "count": 8,
     "aliases": [
      "potted plant"
     ]
    },
    {
     "label": "mug",
     "count": 5,
     "aliases": [
      "coffee mug"
     ]
    },
    {
     "label": "papers",
     "count": 4,
     "aliases": [
      "mail"
     ]
    }
   ]
  },
  {
   "prompt": "Name a video game character people dress up as for Halloween",
   "responses": [
    {
     "label": "mario",
     "count": 32,
     "aliases": [
      "super mario",
      "mario bros"
     ]
    },
    {
     "label": "link",
     "count": 22,
     "aliases": [
      "zelda hero",
      "link from zelda"
     ]
    },
    {
     "label": "pikachu",
     "count": 16,
     "aliases": [
      "pokemon pikachu",
      "electric mouse"
     ]
    },
    {
     "label": "sonic",
     "count": 12,
     "aliases": [
      "sonic the hedgehog",
      "blue hedgehog"
     ]
    },
    {
     "label": "lara croft",
     "count": 9,
     "aliases": [
      "tomb raider",
      "lara"
     ]
    },
    {
     "label": "master chief",
     "count": 5,
     "aliases": [
      "halo chief",
      "chief"
     ]
    },
    {
     "label": "pac-man",
     "count": 4,
     "aliases": [
      "yellow arcade character",
      "maze muncher"
     ]
    }
   ]
  },
  {
   "prompt": "Name a reason a concert encore feels fake",
   "responses": [
    {
     "label": "band never left the stage",
     "count": 30,
     "aliases": [
      "didnt leave stage"
     ]
    },
    {
     "label": "setlist was already posted",
     "count": 24,
     "aliases": [
      "known setlist"
     ]
    },
    {
     "label": "lights stay off right on cue",
     "count": 18,
     "aliases": [
      "planned lights"
     ]
    },
    {
     "label": "same encore every night",
     "count": 12,
     "aliases": [
      "same songs nightly"
     ]
    },
    {
     "label": "crowd is barely clapping",
     "count": 8,
     "aliases": [
      "weak applause"
     ]
    },
    {
     "label": "house music already playing",
     "count": 5,
     "aliases": [
      "house music"
     ]
    },
    {
     "label": "singer changes outfit too fast",
     "count": 3,
     "aliases": [
      "quick outfit change"
     ]
    }
   ]
  },
  {
   "prompt": "Name a classroom job elementary students fight to get",
   "responses": [
    {
     "label": "line leader",
     "count": 27,
     "aliases": [
      "front of the line",
      "line captain"
     ]
    },
    {
     "label": "door holder",
     "count": 21,
     "aliases": [
      "holding the door",
      "door monitor"
     ]
    },
    {
     "label": "board eraser",
     "count": 17,
     "aliases": [
      "whiteboard eraser",
      "chalkboard eraser"
     ]
    },
    {
     "label": "plant waterer",
     "count": 14,
     "aliases": [
      "watering plants",
      "class plant helper"
     ]
    },
    {
     "label": "paper passer",
     "count": 9,
     "aliases": [
      "passing out papers",
      "paper distributor"
     ]
    },
    {
     "label": "light switcher",
     "count": 7,
     "aliases": [
      "lights helper",
      "turning off lights"
     ]
    },
    {
     "label": "office messenger",
     "count": 5,
     "aliases": [
      "hall messenger",
      "note runner"
     ]
    }
   ]
  },
  {
   "prompt": "Name something raised to the rafters after a championship season",
   "responses": [
    {
     "label": "Championship banner",
     "count": 25,
     "aliases": [
      "title banner",
      "champions banner",
      "arena banner",
      "banner raising banner"
     ]
    },
    {
     "label": "Retired jersey number",
     "count": 23,
     "aliases": [
      "retired number banner",
      "jersey retirement banner",
      "honored number",
      "retired uniform number"
     ]
    },
    {
     "label": "Division title banner",
     "count": 18,
     "aliases": [
      "division banner",
      "conference banner",
      "division champions banner",
      "regular season banner"
     ]
    },
    {
     "label": "MVP banner",
     "count": 15,
     "aliases": [
      "most valuable player banner",
      "MVP honor banner",
      "player award banner",
      "season MVP banner"
     ]
    },
    {
     "label": "Team flag",
     "count": 11,
     "aliases": [
      "championship flag",
      "team pennant",
      "club flag raised",
      "victory flag"
     ]
    },
    {
     "label": "Trophy replica banner",
     "count": 8,
     "aliases": [
      "trophy banner",
      "championship trophy banner",
      "cup banner",
      "title trophy display"
     ]
    }
   ]
  },
  {
   "prompt": "Name a singer with a famous pet fans know by name",
   "responses": [
    {
     "label": "taylor swift",
     "count": 22,
     "aliases": [
      "taylor",
      "swift"
     ]
    },
    {
     "label": "ariana grande",
     "count": 19,
     "aliases": [
      "ariana",
      "grande"
     ]
    },
    {
     "label": "billie eilish",
     "count": 17,
     "aliases": [
      "billie",
      "eilish"
     ]
    },
    {
     "label": "lady gaga",
     "count": 13,
     "aliases": [
      "gaga"
     ]
    },
    {
     "label": "paris hilton",
     "count": 12,
     "aliases": [
      "paris",
      "hilton"
     ]
    },
    {
     "label": "miley cyrus",
     "count": 10,
     "aliases": [
      "miley",
      "cyrus"
     ]
    },
    {
     "label": "ed sheeran",
     "count": 7,
     "aliases": [
      "ed",
      "sheeran"
     ]
    }
   ]
  },
  {
   "prompt": "Name something that makes a tiny apartment feel bigger",
   "responses": [
    {
     "label": "mirrors",
     "count": 22,
     "aliases": [
      "big mirror",
      "wall mirror"
     ]
    },
    {
     "label": "light paint colors",
     "count": 16,
     "aliases": [
      "white walls",
      "bright paint"
     ]
    },
    {
     "label": "decluttering",
     "count": 15,
     "aliases": [
      "less stuff",
      "getting rid of clutter"
     ]
    },
    {
     "label": "multifunctional furniture",
     "count": 14,
     "aliases": [
      "storage ottoman",
      "folding furniture"
     ]
    },
    {
     "label": "vertical storage",
     "count": 12,
     "aliases": [
      "shelves up high",
      "tall shelves"
     ]
    },
    {
     "label": "natural light",
     "count": 11,
     "aliases": [
      "big windows",
      "open curtains"
     ]
    },
    {
     "label": "minimal furniture",
     "count": 10,
     "aliases": [
      "fewer pieces",
      "open floor space"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name something a bridesmaid keeps in her clutch besides her phone",
   "responses": [
    {
     "label": "lipstick",
     "count": 34,
     "aliases": [
      "lip gloss"
     ]
    },
    {
     "label": "tissues",
     "count": 25,
     "aliases": [
      "tissue"
     ]
    },
    {
     "label": "mints",
     "count": 17,
     "aliases": [
      "breath mints"
     ]
    },
    {
     "label": "bobby pins",
     "count": 11,
     "aliases": [
      "hair pins"
     ]
    },
    {
     "label": "safety pins",
     "count": 6,
     "aliases": []
    },
    {
     "label": "bandages",
     "count": 4,
     "aliases": [
      "band aids"
     ]
    },
    {
     "label": "pain reliever",
     "count": 3,
     "aliases": [
      "advil",
      "tylenol"
     ]
    }
   ]
  },
  {
   "prompt": "Name a song played at almost every Fourth of July fireworks show",
   "responses": [
    {
     "label": "firework",
     "count": 32,
     "aliases": [
      "katy perry firework",
      "baby you're a firework"
     ]
    },
    {
     "label": "born in the u.s.a.",
     "count": 21,
     "aliases": [
      "springsteen song",
      "bruce springsteen hit"
     ]
    },
    {
     "label": "god bless america",
     "count": 16,
     "aliases": [
      "irving berlin song",
      "bless america"
     ]
    },
    {
     "label": "party in the u.s.a.",
     "count": 12,
     "aliases": [
      "miley cyrus song",
      "hands up song"
     ]
    },
    {
     "label": "american girl",
     "count": 9,
     "aliases": [
      "tom petty song",
      "petty american girl"
     ]
    },
    {
     "label": "stars and stripes forever",
     "count": 6,
     "aliases": [
      "sousa march",
      "stars and stripes"
     ]
    },
    {
     "label": "proud to be an american",
     "count": 4,
     "aliases": [
      "lee greenwood song",
      "god bless the usa"
     ]
    }
   ]
  },
  {
   "prompt": "Name a reason you knock on a neighbor's door after dinner",
   "responses": [
    {
     "label": "package delivered to the wrong house",
     "count": 30,
     "aliases": [
      "wrong delivery",
      "package"
     ]
    },
    {
     "label": "borrow sugar",
     "count": 24,
     "aliases": [
      "borrow an ingredient"
     ]
    },
    {
     "label": "their car lights are on",
     "count": 18,
     "aliases": [
      "car lights left on"
     ]
    },
    {
     "label": "loud music",
     "count": 12,
     "aliases": [
      "ask to turn music down"
     ]
    },
    {
     "label": "their pet got out",
     "count": 8,
     "aliases": [
      "loose pet"
     ]
    },
    {
     "label": "water leak",
     "count": 5,
     "aliases": [
      "leak"
     ]
    },
    {
     "label": "invite them over",
     "count": 3,
     "aliases": [
      "invitation"
     ]
    }
   ]
  },
  {
   "prompt": "Name an emoji people send when they do not know what to say",
   "responses": [
    {
     "label": "Thumbs up",
     "count": 27,
     "aliases": [
      "thumbs up emoji"
     ]
    },
    {
     "label": "Laughing face",
     "count": 20,
     "aliases": [
      "laughing face emoji"
     ]
    },
    {
     "label": "Shrug",
     "count": 16,
     "aliases": [
      "shrug emoji"
     ]
    },
    {
     "label": "Skull",
     "count": 13,
     "aliases": [
      "skull emoji"
     ]
    },
    {
     "label": "Heart",
     "count": 10,
     "aliases": [
      "heart emoji"
     ]
    },
    {
     "label": "Eyes",
     "count": 8,
     "aliases": [
      "eyes emoji"
     ]
    },
    {
     "label": "Crying face",
     "count": 6,
     "aliases": [
      "crying face emoji"
     ]
    }
   ]
  },
  {
   "prompt": "Name a household item people replace only when it completely breaks",
   "responses": [
    {
     "label": "Refrigerator",
     "count": 25,
     "aliases": [
      "fridge",
      "kitchen refrigerator",
      "refrigerator freezer",
      "fridge unit"
     ]
    },
    {
     "label": "Washing machine",
     "count": 22,
     "aliases": [
      "washer",
      "laundry machine",
      "clothes washer",
      "washing appliance"
     ]
    },
    {
     "label": "Water heater",
     "count": 19,
     "aliases": [
      "hot water heater",
      "boiler tank",
      "water heating tank",
      "hot water tank"
     ]
    },
    {
     "label": "Mattress",
     "count": 15,
     "aliases": [
      "bed mattress",
      "sleeping mattress",
      "mattress pad base",
      "bedding mattress"
     ]
    },
    {
     "label": "Vacuum cleaner",
     "count": 11,
     "aliases": [
      "vacuum",
      "hoover",
      "floor vacuum",
      "vacuum machine"
     ]
    },
    {
     "label": "Microwave",
     "count": 8,
     "aliases": [
      "microwave oven",
      "microwave appliance",
      "kitchen microwave",
      "microwave unit"
     ]
    }
   ]
  },
  {
   "prompt": "Name something people try on in a store but often put back",
   "responses": [
    {
     "label": "Jeans",
     "count": 22,
     "aliases": [
      "denim pants"
     ]
    },
    {
     "label": "Shoes",
     "count": 18,
     "aliases": [
      "sneakers"
     ]
    },
    {
     "label": "Jacket",
     "count": 16,
     "aliases": [
      "coat"
     ]
    },
    {
     "label": "Dress",
     "count": 14,
     "aliases": [
      "gown"
     ]
    },
    {
     "label": "Hat",
     "count": 12,
     "aliases": [
      "cap"
     ]
    },
    {
     "label": "Watch",
     "count": 10,
     "aliases": [
      "wristwatch"
     ]
    },
    {
     "label": "Swimsuit",
     "count": 8,
     "aliases": [
      "bathing suit"
     ]
    }
   ]
  },
  {
   "prompt": "Name something people wish for when blowing out birthday candles",
   "responses": [
    {
     "label": "money",
     "count": 22,
     "aliases": [
      "more money",
      "to be rich"
     ]
    },
    {
     "label": "good health",
     "count": 18,
     "aliases": [
      "health",
      "stay healthy"
     ]
    },
    {
     "label": "happiness",
     "count": 15,
     "aliases": [
      "be happy",
      "a happy year"
     ]
    },
    {
     "label": "love",
     "count": 14,
     "aliases": [
      "find love",
      "a partner"
     ]
    },
    {
     "label": "success",
     "count": 12,
     "aliases": [
      "career success",
      "a promotion"
     ]
    },
    {
     "label": "travel",
     "count": 10,
     "aliases": [
      "a big trip",
      "see the world"
     ]
    },
    {
     "label": "a new car",
     "count": 9,
     "aliases": [
      "car",
      "new house"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name something travelers buy at an airport shop they forgot to pack",
   "responses": [
    {
     "label": "phone charger",
     "count": 34,
     "aliases": [
      "charger",
      "charging cable"
     ]
    },
    {
     "label": "toothbrush",
     "count": 25,
     "aliases": []
    },
    {
     "label": "neck pillow",
     "count": 17,
     "aliases": [
      "travel pillow"
     ]
    },
    {
     "label": "headphones",
     "count": 11,
     "aliases": [
      "earbuds"
     ]
    },
    {
     "label": "snacks",
     "count": 6,
     "aliases": [
      "snack"
     ]
    },
    {
     "label": "water bottle",
     "count": 4,
     "aliases": [
      "bottle of water"
     ]
    },
    {
     "label": "gum",
     "count": 3,
     "aliases": [
      "chewing gum"
     ]
    }
   ]
  },
  {
   "prompt": "Name a daytime talk show people watch at the dentist or salon",
   "responses": [
    {
     "label": "the view",
     "count": 32,
     "aliases": [
      "view cohosts",
      "morning view"
     ]
    },
    {
     "label": "the kelly clarkson show",
     "count": 20,
     "aliases": [
      "kelly clarkson show",
      "kelly show"
     ]
    },
    {
     "label": "the drew barrymore show",
     "count": 17,
     "aliases": [
      "drew show",
      "drew barrymore"
     ]
    },
    {
     "label": "dr. phil",
     "count": 13,
     "aliases": [
      "doctor phil",
      "phil mcgraw"
     ]
    },
    {
     "label": "maury",
     "count": 9,
     "aliases": [
      "maury show",
      "you are not the father"
     ]
    },
    {
     "label": "the jerry springer show",
     "count": 6,
     "aliases": [
      "jerry springer",
      "springer"
     ]
    },
    {
     "label": "the ellen degeneres show",
     "count": 3,
     "aliases": [
      "ellen show",
      "ellen"
     ]
    }
   ]
  },
  {
   "prompt": "Name a reason a coupon fails at the register",
   "responses": [
    {
     "label": "expired coupon",
     "count": 30,
     "aliases": [
      "expired"
     ]
    },
    {
     "label": "wrong item size",
     "count": 24,
     "aliases": [
      "wrong size"
     ]
    },
    {
     "label": "minimum purchase not met",
     "count": 18,
     "aliases": [
      "minimum not met"
     ]
    },
    {
     "label": "already used",
     "count": 12,
     "aliases": [
      "used already"
     ]
    },
    {
     "label": "excludes sale items",
     "count": 8,
     "aliases": [
      "sale exclusion"
     ]
    },
    {
     "label": "barcode will not scan",
     "count": 5,
     "aliases": [
      "wont scan"
     ]
    },
    {
     "label": "wrong store",
     "count": 3,
     "aliases": [
      "different store"
     ]
    }
   ]
  },
  {
   "prompt": "Name a phrase a grandfather repeats",
   "responses": [
    {
     "label": "Back in my day",
     "count": 27,
     "aliases": [
      "in my day"
     ]
    },
    {
     "label": "Money does not grow on trees",
     "count": 20,
     "aliases": [
      "money trees"
     ]
    },
    {
     "label": "Turn that music down",
     "count": 16,
     "aliases": [
      "music too loud"
     ]
    },
    {
     "label": "Walked uphill both ways",
     "count": 13,
     "aliases": [
      "uphill both ways"
     ]
    },
    {
     "label": "If it ain't broke, don't fix it",
     "count": 10,
     "aliases": [
      "ain't broke"
     ]
    },
    {
     "label": "Early bird gets the worm",
     "count": 8,
     "aliases": [
      "early bird"
     ]
    },
    {
     "label": "Waste not, want not",
     "count": 6,
     "aliases": [
      "waste not"
     ]
    }
   ]
  },
  {
   "prompt": "Name a TV host you'd trust to plan a weird weekend in a new city",
   "responses": [
    {
     "label": "Anthony Bourdain",
     "count": 24,
     "aliases": [
      "Anthony",
      "Bourdain"
     ]
    },
    {
     "label": "Samantha Brown",
     "count": 20,
     "aliases": [
      "Samantha",
      "Brown"
     ]
    },
    {
     "label": "Rick Steves",
     "count": 18,
     "aliases": [
      "Rick",
      "Steves"
     ]
    },
    {
     "label": "Andrew Zimmern",
     "count": 15,
     "aliases": [
      "Andrew",
      "Zimmern"
     ]
    },
    {
     "label": "Guy Fieri",
     "count": 11,
     "aliases": [
      "Guy",
      "Fieri"
     ]
    },
    {
     "label": "Phil Rosenthal",
     "count": 7,
     "aliases": [
      "Phil",
      "Rosenthal"
     ]
    },
    {
     "label": "Stanley Tucci",
     "count": 5,
     "aliases": [
      "Stanley",
      "Tucci"
     ]
    }
   ]
  },
  {
   "prompt": "Name a school subject students ask when they will ever use",
   "responses": [
    {
     "label": "Algebra",
     "count": 22,
     "aliases": [
      "math equations"
     ]
    },
    {
     "label": "Geometry",
     "count": 18,
     "aliases": [
      "shapes and proofs"
     ]
    },
    {
     "label": "History",
     "count": 16,
     "aliases": [
      "past events"
     ]
    },
    {
     "label": "Chemistry",
     "count": 14,
     "aliases": [
      "chemical formulas"
     ]
    },
    {
     "label": "Grammar",
     "count": 12,
     "aliases": [
      "sentence rules"
     ]
    },
    {
     "label": "Foreign language",
     "count": 10,
     "aliases": [
      "another language"
     ]
    },
    {
     "label": "Calculus",
     "count": 8,
     "aliases": [
      "derivatives"
     ]
    }
   ]
  },
  {
   "prompt": "Name a place in a small town where everyone hears the news first",
   "responses": [
    {
     "label": "the diner",
     "count": 22,
     "aliases": [
      "local diner",
      "coffee shop counter"
     ]
    },
    {
     "label": "barbershop or salon",
     "count": 17,
     "aliases": [
      "barber shop",
      "hair salon"
     ]
    },
    {
     "label": "church",
     "count": 15,
     "aliases": [
      "sunday church",
      "church pews"
     ]
    },
    {
     "label": "post office",
     "count": 13,
     "aliases": [
      "mail counter",
      "post office line"
     ]
    },
    {
     "label": "grocery store",
     "count": 12,
     "aliases": [
      "local market",
      "grocery aisle"
     ]
    },
    {
     "label": "high school football game",
     "count": 11,
     "aliases": [
      "friday night game",
      "bleachers"
     ]
    },
    {
     "label": "town facebook group",
     "count": 10,
     "aliases": [
      "facebook group",
      "community page"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name a grocery aisle where people spend the longest deciding",
   "responses": [
    {
     "label": "cereal aisle",
     "count": 34,
     "aliases": [
      "cereal"
     ]
    },
    {
     "label": "snack aisle",
     "count": 25,
     "aliases": [
      "chips aisle"
     ]
    },
    {
     "label": "frozen meals aisle",
     "count": 17,
     "aliases": [
      "frozen food aisle"
     ]
    },
    {
     "label": "produce section",
     "count": 11,
     "aliases": [
      "produce"
     ]
    },
    {
     "label": "condiments aisle",
     "count": 6,
     "aliases": [
      "dressing aisle"
     ]
    },
    {
     "label": "coffee aisle",
     "count": 4,
     "aliases": [
      "coffee and tea"
     ]
    },
    {
     "label": "ice cream aisle",
     "count": 3,
     "aliases": [
      "ice cream"
     ]
    }
   ]
  },
  {
   "prompt": "Name an athlete whose nickname everyone knows",
   "responses": [
    {
     "label": "shaquille o'neal",
     "count": 32,
     "aliases": [
      "shaq",
      "diesel"
     ]
    },
    {
     "label": "babe ruth",
     "count": 22,
     "aliases": [
      "the bambino",
      "sultan of swat"
     ]
    },
    {
     "label": "muhammad ali",
     "count": 16,
     "aliases": [
      "the greatest",
      "ali"
     ]
    },
    {
     "label": "kobe bryant",
     "count": 12,
     "aliases": [
      "black mamba",
      "kobe"
     ]
    },
    {
     "label": "lebron james",
     "count": 9,
     "aliases": [
      "king james",
      "lebron"
     ]
    },
    {
     "label": "wayne gretzky",
     "count": 5,
     "aliases": [
      "the great one",
      "gretzky"
     ]
    },
    {
     "label": "charles barkley",
     "count": 4,
     "aliases": [
      "round mound of rebound",
      "sir charles"
     ]
    }
   ]
  },
  {
   "prompt": "Name a job where wearing a uniform is part of the identity",
   "responses": [
    {
     "label": "Police officer",
     "count": 30,
     "aliases": [
      "cop",
      "policeman",
      "policewoman",
      "officer"
     ]
    },
    {
     "label": "Firefighter",
     "count": 22,
     "aliases": [
      "fireman",
      "fire woman",
      "fire crew member",
      "fire department worker"
     ]
    },
    {
     "label": "Nurse",
     "count": 19,
     "aliases": [
      "registered nurse",
      "hospital nurse",
      "nursing staff",
      "RN"
     ]
    },
    {
     "label": "Pilot",
     "count": 13,
     "aliases": [
      "airline pilot",
      "plane pilot",
      "captain pilot",
      "flight pilot"
     ]
    },
    {
     "label": "Chef",
     "count": 9,
     "aliases": [
      "head chef",
      "cook in whites",
      "kitchen chef",
      "executive chef"
     ]
    },
    {
     "label": "Mail carrier",
     "count": 7,
     "aliases": [
      "postal worker",
      "mailman",
      "mailwoman",
      "letter carrier"
     ]
    }
   ]
  },
  {
   "prompt": "Name a food that burns quickly under a broiler",
   "responses": [
    {
     "label": "Garlic bread",
     "count": 27,
     "aliases": [
      "toasted garlic bread"
     ]
    },
    {
     "label": "Marshmallows",
     "count": 20,
     "aliases": [
      "toasted marshmallows"
     ]
    },
    {
     "label": "Cheese topping",
     "count": 16,
     "aliases": [
      "melted cheese"
     ]
    },
    {
     "label": "Nuts",
     "count": 13,
     "aliases": [
      "toasted nuts"
     ]
    },
    {
     "label": "Bacon",
     "count": 10,
     "aliases": [
      "bacon strips"
     ]
    },
    {
     "label": "Salmon skin",
     "count": 8,
     "aliases": [
      "fish skin"
     ]
    },
    {
     "label": "Tortillas",
     "count": 6,
     "aliases": [
      "flatbread"
     ]
    }
   ]
  },
  {
   "prompt": "Name a song you'd play while decorating cupcakes for a birthday",
   "responses": [
    {
     "label": "Happy Birthday",
     "count": 24,
     "aliases": [
      "the Happy Birthday song"
     ]
    },
    {
     "label": "Sugar Sugar",
     "count": 20,
     "aliases": [
      "Sugar"
     ]
    },
    {
     "label": "Cake by the Ocean",
     "count": 18,
     "aliases": []
    },
    {
     "label": "Birthday by the Beatles",
     "count": 15,
     "aliases": [
      "Birthday Beatles"
     ]
    },
    {
     "label": "Levitating",
     "count": 11,
     "aliases": [
      "Levitating Dua Lipa"
     ]
    },
    {
     "label": "Dancing Queen",
     "count": 7,
     "aliases": [
      "Dancing Queen ABBA"
     ]
    },
    {
     "label": "Uptown Funk",
     "count": 5,
     "aliases": [
      "Uptown Funk Bruno Mars"
     ]
    }
   ]
  },
  {
   "prompt": "Name a gas-station snack for a long drive",
   "responses": [
    {
     "label": "Chips",
     "count": 22,
     "aliases": [
      "potato chips"
     ]
    },
    {
     "label": "Beef jerky",
     "count": 18,
     "aliases": [
      "jerky"
     ]
    },
    {
     "label": "Candy bar",
     "count": 16,
     "aliases": [
      "chocolate bar"
     ]
    },
    {
     "label": "Trail mix",
     "count": 14,
     "aliases": [
      "mixed nuts"
     ]
    },
    {
     "label": "Gum",
     "count": 12,
     "aliases": [
      "chewing gum"
     ]
    },
    {
     "label": "Sunflower seeds",
     "count": 10,
     "aliases": [
      "seeds"
     ]
    },
    {
     "label": "Donuts",
     "count": 8,
     "aliases": [
      "doughnuts"
     ]
    }
   ]
  },
  {
   "prompt": "Name something that washes up on shore after a storm",
   "responses": [
    {
     "label": "seaweed",
     "count": 22,
     "aliases": [
      "kelp",
      "beach grass"
     ]
    },
    {
     "label": "shells",
     "count": 16,
     "aliases": [
      "broken shells",
      "seashells"
     ]
    },
    {
     "label": "driftwood",
     "count": 15,
     "aliases": [
      "wood",
      "logs"
     ]
    },
    {
     "label": "jellyfish",
     "count": 14,
     "aliases": [
      "jelly fish",
      "man o war"
     ]
    },
    {
     "label": "trash",
     "count": 12,
     "aliases": [
      "plastic bottles",
      "debris"
     ]
    },
    {
     "label": "starfish",
     "count": 11,
     "aliases": [
      "sea stars",
      "star fish"
     ]
    },
    {
     "label": "crabs",
     "count": 10,
     "aliases": [
      "crab shells",
      "dead crabs"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name a school supply that has disappeared by October",
   "responses": [
    {
     "label": "pencils",
     "count": 34,
     "aliases": [
      "pencil"
     ]
    },
    {
     "label": "erasers",
     "count": 25,
     "aliases": [
      "eraser"
     ]
    },
    {
     "label": "glue sticks",
     "count": 17,
     "aliases": [
      "glue stick"
     ]
    },
    {
     "label": "scissors",
     "count": 11,
     "aliases": []
    },
    {
     "label": "markers",
     "count": 6,
     "aliases": [
      "marker"
     ]
    },
    {
     "label": "crayons",
     "count": 4,
     "aliases": [
      "crayon"
     ]
    },
    {
     "label": "ruler",
     "count": 3,
     "aliases": []
    }
   ]
  },
  {
   "prompt": "Name something people do when a streaming episode ends on a cliffhanger",
   "responses": [
    {
     "label": "watch the next episode",
     "count": 32,
     "aliases": [
      "hit next episode",
      "keep watching"
     ]
    },
    {
     "label": "search for spoilers",
     "count": 21,
     "aliases": [
      "google spoilers",
      "look up what happens"
     ]
    },
    {
     "label": "text their friends",
     "count": 16,
     "aliases": [
      "message friends",
      "call someone about it"
     ]
    },
    {
     "label": "check the next release date",
     "count": 12,
     "aliases": [
      "when is the next season",
      "release date search"
     ]
    },
    {
     "label": "read a recap",
     "count": 9,
     "aliases": [
      "episode recap",
      "explainer article"
     ]
    },
    {
     "label": "rewatch the ending",
     "count": 6,
     "aliases": [
      "rewind the last scene",
      "watch it again"
     ]
    },
    {
     "label": "complain online",
     "count": 4,
     "aliases": [
      "post about it",
      "rant on social media"
     ]
    }
   ]
  },
  {
   "prompt": "Name a workplace perk employees actually use",
   "responses": [
    {
     "label": "Free coffee",
     "count": 30,
     "aliases": [
      "office coffee",
      "free caffeine",
      "coffee machine perk",
      "complimentary coffee"
     ]
    },
    {
     "label": "Flexible hours",
     "count": 22,
     "aliases": [
      "flex time",
      "flexible schedule",
      "choose start time",
      "flexible work hours"
     ]
    },
    {
     "label": "Remote work days",
     "count": 19,
     "aliases": [
      "work from home",
      "hybrid work",
      "remote days",
      "WFH perk"
     ]
    },
    {
     "label": "Gym membership",
     "count": 13,
     "aliases": [
      "fitness membership",
      "gym reimbursement",
      "workout perk",
      "health club membership"
     ]
    },
    {
     "label": "Free lunch or snacks",
     "count": 9,
     "aliases": [
      "office snacks",
      "free meals",
      "snack bar",
      "catered lunch"
     ]
    },
    {
     "label": "Extra paid time off",
     "count": 7,
     "aliases": [
      "extra PTO",
      "more vacation days",
      "bonus days off",
      "paid leave perk"
     ]
    }
   ]
  },
  {
   "prompt": "Name a character from The Office",
   "responses": [
    {
     "label": "Michael Scott",
     "count": 27,
     "aliases": [
      "Michael"
     ]
    },
    {
     "label": "Dwight Schrute",
     "count": 20,
     "aliases": [
      "Dwight"
     ]
    },
    {
     "label": "Jim Halpert",
     "count": 16,
     "aliases": [
      "Jim"
     ]
    },
    {
     "label": "Pam Beesly",
     "count": 13,
     "aliases": [
      "Pam"
     ]
    },
    {
     "label": "Stanley Hudson",
     "count": 10,
     "aliases": [
      "Stanley"
     ]
    },
    {
     "label": "Kevin Malone",
     "count": 8,
     "aliases": [
      "Kevin"
     ]
    },
    {
     "label": "Creed Bratton",
     "count": 6,
     "aliases": [
      "Creed"
     ]
    }
   ]
  },
  {
   "prompt": "Name a TV workplace you'd survive the longest in",
   "responses": [
    {
     "label": "The Office",
     "count": 24,
     "aliases": [
      "Dunder Mifflin"
     ]
    },
    {
     "label": "Parks and Recreation",
     "count": 20,
     "aliases": [
      "Parks and Rec",
      "Pawnee"
     ]
    },
    {
     "label": "Brooklyn Nine-Nine",
     "count": 18,
     "aliases": [
      "Brooklyn 99",
      "the Nine-Nine"
     ]
    },
    {
     "label": "Grey's Anatomy",
     "count": 15,
     "aliases": [
      "Grey Sloan"
     ]
    },
    {
     "label": "Abbott Elementary",
     "count": 11,
     "aliases": []
    },
    {
     "label": "Superstore",
     "count": 7,
     "aliases": [
      "Cloud 9"
     ]
    },
    {
     "label": "Cheers",
     "count": 5,
     "aliases": [
      "the Cheers bar"
     ]
    }
   ]
  },
  {
   "prompt": "Name something campers borrow from a neighboring site",
   "responses": [
    {
     "label": "Lighter or matches",
     "count": 22,
     "aliases": [
      "lighter"
     ]
    },
    {
     "label": "Bottle opener",
     "count": 18,
     "aliases": [
      "opener"
     ]
    },
    {
     "label": "Tent stakes",
     "count": 16,
     "aliases": [
      "stakes"
     ]
    },
    {
     "label": "Flashlight",
     "count": 14,
     "aliases": [
      "torch"
     ]
    },
    {
     "label": "Bug spray",
     "count": 12,
     "aliases": [
      "insect repellent"
     ]
    },
    {
     "label": "Toilet paper",
     "count": 10,
     "aliases": [
      "TP"
     ]
    },
    {
     "label": "Mallet",
     "count": 8,
     "aliases": [
      "hammer"
     ]
    }
   ]
  },
  {
   "prompt": "Name something people put on a balcony besides chairs",
   "responses": [
    {
     "label": "plants",
     "count": 22,
     "aliases": [
      "potted plants",
      "herb garden"
     ]
    },
    {
     "label": "grill",
     "count": 18,
     "aliases": [
      "small grill",
      "barbecue"
     ]
    },
    {
     "label": "string lights",
     "count": 15,
     "aliases": [
      "fairy lights",
      "patio lights"
     ]
    },
    {
     "label": "bicycle",
     "count": 14,
     "aliases": [
      "bike",
      "stored bike"
     ]
    },
    {
     "label": "storage box",
     "count": 12,
     "aliases": [
      "deck box",
      "storage bin"
     ]
    },
    {
     "label": "hammock",
     "count": 10,
     "aliases": [
      "hanging chair",
      "hammock chair"
     ]
    },
    {
     "label": "bird feeder",
     "count": 9,
     "aliases": [
      "birdhouse",
      "feeder"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name something gamers keep within arm's reach during a long session",
   "responses": [
    {
     "label": "water bottle",
     "count": 34,
     "aliases": [
      "water"
     ]
    },
    {
     "label": "snacks",
     "count": 25,
     "aliases": [
      "snack",
      "chips"
     ]
    },
    {
     "label": "phone",
     "count": 17,
     "aliases": []
    },
    {
     "label": "headphones",
     "count": 11,
     "aliases": [
      "headset"
     ]
    },
    {
     "label": "controller charger",
     "count": 6,
     "aliases": [
      "charging cable"
     ]
    },
    {
     "label": "energy drink",
     "count": 4,
     "aliases": [
      "soda"
     ]
    },
    {
     "label": "blanket",
     "count": 3,
     "aliases": []
    }
   ]
  },
  {
   "prompt": "Name a video game people buy a new console just to play",
   "responses": [
    {
     "label": "the legend of zelda",
     "count": 32,
     "aliases": [
      "zelda",
      "breath of the wild"
     ]
    },
    {
     "label": "mario kart",
     "count": 20,
     "aliases": [
      "mario racing",
      "kart game"
     ]
    },
    {
     "label": "call of duty",
     "count": 17,
     "aliases": [
      "cod",
      "modern warfare"
     ]
    },
    {
     "label": "grand theft auto",
     "count": 13,
     "aliases": [
      "gta",
      "gta six"
     ]
    },
    {
     "label": "halo",
     "count": 9,
     "aliases": [
      "halo game",
      "master chief game"
     ]
    },
    {
     "label": "pokemon",
     "count": 6,
     "aliases": [
      "pokemon game",
      "catch em all"
     ]
    },
    {
     "label": "god of war",
     "count": 3,
     "aliases": [
      "kratos game",
      "ragnarok"
     ]
    }
   ]
  },
  {
   "prompt": "Name a topic couples avoid bringing up at a family dinner",
   "responses": [
    {
     "label": "Money problems",
     "count": 30,
     "aliases": [
      "finances",
      "debt talk",
      "money stress",
      "budget arguments"
     ]
    },
    {
     "label": "Wedding plans pressure",
     "count": 22,
     "aliases": [
      "when is the wedding",
      "marriage timeline",
      "engagement pressure",
      "wedding date questions"
     ]
    },
    {
     "label": "Having kids",
     "count": 19,
     "aliases": [
      "baby plans",
      "when will you have children",
      "kids timeline",
      "pregnancy questions"
     ]
    },
    {
     "label": "Past relationships",
     "count": 13,
     "aliases": [
      "exes",
      "former partners",
      "old boyfriends or girlfriends",
      "relationship history"
     ]
    },
    {
     "label": "Moving away",
     "count": 9,
     "aliases": [
      "relocating",
      "moving cities",
      "leaving town plans",
      "long distance move"
     ]
    },
    {
     "label": "In-law disagreements",
     "count": 7,
     "aliases": [
      "family conflicts",
      "in law tension",
      "parent disagreements",
      "family drama"
     ]
    }
   ]
  },
  {
   "prompt": "Name a movie hero's sidekick",
   "responses": [
    {
     "label": "Robin",
     "count": 27,
     "aliases": [
      "Boy Wonder"
     ]
    },
    {
     "label": "Chewbacca",
     "count": 20,
     "aliases": [
      "Chewie"
     ]
    },
    {
     "label": "Samwise Gamgee",
     "count": 16,
     "aliases": [
      "Sam"
     ]
    },
    {
     "label": "Ron Weasley",
     "count": 13,
     "aliases": [
      "Ron"
     ]
    },
    {
     "label": "Bucky Barnes",
     "count": 10,
     "aliases": [
      "Winter Soldier"
     ]
    },
    {
     "label": "Alfred Pennyworth",
     "count": 8,
     "aliases": [
      "Alfred"
     ]
    },
    {
     "label": "Falcon (Sam Wilson)",
     "count": 6,
     "aliases": [
      "Sam Wilson"
     ]
    }
   ]
  },
  {
   "prompt": "Name a photo people take but never post",
   "responses": [
    {
     "label": "parking spot",
     "count": 24,
     "aliases": [
      "where parked"
     ]
    },
    {
     "label": "screenshot receipt",
     "count": 20,
     "aliases": [
      "receipt screenshot"
     ]
    },
    {
     "label": "blurry concert photo",
     "count": 16,
     "aliases": [
      "concert photo"
     ]
    },
    {
     "label": "outfit check",
     "count": 14,
     "aliases": [
      "mirror outfit"
     ]
    },
    {
     "label": "fridge contents",
     "count": 11,
     "aliases": [
      "inside fridge"
     ]
    },
    {
     "label": "whiteboard",
     "count": 9,
     "aliases": [
      "class whiteboard"
     ]
    },
    {
     "label": "license plate",
     "count": 6,
     "aliases": [
      "plate number"
     ]
    }
   ]
  },
  {
   "prompt": "Name something people do in a fitting room",
   "responses": [
    {
     "label": "Check the fit in the mirror",
     "count": 22,
     "aliases": [
      "mirror check"
     ]
    },
    {
     "label": "Take a selfie",
     "count": 18,
     "aliases": [
      "fitting-room selfie"
     ]
    },
    {
     "label": "Ask for another size",
     "count": 16,
     "aliases": [
      "different size"
     ]
    },
    {
     "label": "Sit on the bench",
     "count": 14,
     "aliases": [
      "take a break"
     ]
    },
    {
     "label": "Hang clothes back up",
     "count": 12,
     "aliases": [
      "rehang clothes"
     ]
    },
    {
     "label": "Text a photo to a friend",
     "count": 10,
     "aliases": [
      "send outfit photo"
     ]
    },
    {
     "label": "Check the price tag again",
     "count": 8,
     "aliases": [
      "look at tag"
     ]
    }
   ]
  },
  {
   "prompt": "Name a breakfast people order at a diner late at night",
   "responses": [
    {
     "label": "pancakes",
     "count": 22,
     "aliases": [
      "stack of pancakes",
      "flapjacks"
     ]
    },
    {
     "label": "eggs and bacon",
     "count": 17,
     "aliases": [
      "bacon and eggs",
      "fried eggs"
     ]
    },
    {
     "label": "omelet",
     "count": 15,
     "aliases": [
      "cheese omelet",
      "omelette"
     ]
    },
    {
     "label": "hash browns",
     "count": 13,
     "aliases": [
      "fried potatoes",
      "home fries"
     ]
    },
    {
     "label": "french toast",
     "count": 12,
     "aliases": [
      "eggy bread",
      "brioche toast"
     ]
    },
    {
     "label": "biscuits and gravy",
     "count": 11,
     "aliases": [
      "sausage gravy",
      "biscuits gravy"
     ]
    },
    {
     "label": "waffles",
     "count": 10,
     "aliases": [
      "belgian waffle",
      "waffle stack"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name something people whisper about during movie previews",
   "responses": [
    {
     "label": "which movies they want to see",
     "count": 34,
     "aliases": [
      "want to see that"
     ]
    },
    {
     "label": "the actor looks older",
     "count": 25,
     "aliases": [
      "looks old"
     ]
    },
    {
     "label": "a sequel nobody asked for",
     "count": 17,
     "aliases": [
      "unneeded sequel"
     ]
    },
    {
     "label": "the trailer shows the whole plot",
     "count": 11,
     "aliases": [
      "spoiled the movie"
     ]
    },
    {
     "label": "the release date",
     "count": 6,
     "aliases": [
      "when it comes out"
     ]
    },
    {
     "label": "where they know that actor from",
     "count": 4,
     "aliases": [
      "know that actor"
     ]
    },
    {
     "label": "popcorn prices",
     "count": 3,
     "aliases": [
      "price of popcorn"
     ]
    }
   ]
  },
  {
   "prompt": "Name a hit song from the 1980s people still hear everywhere",
   "responses": [
    {
     "label": "don't stop believin'",
     "count": 32,
     "aliases": [
      "journey believin",
      "small town girl"
     ]
    },
    {
     "label": "billie jean",
     "count": 22,
     "aliases": [
      "michael jackson jean",
      "mj song"
     ]
    },
    {
     "label": "take on me",
     "count": 16,
     "aliases": [
      "a-ha song",
      "take on me video"
     ]
    },
    {
     "label": "livin' on a prayer",
     "count": 12,
     "aliases": [
      "bon jovi prayer",
      "halfway there"
     ]
    },
    {
     "label": "sweet child o' mine",
     "count": 9,
     "aliases": [
      "guns roses child",
      "slash riff"
     ]
    },
    {
     "label": "girls just want to have fun",
     "count": 5,
     "aliases": [
      "cyndi lauper song",
      "girls fun song"
     ]
    },
    {
     "label": "africa",
     "count": 4,
     "aliases": [
      "toto africa",
      "bless the rains"
     ]
    }
   ]
  },
  {
   "prompt": "Name an ingredient that can make a sauce far too salty",
   "responses": [
    {
     "label": "Soy sauce",
     "count": 30,
     "aliases": [
      "soy"
     ]
    },
    {
     "label": "Parmesan cheese",
     "count": 20,
     "aliases": [
      "parmesan"
     ]
    },
    {
     "label": "Bacon",
     "count": 16,
     "aliases": [
      "bacon bits"
     ]
    },
    {
     "label": "Olives",
     "count": 12,
     "aliases": [
      "olive brine"
     ]
    },
    {
     "label": "Capers",
     "count": 9,
     "aliases": [
      "caper brine"
     ]
    },
    {
     "label": "Stock cubes",
     "count": 7,
     "aliases": [
      "bouillon"
     ]
    },
    {
     "label": "Hot sauce",
     "count": 6,
     "aliases": [
      "pepper sauce"
     ]
    }
   ]
  },
  {
   "prompt": "Name a kitchen utensil that always disappears from the drawer",
   "responses": [
    {
     "label": "Vegetable peeler",
     "count": 27,
     "aliases": [
      "peeler"
     ]
    },
    {
     "label": "Measuring spoon",
     "count": 20,
     "aliases": [
      "teaspoon measure"
     ]
    },
    {
     "label": "Tongs",
     "count": 16,
     "aliases": [
      "kitchen tongs"
     ]
    },
    {
     "label": "Can opener",
     "count": 13,
     "aliases": [
      "tin opener"
     ]
    },
    {
     "label": "Spatula",
     "count": 10,
     "aliases": [
      "turner"
     ]
    },
    {
     "label": "Whisk",
     "count": 8,
     "aliases": [
      "wire whisk"
     ]
    },
    {
     "label": "Kitchen scissors",
     "count": 6,
     "aliases": [
      "shears"
     ]
    }
   ]
  },
  {
   "prompt": "Name a reason a home workout gets interrupted",
   "responses": [
    {
     "label": "pet",
     "count": 24,
     "aliases": [
      "dog jumping in"
     ]
    },
    {
     "label": "doorbell",
     "count": 19,
     "aliases": [
      "delivery at door"
     ]
    },
    {
     "label": "kid",
     "count": 17,
     "aliases": [
      "children"
     ]
    },
    {
     "label": "phone call",
     "count": 14,
     "aliases": [
      "call"
     ]
    },
    {
     "label": "neighbor noise",
     "count": 12,
     "aliases": [
      "loud neighbor"
     ]
    },
    {
     "label": "equipment breaks",
     "count": 8,
     "aliases": [
      "broken equipment"
     ]
    },
    {
     "label": "roommate walking through",
     "count": 6,
     "aliases": [
      "partner walking through"
     ]
    }
   ]
  },
  {
   "prompt": "Name a texting abbreviation older relatives often misuse",
   "responses": [
    {
     "label": "LOL",
     "count": 22,
     "aliases": [
      "laugh out loud"
     ]
    },
    {
     "label": "BRB",
     "count": 18,
     "aliases": [
      "be right back"
     ]
    },
    {
     "label": "TTYL",
     "count": 16,
     "aliases": [
      "talk to you later"
     ]
    },
    {
     "label": "OMG",
     "count": 14,
     "aliases": [
      "oh my god"
     ]
    },
    {
     "label": "IDK",
     "count": 12,
     "aliases": [
      "I don't know"
     ]
    },
    {
     "label": "BTW",
     "count": 10,
     "aliases": [
      "by the way"
     ]
    },
    {
     "label": "ASAP",
     "count": 8,
     "aliases": [
      "as soon as possible"
     ]
    }
   ]
  },
  {
   "prompt": "Name something people build in the sand besides a castle",
   "responses": [
    {
     "label": "a moat",
     "count": 22,
     "aliases": [
      "moat around it",
      "water moat"
     ]
    },
    {
     "label": "a tunnel",
     "count": 16,
     "aliases": [
      "sand tunnel",
      "digging tunnel"
     ]
    },
    {
     "label": "a sculpture",
     "count": 15,
     "aliases": [
      "sand sculpture",
      "sand animal"
     ]
    },
    {
     "label": "burying a friend",
     "count": 14,
     "aliases": [
      "bury someone",
      "sand burial"
     ]
    },
    {
     "label": "a wall or dam",
     "count": 12,
     "aliases": [
      "sand wall",
      "wave barrier"
     ]
    },
    {
     "label": "a trench",
     "count": 11,
     "aliases": [
      "deep trench",
      "big hole"
     ]
    },
    {
     "label": "a pyramid",
     "count": 10,
     "aliases": [
      "sand pyramid",
      "pyramid shape"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name something rival fans argue about before a big game",
   "responses": [
    {
     "label": "who has the better quarterback",
     "count": 34,
     "aliases": [
      "better quarterback"
     ]
    },
    {
     "label": "past championships",
     "count": 25,
     "aliases": [
      "championships",
      "rings"
     ]
    },
    {
     "label": "strength of schedule",
     "count": 17,
     "aliases": [
      "schedule"
     ]
    },
    {
     "label": "injuries",
     "count": 11,
     "aliases": [
      "who is injured"
     ]
    },
    {
     "label": "home field advantage",
     "count": 6,
     "aliases": [
      "home advantage"
     ]
    },
    {
     "label": "referee bias",
     "count": 4,
     "aliases": [
      "refs favor them"
     ]
    },
    {
     "label": "ticket prices",
     "count": 3,
     "aliases": [
      "price of tickets"
     ]
    }
   ]
  },
  {
   "prompt": "Name a reality show set in a house where people live together",
   "responses": [
    {
     "label": "big brother",
     "count": 32,
     "aliases": [
      "big brother house",
      "eviction show"
     ]
    },
    {
     "label": "the real world",
     "count": 21,
     "aliases": [
      "real world house",
      "mtv real world"
     ]
    },
    {
     "label": "jersey shore",
     "count": 16,
     "aliases": [
      "shore house",
      "jersey crew"
     ]
    },
    {
     "label": "love island",
     "count": 12,
     "aliases": [
      "love island villa",
      "villa show"
     ]
    },
    {
     "label": "keeping up with the kardashians",
     "count": 9,
     "aliases": [
      "kardashian house",
      "kuwtk house"
     ]
    },
    {
     "label": "terrace house",
     "count": 6,
     "aliases": [
      "terrace house japan",
      "japanese house show"
     ]
    },
    {
     "label": "the challenge",
     "count": 4,
     "aliases": [
      "challenge house",
      "mtv challenge"
     ]
    }
   ]
  },
  {
   "prompt": "Name a food that sticks to a pan no matter how much oil you use",
   "responses": [
    {
     "label": "Eggs",
     "count": 30,
     "aliases": [
      "fried eggs"
     ]
    },
    {
     "label": "Cheese",
     "count": 20,
     "aliases": [
      "melted cheese"
     ]
    },
    {
     "label": "Rice",
     "count": 16,
     "aliases": [
      "cooked rice"
     ]
    },
    {
     "label": "Fish skin",
     "count": 12,
     "aliases": [
      "salmon skin"
     ]
    },
    {
     "label": "Pancakes",
     "count": 9,
     "aliases": [
      "pancake batter"
     ]
    },
    {
     "label": "Tofu",
     "count": 7,
     "aliases": [
      "tofu cubes"
     ]
    },
    {
     "label": "Potatoes",
     "count": 6,
     "aliases": [
      "hash browns"
     ]
    }
   ]
  },
  {
   "prompt": "Name something drivers do at a four-way stop that annoys everyone",
   "responses": [
    {
     "label": "Wave everyone else through",
     "count": 27,
     "aliases": [
      "waving through"
     ]
    },
    {
     "label": "Roll through without stopping",
     "count": 20,
     "aliases": [
      "rolling stop"
     ]
    },
    {
     "label": "Go out of turn",
     "count": 16,
     "aliases": [
      "cutting turn"
     ]
    },
    {
     "label": "Hesitate too long",
     "count": 13,
     "aliases": [
      "long hesitation"
     ]
    },
    {
     "label": "Skip the turn signal",
     "count": 10,
     "aliases": [
      "no signal"
     ]
    },
    {
     "label": "Stop far behind the line",
     "count": 8,
     "aliases": [
      "stopping short"
     ]
    },
    {
     "label": "Look at their phone",
     "count": 6,
     "aliases": [
      "texting at stop"
     ]
    }
   ]
  },
  {
   "prompt": "Name a venue snack people regret paying for",
   "responses": [
    {
     "label": "popcorn",
     "count": 24,
     "aliases": [
      "venue popcorn"
     ]
    },
    {
     "label": "hot dog",
     "count": 19,
     "aliases": [
      "hotdog"
     ]
    },
    {
     "label": "nachos",
     "count": 17,
     "aliases": [
      "venue nachos"
     ]
    },
    {
     "label": "pretzel",
     "count": 14,
     "aliases": [
      "soft pretzel"
     ]
    },
    {
     "label": "bottled water",
     "count": 11,
     "aliases": [
      "water bottle"
     ]
    },
    {
     "label": "candy",
     "count": 9,
     "aliases": [
      "box of candy"
     ]
    },
    {
     "label": "fries",
     "count": 6,
     "aliases": [
      "french fries"
     ]
    }
   ]
  },
  {
   "prompt": "Name something in a grandfather's garage nobody is allowed to touch",
   "responses": [
    {
     "label": "Tools",
     "count": 22,
     "aliases": [
      "toolbox"
     ]
    },
    {
     "label": "Classic car",
     "count": 18,
     "aliases": [
      "old car"
     ]
    },
    {
     "label": "Fishing rods",
     "count": 16,
     "aliases": [
      "fishing poles"
     ]
    },
    {
     "label": "Workbench",
     "count": 14,
     "aliases": [
      "bench"
     ]
    },
    {
     "label": "Old radio",
     "count": 12,
     "aliases": [
      "garage radio"
     ]
    },
    {
     "label": "Lawn mower",
     "count": 10,
     "aliases": [
      "mower"
     ]
    },
    {
     "label": "Jars of screws",
     "count": 8,
     "aliases": [
      "screw jars"
     ]
    }
   ]
  },
  {
   "prompt": "Name something small towns close early that surprises city visitors",
   "responses": [
    {
     "label": "restaurants",
     "count": 22,
     "aliases": [
      "places to eat",
      "dinner spots"
     ]
    },
    {
     "label": "bars",
     "count": 18,
     "aliases": [
      "local bar",
      "pub"
     ]
    },
    {
     "label": "grocery store",
     "count": 15,
     "aliases": [
      "market",
      "supermarket"
     ]
    },
    {
     "label": "gas station",
     "count": 14,
     "aliases": [
      "fuel station",
      "convenience store"
     ]
    },
    {
     "label": "pharmacy",
     "count": 12,
     "aliases": [
      "drugstore",
      "medicine counter"
     ]
    },
    {
     "label": "main street shops",
     "count": 10,
     "aliases": [
      "local shops",
      "downtown stores"
     ]
    },
    {
     "label": "the diner",
     "count": 9,
     "aliases": [
      "cafe",
      "breakfast diner"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name something people do when their favorite song comes on in a store",
   "responses": [
    {
     "label": "sing along quietly",
     "count": 34,
     "aliases": [
      "sing along"
     ]
    },
    {
     "label": "dance in the aisle",
     "count": 25,
     "aliases": [
      "dance"
     ]
    },
    {
     "label": "shazam it",
     "count": 17,
     "aliases": [
      "identify the song"
     ]
    },
    {
     "label": "text a friend",
     "count": 11,
     "aliases": [
      "send it to a friend"
     ]
    },
    {
     "label": "linger until it ends",
     "count": 6,
     "aliases": [
      "wait for song to end"
     ]
    },
    {
     "label": "turn up their headphones",
     "count": 4,
     "aliases": [
      "turn up volume"
     ]
    },
    {
     "label": "record a video",
     "count": 3,
     "aliases": [
      "film it"
     ]
    }
   ]
  },
  {
   "prompt": "Name a video game franchise that gets a new release almost every year",
   "responses": [
    {
     "label": "call of duty",
     "count": 32,
     "aliases": [
      "cod",
      "modern warfare series"
     ]
    },
    {
     "label": "madden nfl",
     "count": 20,
     "aliases": [
      "madden",
      "football game"
     ]
    },
    {
     "label": "ea sports fc",
     "count": 17,
     "aliases": [
      "fifa",
      "soccer game"
     ]
    },
    {
     "label": "nba 2k",
     "count": 13,
     "aliases": [
      "2k basketball",
      "basketball game"
     ]
    },
    {
     "label": "pokemon",
     "count": 9,
     "aliases": [
      "pokemon games",
      "new pokemon"
     ]
    },
    {
     "label": "assassin's creed",
     "count": 6,
     "aliases": [
      "ubisoft creed series",
      "creed games"
     ]
    },
    {
     "label": "just dance",
     "count": 3,
     "aliases": [
      "dance game series",
      "just dance yearly"
     ]
    }
   ]
  },
  {
   "prompt": "Name a character from Seinfeld",
   "responses": [
    {
     "label": "Jerry Seinfeld",
     "count": 30,
     "aliases": [
      "Jerry"
     ]
    },
    {
     "label": "George Costanza",
     "count": 20,
     "aliases": [
      "George"
     ]
    },
    {
     "label": "Elaine Benes",
     "count": 16,
     "aliases": [
      "Elaine"
     ]
    },
    {
     "label": "Cosmo Kramer",
     "count": 12,
     "aliases": [
      "Kramer"
     ]
    },
    {
     "label": "Newman",
     "count": 9,
     "aliases": [
      "mailman Newman"
     ]
    },
    {
     "label": "Frank Costanza",
     "count": 7,
     "aliases": [
      "Frank"
     ]
    },
    {
     "label": "David Puddy",
     "count": 6,
     "aliases": [
      "Puddy"
     ]
    }
   ]
  },
  {
   "prompt": "Name a one-hit wonder song",
   "responses": [
    {
     "label": "Macarena",
     "count": 27,
     "aliases": [
      "Los del Río"
     ]
    },
    {
     "label": "Who Let the Dogs Out",
     "count": 20,
     "aliases": [
      "Baha Men"
     ]
    },
    {
     "label": "Barbie Girl",
     "count": 16,
     "aliases": [
      "Aqua"
     ]
    },
    {
     "label": "Mambo No. 5",
     "count": 13,
     "aliases": [
      "Lou Bega"
     ]
    },
    {
     "label": "Ice Ice Baby",
     "count": 10,
     "aliases": [
      "Vanilla Ice"
     ]
    },
    {
     "label": "Achy Breaky Heart",
     "count": 8,
     "aliases": [
      "Billy Ray Cyrus"
     ]
    },
    {
     "label": "Cotton Eye Joe",
     "count": 6,
     "aliases": [
      "Rednex"
     ]
    }
   ]
  },
  {
   "prompt": "Name something pet owners find in their laundry",
   "responses": [
    {
     "label": "fur",
     "count": 24,
     "aliases": [
      "pet hair"
     ]
    },
    {
     "label": "toy",
     "count": 19,
     "aliases": [
      "dog toy"
     ]
    },
    {
     "label": "sock",
     "count": 14,
     "aliases": [
      "chewed sock"
     ]
    },
    {
     "label": "treat",
     "count": 13,
     "aliases": [
      "dog treat"
     ]
    },
    {
     "label": "litter",
     "count": 11,
     "aliases": [
      "cat litter"
     ]
    },
    {
     "label": "leash",
     "count": 8,
     "aliases": [
      "dog leash"
     ]
    },
    {
     "label": "chewed shoe",
     "count": 6,
     "aliases": [
      "shoe"
     ]
    },
    {
     "label": "blanket",
     "count": 5,
     "aliases": [
      "pet blanket"
     ]
    }
   ]
  },
  {
   "prompt": "Name a spice people own but rarely use",
   "responses": [
    {
     "label": "Nutmeg",
     "count": 22,
     "aliases": [
      "ground nutmeg"
     ]
    },
    {
     "label": "Bay leaves",
     "count": 18,
     "aliases": [
      "bay leaf"
     ]
    },
    {
     "label": "Turmeric",
     "count": 16,
     "aliases": [
      "ground turmeric"
     ]
    },
    {
     "label": "Cardamom",
     "count": 14,
     "aliases": [
      "cardamom pods"
     ]
    },
    {
     "label": "Cloves",
     "count": 12,
     "aliases": [
      "whole cloves"
     ]
    },
    {
     "label": "Smoked paprika",
     "count": 10,
     "aliases": [
      "paprika"
     ]
    },
    {
     "label": "Celery seed",
     "count": 8,
     "aliases": [
      "celery seeds"
     ]
    }
   ]
  },
  {
   "prompt": "Name something people put in a travel mug besides coffee",
   "responses": [
    {
     "label": "tea",
     "count": 22,
     "aliases": [
      "hot tea",
      "herbal tea"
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
     "label": "soup",
     "count": 15,
     "aliases": [
      "tomato soup",
      "broth"
     ]
    },
    {
     "label": "water",
     "count": 13,
     "aliases": [
      "ice water",
      "plain water"
     ]
    },
    {
     "label": "smoothie",
     "count": 12,
     "aliases": [
      "fruit smoothie",
      "protein shake"
     ]
    },
    {
     "label": "oatmeal",
     "count": 11,
     "aliases": [
      "instant oatmeal",
      "oats"
     ]
    },
    {
     "label": "apple cider",
     "count": 10,
     "aliases": [
      "hot cider",
      "spiced cider"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name something neighbors borrow and forget to return",
   "responses": [
    {
     "label": "ladder",
     "count": 34,
     "aliases": []
    },
    {
     "label": "power drill",
     "count": 25,
     "aliases": [
      "drill"
     ]
    },
    {
     "label": "baking pan",
     "count": 17,
     "aliases": [
      "cake pan"
     ]
    },
    {
     "label": "folding chairs",
     "count": 11,
     "aliases": [
      "chairs"
     ]
    },
    {
     "label": "extension cord",
     "count": 6,
     "aliases": []
    },
    {
     "label": "snow shovel",
     "count": 4,
     "aliases": [
      "shovel"
     ]
    },
    {
     "label": "measuring cup",
     "count": 3,
     "aliases": []
    }
   ]
  },
  {
   "prompt": "Name a baked good that disappears first from an office kitchen",
   "responses": [
    {
     "label": "brownies",
     "count": 31,
     "aliases": [
      "brownie"
     ]
    },
    {
     "label": "cookies",
     "count": 22,
     "aliases": [
      "chocolate chip cookies"
     ]
    },
    {
     "label": "banana bread",
     "count": 17,
     "aliases": []
    },
    {
     "label": "donuts",
     "count": 12,
     "aliases": [
      "doughnuts"
     ]
    },
    {
     "label": "muffins",
     "count": 8,
     "aliases": [
      "muffin"
     ]
    },
    {
     "label": "cake",
     "count": 6,
     "aliases": [
      "sheet cake"
     ]
    },
    {
     "label": "cinnamon rolls",
     "count": 4,
     "aliases": [
      "cinnamon roll"
     ]
    }
   ]
  },
  {
   "prompt": "Name something people check before returning electronics",
   "responses": [
    {
     "label": "Receipt",
     "count": 30,
     "aliases": [
      "proof of purchase"
     ]
    },
    {
     "label": "Return window",
     "count": 20,
     "aliases": [
      "return deadline"
     ]
    },
    {
     "label": "Box and accessories",
     "count": 16,
     "aliases": [
      "cables and box"
     ]
    },
    {
     "label": "Serial number",
     "count": 12,
     "aliases": [
      "model number"
     ]
    },
    {
     "label": "Physical damage",
     "count": 9,
     "aliases": [
      "cracks or scratches"
     ]
    },
    {
     "label": "Store policy",
     "count": 7,
     "aliases": [
      "return policy"
     ]
    },
    {
     "label": "Warranty",
     "count": 6,
     "aliases": [
      "warranty card"
     ]
    }
   ]
  },
  {
   "prompt": "Name a poster on a classroom wall",
   "responses": [
    {
     "label": "Alphabet chart",
     "count": 27,
     "aliases": [
      "ABC chart"
     ]
    },
    {
     "label": "World map",
     "count": 20,
     "aliases": [
      "map of world"
     ]
    },
    {
     "label": "Multiplication table",
     "count": 16,
     "aliases": [
      "times tables"
     ]
    },
    {
     "label": "Motivational quote",
     "count": 13,
     "aliases": [
      "inspirational poster"
     ]
    },
    {
     "label": "Periodic table",
     "count": 10,
     "aliases": [
      "elements chart"
     ]
    },
    {
     "label": "Class rules list",
     "count": 8,
     "aliases": [
      "rules poster"
     ]
    },
    {
     "label": "Student artwork",
     "count": 6,
     "aliases": [
      "kids' art"
     ]
    }
   ]
  },
  {
   "prompt": "Name a character from Friends",
   "responses": [
    {
     "label": "Rachel Green",
     "count": 24,
     "aliases": [
      "Rachel"
     ]
    },
    {
     "label": "Monica Geller",
     "count": 19,
     "aliases": [
      "Monica"
     ]
    },
    {
     "label": "Phoebe Buffay",
     "count": 16,
     "aliases": [
      "Phoebe"
     ]
    },
    {
     "label": "Joey Tribbiani",
     "count": 14,
     "aliases": [
      "Joey"
     ]
    },
    {
     "label": "Chandler Bing",
     "count": 11,
     "aliases": [
      "Chandler"
     ]
    },
    {
     "label": "Ross Geller",
     "count": 9,
     "aliases": [
      "Ross"
     ]
    },
    {
     "label": "Gunther",
     "count": 7,
     "aliases": [
      "coffee guy"
     ]
    }
   ]
  },
  {
   "prompt": "Name advice grandparents repeat to grandkids",
   "responses": [
    {
     "label": "Save your money",
     "count": 22,
     "aliases": [
      "save money"
     ]
    },
    {
     "label": "Respect your elders",
     "count": 18,
     "aliases": [
      "respect elders"
     ]
    },
    {
     "label": "Eat your vegetables",
     "count": 16,
     "aliases": [
      "eat veggies"
     ]
    },
    {
     "label": "Work hard",
     "count": 14,
     "aliases": [
      "hard work"
     ]
    },
    {
     "label": "Call your mother",
     "count": 12,
     "aliases": [
      "call mom"
     ]
    },
    {
     "label": "Get an education",
     "count": 10,
     "aliases": [
      "stay in school"
     ]
    },
    {
     "label": "Be kind",
     "count": 8,
     "aliases": [
      "kindness"
     ]
    }
   ]
  },
  {
   "prompt": "Name something you put out for guests who don't drink alcohol",
   "responses": [
    {
     "label": "soda",
     "count": 21,
     "aliases": [
      "pop",
      "soft drinks"
     ]
    },
    {
     "label": "lemonade",
     "count": 19,
     "aliases": []
    },
    {
     "label": "sparkling water",
     "count": 17,
     "aliases": [
      "seltzer"
     ]
    },
    {
     "label": "iced tea",
     "count": 15,
     "aliases": [
      "sweet tea"
     ]
    },
    {
     "label": "juice",
     "count": 12,
     "aliases": [
      "fruit juice"
     ]
    },
    {
     "label": "mocktails",
     "count": 9,
     "aliases": [
      "mocktail"
     ]
    },
    {
     "label": "bottled water",
     "count": 7,
     "aliases": [
      "water"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name something shoppers put back at the checkout line",
   "responses": [
    {
     "label": "candy",
     "count": 34,
     "aliases": [
      "chocolate bar"
     ]
    },
    {
     "label": "magazine",
     "count": 25,
     "aliases": [
      "tabloid"
     ]
    },
    {
     "label": "gum",
     "count": 17,
     "aliases": [
      "chewing gum"
     ]
    },
    {
     "label": "batteries",
     "count": 11,
     "aliases": []
    },
    {
     "label": "gift card",
     "count": 6,
     "aliases": []
    },
    {
     "label": "soda",
     "count": 4,
     "aliases": [
      "drink"
     ]
    },
    {
     "label": "phone charger",
     "count": 3,
     "aliases": [
      "charger"
     ]
    }
   ]
  },
  {
   "prompt": "Name a fictional boss you'd least want running your Monday meeting",
   "responses": [
    {
     "label": "Michael Scott",
     "count": 31,
     "aliases": [
      "Michael",
      "Scott"
     ]
    },
    {
     "label": "Miranda Priestly",
     "count": 22,
     "aliases": [
      "Miranda",
      "Priestly"
     ]
    },
    {
     "label": "Mr Burns",
     "count": 17,
     "aliases": [
      "Montgomery Burns",
      "Burns"
     ]
    },
    {
     "label": "Darth Vader",
     "count": 12,
     "aliases": [
      "Vader",
      "Darth"
     ]
    },
    {
     "label": "Dwight Schrute",
     "count": 8,
     "aliases": [
      "Dwight",
      "Schrute"
     ]
    },
    {
     "label": "Gordon Gekko",
     "count": 6,
     "aliases": [
      "Gekko",
      "Gordon"
     ]
    },
    {
     "label": "Bill Lumbergh",
     "count": 4,
     "aliases": [
      "Lumbergh",
      "Bill"
     ]
    }
   ]
  },
  {
   "prompt": "Name a game that can ruin friendships",
   "responses": [
    {
     "label": "Monopoly",
     "count": 30,
     "aliases": [
      "Monopoly board game"
     ]
    },
    {
     "label": "Risk",
     "count": 20,
     "aliases": [
      "Risk board game"
     ]
    },
    {
     "label": "Catan",
     "count": 16,
     "aliases": [
      "Settlers of Catan"
     ]
    },
    {
     "label": "Uno",
     "count": 12,
     "aliases": [
      "Uno card game"
     ]
    },
    {
     "label": "Clue",
     "count": 9,
     "aliases": [
      "Cluedo"
     ]
    },
    {
     "label": "Scrabble",
     "count": 7,
     "aliases": [
      "word game"
     ]
    },
    {
     "label": "Mario Party",
     "count": 6,
     "aliases": [
      "Mario Party game"
     ]
    }
   ]
  },
  {
   "prompt": "Name a reason homemade bread comes out dense",
   "responses": [
    {
     "label": "dead yeast",
     "count": 26,
     "aliases": [
      "old yeast",
      "yeast"
     ]
    },
    {
     "label": "not proofed long enough",
     "count": 20,
     "aliases": [
      "proofing",
      "underproofed"
     ]
    },
    {
     "label": "too much flour",
     "count": 19,
     "aliases": [
      "extra flour",
      "flour"
     ]
    },
    {
     "label": "water too hot",
     "count": 15,
     "aliases": [
      "hot water"
     ]
    },
    {
     "label": "under-kneaded",
     "count": 11,
     "aliases": [
      "kneading"
     ]
    },
    {
     "label": "salt killed the yeast",
     "count": 9,
     "aliases": [
      "too much salt",
      "salt"
     ]
    }
   ]
  },
  {
   "prompt": "Name a sound that keeps campers awake in a tent",
   "responses": [
    {
     "label": "Someone snoring",
     "count": 24,
     "aliases": [
      "snoring"
     ]
    },
    {
     "label": "Rain on the tent",
     "count": 19,
     "aliases": [
      "rain"
     ]
    },
    {
     "label": "Crickets",
     "count": 16,
     "aliases": [
      "insects chirping"
     ]
    },
    {
     "label": "Wind flapping the tent",
     "count": 14,
     "aliases": [
      "wind"
     ]
    },
    {
     "label": "Tent zipper",
     "count": 11,
     "aliases": [
      "zipper"
     ]
    },
    {
     "label": "Animal outside",
     "count": 9,
     "aliases": [
      "critter noises"
     ]
    },
    {
     "label": "Traffic nearby",
     "count": 7,
     "aliases": [
      "cars passing"
     ]
    }
   ]
  },
  {
   "prompt": "Name an activity at a family reunion",
   "responses": [
    {
     "label": "Group photo",
     "count": 22,
     "aliases": [
      "family photo"
     ]
    },
    {
     "label": "Potluck meal",
     "count": 18,
     "aliases": [
      "potluck"
     ]
    },
    {
     "label": "Horseshoes",
     "count": 16,
     "aliases": [
      "horseshoe game"
     ]
    },
    {
     "label": "Storytelling",
     "count": 14,
     "aliases": [
      "family stories"
     ]
    },
    {
     "label": "Card games",
     "count": 12,
     "aliases": [
      "cards"
     ]
    },
    {
     "label": "Talent show",
     "count": 10,
     "aliases": [
      "family talent show"
     ]
    },
    {
     "label": "Family tree display",
     "count": 8,
     "aliases": [
      "genealogy chart"
     ]
    }
   ]
  },
  {
   "prompt": "Name a reason a dorm fire alarm goes off at 3 a.m.",
   "responses": [
    {
     "label": "burnt popcorn",
     "count": 21,
     "aliases": [
      "burned popcorn"
     ]
    },
    {
     "label": "shower steam",
     "count": 18,
     "aliases": [
      "steam from shower"
     ]
    },
    {
     "label": "prank",
     "count": 17,
     "aliases": [
      "pulled alarm"
     ]
    },
    {
     "label": "cooking smoke",
     "count": 13,
     "aliases": [
      "burnt food"
     ]
    },
    {
     "label": "vaping",
     "count": 12,
     "aliases": [
      "smoking"
     ]
    },
    {
     "label": "faulty detector",
     "count": 10,
     "aliases": [
      "bad sensor"
     ]
    },
    {
     "label": "candles",
     "count": 9,
     "aliases": [
      "candle"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name a low-impact cardio workout people do to protect their knees",
   "responses": [
    {
     "label": "Swimming",
     "count": 34,
     "aliases": [
      "swim laps",
      "pool laps",
      "lap swimming",
      "swim workout"
     ]
    },
    {
     "label": "Stationary cycling",
     "count": 23,
     "aliases": [
      "exercise bike",
      "spin bike",
      "indoor cycling",
      "bike machine"
     ]
    },
    {
     "label": "Walking",
     "count": 17,
     "aliases": [
      "brisk walking",
      "treadmill walking",
      "daily walk",
      "walking workout"
     ]
    },
    {
     "label": "Elliptical machine",
     "count": 12,
     "aliases": [
      "elliptical trainer",
      "elliptical workout",
      "cross trainer",
      "elliptical"
     ]
    },
    {
     "label": "Rowing machine",
     "count": 8,
     "aliases": [
      "indoor rowing",
      "rower workout",
      "erg machine",
      "rowing"
     ]
    },
    {
     "label": "Water aerobics",
     "count": 6,
     "aliases": [
      "aqua aerobics",
      "pool aerobics",
      "water fitness",
      "aquatic exercise"
     ]
    }
   ]
  },
  {
   "prompt": "Name a tennis player even casual fans recognize at Wimbledon",
   "responses": [
    {
     "label": "serena williams",
     "count": 31,
     "aliases": [
      "serena",
      "williams"
     ]
    },
    {
     "label": "roger federer",
     "count": 23,
     "aliases": [
      "roger",
      "federer"
     ]
    },
    {
     "label": "rafael nadal",
     "count": 16,
     "aliases": [
      "rafael",
      "nadal",
      "rafa"
     ]
    },
    {
     "label": "novak djokovic",
     "count": 12,
     "aliases": [
      "novak",
      "djokovic"
     ]
    },
    {
     "label": "coco gauff",
     "count": 8,
     "aliases": [
      "coco",
      "gauff"
     ]
    },
    {
     "label": "venus williams",
     "count": 6,
     "aliases": [
      "venus"
     ]
    },
    {
     "label": "andy murray",
     "count": 4,
     "aliases": [
      "andy",
      "murray"
     ]
    }
   ]
  },
  {
   "prompt": "Name a game grandparents teach their grandkids",
   "responses": [
    {
     "label": "Checkers",
     "count": 30,
     "aliases": [
      "draughts"
     ]
    },
    {
     "label": "Gin rummy",
     "count": 20,
     "aliases": [
      "rummy"
     ]
    },
    {
     "label": "Bingo",
     "count": 16,
     "aliases": [
      "bingo cards"
     ]
    },
    {
     "label": "Dominoes",
     "count": 12,
     "aliases": [
      "domino tiles"
     ]
    },
    {
     "label": "Chess",
     "count": 9,
     "aliases": [
      "chess board"
     ]
    },
    {
     "label": "Solitaire",
     "count": 7,
     "aliases": [
      "card solitaire"
     ]
    },
    {
     "label": "Scrabble",
     "count": 6,
     "aliases": [
      "word tiles"
     ]
    }
   ]
  },
  {
   "prompt": "Name a job assigned to the youngest person at a family gathering",
   "responses": [
    {
     "label": "taking photos",
     "count": 26,
     "aliases": [
      "photos",
      "photographer"
     ]
    },
    {
     "label": "setting the table",
     "count": 20,
     "aliases": [
      "set the table"
     ]
    },
    {
     "label": "handing out gifts",
     "count": 18,
     "aliases": [
      "passing out gifts",
      "gifts"
     ]
    },
    {
     "label": "entertaining the kids",
     "count": 14,
     "aliases": [
      "watching kids",
      "babysitting"
     ]
    },
    {
     "label": "running errands",
     "count": 10,
     "aliases": [
      "errands",
      "store run"
     ]
    },
    {
     "label": "clearing plates",
     "count": 7,
     "aliases": [
      "clearing the table"
     ]
    },
    {
     "label": "controlling the TV remote",
     "count": 5,
     "aliases": [
      "tv remote",
      "remote"
     ]
    }
   ]
  },
  {
   "prompt": "Name a position on a baseball field",
   "responses": [
    {
     "label": "Pitcher",
     "count": 24,
     "aliases": [
      "mound"
     ]
    },
    {
     "label": "Catcher",
     "count": 19,
     "aliases": [
      "behind the plate"
     ]
    },
    {
     "label": "First base",
     "count": 16,
     "aliases": [
      "first baseman"
     ]
    },
    {
     "label": "Shortstop",
     "count": 14,
     "aliases": [
      "short"
     ]
    },
    {
     "label": "Center field",
     "count": 11,
     "aliases": [
      "center fielder"
     ]
    },
    {
     "label": "Third base",
     "count": 9,
     "aliases": [
      "third baseman"
     ]
    },
    {
     "label": "Second base",
     "count": 7,
     "aliases": [
      "second baseman"
     ]
    }
   ]
  },
  {
   "prompt": "Name a reason a suitcase won't close at hotel checkout",
   "responses": [
    {
     "label": "souvenirs",
     "count": 21,
     "aliases": [
      "souvenir"
     ]
    },
    {
     "label": "unfolded dirty laundry",
     "count": 19,
     "aliases": [
      "dirty laundry",
      "laundry"
     ]
    },
    {
     "label": "extra shoes",
     "count": 17,
     "aliases": [
      "shoes"
     ]
    },
    {
     "label": "gifts",
     "count": 15,
     "aliases": [
      "presents"
     ]
    },
    {
     "label": "toiletries bag",
     "count": 12,
     "aliases": [
      "toiletry bag"
     ]
    },
    {
     "label": "a stuffed-in jacket",
     "count": 9,
     "aliases": [
      "jacket"
     ]
    },
    {
     "label": "books",
     "count": 7,
     "aliases": [
      "book"
     ]
    }
   ]
  },
  {
   "prompt": "Name something couples compromise on when planning a weekend trip",
   "responses": [
    {
     "label": "Destination",
     "count": 21,
     "aliases": [
      "where to go",
      "trip location",
      "place to visit",
      "choosing the city"
     ]
    },
    {
     "label": "Budget",
     "count": 20,
     "aliases": [
      "how much to spend",
      "trip cost",
      "spending limit",
      "money for the trip"
     ]
    },
    {
     "label": "Hotel",
     "count": 19,
     "aliases": [
      "where to stay",
      "lodging choice",
      "hotel quality",
      "accommodation"
     ]
    },
    {
     "label": "Activities",
     "count": 16,
     "aliases": [
      "what to do there",
      "itinerary",
      "sightseeing plans",
      "sightseeing choices"
     ]
    },
    {
     "label": "Departure time",
     "count": 13,
     "aliases": [
      "when to leave",
      "leaving time",
      "start time for drive",
      "how early to go"
     ]
    },
    {
     "label": "Restaurants",
     "count": 11,
     "aliases": [
      "where to eat",
      "food choices",
      "dining plans",
      "meal spots"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name a celebrity couple who starred together in a movie",
   "responses": [
    {
     "label": "Ryan Reynolds and Blake Lively",
     "count": 34,
     "aliases": [
      "Reynolds and Lively",
      "Blake Lively and Ryan Reynolds",
      "Ryan and Blake",
      "Blake and Ryan"
     ]
    },
    {
     "label": "John Krasinski and Emily Blunt",
     "count": 24,
     "aliases": [
      "Krasinski and Blunt",
      "Emily Blunt and John Krasinski",
      "John and Emily",
      "Emily and John"
     ]
    },
    {
     "label": "Tom Hanks and Rita Wilson",
     "count": 16,
     "aliases": [
      "Hanks and Wilson",
      "Rita Wilson and Tom Hanks",
      "Tom and Rita",
      "Rita and Tom"
     ]
    },
    {
     "label": "Will Smith and Jada Pinkett Smith",
     "count": 12,
     "aliases": [
      "Will and Jada",
      "Jada Pinkett and Will Smith",
      "Smith couple",
      "Jada and Will"
     ]
    },
    {
     "label": "Brad Pitt and Angelina Jolie",
     "count": 8,
     "aliases": [
      "Pitt and Jolie",
      "Angelina Jolie and Brad Pitt",
      "Brad and Angelina",
      "Brangelina"
     ]
    },
    {
     "label": "Ben Affleck and Jennifer Lopez",
     "count": 6,
     "aliases": [
      "Affleck and Lopez",
      "Jennifer Lopez and Ben Affleck",
      "Ben and Jennifer",
      "Bennifer"
     ]
    }
   ]
  },
  {
   "prompt": "Name a band known for marathon live shows",
   "responses": [
    {
     "label": "bruce springsteen",
     "count": 31,
     "aliases": [
      "springsteen",
      "the boss"
     ]
    },
    {
     "label": "phish",
     "count": 22,
     "aliases": [
      "phish band"
     ]
    },
    {
     "label": "dave matthews band",
     "count": 18,
     "aliases": [
      "dmb",
      "dave matthews"
     ]
    },
    {
     "label": "pearl jam",
     "count": 11,
     "aliases": [
      "pearl jam band"
     ]
    },
    {
     "label": "metallica",
     "count": 8,
     "aliases": [
      "metallica band"
     ]
    },
    {
     "label": "grateful dead",
     "count": 6,
     "aliases": [
      "the dead"
     ]
    },
    {
     "label": "rush",
     "count": 4,
     "aliases": [
      "rush band"
     ]
    }
   ]
  },
  {
   "prompt": "Name a phrase teachers repeat in class",
   "responses": [
    {
     "label": "This will be on the test",
     "count": 30,
     "aliases": [
      "on the test"
     ]
    },
    {
     "label": "Eyes up here",
     "count": 20,
     "aliases": [
      "look up here"
     ]
    },
    {
     "label": "I'll wait",
     "count": 16,
     "aliases": [
      "waiting for quiet"
     ]
    },
    {
     "label": "Use your inside voice",
     "count": 12,
     "aliases": [
      "inside voice"
     ]
    },
    {
     "label": "Line up quietly",
     "count": 9,
     "aliases": [
      "quiet line"
     ]
    },
    {
     "label": "Show your work",
     "count": 7,
     "aliases": [
      "show steps"
     ]
    },
    {
     "label": "No talking during the quiz",
     "count": 6,
     "aliases": [
      "quiz silence"
     ]
    }
   ]
  },
  {
   "prompt": "Name a singer famous for changing outfits mid-show",
   "responses": [
    {
     "label": "beyoncé",
     "count": 26,
     "aliases": [
      "beyonce"
     ]
    },
    {
     "label": "lady gaga",
     "count": 20,
     "aliases": [
      "gaga"
     ]
    },
    {
     "label": "taylor swift",
     "count": 17,
     "aliases": [
      "taylor",
      "swift"
     ]
    },
    {
     "label": "madonna",
     "count": 14,
     "aliases": [
      "madonna singer"
     ]
    },
    {
     "label": "cher",
     "count": 11,
     "aliases": [
      "cher singer"
     ]
    },
    {
     "label": "katy perry",
     "count": 7,
     "aliases": [
      "katy",
      "perry"
     ]
    },
    {
     "label": "harry styles",
     "count": 5,
     "aliases": [
      "harry",
      "styles"
     ]
    }
   ]
  },
  {
   "prompt": "Name a reason someone leaves a group chat",
   "responses": [
    {
     "label": "Too many notifications",
     "count": 24,
     "aliases": [
      "constant pings"
     ]
    },
    {
     "label": "Drama or argument",
     "count": 19,
     "aliases": [
      "fight in chat"
     ]
    },
    {
     "label": "Added by mistake",
     "count": 16,
     "aliases": [
      "wrong group"
     ]
    },
    {
     "label": "Too many memes",
     "count": 14,
     "aliases": [
      "spam messages"
     ]
    },
    {
     "label": "Spoilers",
     "count": 11,
     "aliases": [
      "show spoilers"
     ]
    },
    {
     "label": "Left the job or class",
     "count": 9,
     "aliases": [
      "no longer involved"
     ]
    },
    {
     "label": "Phone storage full",
     "count": 7,
     "aliases": [
      "no storage"
     ]
    }
   ]
  },
  {
   "prompt": "Name a smart-home device that causes arguments about its settings",
   "responses": [
    {
     "label": "thermostat",
     "count": 21,
     "aliases": [
      "smart thermostat"
     ]
    },
    {
     "label": "smart lights",
     "count": 19,
     "aliases": [
      "lights",
      "light bulbs"
     ]
    },
    {
     "label": "doorbell camera",
     "count": 17,
     "aliases": [
      "video doorbell"
     ]
    },
    {
     "label": "smart speaker",
     "count": 15,
     "aliases": [
      "speaker",
      "voice assistant"
     ]
    },
    {
     "label": "robot vacuum",
     "count": 12,
     "aliases": [
      "roomba",
      "vacuum"
     ]
    },
    {
     "label": "smart lock",
     "count": 9,
     "aliases": [
      "door lock"
     ]
    },
    {
     "label": "smart TV",
     "count": 7,
     "aliases": [
      "television"
     ]
    }
   ]
  },
  {
   "prompt": "Name an animated film sequel many fans think equals the original",
   "responses": [
    {
     "label": "Toy Story 2",
     "count": 21,
     "aliases": [
      "Toy Story sequel",
      "second Toy Story",
      "Woody sequel film",
      "Toy Story two"
     ]
    },
    {
     "label": "Shrek 2",
     "count": 19,
     "aliases": [
      "Shrek sequel",
      "second Shrek",
      "Shrek two",
      "Far Far Away Shrek"
     ]
    },
    {
     "label": "Kung Fu Panda 2",
     "count": 18,
     "aliases": [
      "Kung Fu Panda sequel",
      "second Kung Fu Panda",
      "Po sequel",
      "Kung Fu Panda two"
     ]
    },
    {
     "label": "How to Train Your Dragon 2",
     "count": 17,
     "aliases": [
      "Dragon sequel",
      "second How to Train Your Dragon",
      "Hiccup sequel",
      "HTTYD 2"
     ]
    },
    {
     "label": "Finding Dory",
     "count": 14,
     "aliases": [
      "Dory movie",
      "Finding Nemo sequel",
      "Pixar Dory film",
      "Dory sequel"
     ]
    },
    {
     "label": "Incredibles 2",
     "count": 11,
     "aliases": [
      "Incredibles sequel",
      "second Incredibles",
      "Pixar superhero sequel",
      "Incredibles two"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name a city tradition after a team wins a championship",
   "responses": [
    {
     "label": "Championship parade",
     "count": 34,
     "aliases": [
      "victory parade",
      "ticker tape parade",
      "title parade",
      "celebration parade"
     ]
    },
    {
     "label": "Lighting buildings in team colors",
     "count": 23,
     "aliases": [
      "buildings lit up",
      "skyline team colors",
      "landmarks lit",
      "colored lights downtown"
     ]
    },
    {
     "label": "Ringing a bell",
     "count": 17,
     "aliases": [
      "bell ringing",
      "church bells",
      "victory bell",
      "ringing bells downtown"
     ]
    },
    {
     "label": "Jumping into a fountain",
     "count": 12,
     "aliases": [
      "fountain jump",
      "celebrating in fountain",
      "fans in fountain",
      "plunging into fountain"
     ]
    },
    {
     "label": "Confetti drop",
     "count": 8,
     "aliases": [
      "confetti falling",
      "ticker tape drop",
      "confetti celebration",
      "paper confetti shower"
     ]
    },
    {
     "label": "Mayor paying off a friendly bet",
     "count": 6,
     "aliases": [
      "mayors bet",
      "friendly wager payoff",
      "losing mayor bet",
      "city bet tradition"
     ]
    }
   ]
  },
  {
   "prompt": "Name an animated film with a talking animal as the main character",
   "responses": [
    {
     "label": "The Lion King",
     "count": 31,
     "aliases": [
      "Lion King",
      "Simba movie",
      "Disney Lion King",
      "Lion King film"
     ]
    },
    {
     "label": "Finding Nemo",
     "count": 24,
     "aliases": [
      "Nemo",
      "Pixar clownfish film",
      "Marlin and Nemo",
      "Nemo movie"
     ]
    },
    {
     "label": "Kung Fu Panda",
     "count": 18,
     "aliases": [
      "Po movie",
      "DreamWorks panda film",
      "Kung Fu Panda film",
      "Panda warrior movie"
     ]
    },
    {
     "label": "Zootopia",
     "count": 12,
     "aliases": [
      "Zootropolis",
      "Judy Hopps movie",
      "Disney bunny cop film",
      "Zootopia film"
     ]
    },
    {
     "label": "Madagascar",
     "count": 9,
     "aliases": [
      "Madagascar movie",
      "Alex the lion film",
      "DreamWorks zoo animals",
      "Madagascar film"
     ]
    },
    {
     "label": "Ice Age",
     "count": 6,
     "aliases": [
      "Ice Age movie",
      "Manny and Sid film",
      "Scrat movie",
      "Ice Age film"
     ]
    }
   ]
  },
  {
   "prompt": "Name a singer known for a signature dance move",
   "responses": [
    {
     "label": "Michael Jackson",
     "count": 30,
     "aliases": [
      "moonwalk"
     ]
    },
    {
     "label": "Beyoncé",
     "count": 20,
     "aliases": [
      "Single Ladies dance"
     ]
    },
    {
     "label": "Shakira",
     "count": 16,
     "aliases": [
      "hip shake"
     ]
    },
    {
     "label": "Usher",
     "count": 12,
     "aliases": [
      "Usher slide"
     ]
    },
    {
     "label": "Chris Brown",
     "count": 9,
     "aliases": [
      "dance flips"
     ]
    },
    {
     "label": "Madonna",
     "count": 7,
     "aliases": [
      "vogueing"
     ]
    },
    {
     "label": "Elvis Presley",
     "count": 6,
     "aliases": [
      "Elvis hips"
     ]
    }
   ]
  },
  {
   "prompt": "Name an actor who'd make a great voice for a GPS app",
   "responses": [
    {
     "label": "Morgan Freeman",
     "count": 29,
     "aliases": [
      "Morgan",
      "Freeman"
     ]
    },
    {
     "label": "James Earl Jones",
     "count": 21,
     "aliases": [
      "James",
      "Jones"
     ]
    },
    {
     "label": "Scarlett Johansson",
     "count": 18,
     "aliases": [
      "Scarlett",
      "Johansson"
     ]
    },
    {
     "label": "Tom Hanks",
     "count": 13,
     "aliases": [
      "Tom",
      "Hanks"
     ]
    },
    {
     "label": "Julie Andrews",
     "count": 8,
     "aliases": [
      "Julie",
      "Andrews"
     ]
    },
    {
     "label": "Samuel L Jackson",
     "count": 6,
     "aliases": [
      "Samuel Jackson",
      "Samuel",
      "Jackson"
     ]
    },
    {
     "label": "Emma Stone",
     "count": 5,
     "aliases": [
      "Emma",
      "Stone"
     ]
    }
   ]
  },
  {
   "prompt": "Name a leftover ingredient that sits in the fridge forever",
   "responses": [
    {
     "label": "Half an onion",
     "count": 24,
     "aliases": [
      "onion half"
     ]
    },
    {
     "label": "Sauce packets",
     "count": 19,
     "aliases": [
      "condiment packets"
     ]
    },
    {
     "label": "Pickle jar",
     "count": 16,
     "aliases": [
      "pickles"
     ]
    },
    {
     "label": "Wilting herbs",
     "count": 14,
     "aliases": [
      "old herbs"
     ]
    },
    {
     "label": "Open broth carton",
     "count": 11,
     "aliases": [
      "broth"
     ]
    },
    {
     "label": "Half a lemon",
     "count": 9,
     "aliases": [
      "lemon half"
     ]
    },
    {
     "label": "Old condiment bottle",
     "count": 7,
     "aliases": [
      "ketchup bottle"
     ]
    }
   ]
  },
  {
   "prompt": "Name a soccer player known for free kicks",
   "responses": [
    {
     "label": "david beckham",
     "count": 21,
     "aliases": [
      "david",
      "beckham"
     ]
    },
    {
     "label": "cristiano ronaldo",
     "count": 18,
     "aliases": [
      "cristiano",
      "ronaldo"
     ]
    },
    {
     "label": "lionel messi",
     "count": 16,
     "aliases": [
      "lionel",
      "messi"
     ]
    },
    {
     "label": "andrea pirlo",
     "count": 14,
     "aliases": [
      "andrea",
      "pirlo"
     ]
    },
    {
     "label": "roberto carlos",
     "count": 12,
     "aliases": [
      "roberto",
      "carlos"
     ]
    },
    {
     "label": "juninho",
     "count": 10,
     "aliases": [
      "juninho pernambucano"
     ]
    },
    {
     "label": "james ward-prowse",
     "count": 9,
     "aliases": [
      "james",
      "ward prowse"
     ]
    }
   ]
  },
  {
   "prompt": "Name a reason someone deletes a social media post minutes after posting it",
   "responses": [
    {
     "label": "Spotted a typo",
     "count": 21,
     "aliases": [
      "typo in caption",
      "spelling mistake",
      "grammar error",
      "wrong word"
     ]
    },
    {
     "label": "Posted the wrong photo",
     "count": 20,
     "aliases": [
      "wrong picture",
      "bad photo choice",
      "unflattering photo",
      "photo mistake"
     ]
    },
    {
     "label": "Got no likes",
     "count": 19,
     "aliases": [
      "no engagement",
      "zero likes",
      "nobody liked it",
      "low likes"
     ]
    },
    {
     "label": "Overshared personal details",
     "count": 16,
     "aliases": [
      "shared too much",
      "too personal",
      "revealed private info",
      "oversharing"
     ]
    },
    {
     "label": "Posted from the wrong account",
     "count": 13,
     "aliases": [
      "wrong profile",
      "work account mistake",
      "posted as brand",
      "account mixup"
     ]
    },
    {
     "label": "Noticed something in the background",
     "count": 11,
     "aliases": [
      "background detail",
      "messy background",
      "someone photobombed",
      "embarrassing background"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name something long-term couples still text each other about every day",
   "responses": [
    {
     "label": "Groceries to pick up",
     "count": 34,
     "aliases": [
      "grocery list",
      "store items",
      "pick up milk",
      "shopping list texts"
     ]
    },
    {
     "label": "Dinner plans",
     "count": 24,
     "aliases": [
      "what for dinner",
      "meal plans",
      "food tonight",
      "dinner decision"
     ]
    },
    {
     "label": "Memes and funny videos",
     "count": 16,
     "aliases": [
      "sending memes",
      "funny reels",
      "joke videos",
      "meme texts"
     ]
    },
    {
     "label": "Work updates",
     "count": 12,
     "aliases": [
      "how work is going",
      "job updates",
      "workday check in",
      "office news"
     ]
    },
    {
     "label": "Pet or kid updates",
     "count": 8,
     "aliases": [
      "dog updates",
      "child updates",
      "cat photos",
      "family updates"
     ]
    },
    {
     "label": "Traffic and arrival time",
     "count": 6,
     "aliases": [
      "on my way",
      "running late",
      "traffic delay",
      "ETA texts"
     ]
    }
   ]
  },
  {
   "prompt": "Name a green flag on a second date",
   "responses": [
    {
     "label": "Remembers details from before",
     "count": 31,
     "aliases": [
      "remembered what you said",
      "recalls details",
      "good memory for conversation",
      "noticed small things"
     ]
    },
    {
     "label": "Asks thoughtful questions",
     "count": 25,
     "aliases": [
      "asks questions",
      "curious about you",
      "good conversation questions",
      "shows interest"
     ]
    },
    {
     "label": "Shows up on time",
     "count": 17,
     "aliases": [
      "punctual",
      "arrives on time",
      "not late",
      "reliable timing"
     ]
    },
    {
     "label": "Kind to the server",
     "count": 12,
     "aliases": [
      "nice to waiter",
      "polite to staff",
      "treats server well",
      "respectful to employees"
     ]
    },
    {
     "label": "Plans something thoughtful",
     "count": 9,
     "aliases": [
      "thoughtful plan",
      "planned the date",
      "considered your interests",
      "made an effort planning"
     ]
    },
    {
     "label": "Puts the phone away",
     "count": 6,
     "aliases": [
      "phone down",
      "no phone checking",
      "present and attentive",
      "ignores phone"
     ]
    }
   ]
  },
  {
   "prompt": "Name a food cooked on a stick over a campfire",
   "responses": [
    {
     "label": "Marshmallow",
     "count": 30,
     "aliases": [
      "toasted marshmallow"
     ]
    },
    {
     "label": "Hot dog",
     "count": 20,
     "aliases": [
      "hotdog"
     ]
    },
    {
     "label": "Sausage",
     "count": 16,
     "aliases": [
      "bratwurst"
     ]
    },
    {
     "label": "Bread dough",
     "count": 12,
     "aliases": [
      "dough on stick"
     ]
    },
    {
     "label": "Kebab",
     "count": 9,
     "aliases": [
      "skewer"
     ]
    },
    {
     "label": "Corn on the cob",
     "count": 7,
     "aliases": [
      "corn"
     ]
    },
    {
     "label": "Roasted apple",
     "count": 6,
     "aliases": [
      "baked apple"
     ]
    }
   ]
  },
  {
   "prompt": "Name a movie set mostly at a summer camp or beach house",
   "responses": [
    {
     "label": "dirty dancing",
     "count": 29,
     "aliases": [
      "dirty dancing movie"
     ]
    },
    {
     "label": "friday the 13th",
     "count": 21,
     "aliases": [
      "friday 13th"
     ]
    },
    {
     "label": "the parent trap",
     "count": 17,
     "aliases": [
      "parent trap"
     ]
    },
    {
     "label": "wet hot american summer",
     "count": 14,
     "aliases": [
      "wet hot summer"
     ]
    },
    {
     "label": "moonrise kingdom",
     "count": 8,
     "aliases": [
      "moonrise kingdom movie"
     ]
    },
    {
     "label": "meatballs",
     "count": 7,
     "aliases": [
      "bill murray meatballs"
     ]
    },
    {
     "label": "the way way back",
     "count": 4,
     "aliases": [
      "way way back"
     ]
    }
   ]
  },
  {
   "prompt": "Name something that boils over on the stove",
   "responses": [
    {
     "label": "Pasta water",
     "count": 24,
     "aliases": [
      "noodle water"
     ]
    },
    {
     "label": "Milk",
     "count": 19,
     "aliases": [
      "hot milk"
     ]
    },
    {
     "label": "Rice",
     "count": 16,
     "aliases": [
      "rice pot"
     ]
    },
    {
     "label": "Soup",
     "count": 14,
     "aliases": [
      "soup pot"
     ]
    },
    {
     "label": "Oatmeal",
     "count": 11,
     "aliases": [
      "oats"
     ]
    },
    {
     "label": "Potatoes",
     "count": 9,
     "aliases": [
      "potato water"
     ]
    },
    {
     "label": "Beans",
     "count": 7,
     "aliases": [
      "bean pot"
     ]
    }
   ]
  },
  {
   "prompt": "Name a guitarist people name for the greatest live solo",
   "responses": [
    {
     "label": "jimi hendrix",
     "count": 21,
     "aliases": [
      "jimi",
      "hendrix"
     ]
    },
    {
     "label": "eric clapton",
     "count": 19,
     "aliases": [
      "eric",
      "clapton"
     ]
    },
    {
     "label": "jimmy page",
     "count": 15,
     "aliases": [
      "jimmy",
      "page"
     ]
    },
    {
     "label": "prince",
     "count": 14,
     "aliases": [
      "prince guitarist"
     ]
    },
    {
     "label": "eddie van halen",
     "count": 12,
     "aliases": [
      "eddie",
      "van halen"
     ]
    },
    {
     "label": "david gilmour",
     "count": 10,
     "aliases": [
      "david",
      "gilmour"
     ]
    },
    {
     "label": "slash",
     "count": 9,
     "aliases": [
      "guns n roses guitarist"
     ]
    }
   ]
  },
  {
   "prompt": "Name a trophy athletes kiss, lift, or drink from after winning",
   "responses": [
    {
     "label": "Stanley Cup",
     "count": 21,
     "aliases": [
      "Stanley Cup trophy",
      "hockey cup",
      "NHL championship cup",
      "Lord Stanley cup"
     ]
    },
    {
     "label": "FIFA World Cup Trophy",
     "count": 19,
     "aliases": [
      "World Cup trophy",
      "soccer World Cup cup",
      "FIFA trophy",
      "gold World Cup"
     ]
    },
    {
     "label": "Vince Lombardi Trophy",
     "count": 18,
     "aliases": [
      "Lombardi Trophy",
      "Super Bowl trophy",
      "NFL championship trophy",
      "Lombardi cup"
     ]
    },
    {
     "label": "Larry O'Brien Trophy",
     "count": 17,
     "aliases": [
      "NBA championship trophy",
      "NBA Finals trophy",
      "basketball title trophy",
      "NBA trophy"
     ]
    },
    {
     "label": "Commissioner's Trophy",
     "count": 14,
     "aliases": [
      "World Series trophy",
      "MLB championship trophy",
      "baseball title trophy",
      "baseball championship cup"
     ]
    },
    {
     "label": "Claret Jug",
     "count": 11,
     "aliases": [
      "Open Championship jug",
      "golf Claret Jug",
      "British Open trophy",
      "Claret Jug trophy"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name a game where one bad dice roll can undo an hour of progress",
   "responses": [
    {
     "label": "Risk",
     "count": 34,
     "aliases": [
      "Risk dice",
      "Risk board game",
      "territory dice game",
      "Risk attack rolls"
     ]
    },
    {
     "label": "Monopoly",
     "count": 23,
     "aliases": [
      "Monopoly dice",
      "Monopoly board game",
      "property game dice",
      "Monopoly roll"
     ]
    },
    {
     "label": "Catan",
     "count": 17,
     "aliases": [
      "Settlers of Catan dice",
      "Catan roll",
      "resource dice game",
      "Catan board game"
     ]
    },
    {
     "label": "Yahtzee",
     "count": 12,
     "aliases": [
      "Yahtzee dice",
      "dice cup game",
      "Yahtzee roll",
      "five dice game"
     ]
    },
    {
     "label": "Backgammon",
     "count": 8,
     "aliases": [
      "Backgammon dice",
      "backgammon board",
      "doubling cube game",
      "backgammon roll"
     ]
    },
    {
     "label": "Trouble",
     "count": 6,
     "aliases": [
      "Trouble board game",
      "Pop-O-Matic game",
      "Trouble dice game",
      "peg race board game"
     ]
    }
   ]
  },
  {
   "prompt": "Name a summer chore people do early in the morning to beat the heat",
   "responses": [
    {
     "label": "Mow the lawn",
     "count": 31,
     "aliases": [
      "cut grass",
      "mowing yard",
      "lawn mowing",
      "trim lawn"
     ]
    },
    {
     "label": "Walk the dog",
     "count": 24,
     "aliases": [
      "dog walk",
      "take dog out",
      "morning dog walk",
      "walk puppy"
     ]
    },
    {
     "label": "Water the garden",
     "count": 18,
     "aliases": [
      "water plants",
      "garden watering",
      "water vegetables",
      "hydrate garden"
     ]
    },
    {
     "label": "Wash the car",
     "count": 12,
     "aliases": [
      "car wash at home",
      "clean car",
      "wash vehicle",
      "scrub car"
     ]
    },
    {
     "label": "Go for a run",
     "count": 9,
     "aliases": [
      "morning run",
      "jog early",
      "run before heat",
      "early jog"
     ]
    },
    {
     "label": "Weed the garden",
     "count": 6,
     "aliases": [
      "pull weeds",
      "weeding flower beds",
      "clear weeds",
      "garden weeding"
     ]
    }
   ]
  },
  {
   "prompt": "Name something packed for camping that never gets used",
   "responses": [
    {
     "label": "Rain poncho",
     "count": 30,
     "aliases": [
      "poncho"
     ]
    },
    {
     "label": "First aid kit",
     "count": 20,
     "aliases": [
      "bandage kit"
     ]
    },
    {
     "label": "Paperback book",
     "count": 16,
     "aliases": [
      "book"
     ]
    },
    {
     "label": "Binoculars",
     "count": 12,
     "aliases": [
      "field glasses"
     ]
    },
    {
     "label": "Hammock",
     "count": 9,
     "aliases": [
      "camp hammock"
     ]
    },
    {
     "label": "Board game",
     "count": 7,
     "aliases": [
      "card game"
     ]
    },
    {
     "label": "Extra flashlight",
     "count": 6,
     "aliases": [
      "spare torch"
     ]
    }
   ]
  },
  {
   "prompt": "Name a show whose finale left a mystery fans still debate",
   "responses": [
    {
     "label": "lost",
     "count": 29,
     "aliases": [
      "lost finale"
     ]
    },
    {
     "label": "the sopranos",
     "count": 22,
     "aliases": [
      "sopranos"
     ]
    },
    {
     "label": "game of thrones",
     "count": 16,
     "aliases": [
      "got"
     ]
    },
    {
     "label": "how i met your mother",
     "count": 13,
     "aliases": [
      "himym"
     ]
    },
    {
     "label": "dexter",
     "count": 9,
     "aliases": [
      "dexter finale"
     ]
    },
    {
     "label": "seinfeld",
     "count": 7,
     "aliases": [
      "seinfeld finale"
     ]
    },
    {
     "label": "sherlock",
     "count": 4,
     "aliases": [
      "sherlock finale"
     ]
    }
   ]
  },
  {
   "prompt": "Name a sitcom set mostly in a workplace",
   "responses": [
    {
     "label": "The Office",
     "count": 24,
     "aliases": [
      "Dunder Mifflin"
     ]
    },
    {
     "label": "Parks and Recreation",
     "count": 19,
     "aliases": [
      "Parks and Rec"
     ]
    },
    {
     "label": "Brooklyn Nine-Nine",
     "count": 16,
     "aliases": [
      "Brooklyn 99"
     ]
    },
    {
     "label": "Cheers",
     "count": 14,
     "aliases": [
      "Cheers bar"
     ]
    },
    {
     "label": "Scrubs",
     "count": 11,
     "aliases": [
      "Sacred Heart"
     ]
    },
    {
     "label": "Superstore",
     "count": 9,
     "aliases": [
      "Cloud 9"
     ]
    },
    {
     "label": "30 Rock",
     "count": 7,
     "aliases": [
      "30 Rockefeller"
     ]
    }
   ]
  },
  {
   "prompt": "Name a singer you'd hire for a small backyard party if budget were unlimited",
   "responses": [
    {
     "label": "Adele Adkins",
     "count": 24,
     "aliases": [
      "Adele",
      "Adkins"
     ]
    },
    {
     "label": "Ed Sheeran",
     "count": 20,
     "aliases": [
      "Ed",
      "Sheeran"
     ]
    },
    {
     "label": "Bruno Mars",
     "count": 18,
     "aliases": [
      "Bruno",
      "Mars"
     ]
    },
    {
     "label": "Taylor Swift",
     "count": 15,
     "aliases": [
      "Taylor",
      "Swift"
     ]
    },
    {
     "label": "John Legend",
     "count": 11,
     "aliases": [
      "John",
      "Legend"
     ]
    },
    {
     "label": "Alicia Keys",
     "count": 7,
     "aliases": [
      "Alicia",
      "Keys"
     ]
    },
    {
     "label": "Chris Stapleton",
     "count": 5,
     "aliases": [
      "Chris",
      "Stapleton"
     ]
    }
   ]
  },
  {
   "prompt": "Name a squeak or rattle in a house people learn to ignore",
   "responses": [
    {
     "label": "Creaky floorboard",
     "count": 21,
     "aliases": [
      "squeaky floor",
      "floorboard creak",
      "creaking boards",
      "noisy floor plank"
     ]
    },
    {
     "label": "Wobbling ceiling fan",
     "count": 20,
     "aliases": [
      "ceiling fan rattle",
      "fan clicking",
      "unbalanced fan noise",
      "fan wobble sound"
     ]
    },
    {
     "label": "Loose window rattling",
     "count": 19,
     "aliases": [
      "window rattle",
      "loose pane noise",
      "rattling window frame",
      "window shaking in wind"
     ]
    },
    {
     "label": "Radiator pipe clanking",
     "count": 16,
     "aliases": [
      "pipe clank",
      "radiator noise",
      "heating pipe banging",
      "steam pipe rattle"
     ]
    },
    {
     "label": "Squeaky door hinge",
     "count": 13,
     "aliases": [
      "door squeak",
      "hinge creak",
      "creaky door",
      "noisy hinge"
     ]
    },
    {
     "label": "Refrigerator hum",
     "count": 11,
     "aliases": [
      "fridge humming",
      "refrigerator buzz",
      "fridge motor noise",
      "kitchen fridge hum"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name a job that requires standing for most of the shift",
   "responses": [
    {
     "label": "Nurse",
     "count": 34,
     "aliases": [
      "hospital nurse",
      "registered nurse",
      "nursing staff",
      "RN on floor"
     ]
    },
    {
     "label": "Retail cashier",
     "count": 24,
     "aliases": [
      "cashier",
      "cash register worker",
      "store checkout worker",
      "retail clerk"
     ]
    },
    {
     "label": "Cook",
     "count": 16,
     "aliases": [
      "line cook",
      "kitchen cook",
      "chef on line",
      "restaurant cook"
     ]
    },
    {
     "label": "Teacher",
     "count": 12,
     "aliases": [
      "classroom teacher",
      "school teacher",
      "instructor standing",
      "educator"
     ]
    },
    {
     "label": "Factory worker",
     "count": 8,
     "aliases": [
      "assembly line worker",
      "plant worker",
      "production worker",
      "manufacturing worker"
     ]
    },
    {
     "label": "Hair stylist",
     "count": 6,
     "aliases": [
      "hairstylist",
      "salon stylist",
      "hairdresser",
      "barber stylist"
     ]
    }
   ]
  },
  {
   "prompt": "Name a paint color people choose to make a small room feel bigger",
   "responses": [
    {
     "label": "White",
     "count": 31,
     "aliases": [
      "bright white",
      "white paint",
      "crisp white",
      "white walls"
     ]
    },
    {
     "label": "Light gray",
     "count": 25,
     "aliases": [
      "pale gray",
      "soft grey",
      "light grey paint",
      "gray white"
     ]
    },
    {
     "label": "Pale blue",
     "count": 17,
     "aliases": [
      "light blue",
      "soft blue",
      "powder blue",
      "pale blue paint"
     ]
    },
    {
     "label": "Soft beige",
     "count": 12,
     "aliases": [
      "beige paint",
      "warm beige",
      "light tan",
      "greige"
     ]
    },
    {
     "label": "Light green",
     "count": 9,
     "aliases": [
      "pale green",
      "soft sage",
      "mint green",
      "light sage"
     ]
    },
    {
     "label": "Cream",
     "count": 6,
     "aliases": [
      "cream paint",
      "ivory",
      "off white cream",
      "creamy white"
     ]
    }
   ]
  },
  {
   "prompt": "Name a birthday gift for a coworker you barely know",
   "responses": [
    {
     "label": "gift card",
     "count": 30,
     "aliases": [
      "coffee gift card",
      "store card"
     ]
    },
    {
     "label": "candle",
     "count": 21,
     "aliases": [
      "scented candle",
      "candle jar"
     ]
    },
    {
     "label": "flowers",
     "count": 15,
     "aliases": [
      "bouquet",
      "plant flowers"
     ]
    },
    {
     "label": "chocolates",
     "count": 13,
     "aliases": [
      "box of chocolates",
      "candy"
     ]
    },
    {
     "label": "wine",
     "count": 10,
     "aliases": [
      "bottle of wine",
      "wine bottle"
     ]
    },
    {
     "label": "mug",
     "count": 7,
     "aliases": [
      "coffee mug",
      "funny mug"
     ]
    },
    {
     "label": "book",
     "count": 4,
     "aliases": [
      "novel",
      "paperback"
     ]
    }
   ]
  },
  {
   "prompt": "Name something people keep within arm's reach during a work-from-home day",
   "responses": [
    {
     "label": "Coffee",
     "count": 29,
     "aliases": [
      "coffee mug",
      "cup of coffee"
     ]
    },
    {
     "label": "Water bottle",
     "count": 23,
     "aliases": [
      "water",
      "glass of water"
     ]
    },
    {
     "label": "Phone",
     "count": 18,
     "aliases": [
      "cell phone",
      "smartphone"
     ]
    },
    {
     "label": "Notebook and pen",
     "count": 13,
     "aliases": [
      "notepad",
      "pen and paper"
     ]
    },
    {
     "label": "Headphones",
     "count": 8,
     "aliases": [
      "headset",
      "earbuds"
     ]
    },
    {
     "label": "Snacks",
     "count": 5,
     "aliases": [
      "chips",
      "granola bar"
     ]
    },
    {
     "label": "Charger",
     "count": 4,
     "aliases": [
      "phone charger",
      "laptop charger"
     ]
    }
   ]
  },
  {
   "prompt": "Name a Summer Olympic sport played with a ball",
   "responses": [
    {
     "label": "Basketball",
     "count": 24,
     "aliases": [
      "hoops"
     ]
    },
    {
     "label": "Soccer",
     "count": 19,
     "aliases": [
      "football"
     ]
    },
    {
     "label": "Volleyball",
     "count": 16,
     "aliases": [
      "beach volleyball"
     ]
    },
    {
     "label": "Tennis",
     "count": 14,
     "aliases": [
      "lawn tennis"
     ]
    },
    {
     "label": "Baseball or softball",
     "count": 11,
     "aliases": [
      "softball"
     ]
    },
    {
     "label": "Handball",
     "count": 9,
     "aliases": [
      "team handball"
     ]
    },
    {
     "label": "Water polo",
     "count": 7,
     "aliases": [
      "polo in pool"
     ]
    }
   ]
  },
  {
   "prompt": "Name a celebrity couple whose wedding made magazine covers",
   "responses": [
    {
     "label": "beyonce and jay z",
     "count": 24,
     "aliases": [
      "beyonce",
      "jay z"
     ]
    },
    {
     "label": "prince william and kate middleton",
     "count": 21,
     "aliases": [
      "william and kate",
      "kate and william"
     ]
    },
    {
     "label": "prince harry and meghan markle",
     "count": 18,
     "aliases": [
      "harry and meghan",
      "meghan and harry"
     ]
    },
    {
     "label": "kim kardashian and kanye west",
     "count": 15,
     "aliases": [
      "kim and kanye"
     ]
    },
    {
     "label": "justin bieber and hailey bieber",
     "count": 10,
     "aliases": [
      "justin and hailey"
     ]
    },
    {
     "label": "george clooney and amal clooney",
     "count": 7,
     "aliases": [
      "george and amal"
     ]
    },
    {
     "label": "nick jonas and priyanka chopra",
     "count": 5,
     "aliases": [
      "nick and priyanka"
     ]
    }
   ]
  },
  {
   "prompt": "Name a household decision couples revisit every year",
   "responses": [
    {
     "label": "Holiday plans",
     "count": 21,
     "aliases": [
      "holiday travel plans",
      "which family for holidays",
      "seasonal plans",
      "holiday hosting decision"
     ]
    },
    {
     "label": "Household budget",
     "count": 19,
     "aliases": [
      "annual budget",
      "spending plan",
      "money budget",
      "finance plan"
     ]
    },
    {
     "label": "Vacation destination",
     "count": 18,
     "aliases": [
      "yearly trip choice",
      "holiday destination",
      "vacation location",
      "annual getaway"
     ]
    },
    {
     "label": "Chore split",
     "count": 17,
     "aliases": [
      "division of chores",
      "housework split",
      "who does what at home",
      "chore assignments"
     ]
    },
    {
     "label": "Thermostat settings",
     "count": 14,
     "aliases": [
      "temperature settings",
      "heating and cooling preferences",
      "thermostat temperature",
      "home climate setting"
     ]
    },
    {
     "label": "Hosting family visits",
     "count": 11,
     "aliases": [
      "family hosting plans",
      "guest visits",
      "relatives staying over",
      "hosting relatives"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name an animated movie where the hero leaves home for the first time",
   "responses": [
    {
     "label": "Moana",
     "count": 34,
     "aliases": [
      "Moana film",
      "Vaiana movie",
      "Disney wayfinder film",
      "Moana ocean voyage"
     ]
    },
    {
     "label": "The Lion King",
     "count": 23,
     "aliases": [
      "Lion King film",
      "Simba leaves home movie",
      "Disney Lion King",
      "Lion King animated film"
     ]
    },
    {
     "label": "Finding Nemo",
     "count": 17,
     "aliases": [
      "Nemo film",
      "Marlin journey movie",
      "Pixar ocean search",
      "Nemo animated film"
     ]
    },
    {
     "label": "Mulan",
     "count": 12,
     "aliases": [
      "Mulan film",
      "Disney Mulan",
      "Fa Mulan movie",
      "Mulan animated film"
     ]
    },
    {
     "label": "Tangled",
     "count": 8,
     "aliases": [
      "Tangled film",
      "Rapunzel movie",
      "Disney Tangled",
      "Rapunzel leaves tower film"
     ]
    },
    {
     "label": "Brave",
     "count": 6,
     "aliases": [
      "Brave film",
      "Merida movie",
      "Pixar Brave",
      "Scottish princess film"
     ]
    }
   ]
  },
  {
   "prompt": "Name a vitamin or supplement people take in winter",
   "responses": [
    {
     "label": "Vitamin D",
     "count": 31,
     "aliases": [
      "vitamin D supplement",
      "D3",
      "sunshine vitamin",
      "vitamin D pills"
     ]
    },
    {
     "label": "Vitamin C",
     "count": 24,
     "aliases": [
      "vitamin C supplement",
      "ascorbic acid",
      "vitamin C tablets",
      "immune vitamin C"
     ]
    },
    {
     "label": "Multivitamin",
     "count": 18,
     "aliases": [
      "daily multivitamin",
      "multi vitamin",
      "vitamin pill",
      "all in one vitamin"
     ]
    },
    {
     "label": "Zinc",
     "count": 12,
     "aliases": [
      "zinc supplement",
      "zinc lozenges",
      "zinc pills",
      "immune zinc"
     ]
    },
    {
     "label": "Elderberry",
     "count": 9,
     "aliases": [
      "elderberry syrup",
      "elderberry gummies",
      "elderberry supplement",
      "black elderberry"
     ]
    },
    {
     "label": "Fish oil",
     "count": 6,
     "aliases": [
      "omega 3",
      "omega-3 supplement",
      "fish oil capsules",
      "omega three"
     ]
    }
   ]
  },
  {
   "prompt": "Name a business every small town seems to have",
   "responses": [
    {
     "label": "diner",
     "count": 30,
     "aliases": [
      "local diner",
      "cafe"
     ]
    },
    {
     "label": "dollar store",
     "count": 20,
     "aliases": [
      "dollar general",
      "family dollar"
     ]
    },
    {
     "label": "gas station",
     "count": 16,
     "aliases": [
      "convenience store",
      "fuel station"
     ]
    },
    {
     "label": "hardware store",
     "count": 13,
     "aliases": [
      "ace hardware",
      "tool store"
     ]
    },
    {
     "label": "pizza place",
     "count": 10,
     "aliases": [
      "pizzeria",
      "pizza shop"
     ]
    },
    {
     "label": "auto repair shop",
     "count": 7,
     "aliases": [
      "mechanic",
      "garage"
     ]
    },
    {
     "label": "bar",
     "count": 4,
     "aliases": [
      "local bar",
      "tavern"
     ]
    }
   ]
  },
  {
   "prompt": "Name a notification people immediately swipe away without reading",
   "responses": [
    {
     "label": "Software update",
     "count": 29,
     "aliases": [
      "update reminder",
      "system update"
     ]
    },
    {
     "label": "App sale or promotion",
     "count": 23,
     "aliases": [
      "promo alert",
      "sale notification"
     ]
    },
    {
     "label": "News alert",
     "count": 18,
     "aliases": [
      "breaking news",
      "news notification"
     ]
    },
    {
     "label": "Low storage warning",
     "count": 13,
     "aliases": [
      "storage full",
      "out of space"
     ]
    },
    {
     "label": "Social media like",
     "count": 8,
     "aliases": [
      "like notification",
      "new follower"
     ]
    },
    {
     "label": "Weather alert",
     "count": 5,
     "aliases": [
      "storm warning",
      "rain alert"
     ]
    },
    {
     "label": "Rate this app reminder",
     "count": 4,
     "aliases": [
      "app rating",
      "review request"
     ]
    }
   ]
  },
  {
   "prompt": "Name something found at a store returns counter",
   "responses": [
    {
     "label": "Receipt",
     "count": 24,
     "aliases": [
      "return receipt"
     ]
    },
    {
     "label": "Shopping bag",
     "count": 19,
     "aliases": [
      "store bag"
     ]
    },
    {
     "label": "Price tag",
     "count": 16,
     "aliases": [
      "hang tag"
     ]
    },
    {
     "label": "Return label",
     "count": 14,
     "aliases": [
      "shipping label"
     ]
    },
    {
     "label": "Tape",
     "count": 11,
     "aliases": [
      "packing tape"
     ]
    },
    {
     "label": "Pen",
     "count": 9,
     "aliases": [
      "ballpoint pen"
     ]
    },
    {
     "label": "Damaged box",
     "count": 7,
     "aliases": [
      "beat-up box"
     ]
    }
   ]
  },
  {
   "prompt": "Name an Olympic host city people still visit for its stadiums",
   "responses": [
    {
     "label": "london",
     "count": 24,
     "aliases": [
      "london olympics"
     ]
    },
    {
     "label": "paris",
     "count": 21,
     "aliases": [
      "paris olympics"
     ]
    },
    {
     "label": "tokyo",
     "count": 18,
     "aliases": [
      "tokyo olympics"
     ]
    },
    {
     "label": "los angeles",
     "count": 15,
     "aliases": [
      "la",
      "los angeles olympics"
     ]
    },
    {
     "label": "sydney",
     "count": 10,
     "aliases": []
    },
    {
     "label": "beijing",
     "count": 7,
     "aliases": []
    },
    {
     "label": "rio de janeiro",
     "count": 5,
     "aliases": [
      "rio"
     ]
    }
   ]
  },
  {
   "prompt": "Name a career people switch to later in life",
   "responses": [
    {
     "label": "Teacher",
     "count": 21,
     "aliases": [
      "school teacher",
      "classroom educator",
      "teaching career",
      "instructor"
     ]
    },
    {
     "label": "Nurse",
     "count": 20,
     "aliases": [
      "registered nurse",
      "nursing career",
      "hospital nurse",
      "RN career"
     ]
    },
    {
     "label": "Real estate agent",
     "count": 19,
     "aliases": [
      "realtor",
      "property agent",
      "real estate broker",
      "housing agent"
     ]
    },
    {
     "label": "Truck driver",
     "count": 16,
     "aliases": [
      "commercial driver",
      "long haul driver",
      "CDL driver",
      "freight driver"
     ]
    },
    {
     "label": "Electrician",
     "count": 13,
     "aliases": [
      "electrical tradesperson",
      "licensed electrician",
      "electrical worker",
      "skilled electrician"
     ]
    },
    {
     "label": "Small business owner",
     "count": 11,
     "aliases": [
      "entrepreneur",
      "business owner",
      "shop owner",
      "self employed owner"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name something that ends up full of sand after a beach day",
   "responses": [
    {
     "label": "beach bag",
     "count": 34,
     "aliases": [
      "tote bag",
      "bag"
     ]
    },
    {
     "label": "sandals",
     "count": 22,
     "aliases": [
      "flip flops",
      "shoes"
     ]
    },
    {
     "label": "towel",
     "count": 16,
     "aliases": [
      "beach towel",
      "bath towel"
     ]
    },
    {
     "label": "car",
     "count": 11,
     "aliases": [
      "car floor",
      "vehicle"
     ]
    },
    {
     "label": "swimsuit",
     "count": 8,
     "aliases": [
      "bathing suit",
      "swim trunks"
     ]
    },
    {
     "label": "cooler",
     "count": 5,
     "aliases": [
      "ice chest",
      "drink cooler"
     ]
    },
    {
     "label": "hair",
     "count": 4,
     "aliases": [
      "scalp",
      "ponytail"
     ]
    }
   ]
  },
  {
   "prompt": "Name a reason a video call starts five minutes late",
   "responses": [
    {
     "label": "Software update restarting",
     "count": 31,
     "aliases": [
      "update reboot",
      "app updating",
      "computer restart for update",
      "installing update"
     ]
    },
    {
     "label": "Wrong meeting link",
     "count": 25,
     "aliases": [
      "bad link",
      "old meeting link",
      "incorrect URL",
      "link does not work"
     ]
    },
    {
     "label": "Microphone troubleshooting",
     "count": 17,
     "aliases": [
      "mic not working",
      "audio settings issue",
      "muted microphone problem",
      "sound troubleshooting"
     ]
    },
    {
     "label": "Camera permission blocked",
     "count": 12,
     "aliases": [
      "camera access denied",
      "webcam permission",
      "video permission prompt",
      "camera settings issue"
     ]
    },
    {
     "label": "Waiting for the host",
     "count": 9,
     "aliases": [
      "host has not joined",
      "waiting room delay",
      "organizer late",
      "host admission wait"
     ]
    },
    {
     "label": "Time zone confusion",
     "count": 6,
     "aliases": [
      "timezone mixup",
      "wrong time conversion",
      "meeting time confusion",
      "clock difference"
     ]
    }
   ]
  },
  {
   "prompt": "Name a breakfast food people eat in the car on the way to work",
   "responses": [
    {
     "label": "breakfast sandwich",
     "count": 30,
     "aliases": [
      "egg sandwich",
      "sausage biscuit"
     ]
    },
    {
     "label": "donut",
     "count": 19,
     "aliases": [
      "doughnut",
      "glazed donut"
     ]
    },
    {
     "label": "bagel",
     "count": 16,
     "aliases": [
      "bagel with cream cheese",
      "toasted bagel"
     ]
    },
    {
     "label": "granola bar",
     "count": 13,
     "aliases": [
      "protein bar",
      "breakfast bar"
     ]
    },
    {
     "label": "muffin",
     "count": 11,
     "aliases": [
      "blueberry muffin",
      "bran muffin"
     ]
    },
    {
     "label": "banana",
     "count": 7,
     "aliases": [
      "piece of fruit",
      "apple"
     ]
    },
    {
     "label": "breakfast burrito",
     "count": 4,
     "aliases": [
      "egg burrito",
      "burrito"
     ]
    }
   ]
  },
  {
   "prompt": "Name a movie franchise that recast its lead actor",
   "responses": [
    {
     "label": "James Bond",
     "count": 29,
     "aliases": [
      "Bond films",
      "007 series"
     ]
    },
    {
     "label": "Batman",
     "count": 23,
     "aliases": [
      "Batman films",
      "Dark Knight series"
     ]
    },
    {
     "label": "Spider-Man",
     "count": 18,
     "aliases": [
      "Spiderman films",
      "web slinger series"
     ]
    },
    {
     "label": "The Hulk",
     "count": 13,
     "aliases": [
      "Hulk films",
      "Incredible Hulk"
     ]
    },
    {
     "label": "Harry Potter",
     "count": 8,
     "aliases": [
      "Hogwarts films",
      "Wizarding World"
     ]
    },
    {
     "label": "Mad Max",
     "count": 5,
     "aliases": [
      "Mad Max films",
      "Fury Road series"
     ]
    },
    {
     "label": "Jack Ryan",
     "count": 4,
     "aliases": [
      "Jack Ryan films",
      "Tom Clancy films"
     ]
    }
   ]
  },
  {
   "prompt": "Name a movie hero with a famous catchphrase",
   "responses": [
    {
     "label": "James Bond",
     "count": 24,
     "aliases": [
      "Bond"
     ]
    },
    {
     "label": "The Terminator",
     "count": 19,
     "aliases": [
      "Terminator"
     ]
    },
    {
     "label": "Han Solo",
     "count": 16,
     "aliases": [
      "Solo"
     ]
    },
    {
     "label": "Buzz Lightyear",
     "count": 14,
     "aliases": [
      "Buzz"
     ]
    },
    {
     "label": "Captain America",
     "count": 11,
     "aliases": [
      "Steve Rogers"
     ]
    },
    {
     "label": "John McClane",
     "count": 9,
     "aliases": [
      "McClane"
     ]
    },
    {
     "label": "Shrek",
     "count": 7,
     "aliases": [
      "Shrek the ogre"
     ]
    }
   ]
  },
  {
   "prompt": "Name a celebrity chef with a grocery store food brand",
   "responses": [
    {
     "label": "gordon ramsay",
     "count": 24,
     "aliases": [
      "chef ramsay"
     ]
    },
    {
     "label": "guy fieri",
     "count": 21,
     "aliases": []
    },
    {
     "label": "martha stewart",
     "count": 18,
     "aliases": [
      "martha"
     ]
    },
    {
     "label": "ina garten",
     "count": 15,
     "aliases": [
      "barefoot contessa"
     ]
    },
    {
     "label": "bobby flay",
     "count": 10,
     "aliases": []
    },
    {
     "label": "ree drummond",
     "count": 7,
     "aliases": [
      "the pioneer woman"
     ]
    },
    {
     "label": "emeril lagasse",
     "count": 5,
     "aliases": [
      "emeril"
     ]
    }
   ]
  },
  {
   "prompt": "Name something fans throw or wave at a sporting event",
   "responses": [
    {
     "label": "Towels",
     "count": 21,
     "aliases": [
      "rally towels",
      "terrible towels"
     ]
    },
    {
     "label": "Foam fingers",
     "count": 19,
     "aliases": [
      "foam finger",
      "number one finger"
     ]
    },
    {
     "label": "Confetti",
     "count": 17,
     "aliases": [
      "streamers",
      "paper confetti"
     ]
    },
    {
     "label": "Hats",
     "count": 15,
     "aliases": [
      "caps",
      "baseball caps"
     ]
    },
    {
     "label": "Beach balls",
     "count": 12,
     "aliases": [
      "beach ball",
      "inflatable ball"
     ]
    },
    {
     "label": "T-shirts",
     "count": 9,
     "aliases": [
      "shirts",
      "free tees"
     ]
    },
    {
     "label": "Octopuses",
     "count": 7,
     "aliases": [
      "octopus",
      "thrown octopus"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name something written inside a birthday card besides 'happy birthday'",
   "responses": [
    {
     "label": "have a great day",
     "count": 34,
     "aliases": [
      "hope your day is special",
      "wishing you the best"
     ]
    },
    {
     "label": "love and a signature",
     "count": 20,
     "aliases": [
      "signed with love",
      "from me"
     ]
    },
    {
     "label": "an age joke",
     "count": 17,
     "aliases": [
      "you're getting old",
      "over the hill"
     ]
    },
    {
     "label": "many more",
     "count": 12,
     "aliases": [
      "many more years",
      "and many more"
     ]
    },
    {
     "label": "make a wish",
     "count": 9,
     "aliases": [
      "blow out the candles",
      "wish big"
     ]
    },
    {
     "label": "eat lots of cake",
     "count": 5,
     "aliases": [
      "cake time",
      "save me cake"
     ]
    },
    {
     "label": "hope all your wishes come true",
     "count": 3,
     "aliases": [
      "dreams come true",
      "best wishes"
     ]
    }
   ]
  },
  {
   "prompt": "Name a spring cleaning task people dread most",
   "responses": [
    {
     "label": "Cleaning windows",
     "count": 31,
     "aliases": [
      "window washing",
      "washing glass panes",
      "cleaning window tracks",
      "window scrubbing"
     ]
    },
    {
     "label": "Decluttering closets",
     "count": 24,
     "aliases": [
      "closet cleanout",
      "sorting wardrobe",
      "clearing closet clutter",
      "closet organization"
     ]
    },
    {
     "label": "Scrubbing grout",
     "count": 18,
     "aliases": [
      "grout cleaning",
      "tile grout scrub",
      "bathroom grout",
      "shower grout cleaning"
     ]
    },
    {
     "label": "Washing curtains",
     "count": 12,
     "aliases": [
      "curtain laundering",
      "cleaning drapes",
      "washing window curtains",
      "drape cleaning"
     ]
    },
    {
     "label": "Cleaning the garage",
     "count": 9,
     "aliases": [
      "garage cleanout",
      "sorting garage",
      "clearing garage clutter",
      "garage organization"
     ]
    },
    {
     "label": "Shampooing carpets",
     "count": 6,
     "aliases": [
      "carpet shampooing",
      "deep cleaning carpet",
      "rug shampooing",
      "carpet steam cleaning"
     ]
    }
   ]
  },
  {
   "prompt": "Name something people do at the beach besides swim",
   "responses": [
    {
     "label": "sunbathe",
     "count": 30,
     "aliases": [
      "tan",
      "lay in the sun"
     ]
    },
    {
     "label": "read a book",
     "count": 21,
     "aliases": [
      "reading",
      "beach read"
     ]
    },
    {
     "label": "build a sandcastle",
     "count": 15,
     "aliases": [
      "sandcastles",
      "sand castle"
     ]
    },
    {
     "label": "walk the shoreline",
     "count": 13,
     "aliases": [
      "beach walk",
      "walk in the surf"
     ]
    },
    {
     "label": "play volleyball",
     "count": 10,
     "aliases": [
      "beach volleyball",
      "volleyball game"
     ]
    },
    {
     "label": "collect shells",
     "count": 7,
     "aliases": [
      "shell hunting",
      "look for shells"
     ]
    },
    {
     "label": "fish",
     "count": 4,
     "aliases": [
      "surf fishing",
      "fishing from the pier"
     ]
    }
   ]
  },
  {
   "prompt": "Name something that goes wrong during a group project presentation",
   "responses": [
    {
     "label": "A member doesn't show up",
     "count": 29,
     "aliases": [
      "absent teammate",
      "no show"
     ]
    },
    {
     "label": "Slides won't load",
     "count": 23,
     "aliases": [
      "projector fails",
      "tech problems"
     ]
    },
    {
     "label": "One person does all the talking",
     "count": 18,
     "aliases": [
      "one person presents everything",
      "solo presenter"
     ]
    },
    {
     "label": "They run out of time",
     "count": 13,
     "aliases": [
      "presentation too long",
      "cut off"
     ]
    },
    {
     "label": "Someone forgets their lines",
     "count": 8,
     "aliases": [
      "blanking",
      "forgetting script"
     ]
    },
    {
     "label": "Video audio fails",
     "count": 5,
     "aliases": [
      "no sound",
      "muted video"
     ]
    },
    {
     "label": "A typo everyone notices",
     "count": 4,
     "aliases": [
      "spelling error on slide",
      "wrong name on slide"
     ]
    }
   ]
  },
  {
   "prompt": "Name a singer known for holding one note so long audiences applaud mid-song",
   "responses": [
    {
     "label": "Whitney Houston",
     "count": 27,
     "aliases": [
      "Whitney",
      "Houston"
     ]
    },
    {
     "label": "Mariah Carey",
     "count": 21,
     "aliases": [
      "Mariah",
      "Carey"
     ]
    },
    {
     "label": "Adele",
     "count": 17,
     "aliases": [
      "Adele Adkins",
      "Adkins"
     ]
    },
    {
     "label": "Celine Dion",
     "count": 14,
     "aliases": [
      "Celine",
      "Dion"
     ]
    },
    {
     "label": "Freddie Mercury",
     "count": 10,
     "aliases": [
      "Freddie",
      "Mercury"
     ]
    },
    {
     "label": "Beyonce",
     "count": 7,
     "aliases": [
      "Beyonce Knowles",
      "Knowles"
     ]
    },
    {
     "label": "Christina Aguilera",
     "count": 4,
     "aliases": [
      "Christina",
      "Aguilera"
     ]
    }
   ]
  },
  {
   "prompt": "Name a song elementary school kids learn to sing together",
   "responses": [
    {
     "label": "baby shark",
     "count": 24,
     "aliases": []
    },
    {
     "label": "the wheels on the bus",
     "count": 21,
     "aliases": [
      "wheels on the bus"
     ]
    },
    {
     "label": "twinkle twinkle little star",
     "count": 18,
     "aliases": [
      "twinkle twinkle"
     ]
    },
    {
     "label": "old macdonald had a farm",
     "count": 15,
     "aliases": [
      "old macdonald"
     ]
    },
    {
     "label": "row row row your boat",
     "count": 10,
     "aliases": []
    },
    {
     "label": "the itsy bitsy spider",
     "count": 7,
     "aliases": [
      "itsy bitsy spider"
     ]
    },
    {
     "label": "head shoulders knees and toes",
     "count": 5,
     "aliases": []
    }
   ]
  },
  {
   "prompt": "Name a band whose lead singer is more famous than the band itself",
   "responses": [
    {
     "label": "Queen",
     "count": 21,
     "aliases": [
      "Freddie Mercurys band",
      "Bohemian Rhapsody band"
     ]
    },
    {
     "label": "Aerosmith",
     "count": 20,
     "aliases": [
      "Steven Tylers band",
      "Dream On band"
     ]
    },
    {
     "label": "Maroon 5",
     "count": 18,
     "aliases": [
      "Adam Levines band",
      "Moves Like Jagger band"
     ]
    },
    {
     "label": "Coldplay",
     "count": 16,
     "aliases": [
      "Chris Martins band",
      "Yellow band"
     ]
    },
    {
     "label": "U2",
     "count": 13,
     "aliases": [
      "Bonos band",
      "With or Without You band"
     ]
    },
    {
     "label": "The Rolling Stones",
     "count": 12,
     "aliases": [
      "Rolling Stones",
      "Mick Jaggers band"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name a chore roommates argue about most",
   "responses": [
    {
     "label": "washing dishes",
     "count": 34,
     "aliases": [
      "dishes in the sink",
      "dirty dishes"
     ]
    },
    {
     "label": "cleaning the bathroom",
     "count": 21,
     "aliases": [
      "bathroom cleaning",
      "scrubbing the toilet"
     ]
    },
    {
     "label": "taking out the trash",
     "count": 16,
     "aliases": [
      "trash duty",
      "garbage"
     ]
    },
    {
     "label": "vacuuming",
     "count": 12,
     "aliases": [
      "vacuuming floors",
      "sweeping"
     ]
    },
    {
     "label": "cleaning the kitchen",
     "count": 9,
     "aliases": [
      "wiping counters",
      "kitchen cleanup"
     ]
    },
    {
     "label": "buying shared supplies",
     "count": 5,
     "aliases": [
      "restocking supplies",
      "who buys toilet paper"
     ]
    },
    {
     "label": "doing laundry",
     "count": 3,
     "aliases": [
      "laundry left in the machine",
      "forgotten laundry"
     ]
    }
   ]
  },
  {
   "prompt": "Name a TV detective you'd want solving a mystery in your building",
   "responses": [
    {
     "label": "Sherlock Holmes",
     "count": 30,
     "aliases": [
      "Sherlock",
      "Holmes"
     ]
    },
    {
     "label": "Columbo",
     "count": 22,
     "aliases": [
      "Lieutenant Columbo"
     ]
    },
    {
     "label": "Jessica Fletcher",
     "count": 17,
     "aliases": [
      "Jessica",
      "Fletcher"
     ]
    },
    {
     "label": "Adrian Monk",
     "count": 13,
     "aliases": [
      "Monk",
      "Adrian"
     ]
    },
    {
     "label": "Veronica Mars",
     "count": 8,
     "aliases": [
      "Veronica",
      "Mars"
     ]
    },
    {
     "label": "Olivia Benson",
     "count": 6,
     "aliases": [
      "Olivia",
      "Benson"
     ]
    },
    {
     "label": "Ben Matlock",
     "count": 4,
     "aliases": [
      "Matlock",
      "Ben"
     ]
    }
   ]
  },
  {
   "prompt": "Name something landlords charge extra for",
   "responses": [
    {
     "label": "pets",
     "count": 30,
     "aliases": [
      "pet rent",
      "pet deposit"
     ]
    },
    {
     "label": "parking",
     "count": 20,
     "aliases": [
      "parking spot",
      "garage space"
     ]
    },
    {
     "label": "late rent",
     "count": 16,
     "aliases": [
      "late fee",
      "late payment"
     ]
    },
    {
     "label": "extra keys",
     "count": 13,
     "aliases": [
      "replacement key",
      "lockout fee"
     ]
    },
    {
     "label": "storage unit",
     "count": 10,
     "aliases": [
      "storage locker",
      "extra storage"
     ]
    },
    {
     "label": "laundry machines",
     "count": 7,
     "aliases": [
      "washer dryer fee",
      "in-unit laundry"
     ]
    },
    {
     "label": "month-to-month lease",
     "count": 4,
     "aliases": [
      "short lease",
      "lease flexibility"
     ]
    }
   ]
  },
  {
   "prompt": "Name a fictional TV boss employees would dread working for",
   "responses": [
    {
     "label": "Michael Scott",
     "count": 29,
     "aliases": [
      "Michael",
      "Dunder Mifflin boss"
     ]
    },
    {
     "label": "Mr. Burns",
     "count": 23,
     "aliases": [
      "Montgomery Burns",
      "Simpsons boss"
     ]
    },
    {
     "label": "Dr. Cox",
     "count": 18,
     "aliases": [
      "Perry Cox",
      "Scrubs doctor"
     ]
    },
    {
     "label": "Dwight Schrute",
     "count": 13,
     "aliases": [
      "Dwight",
      "Schrute"
     ]
    },
    {
     "label": "Leslie Knope's boss Ron Swanson",
     "count": 8,
     "aliases": [
      "Ron Swanson",
      "Ron"
     ]
    },
    {
     "label": "Miranda Bailey",
     "count": 5,
     "aliases": [
      "Dr Bailey",
      "the Nazi"
     ]
    },
    {
     "label": "George Bluth Sr.",
     "count": 4,
     "aliases": [
      "George Bluth",
      "Bluth patriarch"
     ]
    }
   ]
  },
  {
   "prompt": "Name something that signals fall has arrived besides cooler weather",
   "responses": [
    {
     "label": "Pumpkin spice everything",
     "count": 27,
     "aliases": [
      "pumpkin spice",
      "PSL season"
     ]
    },
    {
     "label": "Leaves changing color",
     "count": 22,
     "aliases": [
      "fall leaves",
      "autumn foliage"
     ]
    },
    {
     "label": "Football season",
     "count": 18,
     "aliases": [
      "football games",
      "NFL season"
     ]
    },
    {
     "label": "Halloween decorations",
     "count": 14,
     "aliases": [
      "spooky decorations",
      "pumpkins on porches"
     ]
    },
    {
     "label": "Sweaters and hoodies",
     "count": 9,
     "aliases": [
      "hoodies",
      "sweater weather clothes"
     ]
    },
    {
     "label": "Apple cider",
     "count": 6,
     "aliases": [
      "hot cider",
      "cider donuts"
     ]
    },
    {
     "label": "School starting",
     "count": 4,
     "aliases": [
      "back to school",
      "school buses"
     ]
    }
   ]
  },
  {
   "prompt": "Name a video game theme gamers recognize in two notes",
   "responses": [
    {
     "label": "super mario bros theme",
     "count": 24,
     "aliases": [
      "mario theme"
     ]
    },
    {
     "label": "legend of zelda theme",
     "count": 21,
     "aliases": [
      "zelda theme"
     ]
    },
    {
     "label": "tetris theme",
     "count": 18,
     "aliases": [
      "tetris music"
     ]
    },
    {
     "label": "pokemon theme",
     "count": 15,
     "aliases": [
      "pokemon opening"
     ]
    },
    {
     "label": "halo theme",
     "count": 10,
     "aliases": []
    },
    {
     "label": "minecraft music",
     "count": 7,
     "aliases": [
      "minecraft theme"
     ]
    },
    {
     "label": "final fantasy victory fanfare",
     "count": 5,
     "aliases": [
      "victory fanfare"
     ]
    }
   ]
  },
  {
   "prompt": "Name something people roll up instead of folding when packing a suitcase",
   "responses": [
    {
     "label": "T-shirts",
     "count": 21,
     "aliases": [
      "shirts",
      "tees"
     ]
    },
    {
     "label": "Jeans and pants",
     "count": 19,
     "aliases": [
      "pants",
      "trousers"
     ]
    },
    {
     "label": "Underwear",
     "count": 17,
     "aliases": [
      "underpants",
      "briefs"
     ]
    },
    {
     "label": "Socks",
     "count": 15,
     "aliases": [
      "sock rolls",
      "pairs of socks"
     ]
    },
    {
     "label": "Dresses",
     "count": 12,
     "aliases": [
      "dress clothes",
      "gowns"
     ]
    },
    {
     "label": "Towels",
     "count": 9,
     "aliases": [
      "beach towels",
      "bath towels"
     ]
    },
    {
     "label": "Workout clothes",
     "count": 7,
     "aliases": [
      "gym clothes",
      "leggings"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name a topping people put on oatmeal",
   "responses": [
    {
     "label": "brown sugar",
     "count": 34,
     "aliases": [
      "sugar on oatmeal",
      "sweetener"
     ]
    },
    {
     "label": "berries",
     "count": 22,
     "aliases": [
      "blueberries",
      "strawberries"
     ]
    },
    {
     "label": "banana",
     "count": 16,
     "aliases": [
      "sliced banana",
      "banana slices"
     ]
    },
    {
     "label": "cinnamon",
     "count": 11,
     "aliases": [
      "cinnamon sprinkle",
      "spice"
     ]
    },
    {
     "label": "honey",
     "count": 8,
     "aliases": [
      "drizzle of honey",
      "maple syrup"
     ]
    },
    {
     "label": "nuts",
     "count": 5,
     "aliases": [
      "walnuts",
      "almonds"
     ]
    },
    {
     "label": "peanut butter",
     "count": 4,
     "aliases": [
      "nut butter",
      "peanut butter swirl"
     ]
    }
   ]
  },
  {
   "prompt": "Name a TV family you'd join for a holiday dinner",
   "responses": [
    {
     "label": "The Simpsons",
     "count": 30,
     "aliases": [
      "Simpsons"
     ]
    },
    {
     "label": "The Addams Family",
     "count": 22,
     "aliases": [
      "Addams Family"
     ]
    },
    {
     "label": "The Belchers",
     "count": 17,
     "aliases": [
      "Belchers",
      "Bob's Burgers family"
     ]
    },
    {
     "label": "The Bradys",
     "count": 13,
     "aliases": [
      "Brady Bunch family",
      "Bradys"
     ]
    },
    {
     "label": "The Conners",
     "count": 8,
     "aliases": [
      "Conners"
     ]
    },
    {
     "label": "The Tanner family",
     "count": 6,
     "aliases": [
      "Tanners",
      "Full House family"
     ]
    },
    {
     "label": "The Banks family",
     "count": 4,
     "aliases": [
      "Banks",
      "Fresh Prince family"
     ]
    }
   ]
  },
  {
   "prompt": "Name a birthday gift that is hard to wrap",
   "responses": [
    {
     "label": "bicycle",
     "count": 30,
     "aliases": [
      "bike",
      "new bike"
     ]
    },
    {
     "label": "plant",
     "count": 19,
     "aliases": [
      "potted plant",
      "houseplant"
     ]
    },
    {
     "label": "wine bottle",
     "count": 16,
     "aliases": [
      "bottle of wine",
      "champagne bottle"
     ]
    },
    {
     "label": "stuffed animal",
     "count": 13,
     "aliases": [
      "giant teddy bear",
      "plush toy"
     ]
    },
    {
     "label": "basketball",
     "count": 11,
     "aliases": [
      "ball",
      "soccer ball"
     ]
    },
    {
     "label": "guitar",
     "count": 7,
     "aliases": [
      "instrument",
      "ukulele"
     ]
    },
    {
     "label": "gift basket",
     "count": 4,
     "aliases": [
      "basket of treats",
      "fruit basket"
     ]
    }
   ]
  },
  {
   "prompt": "Name something college fans do after a huge upset win",
   "responses": [
    {
     "label": "Storm the field or court",
     "count": 29,
     "aliases": [
      "rush the field",
      "court storm"
     ]
    },
    {
     "label": "Tear down the goalpost",
     "count": 21,
     "aliases": [
      "goalpost down",
      "carry goalpost"
     ]
    },
    {
     "label": "Sing the fight song",
     "count": 17,
     "aliases": [
      "school song",
      "chant together"
     ]
    },
    {
     "label": "Party in the streets",
     "count": 12,
     "aliases": [
      "street party",
      "celebrate downtown"
     ]
    },
    {
     "label": "Ring the campus bell",
     "count": 9,
     "aliases": [
      "bell ringing",
      "victory bell"
     ]
    },
    {
     "label": "Take endless photos",
     "count": 6,
     "aliases": [
      "selfies",
      "photo dump"
     ]
    },
    {
     "label": "Text alumni friends",
     "count": 4,
     "aliases": [
      "call old roommates",
      "text everyone"
     ]
    },
    {
     "label": "Buy championship shirts",
     "count": 2,
     "aliases": [
      "victory tees",
      "champs gear"
     ]
    }
   ]
  },
  {
   "prompt": "Name a historical figure students pick for a biography report",
   "responses": [
    {
     "label": "Abraham Lincoln",
     "count": 27,
     "aliases": [
      "Lincoln",
      "Honest Abe"
     ]
    },
    {
     "label": "Martin Luther King Jr.",
     "count": 22,
     "aliases": [
      "MLK",
      "Dr King"
     ]
    },
    {
     "label": "George Washington",
     "count": 18,
     "aliases": [
      "Washington",
      "first president"
     ]
    },
    {
     "label": "Amelia Earhart",
     "count": 14,
     "aliases": [
      "Earhart",
      "female pilot"
     ]
    },
    {
     "label": "Albert Einstein",
     "count": 9,
     "aliases": [
      "Einstein",
      "relativity guy"
     ]
    },
    {
     "label": "Helen Keller",
     "count": 6,
     "aliases": [
      "Keller",
      "deaf blind author"
     ]
    },
    {
     "label": "Rosa Parks",
     "count": 4,
     "aliases": [
      "Parks",
      "Montgomery bus woman"
     ]
    }
   ]
  },
  {
   "prompt": "Name an actor who has played both a superhero and a villain",
   "responses": [
    {
     "label": "christian bale",
     "count": 24,
     "aliases": [
      "bale"
     ]
    },
    {
     "label": "michael keaton",
     "count": 21,
     "aliases": [
      "keaton"
     ]
    },
    {
     "label": "chris evans",
     "count": 18,
     "aliases": [
      "evans"
     ]
    },
    {
     "label": "josh brolin",
     "count": 15,
     "aliases": [
      "brolin"
     ]
    },
    {
     "label": "tom hardy",
     "count": 10,
     "aliases": []
    },
    {
     "label": "halle berry",
     "count": 7,
     "aliases": []
    },
    {
     "label": "michael b jordan",
     "count": 5,
     "aliases": []
    }
   ]
  },
  {
   "prompt": "Name a movie franchise villain who keeps coming back no matter what",
   "responses": [
    {
     "label": "Michael Myers",
     "count": 21,
     "aliases": [
      "Halloween killer",
      "the Shape"
     ]
    },
    {
     "label": "Freddy Krueger",
     "count": 19,
     "aliases": [
      "Freddy",
      "Nightmare on Elm Street villain"
     ]
    },
    {
     "label": "Jason Voorhees",
     "count": 17,
     "aliases": [
      "Jason",
      "Friday the 13th killer"
     ]
    },
    {
     "label": "Voldemort",
     "count": 15,
     "aliases": [
      "He Who Must Not Be Named",
      "Dark Lord"
     ]
    },
    {
     "label": "The Joker",
     "count": 12,
     "aliases": [
      "Joker",
      "Clown Prince of Crime"
     ]
    },
    {
     "label": "Darth Vader",
     "count": 9,
     "aliases": [
      "Vader",
      "Anakin Skywalker"
     ]
    },
    {
     "label": "Thanos",
     "count": 7,
     "aliases": [
      "Mad Titan",
      "Infinity Stones villain"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name something you can walk to in a big city that you'd drive to in a small town",
   "responses": [
    {
     "label": "coffee shop",
     "count": 34,
     "aliases": [
      "cafe",
      "starbucks"
     ]
    },
    {
     "label": "grocery store",
     "count": 20,
     "aliases": [
      "market",
      "supermarket"
     ]
    },
    {
     "label": "restaurant",
     "count": 17,
     "aliases": [
      "places to eat",
      "dinner spot"
     ]
    },
    {
     "label": "bar",
     "count": 12,
     "aliases": [
      "neighborhood bar",
      "pub"
     ]
    },
    {
     "label": "gym",
     "count": 9,
     "aliases": [
      "workout place",
      "fitness center"
     ]
    },
    {
     "label": "pharmacy",
     "count": 5,
     "aliases": [
      "drugstore",
      "cvs"
     ]
    },
    {
     "label": "park",
     "count": 3,
     "aliases": [
      "city park",
      "green space"
     ]
    }
   ]
  },
  {
   "prompt": "Name a fictional teacher you'd want for a tough class",
   "responses": [
    {
     "label": "Professor McGonagall",
     "count": 34,
     "aliases": [
      "McGonagall"
     ]
    },
    {
     "label": "Mr Feeny",
     "count": 23,
     "aliases": [
      "Feeny",
      "George Feeny"
     ]
    },
    {
     "label": "Ms Frizzle",
     "count": 17,
     "aliases": [
      "Frizzle",
      "Valerie Frizzle"
     ]
    },
    {
     "label": "Professor Lupin",
     "count": 12,
     "aliases": [
      "Lupin",
      "Remus Lupin"
     ]
    },
    {
     "label": "Miss Honey",
     "count": 8,
     "aliases": [
      "Honey",
      "Jennifer Honey",
      "Miss"
     ]
    },
    {
     "label": "Professor Dumbledore",
     "count": 6,
     "aliases": [
      "Dumbledore",
      "Albus Dumbledore"
     ]
    }
   ]
  },
  {
   "prompt": "Name a job that makes someone a local celebrity in a small town",
   "responses": [
    {
     "label": "high school football coach",
     "count": 30,
     "aliases": [
      "football coach",
      "head coach"
     ]
    },
    {
     "label": "mayor",
     "count": 21,
     "aliases": [
      "town mayor",
      "city mayor"
     ]
    },
    {
     "label": "diner owner",
     "count": 15,
     "aliases": [
      "restaurant owner",
      "cafe owner"
     ]
    },
    {
     "label": "sheriff",
     "count": 13,
     "aliases": [
      "county sheriff",
      "local sheriff"
     ]
    },
    {
     "label": "pastor",
     "count": 10,
     "aliases": [
      "church pastor",
      "preacher"
     ]
    },
    {
     "label": "barber",
     "count": 7,
     "aliases": [
      "local barber",
      "salon owner"
     ]
    },
    {
     "label": "local news anchor",
     "count": 4,
     "aliases": [
      "tv anchor",
      "weatherman"
     ]
    }
   ]
  },
  {
   "prompt": "Name an app people delete to free up space, then reinstall later",
   "responses": [
    {
     "label": "Facebook",
     "count": 29,
     "aliases": [
      "FB app",
      "Meta app"
     ]
    },
    {
     "label": "TikTok",
     "count": 23,
     "aliases": [
      "Tik Tok app",
      "short video app"
     ]
    },
    {
     "label": "Instagram",
     "count": 18,
     "aliases": [
      "IG app",
      "Insta"
     ]
    },
    {
     "label": "Spotify",
     "count": 13,
     "aliases": [
      "music app",
      "streaming app"
     ]
    },
    {
     "label": "Netflix",
     "count": 8,
     "aliases": [
      "streaming video app",
      "movie streaming app"
     ]
    },
    {
     "label": "A mobile game",
     "count": 5,
     "aliases": [
      "Candy Crush",
      "phone game"
     ]
    },
    {
     "label": "Snapchat",
     "count": 4,
     "aliases": [
      "Snap app",
      "disappearing photo app"
     ]
    }
   ]
  },
  {
   "prompt": "Name a pregame ritual fans do before a big rivalry game",
   "responses": [
    {
     "label": "Tailgate",
     "count": 27,
     "aliases": [
      "tailgating",
      "parking lot party"
     ]
    },
    {
     "label": "Wear a lucky jersey",
     "count": 22,
     "aliases": [
      "lucky shirt",
      "game day jersey"
     ]
    },
    {
     "label": "Paint their faces",
     "count": 18,
     "aliases": [
      "face paint",
      "team colors on face"
     ]
    },
    {
     "label": "Sing the fight song",
     "count": 14,
     "aliases": [
      "chant",
      "school chant"
     ]
    },
    {
     "label": "Cook a special meal",
     "count": 9,
     "aliases": [
      "game day food",
      "lucky meal"
     ]
    },
    {
     "label": "Trash-talk friends by text",
     "count": 6,
     "aliases": [
      "text rivals",
      "group chat trash talk"
     ]
    },
    {
     "label": "Fly team flags",
     "count": 4,
     "aliases": [
      "flags on car",
      "house flags"
     ]
    }
   ]
  },
  {
   "prompt": "Name a soccer rivalry known around the world",
   "responses": [
    {
     "label": "real madrid vs barcelona",
     "count": 24,
     "aliases": [
      "el clasico"
     ]
    },
    {
     "label": "manchester united vs liverpool",
     "count": 21,
     "aliases": []
    },
    {
     "label": "celtic vs rangers",
     "count": 18,
     "aliases": [
      "old firm"
     ]
    },
    {
     "label": "boca juniors vs river plate",
     "count": 15,
     "aliases": [
      "superclasico"
     ]
    },
    {
     "label": "arsenal vs tottenham",
     "count": 10,
     "aliases": [
      "north london derby"
     ]
    },
    {
     "label": "inter vs ac milan",
     "count": 7,
     "aliases": [
      "milan derby"
     ]
    },
    {
     "label": "dortmund vs bayern munich",
     "count": 5,
     "aliases": [
      "der klassiker"
     ]
    }
   ]
  },
  {
   "prompt": "Name a tech annoyance that happens right when you're in a hurry",
   "responses": [
    {
     "label": "Printer won't print",
     "count": 21,
     "aliases": [
      "printer jam",
      "printer offline"
     ]
    },
    {
     "label": "Phone forces an update",
     "count": 19,
     "aliases": [
      "update restart",
      "installing update"
     ]
    },
    {
     "label": "Forgotten password lockout",
     "count": 17,
     "aliases": [
      "locked out",
      "password reset"
     ]
    },
    {
     "label": "Wifi drops",
     "count": 15,
     "aliases": [
      "internet outage",
      "connection lost"
     ]
    },
    {
     "label": "App forces login again",
     "count": 12,
     "aliases": [
      "signed out",
      "login loop"
     ]
    },
    {
     "label": "Battery dies",
     "count": 9,
     "aliases": [
      "dead battery",
      "phone shut off"
     ]
    },
    {
     "label": "Two-factor code is delayed",
     "count": 7,
     "aliases": [
      "verification code late",
      "2FA delay"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name a reason people choose a pool over the ocean",
   "responses": [
    {
     "label": "no sharks",
     "count": 34,
     "aliases": [
      "shark fear",
      "safer from sharks"
     ]
    },
    {
     "label": "cleaner water",
     "count": 21,
     "aliases": [
      "clear water",
      "chlorinated water"
     ]
    },
    {
     "label": "no sand",
     "count": 16,
     "aliases": [
      "sand everywhere",
      "less mess"
     ]
    },
    {
     "label": "closer to home",
     "count": 12,
     "aliases": [
      "convenient",
      "backyard pool"
     ]
    },
    {
     "label": "lifeguard on duty",
     "count": 9,
     "aliases": [
      "safer for kids",
      "supervised swimming"
     ]
    },
    {
     "label": "no waves",
     "count": 5,
     "aliases": [
      "calm water",
      "no currents"
     ]
    },
    {
     "label": "warmer water",
     "count": 3,
     "aliases": [
      "heated pool",
      "not freezing"
     ]
    }
   ]
  },
  {
   "prompt": "Name a band you'd reunite for one stadium show",
   "responses": [
    {
     "label": "The Beatles",
     "count": 34,
     "aliases": [
      "Beatles"
     ]
    },
    {
     "label": "Led Zeppelin",
     "count": 24,
     "aliases": [
      "Zeppelin"
     ]
    },
    {
     "label": "Pink Floyd",
     "count": 15,
     "aliases": []
    },
    {
     "label": "ABBA",
     "count": 11,
     "aliases": []
    },
    {
     "label": "Oasis",
     "count": 7,
     "aliases": []
    },
    {
     "label": "Destiny's Child",
     "count": 5,
     "aliases": [
      "Destiny Child"
     ]
    },
    {
     "label": "The Police",
     "count": 4,
     "aliases": [
      "Police"
     ]
    }
   ]
  },
  {
   "prompt": "Name something people in big cities pay a lot for that is free in small towns",
   "responses": [
    {
     "label": "parking",
     "count": 30,
     "aliases": [
      "parking spot",
      "street parking"
     ]
    },
    {
     "label": "a backyard",
     "count": 20,
     "aliases": [
      "yard space",
      "garden space"
     ]
    },
    {
     "label": "quiet",
     "count": 16,
     "aliases": [
      "peace and quiet",
      "silence"
     ]
    },
    {
     "label": "storage space",
     "count": 13,
     "aliases": [
      "extra room",
      "garage space"
     ]
    },
    {
     "label": "fresh air",
     "count": 10,
     "aliases": [
      "clean air",
      "open sky"
     ]
    },
    {
     "label": "a short commute",
     "count": 7,
     "aliases": [
      "no commute",
      "close to work"
     ]
    },
    {
     "label": "starry skies",
     "count": 4,
     "aliases": [
      "seeing stars",
      "dark skies"
     ]
    }
   ]
  },
  {
   "prompt": "Name something people carve into a pumpkin besides a face",
   "responses": [
    {
     "label": "Cat",
     "count": 29,
     "aliases": [
      "kitty",
      "black cat"
     ]
    },
    {
     "label": "Spider or web",
     "count": 23,
     "aliases": [
      "spiderweb",
      "spider"
     ]
    },
    {
     "label": "Ghost",
     "count": 18,
     "aliases": [
      "spooky ghost",
      "boo ghost"
     ]
    },
    {
     "label": "Witch",
     "count": 13,
     "aliases": [
      "witch hat",
      "flying witch"
     ]
    },
    {
     "label": "Bat",
     "count": 8,
     "aliases": [
      "bats",
      "vampire bat"
     ]
    },
    {
     "label": "Initials or a name",
     "count": 5,
     "aliases": [
      "letters",
      "family name"
     ]
    },
    {
     "label": "Haunted house",
     "count": 4,
     "aliases": [
      "spooky house",
      "haunted mansion"
     ]
    }
   ]
  },
  {
   "prompt": "Name an excuse people give for keeping their camera off on a work call",
   "responses": [
    {
     "label": "Just woke up, bad hair",
     "count": 27,
     "aliases": [
      "bedhead",
      "not camera ready"
     ]
    },
    {
     "label": "Still in pajamas",
     "count": 22,
     "aliases": [
      "pajama pants",
      "not dressed"
     ]
    },
    {
     "label": "Messy background",
     "count": 18,
     "aliases": [
      "messy room",
      "chaos behind me"
     ]
    },
    {
     "label": "Eating lunch",
     "count": 14,
     "aliases": [
      "mid bite",
      "eating on call"
     ]
    },
    {
     "label": "Bad internet connection",
     "count": 9,
     "aliases": [
      "weak wifi",
      "bandwidth issues"
     ]
    },
    {
     "label": "Multitasking on chores",
     "count": 6,
     "aliases": [
      "folding laundry",
      "doing dishes"
     ]
    },
    {
     "label": "Feeling sick",
     "count": 4,
     "aliases": [
      "under the weather",
      "not feeling well"
     ]
    }
   ]
  },
  {
   "prompt": "Name a duet song couples sing together",
   "responses": [
    {
     "label": "shallow",
     "count": 24,
     "aliases": [
      "lady gaga shallow"
     ]
    },
    {
     "label": "islands in the stream",
     "count": 21,
     "aliases": [
      "kenny and dolly"
     ]
    },
    {
     "label": "a whole new world",
     "count": 18,
     "aliases": [
      "aladdin duet"
     ]
    },
    {
     "label": "endless love",
     "count": 15,
     "aliases": []
    },
    {
     "label": "dont go breaking my heart",
     "count": 10,
     "aliases": []
    },
    {
     "label": "summer nights",
     "count": 7,
     "aliases": []
    },
    {
     "label": "picture",
     "count": 5,
     "aliases": [
      "picture kid rock"
     ]
    }
   ]
  },
  {
   "prompt": "Name something people change into the second a work-from-home day ends",
   "responses": [
    {
     "label": "Pajamas",
     "count": 21,
     "aliases": [
      "PJs",
      "sleep clothes"
     ]
    },
    {
     "label": "Sweatpants",
     "count": 19,
     "aliases": [
      "sweats",
      "joggers"
     ]
    },
    {
     "label": "Shorts",
     "count": 17,
     "aliases": [
      "gym shorts",
      "basketball shorts"
     ]
    },
    {
     "label": "A comfy T-shirt",
     "count": 15,
     "aliases": [
      "old tee",
      "band shirt"
     ]
    },
    {
     "label": "Slippers",
     "count": 12,
     "aliases": [
      "house shoes",
      "fuzzy socks"
     ]
    },
    {
     "label": "Workout clothes",
     "count": 9,
     "aliases": [
      "gym outfit",
      "running clothes"
     ]
    },
    {
     "label": "Nothing, they stay in the same clothes",
     "count": 7,
     "aliases": [
      "same outfit all day",
      "no change"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name something you hear through thin apartment walls",
   "responses": [
    {
     "label": "tv",
     "count": 34,
     "aliases": [
      "television",
      "neighbor's tv"
     ]
    },
    {
     "label": "music",
     "count": 22,
     "aliases": [
      "loud music",
      "bass through the wall"
     ]
    },
    {
     "label": "arguing",
     "count": 16,
     "aliases": [
      "yelling",
      "fighting neighbors"
     ]
    },
    {
     "label": "footsteps",
     "count": 11,
     "aliases": [
      "stomping upstairs",
      "walking above"
     ]
    },
    {
     "label": "baby crying",
     "count": 8,
     "aliases": [
      "crying baby",
      "infant wails"
     ]
    },
    {
     "label": "dog barking",
     "count": 5,
     "aliases": [
      "barking dog",
      "neighbor's dog"
     ]
    },
    {
     "label": "shower and plumbing",
     "count": 4,
     "aliases": [
      "running water",
      "toilet flushing"
     ]
    }
   ]
  },
  {
   "prompt": "Name a series finale people still call perfect",
   "responses": [
    {
     "label": "breaking bad",
     "count": 34,
     "aliases": [
      "breaking bad finale"
     ]
    },
    {
     "label": "six feet under",
     "count": 22,
     "aliases": [
      "six feet under finale"
     ]
    },
    {
     "label": "the americans",
     "count": 16,
     "aliases": [
      "americans finale"
     ]
    },
    {
     "label": "mad men",
     "count": 11,
     "aliases": [
      "mad men finale"
     ]
    },
    {
     "label": "fleabag",
     "count": 8,
     "aliases": [
      "fleabag finale"
     ]
    },
    {
     "label": "the good place",
     "count": 5,
     "aliases": [
      "good place finale"
     ]
    },
    {
     "label": "friday night lights",
     "count": 4,
     "aliases": [
      "friday night lights finale"
     ]
    }
   ]
  },
  {
   "prompt": "Name a sign a roommate is moving out",
   "responses": [
    {
     "label": "boxes everywhere",
     "count": 30,
     "aliases": [
      "packing boxes",
      "cardboard boxes"
     ]
    },
    {
     "label": "listing furniture for sale",
     "count": 19,
     "aliases": [
      "selling furniture",
      "marketplace listings"
     ]
    },
    {
     "label": "taking down decorations",
     "count": 16,
     "aliases": [
      "bare walls",
      "posters gone"
     ]
    },
    {
     "label": "packing up the kitchen",
     "count": 13,
     "aliases": [
      "kitchen boxes",
      "dishes packed"
     ]
    },
    {
     "label": "lease paperwork",
     "count": 11,
     "aliases": [
      "new lease forms",
      "sublet ads"
     ]
    },
    {
     "label": "forwarding their mail",
     "count": 7,
     "aliases": [
      "change of address",
      "mail forwarding"
     ]
    },
    {
     "label": "avoiding conversations",
     "count": 4,
     "aliases": [
      "acting distant",
      "quiet roommate"
     ]
    }
   ]
  },
  {
   "prompt": "Name a TV parent everyone wishes they'd had",
   "responses": [
    {
     "label": "Danny Tanner",
     "count": 29,
     "aliases": [
      "Danny",
      "Full House dad"
     ]
    },
    {
     "label": "Uncle Phil",
     "count": 23,
     "aliases": [
      "Philip Banks",
      "Fresh Prince uncle"
     ]
    },
    {
     "label": "Lorelai Gilmore",
     "count": 18,
     "aliases": [
      "Lorelai",
      "Gilmore mom"
     ]
    },
    {
     "label": "Carol Brady",
     "count": 13,
     "aliases": [
      "Carol",
      "Brady mom"
     ]
    },
    {
     "label": "Marion Cunningham",
     "count": 8,
     "aliases": [
      "Mrs Cunningham",
      "Happy Days mom"
     ]
    },
    {
     "label": "Rebecca Pearson",
     "count": 5,
     "aliases": [
      "Rebecca",
      "This Is Us mom"
     ]
    },
    {
     "label": "Sandy Cohen",
     "count": 4,
     "aliases": [
      "Sandy",
      "OC dad"
     ]
    }
   ]
  },
  {
   "prompt": "Name a supply students run out of halfway through a poster project",
   "responses": [
    {
     "label": "Glue",
     "count": 27,
     "aliases": [
      "glue sticks",
      "Elmers glue"
     ]
    },
    {
     "label": "Markers",
     "count": 22,
     "aliases": [
      "colored markers",
      "Sharpies"
     ]
    },
    {
     "label": "Construction paper",
     "count": 18,
     "aliases": [
      "colored paper",
      "cardstock"
     ]
    },
    {
     "label": "Tape",
     "count": 14,
     "aliases": [
      "clear tape",
      "masking tape"
     ]
    },
    {
     "label": "Poster board space",
     "count": 9,
     "aliases": [
      "room on board",
      "space for title"
     ]
    },
    {
     "label": "Printer ink",
     "count": 6,
     "aliases": [
      "ink cartridge",
      "printer toner"
     ]
    },
    {
     "label": "Letter stickers",
     "count": 4,
     "aliases": [
      "stick on letters",
      "alphabet stickers"
     ]
    }
   ]
  },
  {
   "prompt": "Name a fictional street TV fans can picture instantly",
   "responses": [
    {
     "label": "sesame street",
     "count": 24,
     "aliases": [
      "sesame street tv"
     ]
    },
    {
     "label": "wisteria lane",
     "count": 21,
     "aliases": [
      "desperate housewives street"
     ]
    },
    {
     "label": "elm street",
     "count": 18,
     "aliases": [
      "nightmare on elm street"
     ]
    },
    {
     "label": "baker street",
     "count": 15,
     "aliases": [
      "sherlock holmes street"
     ]
    },
    {
     "label": "coronation street",
     "count": 10,
     "aliases": []
    },
    {
     "label": "privet drive",
     "count": 7,
     "aliases": [
      "harry potter street"
     ]
    },
    {
     "label": "mulberry street",
     "count": 5,
     "aliases": []
    }
   ]
  },
  {
   "prompt": "Name a cartoon character adults quote at work",
   "responses": [
    {
     "label": "Homer Simpson",
     "count": 21,
     "aliases": [
      "Homer",
      "Doh"
     ]
    },
    {
     "label": "SpongeBob SquarePants",
     "count": 19,
     "aliases": [
      "SpongeBob",
      "Bikini Bottom fry cook"
     ]
    },
    {
     "label": "Bugs Bunny",
     "count": 17,
     "aliases": [
      "Bugs",
      "Whats up doc"
     ]
    },
    {
     "label": "Scooby-Doo",
     "count": 15,
     "aliases": [
      "Scooby",
      "Mystery Inc dog"
     ]
    },
    {
     "label": "Patrick Star",
     "count": 12,
     "aliases": [
      "Patrick",
      "starfish"
     ]
    },
    {
     "label": "Eric Cartman",
     "count": 9,
     "aliases": [
      "Cartman",
      "South Park kid"
     ]
    },
    {
     "label": "Peter Griffin",
     "count": 7,
     "aliases": [
      "Peter",
      "Family Guy dad"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name something baristas write on a coffee cup",
   "responses": [
    {
     "label": "your name",
     "count": 34,
     "aliases": [
      "customer name",
      "name on cup"
     ]
    },
    {
     "label": "the drink order",
     "count": 20,
     "aliases": [
      "order code",
      "drink shorthand"
     ]
    },
    {
     "label": "a misspelled name",
     "count": 17,
     "aliases": [
      "wrong name",
      "funny spelling"
     ]
    },
    {
     "label": "a smiley face",
     "count": 12,
     "aliases": [
      "drawing",
      "doodle"
     ]
    },
    {
     "label": "milk type",
     "count": 9,
     "aliases": [
      "oat milk note",
      "soy note"
     ]
    },
    {
     "label": "cup size",
     "count": 5,
     "aliases": [
      "size marking",
      "tall grande venti"
     ]
    },
    {
     "label": "a cheerful message",
     "count": 3,
     "aliases": [
      "have a nice day note",
      "encouraging note"
     ]
    }
   ]
  },
  {
   "prompt": "Name a movie character you'd want helping you decorate for the holidays",
   "responses": [
    {
     "label": "Buddy the Elf",
     "count": 33,
     "aliases": [
      "Buddy",
      "Elf"
     ]
    },
    {
     "label": "Clark Griswold",
     "count": 23,
     "aliases": [
      "Clark",
      "Griswold"
     ]
    },
    {
     "label": "Kevin McCallister",
     "count": 16,
     "aliases": [
      "Kevin",
      "McCallister"
     ]
    },
    {
     "label": "Santa Claus",
     "count": 12,
     "aliases": [
      "Santa",
      "St Nick",
      "Claus"
     ]
    },
    {
     "label": "The Grinch",
     "count": 9,
     "aliases": [
      "Grinch"
     ]
    },
    {
     "label": "Cindy Lou Who",
     "count": 7,
     "aliases": [
      "Cindy Lou",
      "Cindy",
      "Who"
     ]
    }
   ]
  },
  {
   "prompt": "Name something people do to avoid getting sand in their car",
   "responses": [
    {
     "label": "shake out the towel",
     "count": 30,
     "aliases": [
      "shake towel",
      "flap the towel"
     ]
    },
    {
     "label": "rinse their feet",
     "count": 21,
     "aliases": [
      "wash feet",
      "foot shower"
     ]
    },
    {
     "label": "change their shoes",
     "count": 15,
     "aliases": [
      "swap sandals",
      "clean shoes"
     ]
    },
    {
     "label": "brush off their legs",
     "count": 13,
     "aliases": [
      "wipe sand off",
      "dust off"
     ]
    },
    {
     "label": "sit on a towel",
     "count": 10,
     "aliases": [
      "towel on the seat",
      "seat towel"
     ]
    },
    {
     "label": "use a plastic bag for wet clothes",
     "count": 7,
     "aliases": [
      "bag wet swimsuit",
      "trash bag for gear"
     ]
    },
    {
     "label": "use the beach shower",
     "count": 4,
     "aliases": [
      "outdoor shower",
      "rinse off station"
     ]
    }
   ]
  },
  {
   "prompt": "Name a movie character audiences recognize from their silhouette alone",
   "responses": [
    {
     "label": "Darth Vader",
     "count": 29,
     "aliases": [
      "Vader",
      "helmet silhouette"
     ]
    },
    {
     "label": "Batman",
     "count": 23,
     "aliases": [
      "Dark Knight",
      "cape and ears"
     ]
    },
    {
     "label": "Spider-Man",
     "count": 18,
     "aliases": [
      "web slinger",
      "friendly neighborhood hero"
     ]
    },
    {
     "label": "Minions",
     "count": 13,
     "aliases": [
      "Minion",
      "yellow henchmen"
     ]
    },
    {
     "label": "Ghostface",
     "count": 8,
     "aliases": [
      "Scream mask",
      "Scream killer"
     ]
    },
    {
     "label": "Shrek",
     "count": 5,
     "aliases": [
      "green ogre",
      "Shrek ears"
     ]
    },
    {
     "label": "Mickey Mouse",
     "count": 4,
     "aliases": [
      "Mickey",
      "mouse ears"
     ]
    }
   ]
  },
  {
   "prompt": "Name something people hang on a wall and immediately step back to check if it's straight",
   "responses": [
    {
     "label": "Picture frame",
     "count": 27,
     "aliases": [
      "framed photo",
      "artwork"
     ]
    },
    {
     "label": "Mirror",
     "count": 22,
     "aliases": [
      "wall mirror",
      "bathroom mirror"
     ]
    },
    {
     "label": "Shelf",
     "count": 18,
     "aliases": [
      "floating shelf",
      "wall shelf"
     ]
    },
    {
     "label": "Clock",
     "count": 14,
     "aliases": [
      "wall clock",
      "kitchen clock"
     ]
    },
    {
     "label": "TV",
     "count": 9,
     "aliases": [
      "television",
      "mounted TV"
     ]
    },
    {
     "label": "Curtain rod",
     "count": 6,
     "aliases": [
      "curtains",
      "drape rod"
     ]
    },
    {
     "label": "Diploma or certificate",
     "count": 4,
     "aliases": [
      "framed diploma",
      "certificate"
     ]
    }
   ]
  },
  {
   "prompt": "Name a musician with a famous clothing or shoe line",
   "responses": [
    {
     "label": "kanye west",
     "count": 24,
     "aliases": [
      "yeezy"
     ]
    },
    {
     "label": "rihanna",
     "count": 21,
     "aliases": [
      "fenty"
     ]
    },
    {
     "label": "beyonce",
     "count": 18,
     "aliases": [
      "ivy park"
     ]
    },
    {
     "label": "drake",
     "count": 15,
     "aliases": [
      "ovo"
     ]
    },
    {
     "label": "pharrell williams",
     "count": 10,
     "aliases": [
      "pharrell"
     ]
    },
    {
     "label": "travis scott",
     "count": 7,
     "aliases": []
    },
    {
     "label": "billie eilish",
     "count": 5,
     "aliases": []
    }
   ]
  },
  {
   "prompt": "Name a third movie in a series that fans tend to skip",
   "responses": [
    {
     "label": "The Matrix Revolutions",
     "count": 21,
     "aliases": [
      "Matrix 3",
      "third Matrix"
     ]
    },
    {
     "label": "The Godfather Part III",
     "count": 19,
     "aliases": [
      "Godfather 3",
      "third Godfather"
     ]
    },
    {
     "label": "Spider-Man 3",
     "count": 17,
     "aliases": [
      "third Spider-Man",
      "emo Peter Parker film"
     ]
    },
    {
     "label": "X-Men: The Last Stand",
     "count": 15,
     "aliases": [
      "X-Men 3",
      "third X-Men"
     ]
    },
    {
     "label": "Pirates of the Caribbean: At World's End",
     "count": 12,
     "aliases": [
      "Pirates 3",
      "third Pirates"
     ]
    },
    {
     "label": "Shrek the Third",
     "count": 9,
     "aliases": [
      "Shrek 3",
      "third Shrek"
     ]
    },
    {
     "label": "Terminator 3",
     "count": 7,
     "aliases": [
      "T3",
      "third Terminator"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name a flavor of birthday cake people argue about",
   "responses": [
    {
     "label": "chocolate",
     "count": 34,
     "aliases": [
      "chocolate cake",
      "double chocolate"
     ]
    },
    {
     "label": "vanilla",
     "count": 21,
     "aliases": [
      "vanilla cake",
      "white cake"
     ]
    },
    {
     "label": "red velvet",
     "count": 16,
     "aliases": [
      "red velvet cake",
      "velvet cake"
     ]
    },
    {
     "label": "funfetti",
     "count": 12,
     "aliases": [
      "confetti cake",
      "sprinkle cake"
     ]
    },
    {
     "label": "carrot",
     "count": 9,
     "aliases": [
      "carrot cake",
      "spiced carrot"
     ]
    },
    {
     "label": "lemon",
     "count": 5,
     "aliases": [
      "lemon cake",
      "citrus cake"
     ]
    },
    {
     "label": "strawberry",
     "count": 3,
     "aliases": [
      "strawberry cake",
      "berry cake"
     ]
    }
   ]
  },
  {
   "prompt": "Name something you check on guests before they leave a party",
   "responses": [
    {
     "label": "a safe ride home",
     "count": 33,
     "aliases": [
      "ride home",
      "designated driver"
     ]
    },
    {
     "label": "their phone",
     "count": 23,
     "aliases": [
      "phone"
     ]
    },
    {
     "label": "their coat",
     "count": 16,
     "aliases": [
      "coat",
      "jacket"
     ]
    },
    {
     "label": "their keys",
     "count": 11,
     "aliases": [
      "keys"
     ]
    },
    {
     "label": "leftovers to take",
     "count": 7,
     "aliases": [
      "leftovers"
     ]
    },
    {
     "label": "their wallet",
     "count": 6,
     "aliases": [
      "wallet"
     ]
    },
    {
     "label": "their umbrella",
     "count": 4,
     "aliases": [
      "umbrella"
     ]
    }
   ]
  },
  {
   "prompt": "Name a thing that makes a rental car feel unfamiliar in the first five minutes",
   "responses": [
    {
     "label": "dashboard controls",
     "count": 29,
     "aliases": [
      "controls",
      "buttons"
     ]
    },
    {
     "label": "mirror settings",
     "count": 21,
     "aliases": [
      "mirrors"
     ]
    },
    {
     "label": "seat position",
     "count": 18,
     "aliases": [
      "seat adjustment"
     ]
    },
    {
     "label": "phone pairing",
     "count": 13,
     "aliases": [
      "bluetooth pairing"
     ]
    },
    {
     "label": "windshield wipers",
     "count": 8,
     "aliases": [
      "wipers"
     ]
    },
    {
     "label": "fuel door",
     "count": 6,
     "aliases": [
      "gas cap"
     ]
    },
    {
     "label": "vehicle size",
     "count": 5,
     "aliases": [
      "size of the car"
     ]
    }
   ]
  },
  {
   "prompt": "Name a singer whose holiday album people play every December",
   "responses": [
    {
     "label": "Mariah Carey",
     "count": 28,
     "aliases": [
      "Mariah",
      "Carey"
     ]
    },
    {
     "label": "Michael Buble",
     "count": 21,
     "aliases": [
      "Michael",
      "Buble"
     ]
    },
    {
     "label": "Bing Crosby",
     "count": 18,
     "aliases": [
      "Bing",
      "Crosby"
     ]
    },
    {
     "label": "Frank Sinatra",
     "count": 14,
     "aliases": [
      "Frank",
      "Sinatra"
     ]
    },
    {
     "label": "Kelly Clarkson",
     "count": 8,
     "aliases": [
      "Kelly",
      "Clarkson"
     ]
    },
    {
     "label": "Elvis Presley",
     "count": 6,
     "aliases": [
      "Elvis",
      "Presley"
     ]
    },
    {
     "label": "Pentatonix",
     "count": 5,
     "aliases": [
      "the Pentatonix"
     ]
    }
   ]
  },
  {
   "prompt": "Name a singer who changed their stage name mid-career",
   "responses": [
    {
     "label": "Prince",
     "count": 27,
     "aliases": [
      "the Artist Formerly Known as Prince",
      "symbol"
     ]
    },
    {
     "label": "Snoop Dogg",
     "count": 22,
     "aliases": [
      "Snoop Lion",
      "Snoop"
     ]
    },
    {
     "label": "Cat Stevens",
     "count": 18,
     "aliases": [
      "Yusuf Islam",
      "Yusuf"
     ]
    },
    {
     "label": "P. Diddy",
     "count": 14,
     "aliases": [
      "Puff Daddy",
      "Diddy"
     ]
    },
    {
     "label": "Kanye West",
     "count": 9,
     "aliases": [
      "Ye",
      "Yeezy"
     ]
    },
    {
     "label": "John Mellencamp",
     "count": 6,
     "aliases": [
      "John Cougar Mellencamp",
      "John Cougar"
     ]
    },
    {
     "label": "Hannah Montana's Miley Cyrus",
     "count": 4,
     "aliases": [
      "Miley Cyrus",
      "Miley"
     ]
    }
   ]
  },
  {
   "prompt": "Name a sport where the championship is decided in a single game",
   "responses": [
    {
     "label": "American football",
     "count": 24,
     "aliases": [
      "football",
      "NFL football",
      "Super Bowl sport",
      "gridiron football"
     ]
    },
    {
     "label": "College basketball",
     "count": 20,
     "aliases": [
      "NCAA basketball",
      "March Madness basketball",
      "college hoops",
      "university basketball"
     ]
    },
    {
     "label": "Soccer",
     "count": 19,
     "aliases": [
      "football soccer",
      "World Cup soccer",
      "association football",
      "soccer final sport"
     ]
    },
    {
     "label": "Tennis",
     "count": 15,
     "aliases": [
      "tennis final",
      "grand slam tennis",
      "singles tennis",
      "tennis championship sport"
     ]
    },
    {
     "label": "Golf",
     "count": 12,
     "aliases": [
      "golf tournament",
      "major golf",
      "championship golf",
      "golf final round"
     ]
    },
    {
     "label": "Boxing",
     "count": 10,
     "aliases": [
      "boxing title fight",
      "championship boxing",
      "title bout",
      "boxing match"
     ]
    }
   ]
  },
  {
   "prompt": "Name something in a toiletry bag that leaks everywhere",
   "responses": [
    {
     "label": "Shampoo",
     "count": 21,
     "aliases": [
      "shampoo bottle",
      "hair wash"
     ]
    },
    {
     "label": "Lotion",
     "count": 18,
     "aliases": [
      "body lotion",
      "moisturizer"
     ]
    },
    {
     "label": "Toothpaste",
     "count": 16,
     "aliases": [
      "toothpaste tube",
      "paste"
     ]
    },
    {
     "label": "Sunscreen",
     "count": 14,
     "aliases": [
      "sunblock",
      "sunscreen bottle"
     ]
    },
    {
     "label": "Mouthwash",
     "count": 12,
     "aliases": [
      "mouth rinse",
      "Listerine"
     ]
    },
    {
     "label": "Hair gel",
     "count": 8,
     "aliases": [
      "gel",
      "styling gel"
     ]
    },
    {
     "label": "Perfume or cologne",
     "count": 6,
     "aliases": [
      "perfume",
      "cologne bottle"
     ]
    },
    {
     "label": "Hair spray",
     "count": 5,
     "aliases": [
      "hairspray can",
      "aerosol spray"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name something guests bring to a birthday party besides a gift",
   "responses": [
    {
     "label": "a card",
     "count": 34,
     "aliases": [
      "birthday card",
      "greeting card"
     ]
    },
    {
     "label": "wine or drinks",
     "count": 22,
     "aliases": [
      "bottle of wine",
      "beer"
     ]
    },
    {
     "label": "dessert",
     "count": 16,
     "aliases": [
      "extra cake",
      "cookies"
     ]
    },
    {
     "label": "flowers",
     "count": 11,
     "aliases": [
      "bouquet",
      "flower arrangement"
     ]
    },
    {
     "label": "balloons",
     "count": 8,
     "aliases": [
      "party balloons",
      "helium balloons"
     ]
    },
    {
     "label": "an appetizer",
     "count": 5,
     "aliases": [
      "snack tray",
      "dip and chips"
     ]
    },
    {
     "label": "ice",
     "count": 4,
     "aliases": [
      "bag of ice",
      "extra ice"
     ]
    }
   ]
  },
  {
   "prompt": "Name a song with summer in the title that still gets played at cookouts",
   "responses": [
    {
     "label": "summer of '69",
     "count": 33,
     "aliases": [
      "bryan adams song"
     ]
    },
    {
     "label": "cruel summer",
     "count": 23,
     "aliases": [
      "taylor swift cruel summer"
     ]
    },
    {
     "label": "summertime sadness",
     "count": 15,
     "aliases": [
      "lana del rey song"
     ]
    },
    {
     "label": "summer nights",
     "count": 12,
     "aliases": [
      "grease summer nights"
     ]
    },
    {
     "label": "summertime",
     "count": 8,
     "aliases": [
      "dj jazzy jeff song"
     ]
    },
    {
     "label": "hot girl summer",
     "count": 5,
     "aliases": [
      "megan thee stallion song"
     ]
    },
    {
     "label": "summer",
     "count": 4,
     "aliases": [
      "calvin harris song"
     ]
    }
   ]
  },
  {
   "prompt": "Name a baking-show judge whose opinion you'd actually trust",
   "responses": [
    {
     "label": "Paul Hollywood",
     "count": 29,
     "aliases": [
      "Paul",
      "Hollywood"
     ]
    },
    {
     "label": "Mary Berry",
     "count": 21,
     "aliases": [
      "Mary",
      "Berry"
     ]
    },
    {
     "label": "Duff Goldman",
     "count": 18,
     "aliases": [
      "Duff",
      "Goldman"
     ]
    },
    {
     "label": "Carla Hall",
     "count": 13,
     "aliases": [
      "Carla",
      "Hall"
     ]
    },
    {
     "label": "Buddy Valastro",
     "count": 8,
     "aliases": [
      "Cake Boss",
      "Buddy",
      "Valastro"
     ]
    },
    {
     "label": "Prue Leith",
     "count": 6,
     "aliases": [
      "Prue",
      "Leith"
     ]
    },
    {
     "label": "Christina Tosi",
     "count": 5,
     "aliases": [
      "Christina",
      "Tosi"
     ]
    }
   ]
  },
  {
   "prompt": "Name a video game students play in dorm common-room tournaments",
   "responses": [
    {
     "label": "Mario Kart",
     "count": 28,
     "aliases": [
      "Mario Kart 8"
     ]
    },
    {
     "label": "Super Smash Bros",
     "count": 21,
     "aliases": [
      "Smash Bros",
      "Smash"
     ]
    },
    {
     "label": "FIFA",
     "count": 18,
     "aliases": [
      "EA FC",
      "FC 24"
     ]
    },
    {
     "label": "Madden NFL",
     "count": 14,
     "aliases": [
      "Madden"
     ]
    },
    {
     "label": "Call of Duty",
     "count": 8,
     "aliases": [
      "COD"
     ]
    },
    {
     "label": "Rocket League",
     "count": 6,
     "aliases": []
    },
    {
     "label": "Wii Sports",
     "count": 5,
     "aliases": []
    }
   ]
  },
  {
   "prompt": "Name something that melts faster than expected on a summer day",
   "responses": [
    {
     "label": "Ice cream cone",
     "count": 27,
     "aliases": [
      "ice cream",
      "soft serve"
     ]
    },
    {
     "label": "Popsicle",
     "count": 22,
     "aliases": [
      "ice pop",
      "frozen pop"
     ]
    },
    {
     "label": "Ice in a drink",
     "count": 18,
     "aliases": [
      "drink ice",
      "iced tea ice"
     ]
    },
    {
     "label": "Chocolate bar",
     "count": 14,
     "aliases": [
      "chocolate",
      "candy bar"
     ]
    },
    {
     "label": "Sunscreen or makeup",
     "count": 9,
     "aliases": [
      "makeup",
      "sunscreen"
     ]
    },
    {
     "label": "Candles",
     "count": 6,
     "aliases": [
      "wax candles",
      "birthday candles"
     ]
    },
    {
     "label": "Cheese on a burger",
     "count": 4,
     "aliases": [
      "burger cheese",
      "melted cheese slice"
     ]
    }
   ]
  },
  {
   "prompt": "Name a reason people quit a gym membership by February",
   "responses": [
    {
     "label": "No time to go",
     "count": 24,
     "aliases": [
      "too busy",
      "schedule too full",
      "no free time",
      "work takes over"
     ]
    },
    {
     "label": "Gym too crowded",
     "count": 20,
     "aliases": [
      "overcrowded gym",
      "waiting for equipment",
      "packed gym",
      "too many people"
     ]
    },
    {
     "label": "Lost motivation",
     "count": 19,
     "aliases": [
      "motivation faded",
      "gave up",
      "lost interest",
      "stopped caring"
     ]
    },
    {
     "label": "Membership cost",
     "count": 15,
     "aliases": [
      "too expensive",
      "monthly fee",
      "cost too high",
      "price of gym"
     ]
    },
    {
     "label": "Did not see results",
     "count": 12,
     "aliases": [
      "no progress",
      "results too slow",
      "no weight loss",
      "not seeing change"
     ]
    },
    {
     "label": "Felt intimidated",
     "count": 10,
     "aliases": [
      "gym anxiety",
      "intimidated by others",
      "self conscious at gym",
      "uncomfortable working out"
     ]
    }
   ]
  },
  {
   "prompt": "Name a phone setting people turn off right away on a new phone",
   "responses": [
    {
     "label": "Notifications for everything",
     "count": 21,
     "aliases": [
      "app notifications",
      "alerts"
     ]
    },
    {
     "label": "Location tracking",
     "count": 19,
     "aliases": [
      "location services",
      "GPS tracking"
     ]
    },
    {
     "label": "Keyboard clicks and haptics",
     "count": 17,
     "aliases": [
      "key clicks",
      "vibration feedback"
     ]
    },
    {
     "label": "Auto-brightness",
     "count": 15,
     "aliases": [
      "adaptive brightness",
      "screen dimming"
     ]
    },
    {
     "label": "App tracking prompts",
     "count": 12,
     "aliases": [
      "tracking requests",
      "ask to track"
     ]
    },
    {
     "label": "Always-listening voice assistant",
     "count": 9,
     "aliases": [
      "voice assistant",
      "wake word"
     ]
    },
    {
     "label": "Auto-play videos",
     "count": 7,
     "aliases": [
      "autoplay",
      "videos playing automatically"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name a type of app you delete first when your phone storage is full",
   "responses": [
    {
     "label": "mobile games",
     "count": 33,
     "aliases": [
      "games",
      "game apps"
     ]
    },
    {
     "label": "social media apps",
     "count": 23,
     "aliases": [
      "social media"
     ]
    },
    {
     "label": "streaming apps",
     "count": 16,
     "aliases": [
      "streaming services"
     ]
    },
    {
     "label": "photo editors",
     "count": 11,
     "aliases": [
      "photo editing apps"
     ]
    },
    {
     "label": "shopping apps",
     "count": 7,
     "aliases": [
      "shopping"
     ]
    },
    {
     "label": "unused travel apps",
     "count": 6,
     "aliases": [
      "travel apps"
     ]
    },
    {
     "label": "news apps",
     "count": 4,
     "aliases": [
      "news"
     ]
    }
   ]
  },
  {
   "prompt": "Name a TV show set in college that people still quote",
   "responses": [
    {
     "label": "community",
     "count": 33,
     "aliases": [
      "community tv"
     ]
    },
    {
     "label": "gilmore girls",
     "count": 22,
     "aliases": [
      "gilmore girls tv"
     ]
    },
    {
     "label": "a different world",
     "count": 17,
     "aliases": [
      "different world"
     ]
    },
    {
     "label": "felicity",
     "count": 11,
     "aliases": [
      "felicity tv"
     ]
    },
    {
     "label": "greek",
     "count": 8,
     "aliases": [
      "greek tv"
     ]
    },
    {
     "label": "blue mountain state",
     "count": 5,
     "aliases": [
      "bms"
     ]
    },
    {
     "label": "dear white people",
     "count": 4,
     "aliases": [
      "dear white people tv"
     ]
    }
   ]
  },
  {
   "prompt": "Name a reason a meeting starts ten minutes late",
   "responses": [
    {
     "label": "previous meeting ran over",
     "count": 29,
     "aliases": [
      "last meeting ran long"
     ]
    },
    {
     "label": "tech setup",
     "count": 21,
     "aliases": [
      "technical difficulties",
      "setup"
     ]
    },
    {
     "label": "people getting coffee",
     "count": 18,
     "aliases": [
      "coffee run",
      "coffee"
     ]
    },
    {
     "label": "late arrivals",
     "count": 13,
     "aliases": [
      "people arriving late"
     ]
    },
    {
     "label": "room double-booked",
     "count": 8,
     "aliases": [
      "double booked room"
     ]
    },
    {
     "label": "calendar confusion",
     "count": 6,
     "aliases": [
      "wrong time on calendar"
     ]
    },
    {
     "label": "slow elevator",
     "count": 3,
     "aliases": [
      "elevator"
     ]
    },
    {
     "label": "traffic",
     "count": 2,
     "aliases": [
      "bad traffic"
     ]
    }
   ]
  },
  {
   "prompt": "Name a musician whose live concert film you'd stream on a Friday night",
   "responses": [
    {
     "label": "Taylor Swift",
     "count": 28,
     "aliases": [
      "Taylor",
      "Swift"
     ]
    },
    {
     "label": "Beyonce Knowles",
     "count": 21,
     "aliases": [
      "Beyonce",
      "Knowles"
     ]
    },
    {
     "label": "Adele Adkins",
     "count": 18,
     "aliases": [
      "Adele",
      "Adkins"
     ]
    },
    {
     "label": "Bruno Mars",
     "count": 14,
     "aliases": [
      "Bruno",
      "Mars"
     ]
    },
    {
     "label": "Ed Sheeran",
     "count": 8,
     "aliases": [
      "Ed",
      "Sheeran"
     ]
    },
    {
     "label": "Billie Eilish",
     "count": 6,
     "aliases": [
      "Billie",
      "Eilish"
     ]
    },
    {
     "label": "Bruce Springsteen",
     "count": 5,
     "aliases": [
      "the Boss",
      "Bruce",
      "Springsteen"
     ]
    }
   ]
  },
  {
   "prompt": "Name a presentation prop students bring to make a report memorable",
   "responses": [
    {
     "label": "A costume",
     "count": 27,
     "aliases": [
      "dressing up",
      "character outfit"
     ]
    },
    {
     "label": "Food to share",
     "count": 22,
     "aliases": [
      "snack sample",
      "taste test"
     ]
    },
    {
     "label": "A poster",
     "count": 18,
     "aliases": [
      "poster board",
      "visual poster"
     ]
    },
    {
     "label": "A model or diorama",
     "count": 14,
     "aliases": [
      "diorama",
      "scale model"
     ]
    },
    {
     "label": "Music or a song",
     "count": 9,
     "aliases": [
      "song clip",
      "playing music"
     ]
    },
    {
     "label": "A live pet",
     "count": 6,
     "aliases": [
      "class pet",
      "bringing a dog"
     ]
    },
    {
     "label": "A slideshow or video",
     "count": 4,
     "aliases": [
      "slides",
      "video clip"
     ]
    }
   ]
  },
  {
   "prompt": "Name a body part people forget to stretch before running",
   "responses": [
    {
     "label": "Calves",
     "count": 24,
     "aliases": [
      "calf muscles",
      "lower leg calves",
      "gastrocnemius",
      "calf stretch area"
     ]
    },
    {
     "label": "Hip flexors",
     "count": 20,
     "aliases": [
      "hip flexor muscles",
      "front hips",
      "psoas muscles",
      "hip flexor area"
     ]
    },
    {
     "label": "Hamstrings",
     "count": 19,
     "aliases": [
      "back of thighs",
      "hamstring muscles",
      "rear thigh muscles",
      "hamstring area"
     ]
    },
    {
     "label": "Glutes",
     "count": 15,
     "aliases": [
      "glute muscles",
      "butt muscles",
      "gluteals",
      "hip glutes"
     ]
    },
    {
     "label": "Ankles",
     "count": 12,
     "aliases": [
      "ankle joints",
      "ankle mobility area",
      "lower ankle",
      "ankle tendons"
     ]
    },
    {
     "label": "Lower back",
     "count": 10,
     "aliases": [
      "lumbar area",
      "low back muscles",
      "lower spine area",
      "back extensors"
     ]
    }
   ]
  },
  {
   "prompt": "Name something people stock up on before a winter storm warning",
   "responses": [
    {
     "label": "bread",
     "count": 20,
     "aliases": [
      "loaf of bread"
     ]
    },
    {
     "label": "milk",
     "count": 18,
     "aliases": [
      "gallon of milk"
     ]
    },
    {
     "label": "bottled water",
     "count": 17,
     "aliases": [
      "water"
     ]
    },
    {
     "label": "batteries",
     "count": 15,
     "aliases": [
      "battery"
     ]
    },
    {
     "label": "toilet paper",
     "count": 12,
     "aliases": [
      "tp"
     ]
    },
    {
     "label": "snacks",
     "count": 10,
     "aliases": [
      "chips"
     ]
    },
    {
     "label": "firewood",
     "count": 8,
     "aliases": [
      "wood"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name something people bring to a meeting but never use",
   "responses": [
    {
     "label": "notebook",
     "count": 33,
     "aliases": [
      "notepad"
     ]
    },
    {
     "label": "laptop charger",
     "count": 23,
     "aliases": [
      "charger"
     ]
    },
    {
     "label": "printed agenda",
     "count": 16,
     "aliases": [
      "agenda"
     ]
    },
    {
     "label": "water bottle",
     "count": 11,
     "aliases": [
      "water"
     ]
    },
    {
     "label": "pen",
     "count": 7,
     "aliases": [
      "pens"
     ]
    },
    {
     "label": "business cards",
     "count": 6,
     "aliases": [
      "business card"
     ]
    },
    {
     "label": "sticky notes",
     "count": 4,
     "aliases": [
      "post-it notes"
     ]
    }
   ]
  },
  {
   "prompt": "Name a fictional boss people compare their manager to",
   "responses": [
    {
     "label": "michael scott",
     "count": 33,
     "aliases": [
      "michael",
      "scott"
     ]
    },
    {
     "label": "mr burns",
     "count": 22,
     "aliases": [
      "montgomery burns",
      "burns"
     ]
    },
    {
     "label": "miranda priestly",
     "count": 16,
     "aliases": [
      "miranda",
      "priestly"
     ]
    },
    {
     "label": "ron swanson",
     "count": 12,
     "aliases": [
      "ron",
      "swanson"
     ]
    },
    {
     "label": "leslie knope",
     "count": 8,
     "aliases": [
      "leslie",
      "knope"
     ]
    },
    {
     "label": "david brent",
     "count": 5,
     "aliases": [
      "david",
      "brent"
     ]
    },
    {
     "label": "bill lumbergh",
     "count": 4,
     "aliases": [
      "bill",
      "lumbergh"
     ]
    }
   ]
  },
  {
   "prompt": "Name something that makes you send a dish back",
   "responses": [
    {
     "label": "cold food",
     "count": 29,
     "aliases": [
      "food is cold"
     ]
    },
    {
     "label": "undercooked",
     "count": 22,
     "aliases": [
      "not cooked enough"
     ]
    },
    {
     "label": "wrong order",
     "count": 16,
     "aliases": [
      "wrong dish"
     ]
    },
    {
     "label": "hair in food",
     "count": 13,
     "aliases": [
      "hair on plate"
     ]
    },
    {
     "label": "too salty",
     "count": 9,
     "aliases": [
      "oversalted"
     ]
    },
    {
     "label": "burnt",
     "count": 7,
     "aliases": [
      "burned"
     ]
    },
    {
     "label": "missing ingredient",
     "count": 4,
     "aliases": [
      "forgot ingredient"
     ]
    }
   ]
  },
  {
   "prompt": "Name a song that turns a grocery-store aisle into a dance floor",
   "responses": [
    {
     "label": "Dancing Queen",
     "count": 28,
     "aliases": [
      "Dancing Queen ABBA"
     ]
    },
    {
     "label": "September by Earth Wind and Fire",
     "count": 21,
     "aliases": [
      "September"
     ]
    },
    {
     "label": "Levitating",
     "count": 18,
     "aliases": [
      "Levitating Dua Lipa"
     ]
    },
    {
     "label": "Uptown Funk",
     "count": 14,
     "aliases": [
      "Uptown Funk Bruno Mars"
     ]
    },
    {
     "label": "Shake It Off",
     "count": 8,
     "aliases": [
      "Shake It Off Taylor Swift"
     ]
    },
    {
     "label": "Mr Brightside",
     "count": 6,
     "aliases": [
      "Mr Brightside Killers"
     ]
    },
    {
     "label": "I Wanna Dance with Somebody",
     "count": 5,
     "aliases": [
      "I Want to Dance with Somebody"
     ]
    }
   ]
  },
  {
   "prompt": "Name an excuse for turning homework in a day late",
   "responses": [
    {
     "label": "printer broke",
     "count": 26,
     "aliases": [
      "printer problems",
      "printer"
     ]
    },
    {
     "label": "internet went down",
     "count": 20,
     "aliases": [
      "wifi down",
      "no internet"
     ]
    },
    {
     "label": "forgot it at home",
     "count": 18,
     "aliases": [
      "left it at home",
      "forgot"
     ]
    },
    {
     "label": "family emergency",
     "count": 14,
     "aliases": [
      "emergency"
     ]
    },
    {
     "label": "was sick",
     "count": 10,
     "aliases": [
      "sick",
      "illness"
     ]
    },
    {
     "label": "file would not upload",
     "count": 7,
     "aliases": [
      "upload failed"
     ]
    },
    {
     "label": "work shift ran late",
     "count": 5,
     "aliases": [
      "work ran late",
      "work"
     ]
    }
   ]
  },
  {
   "prompt": "Name a song that gets a stadium crowd singing along",
   "responses": [
    {
     "label": "sweet caroline",
     "count": 24,
     "aliases": [
      "neil diamond song",
      "bah bah bah"
     ]
    },
    {
     "label": "we will rock you",
     "count": 16,
     "aliases": [
      "queen stomp song",
      "stomp stomp clap"
     ]
    },
    {
     "label": "seven nation army",
     "count": 15,
     "aliases": [
      "white stripes song",
      "oh oh oh chant"
     ]
    },
    {
     "label": "don't stop believin'",
     "count": 14,
     "aliases": [
      "journey song",
      "small town girl"
     ]
    },
    {
     "label": "livin' on a prayer",
     "count": 12,
     "aliases": [
      "bon jovi song",
      "halfway there"
     ]
    },
    {
     "label": "mr. brightside",
     "count": 10,
     "aliases": [
      "killers song",
      "brightside"
     ]
    },
    {
     "label": "take me out to the ball game",
     "count": 9,
     "aliases": [
      "ball game song",
      "seventh inning stretch"
     ]
    }
   ]
  },
  {
   "prompt": "Name a movie about school you'd show on the last day of class",
   "responses": [
    {
     "label": "Ferris Bueller's Day Off",
     "count": 20,
     "aliases": [
      "Ferris Bueller"
     ]
    },
    {
     "label": "School of Rock",
     "count": 18,
     "aliases": [
      "the School of Rock"
     ]
    },
    {
     "label": "The Breakfast Club",
     "count": 17,
     "aliases": [
      "Breakfast Club"
     ]
    },
    {
     "label": "Dead Poets Society",
     "count": 15,
     "aliases": [
      "Dead Poets"
     ]
    },
    {
     "label": "Mean Girls",
     "count": 12,
     "aliases": [
      "Mean Girls movie"
     ]
    },
    {
     "label": "High School Musical",
     "count": 10,
     "aliases": [
      "HSM"
     ]
    },
    {
     "label": "Remember the Titans",
     "count": 8,
     "aliases": [
      "Titans movie"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name a movie prop fans would recognize even without an actor holding it",
   "responses": [
    {
     "label": "lightsaber",
     "count": 33,
     "aliases": [
      "Jedi lightsaber",
      "Star Wars lightsaber"
     ]
    },
    {
     "label": "ruby slippers",
     "count": 22,
     "aliases": [
      "ruby red slippers",
      "Dorothy's ruby slippers"
     ]
    },
    {
     "label": "proton pack",
     "count": 16,
     "aliases": [
      "Ghostbusters proton pack",
      "proton packs"
     ]
    },
    {
     "label": "hoverboard",
     "count": 12,
     "aliases": [
      "Back to the Future hoverboard",
      "pink hoverboard"
     ]
    },
    {
     "label": "golden snitch",
     "count": 8,
     "aliases": [
      "the snitch",
      "Quidditch snitch"
     ]
    },
    {
     "label": "Wilson the volleyball",
     "count": 5,
     "aliases": [
      "Wilson volleyball",
      "Wilson from Cast Away"
     ]
    },
    {
     "label": "infinity gauntlet",
     "count": 4,
     "aliases": [
      "Thanos gauntlet",
      "the gauntlet"
     ]
    }
   ]
  },
  {
   "prompt": "Name a Beatles song almost everyone can sing along to",
   "responses": [
    {
     "label": "Hey Jude",
     "count": 33,
     "aliases": [
      "Jude"
     ]
    },
    {
     "label": "Let It Be",
     "count": 21,
     "aliases": [
      "Be"
     ]
    },
    {
     "label": "Yesterday",
     "count": 16,
     "aliases": [
      "Yesterday song"
     ]
    },
    {
     "label": "Come Together",
     "count": 12,
     "aliases": [
      "Together"
     ]
    },
    {
     "label": "Here Comes the Sun",
     "count": 8,
     "aliases": [
      "Sun song"
     ]
    },
    {
     "label": "Yellow Submarine",
     "count": 6,
     "aliases": [
      "Submarine"
     ]
    },
    {
     "label": "Twist and Shout",
     "count": 4,
     "aliases": [
      "Twist"
     ]
    }
   ]
  },
  {
   "prompt": "Name something that gets lost in a gym bag",
   "responses": [
    {
     "label": "socks",
     "count": 29,
     "aliases": [
      "sock"
     ]
    },
    {
     "label": "earbuds",
     "count": 21,
     "aliases": [
      "airpods",
      "headphones"
     ]
    },
    {
     "label": "hair tie",
     "count": 18,
     "aliases": [
      "hair ties"
     ]
    },
    {
     "label": "deodorant",
     "count": 12,
     "aliases": [
      "deodorant stick"
     ]
    },
    {
     "label": "water bottle",
     "count": 9,
     "aliases": [
      "bottle"
     ]
    },
    {
     "label": "lock",
     "count": 7,
     "aliases": [
      "gym lock"
     ]
    },
    {
     "label": "protein bar",
     "count": 4,
     "aliases": [
      "snack bar"
     ]
    }
   ]
  },
  {
   "prompt": "Name a celebrity known for a huge car collection",
   "responses": [
    {
     "label": "jay leno",
     "count": 28,
     "aliases": [
      "jay",
      "leno"
     ]
    },
    {
     "label": "jerry seinfeld",
     "count": 22,
     "aliases": [
      "jerry",
      "seinfeld"
     ]
    },
    {
     "label": "tim allen",
     "count": 16,
     "aliases": [
      "tim",
      "allen"
     ]
    },
    {
     "label": "ralph lauren",
     "count": 13,
     "aliases": [
      "ralph",
      "lauren"
     ]
    },
    {
     "label": "floyd mayweather",
     "count": 9,
     "aliases": [
      "floyd",
      "mayweather"
     ]
    },
    {
     "label": "dwayne johnson",
     "count": 7,
     "aliases": [
      "dwayne",
      "johnson",
      "the rock"
     ]
    },
    {
     "label": "adam carolla",
     "count": 5,
     "aliases": [
      "adam",
      "carolla"
     ]
    }
   ]
  },
  {
   "prompt": "Name something that makes a home movie night feel like a theater",
   "responses": [
    {
     "label": "popcorn",
     "count": 26,
     "aliases": [
      "buttered popcorn"
     ]
    },
    {
     "label": "dim lights",
     "count": 20,
     "aliases": [
      "low lights",
      "lights off"
     ]
    },
    {
     "label": "a big screen",
     "count": 18,
     "aliases": [
      "big TV",
      "projector screen"
     ]
    },
    {
     "label": "surround sound",
     "count": 14,
     "aliases": [
      "soundbar",
      "speakers"
     ]
    },
    {
     "label": "blankets",
     "count": 10,
     "aliases": [
      "blanket"
     ]
    },
    {
     "label": "candy",
     "count": 7,
     "aliases": [
      "movie candy"
     ]
    },
    {
     "label": "reclining seats",
     "count": 5,
     "aliases": [
      "recliners"
     ]
    }
   ]
  },
  {
   "prompt": "Name a show people start because everyone at work is talking about it",
   "responses": [
    {
     "label": "game of thrones",
     "count": 24,
     "aliases": [
      "got",
      "thrones"
     ]
    },
    {
     "label": "stranger things",
     "count": 17,
     "aliases": [
      "stranger things series",
      "upside down show"
     ]
    },
    {
     "label": "breaking bad",
     "count": 15,
     "aliases": [
      "walter white show",
      "heisenberg show"
     ]
    },
    {
     "label": "the office",
     "count": 13,
     "aliases": [
      "office comedy",
      "dunder mifflin"
     ]
    },
    {
     "label": "ted lasso",
     "count": 12,
     "aliases": [
      "lasso",
      "soccer coach show"
     ]
    },
    {
     "label": "squid game",
     "count": 10,
     "aliases": [
      "squid games",
      "korean squid show"
     ]
    },
    {
     "label": "wednesday",
     "count": 9,
     "aliases": [
      "wednesday addams",
      "addams show"
     ]
    }
   ]
  },
  {
   "prompt": "Name a podcast host you'd listen to on a morning walk",
   "responses": [
    {
     "label": "Conan O'Brien",
     "count": 20,
     "aliases": [
      "Conan",
      "O'Brien"
     ]
    },
    {
     "label": "Trevor Noah",
     "count": 18,
     "aliases": [
      "Trevor",
      "Noah"
     ]
    },
    {
     "label": "Dax Shepard",
     "count": 17,
     "aliases": [
      "Dax",
      "Shepard"
     ]
    },
    {
     "label": "Marc Maron",
     "count": 15,
     "aliases": [
      "Marc",
      "Maron"
     ]
    },
    {
     "label": "Amy Poehler",
     "count": 12,
     "aliases": [
      "Amy",
      "Poehler"
     ]
    },
    {
     "label": "Jason Bateman",
     "count": 10,
     "aliases": [
      "Jason",
      "Bateman"
     ]
    },
    {
     "label": "Ira Glass",
     "count": 8,
     "aliases": [
      "Ira",
      "Glass"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name something that makes leaving a concert venue slow",
   "responses": [
    {
     "label": "parking lot",
     "count": 33,
     "aliases": [
      "parking traffic"
     ]
    },
    {
     "label": "crowd",
     "count": 23,
     "aliases": [
      "exit crowd"
     ]
    },
    {
     "label": "rideshare pickup",
     "count": 15,
     "aliases": [
      "uber line"
     ]
    },
    {
     "label": "traffic",
     "count": 12,
     "aliases": [
      "street traffic"
     ]
    },
    {
     "label": "merch line",
     "count": 8,
     "aliases": [
      "merchandise line"
     ]
    },
    {
     "label": "bathroom line",
     "count": 5,
     "aliases": [
      "restroom line"
     ]
    },
    {
     "label": "security check",
     "count": 4,
     "aliases": [
      "bag check"
     ]
    }
   ]
  },
  {
   "prompt": "Name a Mario power-up",
   "responses": [
    {
     "label": "Super Mushroom",
     "count": 33,
     "aliases": [
      "mushroom"
     ]
    },
    {
     "label": "Fire Flower",
     "count": 21,
     "aliases": [
      "fireball flower"
     ]
    },
    {
     "label": "Super Star",
     "count": 16,
     "aliases": [
      "star"
     ]
    },
    {
     "label": "Cape Feather",
     "count": 12,
     "aliases": [
      "cape"
     ]
    },
    {
     "label": "Super Leaf",
     "count": 8,
     "aliases": [
      "Tanooki leaf"
     ]
    },
    {
     "label": "Ice Flower",
     "count": 6,
     "aliases": [
      "iceball flower"
     ]
    },
    {
     "label": "Mega Mushroom",
     "count": 4,
     "aliases": [
      "giant mushroom"
     ]
    }
   ]
  },
  {
   "prompt": "Name a reason a dog refuses to come inside",
   "responses": [
    {
     "label": "squirrel",
     "count": 29,
     "aliases": [
      "chasing squirrel"
     ]
    },
    {
     "label": "interesting smells",
     "count": 21,
     "aliases": [
      "smelling yard"
     ]
    },
    {
     "label": "another dog",
     "count": 17,
     "aliases": [
      "neighbor dog"
     ]
    },
    {
     "label": "playing fetch",
     "count": 13,
     "aliases": [
      "ball game"
     ]
    },
    {
     "label": "bath time",
     "count": 10,
     "aliases": [
      "knows bath coming"
     ]
    },
    {
     "label": "neighbor outside",
     "count": 6,
     "aliases": [
      "seeing neighbor"
     ]
    },
    {
     "label": "mud puddle",
     "count": 4,
     "aliases": [
      "playing in mud"
     ]
    }
   ]
  },
  {
   "prompt": "Name a singer students put on a dorm wall poster",
   "responses": [
    {
     "label": "taylor swift",
     "count": 28,
     "aliases": [
      "taylor",
      "swift"
     ]
    },
    {
     "label": "bob marley",
     "count": 21,
     "aliases": [
      "bob",
      "marley"
     ]
    },
    {
     "label": "billie eilish",
     "count": 17,
     "aliases": [
      "billie",
      "eilish"
     ]
    },
    {
     "label": "harry styles",
     "count": 13,
     "aliases": [
      "harry",
      "styles"
     ]
    },
    {
     "label": "the weeknd",
     "count": 10,
     "aliases": [
      "weeknd",
      "abel tesfaye"
     ]
    },
    {
     "label": "drake",
     "count": 6,
     "aliases": [
      "aubrey graham"
     ]
    },
    {
     "label": "olivia rodrigo",
     "count": 5,
     "aliases": [
      "olivia",
      "rodrigo"
     ]
    }
   ]
  },
  {
   "prompt": "Name a reason your sunscreen has stopped working by noon",
   "responses": [
    {
     "label": "sweating it off",
     "count": 26,
     "aliases": [
      "sweat"
     ]
    },
    {
     "label": "swimming",
     "count": 20,
     "aliases": [
      "water washing it off"
     ]
    },
    {
     "label": "missed spots",
     "count": 17,
     "aliases": [
      "missed a spot"
     ]
    },
    {
     "label": "not enough",
     "count": 14,
     "aliases": [
      "used too little"
     ]
    },
    {
     "label": "expired sunscreen",
     "count": 11,
     "aliases": [
      "old sunscreen"
     ]
    },
    {
     "label": "towel rubbing",
     "count": 7,
     "aliases": [
      "rubbed off with towel"
     ]
    },
    {
     "label": "applied too late",
     "count": 5,
     "aliases": [
      "waiting too long"
     ]
    }
   ]
  },
  {
   "prompt": "Name a retired athlete people still wear jerseys of",
   "responses": [
    {
     "label": "michael jordan",
     "count": 24,
     "aliases": [
      "jordan",
      "mj"
     ]
    },
    {
     "label": "kobe bryant",
     "count": 18,
     "aliases": [
      "kobe",
      "black mamba"
     ]
    },
    {
     "label": "tom brady",
     "count": 16,
     "aliases": [
      "brady",
      "tb12"
     ]
    },
    {
     "label": "wayne gretzky",
     "count": 14,
     "aliases": [
      "gretzky",
      "the great one"
     ]
    },
    {
     "label": "derek jeter",
     "count": 12,
     "aliases": [
      "jeter",
      "captain jeter"
     ]
    },
    {
     "label": "larry bird",
     "count": 9,
     "aliases": [
      "bird",
      "larry legend"
     ]
    },
    {
     "label": "barry sanders",
     "count": 7,
     "aliases": [
      "sanders",
      "detroit sanders"
     ]
    }
   ]
  },
  {
   "prompt": "Name an excuse for pausing a movie halfway through at home",
   "responses": [
    {
     "label": "bathroom break",
     "count": 20,
     "aliases": [
      "bathroom"
     ]
    },
    {
     "label": "snack refill",
     "count": 18,
     "aliases": [
      "more snacks",
      "refill"
     ]
    },
    {
     "label": "phone call",
     "count": 17,
     "aliases": [
      "a call"
     ]
    },
    {
     "label": "someone fell asleep",
     "count": 15,
     "aliases": [
      "fell asleep"
     ]
    },
    {
     "label": "doorbell",
     "count": 12,
     "aliases": [
      "someone at the door"
     ]
    },
    {
     "label": "dog needs to go out",
     "count": 10,
     "aliases": [
      "let the dog out",
      "dog"
     ]
    },
    {
     "label": "discussing the plot",
     "count": 8,
     "aliases": [
      "talk about the plot"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name a home repair people put off until guests are coming",
   "responses": [
    {
     "label": "Fix a leaky faucet",
     "count": 33,
     "aliases": [
      "repair dripping faucet",
      "stop faucet drip",
      "fix sink leak",
      "faucet repair"
     ]
    },
    {
     "label": "Patch a hole in the wall",
     "count": 24,
     "aliases": [
      "fix wall hole",
      "patch drywall",
      "fill hole in wall",
      "drywall patch"
     ]
    },
    {
     "label": "Replace a burnt-out light bulb",
     "count": 18,
     "aliases": [
      "change light bulb",
      "replace bulb",
      "fix dead bulb",
      "new light bulb"
     ]
    },
    {
     "label": "Unclog a drain",
     "count": 11,
     "aliases": [
      "clear clogged drain",
      "fix slow drain",
      "drain unclogging",
      "clear sink clog"
     ]
    },
    {
     "label": "Fix a squeaky door",
     "count": 8,
     "aliases": [
      "oil door hinge",
      "stop door squeak",
      "fix creaky door",
      "lubricate hinges"
     ]
    },
    {
     "label": "Touch up scuffed paint",
     "count": 6,
     "aliases": [
      "repaint scuffs",
      "paint over marks",
      "wall touch ups",
      "fix paint scuffs"
     ]
    }
   ]
  },
  {
   "prompt": "Name a sign a cake is not done yet",
   "responses": [
    {
     "label": "Toothpick comes out wet",
     "count": 33,
     "aliases": [
      "wet toothpick"
     ]
    },
    {
     "label": "Center sinks",
     "count": 21,
     "aliases": [
      "sinking middle"
     ]
    },
    {
     "label": "Middle still jiggles",
     "count": 16,
     "aliases": [
      "jiggly center"
     ]
    },
    {
     "label": "Top looks pale",
     "count": 12,
     "aliases": [
      "pale crust"
     ]
    },
    {
     "label": "Raw batter taste",
     "count": 8,
     "aliases": [
      "tastes raw"
     ]
    },
    {
     "label": "Soggy bottom",
     "count": 6,
     "aliases": [
      "wet base"
     ]
    },
    {
     "label": "Edges not pulling away",
     "count": 4,
     "aliases": [
      "stuck edges"
     ]
    }
   ]
  },
  {
   "prompt": "Name a sign spring has arrived in a neighborhood",
   "responses": [
    {
     "label": "Flowers blooming",
     "count": 29,
     "aliases": [
      "blooming flowers",
      "flowers coming up",
      "spring blooms",
      "blossoms appearing"
     ]
    },
    {
     "label": "Birds chirping",
     "count": 23,
     "aliases": [
      "birds singing",
      "morning birdsong",
      "birds returning",
      "chirping birds"
     ]
    },
    {
     "label": "Lawns turning green",
     "count": 19,
     "aliases": [
      "green grass",
      "grass greening up",
      "lawns greening",
      "green yards"
     ]
    },
    {
     "label": "Pollen everywhere",
     "count": 13,
     "aliases": [
      "pollen count rising",
      "yellow pollen",
      "allergy season",
      "pollen on cars"
     ]
    },
    {
     "label": "Warmer mornings",
     "count": 9,
     "aliases": [
      "mild mornings",
      "less chilly mornings",
      "warm starts to the day",
      "morning warmup"
     ]
    },
    {
     "label": "Kids playing outside",
     "count": 7,
     "aliases": [
      "children outdoors",
      "kids on bikes",
      "neighbors outside",
      "playgrounds filling up"
     ]
    }
   ]
  },
  {
   "prompt": "Name a famous founder people picture in a hoodie at work",
   "responses": [
    {
     "label": "mark zuckerberg",
     "count": 28,
     "aliases": [
      "mark",
      "zuckerberg"
     ]
    },
    {
     "label": "steve jobs",
     "count": 21,
     "aliases": [
      "steve",
      "jobs"
     ]
    },
    {
     "label": "elon musk",
     "count": 18,
     "aliases": [
      "elon",
      "musk"
     ]
    },
    {
     "label": "bill gates",
     "count": 12,
     "aliases": [
      "bill",
      "gates"
     ]
    },
    {
     "label": "jeff bezos",
     "count": 9,
     "aliases": [
      "jeff",
      "bezos"
     ]
    },
    {
     "label": "jack dorsey",
     "count": 7,
     "aliases": [
      "jack",
      "dorsey"
     ]
    },
    {
     "label": "sam altman",
     "count": 5,
     "aliases": [
      "sam",
      "altman"
     ]
    }
   ]
  },
  {
   "prompt": "Name something that disappears from a shared dorm fridge",
   "responses": [
    {
     "label": "milk",
     "count": 26,
     "aliases": [
      "carton of milk"
     ]
    },
    {
     "label": "leftovers",
     "count": 20,
     "aliases": [
      "leftover food"
     ]
    },
    {
     "label": "soda",
     "count": 17,
     "aliases": [
      "pop",
      "coke"
     ]
    },
    {
     "label": "cheese",
     "count": 14,
     "aliases": [
      "cheese slices"
     ]
    },
    {
     "label": "eggs",
     "count": 10,
     "aliases": [
      "carton of eggs"
     ]
    },
    {
     "label": "energy drinks",
     "count": 8,
     "aliases": [
      "energy drink"
     ]
    },
    {
     "label": "hot sauce",
     "count": 5,
     "aliases": [
      "bottle of hot sauce"
     ]
    }
   ]
  },
  {
   "prompt": "Name a video game currency players grind for hours to spend",
   "responses": [
    {
     "label": "gold coins",
     "count": 24,
     "aliases": [
      "gold",
      "in-game gold"
     ]
    },
    {
     "label": "gems",
     "count": 20,
     "aliases": [
      "gem currency",
      "premium gems"
     ]
    },
    {
     "label": "V-Bucks",
     "count": 17,
     "aliases": [
      "VBucks",
      "Fortnite V-Bucks"
     ]
    },
    {
     "label": "Poke Dollars",
     "count": 14,
     "aliases": [
      "Pokemon money",
      "Pokedollars"
     ]
    },
    {
     "label": "bells",
     "count": 11,
     "aliases": [
      "Animal Crossing bells",
      "Nook bells"
     ]
    },
    {
     "label": "caps",
     "count": 8,
     "aliases": [
      "bottle caps",
      "Fallout caps"
     ]
    },
    {
     "label": "rupees",
     "count": 6,
     "aliases": [
      "Zelda rupees",
      "Hyrule rupees"
     ]
    }
   ]
  },
  {
   "prompt": "Name a celebrity you'd want giving your company's motivational speech",
   "responses": [
    {
     "label": "Oprah Winfrey",
     "count": 20,
     "aliases": [
      "Oprah",
      "Winfrey"
     ]
    },
    {
     "label": "Dwayne Johnson",
     "count": 18,
     "aliases": [
      "The Rock",
      "Dwayne",
      "Johnson"
     ]
    },
    {
     "label": "Dolly Parton",
     "count": 17,
     "aliases": [
      "Dolly",
      "Parton"
     ]
    },
    {
     "label": "Tom Hanks",
     "count": 15,
     "aliases": [
      "Tom",
      "Hanks"
     ]
    },
    {
     "label": "Serena Williams",
     "count": 12,
     "aliases": [
      "Serena",
      "Williams"
     ]
    },
    {
     "label": "Matthew McConaughey",
     "count": 10,
     "aliases": [
      "Matthew",
      "McConaughey"
     ]
    },
    {
     "label": "Brene Brown",
     "count": 8,
     "aliases": [
      "Brene",
      "Brown"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name a password rule that makes people groan",
   "responses": [
    {
     "label": "Must include a special character",
     "count": 33,
     "aliases": [
      "symbol required",
      "special character rule",
      "punctuation in password",
      "symbol requirement"
     ]
    },
    {
     "label": "Must mix uppercase and numbers",
     "count": 24,
     "aliases": [
      "capital letter and number",
      "uppercase plus digit",
      "mixed case rule",
      "number and capital required"
     ]
    },
    {
     "label": "Change it every few months",
     "count": 18,
     "aliases": [
      "password expiration",
      "forced password change",
      "rotate password",
      "change password regularly"
     ]
    },
    {
     "label": "Cannot reuse old passwords",
     "count": 11,
     "aliases": [
      "no password reuse",
      "previous password banned",
      "password history rule",
      "can't repeat password"
     ]
    },
    {
     "label": "Minimum length requirement",
     "count": 8,
     "aliases": [
      "at least twelve characters",
      "long password rule",
      "character minimum",
      "password too short"
     ]
    },
    {
     "label": "No spaces allowed",
     "count": 6,
     "aliases": [
      "spaces banned",
      "cannot use spaces",
      "space not permitted",
      "no blank spaces"
     ]
    }
   ]
  },
  {
   "prompt": "Name a superhero who wears a cape",
   "responses": [
    {
     "label": "Superman",
     "count": 33,
     "aliases": [
      "Man of Steel"
     ]
    },
    {
     "label": "Batman",
     "count": 21,
     "aliases": [
      "Dark Knight"
     ]
    },
    {
     "label": "Thor",
     "count": 16,
     "aliases": [
      "God of Thunder"
     ]
    },
    {
     "label": "Doctor Strange",
     "count": 12,
     "aliases": [
      "Stephen Strange"
     ]
    },
    {
     "label": "Shazam",
     "count": 8,
     "aliases": [
      "Captain Marvel (DC)"
     ]
    },
    {
     "label": "Supergirl",
     "count": 6,
     "aliases": [
      "Kara Danvers"
     ]
    },
    {
     "label": "Spawn",
     "count": 4,
     "aliases": [
      "Al Simmons"
     ]
    }
   ]
  },
  {
   "prompt": "Name a reason players restart a game save after ten hours in",
   "responses": [
    {
     "label": "picked the wrong character class",
     "count": 29,
     "aliases": [
      "wrong class",
      "bad character build choice"
     ]
    },
    {
     "label": "missed a missable item",
     "count": 22,
     "aliases": [
      "missed collectible",
      "locked-out item"
     ]
    },
    {
     "label": "messed up the skill tree",
     "count": 17,
     "aliases": [
      "bad skill tree",
      "wasted skill points"
     ]
    },
    {
     "label": "gave the character a dumb name",
     "count": 13,
     "aliases": [
      "bad character name",
      "silly name choice"
     ]
    },
    {
     "label": "killed an important NPC",
     "count": 9,
     "aliases": [
      "killed a quest giver",
      "attacked an NPC"
     ]
    },
    {
     "label": "chose the wrong difficulty",
     "count": 6,
     "aliases": [
      "too hard difficulty",
      "too easy difficulty"
     ]
    },
    {
     "label": "romanced the wrong character",
     "count": 4,
     "aliases": [
      "wrong romance option",
      "picked wrong love interest"
     ]
    }
   ]
  },
  {
   "prompt": "Name a wedding-themed comedy movie people rewatch",
   "responses": [
    {
     "label": "bridesmaids",
     "count": 28,
     "aliases": [
      "bridesmaids movie"
     ]
    },
    {
     "label": "wedding crashers",
     "count": 23,
     "aliases": [
      "the wedding crashers"
     ]
    },
    {
     "label": "my big fat greek wedding",
     "count": 18,
     "aliases": [
      "my big fat greek wedding movie"
     ]
    },
    {
     "label": "27 dresses",
     "count": 13,
     "aliases": [
      "twenty seven dresses"
     ]
    },
    {
     "label": "the wedding planner",
     "count": 9,
     "aliases": []
    },
    {
     "label": "father of the bride",
     "count": 6,
     "aliases": []
    },
    {
     "label": "runaway bride",
     "count": 3,
     "aliases": []
    }
   ]
  },
  {
   "prompt": "Name a snack that is too loud for a quiet finale scene",
   "responses": [
    {
     "label": "popcorn",
     "count": 26,
     "aliases": [
      "popcorn chewing"
     ]
    },
    {
     "label": "chips",
     "count": 20,
     "aliases": [
      "potato chips"
     ]
    },
    {
     "label": "nachos",
     "count": 18,
     "aliases": [
      "nacho chips"
     ]
    },
    {
     "label": "raw carrots",
     "count": 13,
     "aliases": [
      "carrots"
     ]
    },
    {
     "label": "chewing ice",
     "count": 10,
     "aliases": [
      "ice"
     ]
    },
    {
     "label": "candy wrappers",
     "count": 8,
     "aliases": [
      "wrapped candy"
     ]
    },
    {
     "label": "pretzels",
     "count": 5,
     "aliases": [
      "pretzel"
     ]
    }
   ]
  },
  {
   "prompt": "Name a reality show people watch mainly for the arguments",
   "responses": [
    {
     "label": "the real housewives",
     "count": 24,
     "aliases": [
      "housewives",
      "real housewives franchise"
     ]
    },
    {
     "label": "love island",
     "count": 17,
     "aliases": [
      "love island villa",
      "island dating show"
     ]
    },
    {
     "label": "jersey shore",
     "count": 15,
     "aliases": [
      "jersey shore crew",
      "gtl show"
     ]
    },
    {
     "label": "keeping up with the kardashians",
     "count": 13,
     "aliases": [
      "kardashians",
      "kuwtk"
     ]
    },
    {
     "label": "the bachelor",
     "count": 12,
     "aliases": [
      "bachelor rose",
      "rose ceremony show"
     ]
    },
    {
     "label": "vanderpump rules",
     "count": 10,
     "aliases": [
      "vanderpump",
      "sur restaurant show"
     ]
    },
    {
     "label": "90 day fiance",
     "count": 9,
     "aliases": [
      "90 day",
      "fiance visa show"
     ]
    }
   ]
  },
  {
   "prompt": "Name something besides drinks that ends up in a cooler by the end of the day",
   "responses": [
    {
     "label": "melted ice",
     "count": 20,
     "aliases": [
      "ice water",
      "water from ice"
     ]
    },
    {
     "label": "sandwiches",
     "count": 19,
     "aliases": [
      "sandwich"
     ]
    },
    {
     "label": "watermelon",
     "count": 15,
     "aliases": [
      "watermelon slices"
     ]
    },
    {
     "label": "leftover burgers",
     "count": 14,
     "aliases": [
      "burgers"
     ]
    },
    {
     "label": "bait",
     "count": 12,
     "aliases": [
      "fishing bait"
     ]
    },
    {
     "label": "sunscreen",
     "count": 11,
     "aliases": [
      "sunscreen bottle"
     ]
    },
    {
     "label": "wet napkins",
     "count": 9,
     "aliases": [
      "napkins"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name a measurement people get wrong when buying furniture",
   "responses": [
    {
     "label": "Doorway width",
     "count": 33,
     "aliases": [
      "door opening width",
      "entry width",
      "door frame clearance",
      "hallway door width"
     ]
    },
    {
     "label": "Stairwell turn space",
     "count": 24,
     "aliases": [
      "stair turn clearance",
      "landing space",
      "staircase angle room",
      "turning radius on stairs"
     ]
    },
    {
     "label": "Rug size",
     "count": 18,
     "aliases": [
      "area rug dimensions",
      "carpet size",
      "rug length and width",
      "floor rug scale"
     ]
    },
    {
     "label": "TV stand height",
     "count": 11,
     "aliases": [
      "console height",
      "media stand height",
      "TV bench height",
      "stand elevation"
     ]
    },
    {
     "label": "Couch depth",
     "count": 8,
     "aliases": [
      "sofa depth",
      "seat depth",
      "couch front to back",
      "sofa deepness"
     ]
    },
    {
     "label": "Elevator size",
     "count": 6,
     "aliases": [
      "lift dimensions",
      "elevator cabin size",
      "elevator door height",
      "building elevator space"
     ]
    }
   ]
  },
  {
   "prompt": "Name a roadside sight people stop to photograph",
   "responses": [
    {
     "label": "State welcome sign",
     "count": 33,
     "aliases": [
      "welcome sign"
     ]
    },
    {
     "label": "Scenic overlook",
     "count": 21,
     "aliases": [
      "lookout point"
     ]
    },
    {
     "label": "Giant statue",
     "count": 16,
     "aliases": [
      "oversized statue"
     ]
    },
    {
     "label": "National park sign",
     "count": 12,
     "aliases": [
      "park entrance sign"
     ]
    },
    {
     "label": "Famous bridge",
     "count": 8,
     "aliases": [
      "bridge"
     ]
    },
    {
     "label": "Quirky diner",
     "count": 6,
     "aliases": [
      "roadside diner"
     ]
    },
    {
     "label": "Sunset point",
     "count": 4,
     "aliases": [
      "sunset view"
     ]
    }
   ]
  },
  {
   "prompt": "Name a Monopoly token players claim first",
   "responses": [
    {
     "label": "Race car",
     "count": 29,
     "aliases": [
      "car token",
      "racecar piece",
      "Monopoly car",
      "automobile token"
     ]
    },
    {
     "label": "Top hat",
     "count": 23,
     "aliases": [
      "hat token",
      "Monopoly top hat",
      "top hat piece",
      "gentleman hat token"
     ]
    },
    {
     "label": "Scottie dog",
     "count": 19,
     "aliases": [
      "dog token",
      "Monopoly dog",
      "terrier token",
      "Scottie piece"
     ]
    },
    {
     "label": "Battleship",
     "count": 13,
     "aliases": [
      "ship token",
      "Monopoly battleship",
      "boat token",
      "warship piece"
     ]
    },
    {
     "label": "Thimble",
     "count": 9,
     "aliases": [
      "thimble token",
      "Monopoly thimble",
      "sewing thimble piece",
      "thimble piece"
     ]
    },
    {
     "label": "Shoe",
     "count": 7,
     "aliases": [
      "boot token",
      "Monopoly shoe",
      "old shoe piece",
      "shoe token"
     ]
    }
   ]
  },
  {
   "prompt": "Name a celebrity known for owning a private jet",
   "responses": [
    {
     "label": "taylor swift",
     "count": 28,
     "aliases": [
      "swift"
     ]
    },
    {
     "label": "kim kardashian",
     "count": 23,
     "aliases": [
      "kim k"
     ]
    },
    {
     "label": "kylie jenner",
     "count": 18,
     "aliases": []
    },
    {
     "label": "drake",
     "count": 13,
     "aliases": [
      "drizzy"
     ]
    },
    {
     "label": "beyonce",
     "count": 9,
     "aliases": [
      "queen bey"
     ]
    },
    {
     "label": "oprah winfrey",
     "count": 6,
     "aliases": [
      "oprah"
     ]
    },
    {
     "label": "jay z",
     "count": 3,
     "aliases": [
      "hov"
     ]
    }
   ]
  },
  {
   "prompt": "Name something wedding guests take home besides cake",
   "responses": [
    {
     "label": "photo booth pictures",
     "count": 26,
     "aliases": [
      "photo booth photos",
      "photo strips"
     ]
    },
    {
     "label": "table flowers",
     "count": 22,
     "aliases": [
      "centerpiece flowers"
     ]
    },
    {
     "label": "candy favors",
     "count": 18,
     "aliases": [
      "wedding favors",
      "favors"
     ]
    },
    {
     "label": "bubbles",
     "count": 14,
     "aliases": [
      "bubble wands"
     ]
    },
    {
     "label": "wedding program",
     "count": 10,
     "aliases": [
      "program"
     ]
    },
    {
     "label": "sparklers",
     "count": 6,
     "aliases": [
      "sparkler"
     ]
    },
    {
     "label": "place card",
     "count": 4,
     "aliases": [
      "name card"
     ]
    }
   ]
  },
  {
   "prompt": "Name a hit song people recognize from just the first few notes",
   "responses": [
    {
     "label": "billie jean",
     "count": 24,
     "aliases": [
      "michael jackson billie jean",
      "mj bassline"
     ]
    },
    {
     "label": "sweet child o' mine",
     "count": 18,
     "aliases": [
      "guns n roses song",
      "slash intro"
     ]
    },
    {
     "label": "another one bites the dust",
     "count": 16,
     "aliases": [
      "queen bassline",
      "bites the dust"
     ]
    },
    {
     "label": "bohemian rhapsody",
     "count": 14,
     "aliases": [
      "queen rhapsody",
      "mama just killed a man"
     ]
    },
    {
     "label": "hotel california",
     "count": 12,
     "aliases": [
      "eagles song",
      "welcome to the hotel"
     ]
    },
    {
     "label": "under pressure",
     "count": 9,
     "aliases": [
      "queen bowie song",
      "pressure bassline"
     ]
    },
    {
     "label": "we will rock you",
     "count": 7,
     "aliases": [
      "stomp stomp clap",
      "queen rock you"
     ]
    }
   ]
  },
  {
   "prompt": "Name a reason you circle a parking garage longer than expected",
   "responses": [
    {
     "label": "garage is full",
     "count": 20,
     "aliases": [
      "no spots"
     ]
    },
    {
     "label": "lost your car",
     "count": 18,
     "aliases": [
      "forgot where parked"
     ]
    },
    {
     "label": "one-way lanes",
     "count": 16,
     "aliases": [
      "one way arrows"
     ]
    },
    {
     "label": "tiny spots",
     "count": 14,
     "aliases": [
      "compact spots"
     ]
    },
    {
     "label": "event traffic",
     "count": 13,
     "aliases": [
      "everyone leaving"
     ]
    },
    {
     "label": "confusing signs",
     "count": 10,
     "aliases": [
      "bad signage"
     ]
    },
    {
     "label": "reserved spots",
     "count": 9,
     "aliases": [
      "reserved parking"
     ]
    }
   ]
  }
 ]
];
