// LLM-estimated boards (v3 difficulty pass, Dec 28, 2026) — 27 boards / 189 prompts.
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
// See docs-estimated-boards-qa.md for rationale, examples, and risks.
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
   "prompt": "Name a chore people put off the longest",
   "responses": [
    {
     "label": "cleaning the bathroom",
     "count": 33,
     "aliases": [
      "scrubbing the toilet",
      "cleaning toilet"
     ]
    },
    {
     "label": "laundry",
     "count": 22,
     "aliases": [
      "folding laundry",
      "washing clothes"
     ]
    },
    {
     "label": "dishes",
     "count": 17,
     "aliases": [
      "washing dishes"
     ]
    },
    {
     "label": "vacuuming",
     "count": 12,
     "aliases": [
      "vacuuming floors"
     ]
    },
    {
     "label": "yard work",
     "count": 8,
     "aliases": [
      "mowing the lawn",
      "mowing"
     ]
    },
    {
     "label": "organizing closets",
     "count": 5,
     "aliases": [
      "cleaning out closet",
      "decluttering"
     ]
    },
    {
     "label": "dusting",
     "count": 3,
     "aliases": [
      "dusting shelves"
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
   "prompt": "Name an animal you'd be surprised to find in your backyard",
   "responses": [
    {
     "label": "bear",
     "count": 23,
     "aliases": [
      "black bear"
     ]
    },
    {
     "label": "deer",
     "count": 19,
     "aliases": [
      "doe",
      "buck"
     ]
    },
    {
     "label": "fox",
     "count": 17,
     "aliases": [
      "red fox"
     ]
    },
    {
     "label": "raccoon",
     "count": 15,
     "aliases": [
      "trash panda"
     ]
    },
    {
     "label": "snake",
     "count": 11,
     "aliases": [
      "python"
     ]
    },
    {
     "label": "coyote",
     "count": 8,
     "aliases": [
      "wolf"
     ]
    },
    {
     "label": "opossum",
     "count": 7,
     "aliases": [
      "possum"
     ]
    }
   ]
  },
  {
   "prompt": "Name something that always seems to be missing from a hotel bathroom",
   "responses": [
    {
     "label": "toothpaste",
     "count": 21,
     "aliases": [
      "tooth brush",
      "toothbrush"
     ]
    },
    {
     "label": "hair dryer",
     "count": 18,
     "aliases": [
      "blow dryer"
     ]
    },
    {
     "label": "cotton swabs",
     "count": 16,
     "aliases": [
      "q tips",
      "cotton balls"
     ]
    },
    {
     "label": "lotion",
     "count": 14,
     "aliases": [
      "body lotion",
      "moisturizer"
     ]
    },
    {
     "label": "extra towels",
     "count": 12,
     "aliases": [
      "more towels"
     ]
    },
    {
     "label": "conditioner",
     "count": 10,
     "aliases": [
      "shampoo"
     ]
    },
    {
     "label": "razor",
     "count": 9,
     "aliases": [
      "shaving cream"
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
   "prompt": "Name a thing that is always broken at work",
   "responses": [
    {
     "label": "printer",
     "count": 32,
     "aliases": [
      "copier",
      "office printer"
     ]
    },
    {
     "label": "coffee machine",
     "count": 24,
     "aliases": [
      "coffee maker",
      "espresso machine"
     ]
    },
    {
     "label": "wifi",
     "count": 16,
     "aliases": [
      "internet",
      "network"
     ]
    },
    {
     "label": "air conditioning",
     "count": 11,
     "aliases": [
      "ac",
      "heat",
      "thermostat"
     ]
    },
    {
     "label": "elevator",
     "count": 8,
     "aliases": [
      "lift"
     ]
    },
    {
     "label": "vending machine",
     "count": 5,
     "aliases": [
      "snack machine"
     ]
    },
    {
     "label": "chair",
     "count": 4,
     "aliases": [
      "office chair",
      "desk chair"
     ]
    }
   ]
  },
  {
   "prompt": "Name something people splurge on after a raise",
   "responses": [
    {
     "label": "vacation",
     "count": 30,
     "aliases": [
      "trip",
      "travel"
     ]
    },
    {
     "label": "nice dinner",
     "count": 22,
     "aliases": [
      "fancy dinner",
      "restaurant"
     ]
    },
    {
     "label": "new car",
     "count": 18,
     "aliases": [
      "car",
      "truck"
     ]
    },
    {
     "label": "clothes",
     "count": 12,
     "aliases": [
      "shoes",
      "new outfit"
     ]
    },
    {
     "label": "house upgrades",
     "count": 8,
     "aliases": [
      "furniture",
      "renovation"
     ]
    },
    {
     "label": "gadgets",
     "count": 6,
     "aliases": [
      "phone",
      "tv"
     ]
    },
    {
     "label": "savings",
     "count": 4,
     "aliases": [
      "investing",
      "stocks"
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
   "prompt": "Name a place where shoes come off",
   "responses": [
    {
     "label": "home",
     "count": 24,
     "aliases": [
      "someones house",
      "house"
     ]
    },
    {
     "label": "airport security",
     "count": 19,
     "aliases": [
      "airport",
      "security line"
     ]
    },
    {
     "label": "bowling alley",
     "count": 16,
     "aliases": [
      "bowling"
     ]
    },
    {
     "label": "beach",
     "count": 14,
     "aliases": [
      "sand",
      "pool"
     ]
    },
    {
     "label": "yoga studio",
     "count": 11,
     "aliases": [
      "yoga class",
      "gym"
     ]
    },
    {
     "label": "doctor office",
     "count": 9,
     "aliases": [
      "exam room",
      "scale"
     ]
    },
    {
     "label": "temple",
     "count": 7,
     "aliases": [
      "mosque",
      "place of worship"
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
   "prompt": "Name a reason a bike ride gets cut short",
   "responses": [
    {
     "label": "flat tire",
     "count": 32,
     "aliases": [
      "flat",
      "chain fell off"
     ]
    },
    {
     "label": "rain",
     "count": 24,
     "aliases": [
      "storm",
      "weather"
     ]
    },
    {
     "label": "sore legs",
     "count": 16,
     "aliases": [
      "tired",
      "hills"
     ]
    },
    {
     "label": "getting lost",
     "count": 11,
     "aliases": [
      "lost",
      "wrong turn"
     ]
    },
    {
     "label": "phone battery died",
     "count": 8,
     "aliases": [
      "dead phone",
      "no gps"
     ]
    },
    {
     "label": "hungry",
     "count": 5,
     "aliases": [
      "no snacks",
      "water"
     ]
    },
    {
     "label": "dark",
     "count": 4,
     "aliases": [
      "sunset",
      "no lights"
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
   "prompt": "Name something that gets harder to open",
   "responses": [
    {
     "label": "jars",
     "count": 25,
     "aliases": [
      "pickle jar",
      "jar lid"
     ]
    },
    {
     "label": "plastic packaging",
     "count": 20,
     "aliases": [
      "clamshell packaging",
      "plastic wrap"
     ]
    },
    {
     "label": "childproof caps",
     "count": 17,
     "aliases": [
      "medicine bottles",
      "pill bottles"
     ]
    },
    {
     "label": "paint cans",
     "count": 15,
     "aliases": [
      "paint can lid"
     ]
    },
    {
     "label": "frozen zipper",
     "count": 11,
     "aliases": [
      "stuck zipper",
      "zipper"
     ]
    },
    {
     "label": "envelope",
     "count": 7,
     "aliases": [
      "sealed envelope"
     ]
    },
    {
     "label": "stuck window",
     "count": 5,
     "aliases": [
      "window painted shut",
      "door"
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
   "prompt": "Name something people do at a rest stop",
   "responses": [
    {
     "label": "bathroom",
     "count": 21,
     "aliases": [
      "restroom",
      "pee break"
     ]
    },
    {
     "label": "stretch legs",
     "count": 18,
     "aliases": [
      "stretch",
      "walk around"
     ]
    },
    {
     "label": "buy snacks",
     "count": 16,
     "aliases": [
      "snacks",
      "coffee"
     ]
    },
    {
     "label": "check map",
     "count": 14,
     "aliases": [
      "gps",
      "route check"
     ]
    },
    {
     "label": "let dog out",
     "count": 12,
     "aliases": [
      "dog break",
      "pet relief"
     ]
    },
    {
     "label": "nap",
     "count": 10,
     "aliases": [
      "power nap",
      "sleep"
     ]
    },
    {
     "label": "vending machine",
     "count": 9,
     "aliases": [
      "vending snacks",
      "drinks"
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
   "prompt": "Name a place where you always lose track of time",
   "responses": [
    {
     "label": "casino",
     "count": 30,
     "aliases": [
      "slot machines"
     ]
    },
    {
     "label": "bookstore",
     "count": 22,
     "aliases": [
      "book shop",
      "library"
     ]
    },
    {
     "label": "social media",
     "count": 18,
     "aliases": [
      "scrolling",
      "phone"
     ]
    },
    {
     "label": "shower",
     "count": 12,
     "aliases": [
      "hot shower"
     ]
    },
    {
     "label": "big box store",
     "count": 8,
     "aliases": [
      "store",
      "shopping",
      "target run"
     ]
    },
    {
     "label": "video games",
     "count": 6,
     "aliases": [
      "gaming"
     ]
    },
    {
     "label": "garden",
     "count": 4,
     "aliases": [
      "gardening"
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
   "prompt": "Name something people pretend to understand",
   "responses": [
    {
     "label": "wine",
     "count": 23,
     "aliases": [
      "wine tasting"
     ]
    },
    {
     "label": "taxes",
     "count": 19,
     "aliases": [
      "tax forms"
     ]
    },
    {
     "label": "art",
     "count": 17,
     "aliases": [
      "modern art",
      "abstract art"
     ]
    },
    {
     "label": "cryptocurrency",
     "count": 15,
     "aliases": [
      "crypto",
      "bitcoin"
     ]
    },
    {
     "label": "car repairs",
     "count": 11,
     "aliases": [
      "mechanic talk"
     ]
    },
    {
     "label": "opera",
     "count": 8,
     "aliases": [
      "classical music"
     ]
    },
    {
     "label": "stock market",
     "count": 7,
     "aliases": [
      "stocks",
      "investing"
     ]
    }
   ]
  },
  {
   "prompt": "Name a thing that gets harder as you get older",
   "responses": [
    {
     "label": "getting up off the floor",
     "count": 21,
     "aliases": [
      "standing up",
      "knees"
     ]
    },
    {
     "label": "reading small print",
     "count": 18,
     "aliases": [
      "small text",
      "menus"
     ]
    },
    {
     "label": "staying up late",
     "count": 16,
     "aliases": [
      "all nighter"
     ]
    },
    {
     "label": "remembering names",
     "count": 14,
     "aliases": [
      "names"
     ]
    },
    {
     "label": "recovering from a workout",
     "count": 12,
     "aliases": [
      "soreness",
      "hangover"
     ]
    },
    {
     "label": "learning technology",
     "count": 10,
     "aliases": [
      "new phone",
      "computers"
     ]
    },
    {
     "label": "sleeping through the night",
     "count": 9,
     "aliases": [
      "sleep"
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
   "prompt": "Name a job where a uniform matters most",
   "responses": [
    {
     "label": "pilot",
     "count": 30,
     "aliases": [
      "airline pilot"
     ]
    },
    {
     "label": "surgeon",
     "count": 22,
     "aliases": [
      "doctor",
      "scrubs"
     ]
    },
    {
     "label": "firefighter",
     "count": 18,
     "aliases": [
      "fireman",
      "gear"
     ]
    },
    {
     "label": "police officer",
     "count": 12,
     "aliases": [
      "cop",
      "police"
     ]
    },
    {
     "label": "chef",
     "count": 8,
     "aliases": [
      "cook",
      "chef whites"
     ]
    },
    {
     "label": "referee",
     "count": 6,
     "aliases": [
      "umpire"
     ]
    },
    {
     "label": "flight attendant",
     "count": 4,
     "aliases": [
      "stewardess"
     ]
    }
   ]
  },
  {
   "prompt": "Name something people whisper about at work",
   "responses": [
    {
     "label": "layoffs",
     "count": 27,
     "aliases": [
      "job cuts",
      "firings"
     ]
    },
    {
     "label": "salary",
     "count": 22,
     "aliases": [
      "pay",
      "raises"
     ]
    },
    {
     "label": "boss",
     "count": 18,
     "aliases": [
      "manager",
      "supervisor"
     ]
    },
    {
     "label": "coworker drama",
     "count": 13,
     "aliases": [
      "drama",
      "gossip"
     ]
    },
    {
     "label": "promotions",
     "count": 9,
     "aliases": [
      "who got promoted"
     ]
    },
    {
     "label": "secret project",
     "count": 6,
     "aliases": [
      "reorg",
      "restructuring"
     ]
    },
    {
     "label": "quitting",
     "count": 5,
     "aliases": [
      "job hunt",
      "new job"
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
   "prompt": "Name something that makes a small apartment feel bigger",
   "responses": [
    {
     "label": "mirrors",
     "count": 23,
     "aliases": [
      "mirror"
     ]
    },
    {
     "label": "natural light",
     "count": 19,
     "aliases": [
      "windows",
      "sunlight"
     ]
    },
    {
     "label": "light paint",
     "count": 17,
     "aliases": [
      "white walls",
      "paint"
     ]
    },
    {
     "label": "decluttering",
     "count": 14,
     "aliases": [
      "less stuff",
      "minimal furniture"
     ]
    },
    {
     "label": "tall shelves",
     "count": 11,
     "aliases": [
      "vertical storage",
      "shelving"
     ]
    },
    {
     "label": "plants",
     "count": 9,
     "aliases": [
      "houseplants"
     ]
    },
    {
     "label": "open layout",
     "count": 7,
     "aliases": [
      "no walls",
      "open floor plan"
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
   "prompt": "Name something people do with a broken umbrella",
   "responses": [
    {
     "label": "throw it away",
     "count": 28,
     "aliases": [
      "trash",
      "toss it"
     ]
    },
    {
     "label": "leave it by door",
     "count": 22,
     "aliases": [
      "forget it",
      "entryway"
     ]
    },
    {
     "label": "keep using anyway",
     "count": 17,
     "aliases": [
      "use broken",
      "one side flaps"
     ]
    },
    {
     "label": "fix with tape",
     "count": 13,
     "aliases": [
      "tape repair",
      "duct tape"
     ]
    },
    {
     "label": "turn into costume",
     "count": 9,
     "aliases": [
      "craft project",
      "costume prop"
     ]
    },
    {
     "label": "donate",
     "count": 6,
     "aliases": [
      "give away"
     ]
    },
    {
     "label": "use as cane",
     "count": 5,
     "aliases": [
      "walking stick",
      "sword fighting"
     ]
    }
   ]
  },
  {
   "prompt": "Name a thing that is always out of stock",
   "responses": [
    {
     "label": "toilet paper in a storm",
     "count": 25,
     "aliases": [
      "toilet paper",
      "panic buying"
     ]
    },
    {
     "label": "eggs during shortage",
     "count": 20,
     "aliases": [
      "eggs"
     ]
    },
    {
     "label": "popular toy at Christmas",
     "count": 17,
     "aliases": [
      "hot toy",
      "holiday toy"
     ]
    },
    {
     "label": "hand sanitizer",
     "count": 15,
     "aliases": [
      "sanitizer",
      "wipes"
     ]
    },
    {
     "label": "lumber",
     "count": 11,
     "aliases": [
      "plywood",
      "building supplies"
     ]
    },
    {
     "label": "your size in shoes",
     "count": 7,
     "aliases": [
      "shoe size",
      "sizes"
     ]
    },
    {
     "label": "concert tickets",
     "count": 5,
     "aliases": [
      "tickets",
      "sold out shows"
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
   "prompt": "Name something people do with a parking ticket",
   "responses": [
    {
     "label": "pay it",
     "count": 20,
     "aliases": [
      "pay online",
      "pay the fine"
     ]
    },
    {
     "label": "contest it",
     "count": 17,
     "aliases": [
      "fight it",
      "appeal",
      "court"
     ]
    },
    {
     "label": "forget it in glove box",
     "count": 15,
     "aliases": [
      "forget it",
      "lose it"
     ]
    },
    {
     "label": "ignore it",
     "count": 14,
     "aliases": [
      "ignore hoping it goes away",
      "do nothing"
     ]
    },
    {
     "label": "pay late with fees",
     "count": 12,
     "aliases": [
      "late fees",
      "pay late"
     ]
    },
    {
     "label": "ask friends for advice",
     "count": 11,
     "aliases": [
      "ask around",
      "advice"
     ]
    },
    {
     "label": "frame the first one",
     "count": 11,
     "aliases": [
      "frame it",
      "keep as souvenir"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name something you'd find in a teacher's desk drawer",
   "responses": [
    {
     "label": "pens",
     "count": 34,
     "aliases": [
      "markers",
      "red pen"
     ]
    },
    {
     "label": "candy",
     "count": 22,
     "aliases": [
      "mints",
      "gum"
     ]
    },
    {
     "label": "sticky notes",
     "count": 17,
     "aliases": [
      "post its",
      "sticky note"
     ]
    },
    {
     "label": "paper clips",
     "count": 12,
     "aliases": [
      "rubber bands",
      "tape"
     ]
    },
    {
     "label": "hand sanitizer",
     "count": 8,
     "aliases": [
      "lotion"
     ]
    },
    {
     "label": "spare change",
     "count": 4,
     "aliases": [
      "coins"
     ]
    },
    {
     "label": "confiscated toys",
     "count": 3,
     "aliases": [
      "confiscated phone"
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
   "prompt": "Name something people collect but never use",
   "responses": [
    {
     "label": "candles",
     "count": 26,
     "aliases": [
      "fancy candles"
     ]
    },
    {
     "label": "notebooks",
     "count": 20,
     "aliases": [
      "journals",
      "blank notebooks"
     ]
    },
    {
     "label": "mugs",
     "count": 17,
     "aliases": [
      "coffee mugs"
     ]
    },
    {
     "label": "stickers",
     "count": 15,
     "aliases": [
      "sticker collection"
     ]
    },
    {
     "label": "tote bags",
     "count": 11,
     "aliases": [
      "reusable bags"
     ]
    },
    {
     "label": "hot sauce",
     "count": 7,
     "aliases": [
      "sauces"
     ]
    },
    {
     "label": "wine",
     "count": 4,
     "aliases": [
      "bottles of wine"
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
   "prompt": "Name something that expires before you finish it",
   "responses": [
    {
     "label": "milk",
     "count": 20,
     "aliases": [
      "gallon of milk"
     ]
    },
    {
     "label": "bread",
     "count": 17,
     "aliases": [
      "loaf of bread"
     ]
    },
    {
     "label": "salad greens",
     "count": 15,
     "aliases": [
      "lettuce",
      "spinach",
      "bagged salad"
     ]
    },
    {
     "label": "berries",
     "count": 14,
     "aliases": [
      "strawberries",
      "blueberries"
     ]
    },
    {
     "label": "leftovers",
     "count": 12,
     "aliases": [
      "takeout leftovers"
     ]
    },
    {
     "label": "yogurt",
     "count": 11,
     "aliases": [
      "greek yogurt"
     ]
    },
    {
     "label": "juice",
     "count": 11,
     "aliases": [
      "orange juice"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name something you'd find under a car seat",
   "responses": [
    {
     "label": "french fries",
     "count": 35,
     "aliases": [
      "fries",
      "old fries"
     ]
    },
    {
     "label": "coins",
     "count": 23,
     "aliases": [
      "change",
      "quarters"
     ]
    },
    {
     "label": "water bottle",
     "count": 16,
     "aliases": [
      "empty bottle",
      "bottle"
     ]
    },
    {
     "label": "sunglasses",
     "count": 11,
     "aliases": [
      "shades"
     ]
    },
    {
     "label": "receipts",
     "count": 7,
     "aliases": [
      "old receipts",
      "paper"
     ]
    },
    {
     "label": "toys",
     "count": 5,
     "aliases": [
      "kid toys",
      "crayons"
     ]
    },
    {
     "label": "phone charger",
     "count": 3,
     "aliases": [
      "cable",
      "cord"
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
   "prompt": "Name a thing people do to look busy at work",
   "responses": [
    {
     "label": "type fast",
     "count": 28,
     "aliases": [
      "typing",
      "keyboard"
     ]
    },
    {
     "label": "walk with papers",
     "count": 22,
     "aliases": [
      "carry folder",
      "walk fast"
     ]
    },
    {
     "label": "stare at spreadsheet",
     "count": 17,
     "aliases": [
      "spreadsheet",
      "screen"
     ]
    },
    {
     "label": "wear headphones",
     "count": 13,
     "aliases": [
      "headphones on"
     ]
    },
    {
     "label": "sigh loudly",
     "count": 9,
     "aliases": [
      "sighing",
      "complain about workload"
     ]
    },
    {
     "label": "schedule fake meeting",
     "count": 6,
     "aliases": [
      "calendar block"
     ]
    },
    {
     "label": "carry coffee",
     "count": 5,
     "aliases": [
      "coffee run"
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
   "prompt": "Name a place where you hear your name called",
   "responses": [
    {
     "label": "doctor waiting room",
     "count": 23,
     "aliases": [
      "waiting room",
      "clinic"
     ]
    },
    {
     "label": "coffee shop",
     "count": 19,
     "aliases": [
      "coffee counter",
      "order pickup"
     ]
    },
    {
     "label": "airport gate",
     "count": 17,
     "aliases": [
      "gate",
      "boarding"
     ]
    },
    {
     "label": "classroom",
     "count": 14,
     "aliases": [
      "roll call",
      "school"
     ]
    },
    {
     "label": "dmv",
     "count": 11,
     "aliases": [
      "license office"
     ]
    },
    {
     "label": "restaurant host stand",
     "count": 9,
     "aliases": [
      "host stand",
      "table ready"
     ]
    },
    {
     "label": "pharmacy",
     "count": 7,
     "aliases": [
      "prescription pickup"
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
   "prompt": "Name something you'd hear in a hardware store",
   "responses": [
    {
     "label": "asking where things are",
     "count": 34,
     "aliases": [
      "directions",
      "aisle help",
      "where is it",
      "asking for help"
     ]
    },
    {
     "label": "project advice",
     "count": 24,
     "aliases": [
      "how to fix it",
      "advice"
     ]
    },
    {
     "label": "key cutting machine",
     "count": 15,
     "aliases": [
      "key machine",
      "keys"
     ]
    },
    {
     "label": "paint mixing",
     "count": 11,
     "aliases": [
      "paint counter",
      "color matching"
     ]
    },
    {
     "label": "lumber cutting",
     "count": 7,
     "aliases": [
      "saw",
      "cutting wood"
     ]
    },
    {
     "label": "beeping forklift",
     "count": 5,
     "aliases": [
      "forklift"
     ]
    },
    {
     "label": "dog on leash",
     "count": 4,
     "aliases": [
      "store dog"
     ]
    }
   ]
  },
  {
   "prompt": "Name a reason a campfire story gets interrupted",
   "responses": [
    {
     "label": "bathroom break",
     "count": 32,
     "aliases": [
      "pee break",
      "restroom"
     ]
    },
    {
     "label": "marshmallow fell in fire",
     "count": 24,
     "aliases": [
      "burnt marshmallow",
      "smore disaster"
     ]
    },
    {
     "label": "scary noise",
     "count": 16,
     "aliases": [
      "noise in woods",
      "animal sound"
     ]
    },
    {
     "label": "phone ringing",
     "count": 11,
     "aliases": [
      "phone call",
      "text"
     ]
    },
    {
     "label": "rain starting",
     "count": 8,
     "aliases": [
      "drizzle",
      "weather"
     ]
    },
    {
     "label": "kid falling asleep",
     "count": 5,
     "aliases": [
      "sleepy kid"
     ]
    },
    {
     "label": "argument about details",
     "count": 4,
     "aliases": [
      "fact checking",
      "corrections"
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
   "prompt": "Name something people keep in a nightstand",
   "responses": [
    {
     "label": "book",
     "count": 20,
     "aliases": [
      "novel",
      "reading book"
     ]
    },
    {
     "label": "glasses",
     "count": 17,
     "aliases": [
      "reading glasses",
      "eyeglasses"
     ]
    },
    {
     "label": "phone charger",
     "count": 15,
     "aliases": [
      "cable",
      "charger"
     ]
    },
    {
     "label": "water glass",
     "count": 14,
     "aliases": [
      "water bottle",
      "glass of water"
     ]
    },
    {
     "label": "tissues",
     "count": 12,
     "aliases": [
      "tissue box"
     ]
    },
    {
     "label": "lotion",
     "count": 11,
     "aliases": [
      "hand cream",
      "lip balm"
     ]
    },
    {
     "label": "flashlight",
     "count": 11,
     "aliases": [
      "torch",
      "candles"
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
   "prompt": "Name a thing that always breaks right after the warranty ends",
   "responses": [
    {
     "label": "car",
     "count": 33,
     "aliases": [
      "vehicle",
      "transmission"
     ]
    },
    {
     "label": "washing machine",
     "count": 23,
     "aliases": [
      "washer",
      "laundry machine"
     ]
    },
    {
     "label": "refrigerator",
     "count": 16,
     "aliases": [
      "fridge"
     ]
    },
    {
     "label": "phone",
     "count": 12,
     "aliases": [
      "cell phone"
     ]
    },
    {
     "label": "dishwasher",
     "count": 8,
     "aliases": [
      "dish washer"
     ]
    },
    {
     "label": "water heater",
     "count": 5,
     "aliases": [
      "hot water heater"
     ]
    },
    {
     "label": "printer",
     "count": 3,
     "aliases": [
      "copier"
     ]
    }
   ]
  },
  {
   "prompt": "Name something people do at a red light",
   "responses": [
    {
     "label": "check phone",
     "count": 31,
     "aliases": [
      "text",
      "look at phone"
     ]
    },
    {
     "label": "sing along",
     "count": 22,
     "aliases": [
      "sing to music",
      "dance"
     ]
    },
    {
     "label": "fix makeup",
     "count": 17,
     "aliases": [
      "lipstick",
      "mirror"
     ]
    },
    {
     "label": "eat",
     "count": 12,
     "aliases": [
      "snack",
      "eat fries"
     ]
    },
    {
     "label": "daydream",
     "count": 8,
     "aliases": [
      "zone out",
      "think"
     ]
    },
    {
     "label": "pick nose",
     "count": 6,
     "aliases": [
      "nose picking"
     ]
    },
    {
     "label": "wave at other drivers",
     "count": 4,
     "aliases": [
      "people watch"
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
   "prompt": "Name a reason to get up in the middle of the night",
   "responses": [
    {
     "label": "bathroom",
     "count": 24,
     "aliases": [
      "pee",
      "need to pee"
     ]
    },
    {
     "label": "thirsty",
     "count": 19,
     "aliases": [
      "glass of water",
      "water"
     ]
    },
    {
     "label": "noise",
     "count": 16,
     "aliases": [
      "strange noise",
      "heard something"
     ]
    },
    {
     "label": "kid woke up",
     "count": 14,
     "aliases": [
      "child crying",
      "baby"
     ]
    },
    {
     "label": "too hot",
     "count": 11,
     "aliases": [
      "sweating",
      "hot"
     ]
    },
    {
     "label": "pet wants out",
     "count": 9,
     "aliases": [
      "dog needs out",
      "cat"
     ]
    },
    {
     "label": "forgot to lock door",
     "count": 7,
     "aliases": [
      "check locks",
      "alarm"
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
   "prompt": "Name something that makes a library different from a bookstore",
   "responses": [
    {
     "label": "borrowing",
     "count": 27,
     "aliases": [
      "free books",
      "checkout"
     ]
    },
    {
     "label": "quiet",
     "count": 22,
     "aliases": [
      "silence",
      "shushing"
     ]
    },
    {
     "label": "librarians",
     "count": 17,
     "aliases": [
      "librarian",
      "help desk"
     ]
    },
    {
     "label": "due dates",
     "count": 13,
     "aliases": [
      "late fees",
      "returns"
     ]
    },
    {
     "label": "study rooms",
     "count": 9,
     "aliases": [
      "tables",
      "computers"
     ]
    },
    {
     "label": "story time",
     "count": 7,
     "aliases": [
      "kids programs",
      "events"
     ]
    },
    {
     "label": "smell of old books",
     "count": 5,
     "aliases": [
      "old books"
     ]
    }
   ]
  },
  {
   "prompt": "Name a thing that is always sticky in a kitchen",
   "responses": [
    {
     "label": "honey bottle",
     "count": 25,
     "aliases": [
      "honey jar",
      "honey"
     ]
    },
    {
     "label": "syrup bottle",
     "count": 20,
     "aliases": [
      "maple syrup",
      "syrup"
     ]
    },
    {
     "label": "counter by stove",
     "count": 17,
     "aliases": [
      "stovetop",
      "grease"
     ]
    },
    {
     "label": "fridge handle",
     "count": 15,
     "aliases": [
      "refrigerator handle"
     ]
    },
    {
     "label": "jam jar lid",
     "count": 11,
     "aliases": [
      "jelly jar",
      "peanut butter jar"
     ]
    },
    {
     "label": "floor by trash",
     "count": 7,
     "aliases": [
      "kitchen floor"
     ]
    },
    {
     "label": "ketchup bottle",
     "count": 5,
     "aliases": [
      "hot sauce bottle",
      "sauce bottle"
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
   "prompt": "Name a sound a house makes at night",
   "responses": [
    {
     "label": "creaking floor",
     "count": 20,
     "aliases": [
      "floor creaks",
      "creaks"
     ]
    },
    {
     "label": "fridge humming",
     "count": 18,
     "aliases": [
      "refrigerator hum",
      "humming"
     ]
    },
    {
     "label": "pipes",
     "count": 16,
     "aliases": [
      "water pipes",
      "clanking"
     ]
    },
    {
     "label": "wind",
     "count": 14,
     "aliases": [
      "wind outside",
      "branches"
     ]
    },
    {
     "label": "furnace kicking on",
     "count": 12,
     "aliases": [
      "heat",
      "ac unit"
     ]
    },
    {
     "label": "settling",
     "count": 11,
     "aliases": [
      "house settling",
      "pops"
     ]
    },
    {
     "label": "cat running",
     "count": 9,
     "aliases": [
      "pet zoomies",
      "dog snoring"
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
   "prompt": "Name something that makes a bus ride awkward",
   "responses": [
    {
     "label": "stranger falls asleep on you",
     "count": 32,
     "aliases": [
      "sleeping stranger",
      "shoulder sleeper"
     ]
    },
    {
     "label": "loud phone call",
     "count": 24,
     "aliases": [
      "speakerphone",
      "loud talker"
     ]
    },
    {
     "label": "crowded standing",
     "count": 16,
     "aliases": [
      "packed bus",
      "no seats"
     ]
    },
    {
     "label": "weird smells",
     "count": 11,
     "aliases": [
      "smells",
      "body odor"
     ]
    },
    {
     "label": "missed stop",
     "count": 8,
     "aliases": [
      "wrong stop"
     ]
    },
    {
     "label": "fare card empty",
     "count": 5,
     "aliases": [
      "no fare",
      "card declined"
     ]
    },
    {
     "label": "driver braking hard",
     "count": 4,
     "aliases": [
      "jerky stops",
      "lurching"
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
   "prompt": "Name a thing that is always in a teacher's bag",
   "responses": [
    {
     "label": "grading",
     "count": 25,
     "aliases": [
      "papers to grade",
      "homework"
     ]
    },
    {
     "label": "water bottle",
     "count": 20,
     "aliases": [
      "coffee tumbler",
      "travel mug"
     ]
    },
    {
     "label": "snacks",
     "count": 17,
     "aliases": [
      "granola bars",
      "mints"
     ]
    },
    {
     "label": "pens",
     "count": 15,
     "aliases": [
      "red pens",
      "markers"
     ]
    },
    {
     "label": "tissues",
     "count": 11,
     "aliases": [
      "hand sanitizer",
      "wipes"
     ]
    },
    {
     "label": "laptop",
     "count": 7,
     "aliases": [
      "charger",
      "cords"
     ]
    },
    {
     "label": "stickers",
     "count": 5,
     "aliases": [
      "reward stickers",
      "stamps"
     ]
    }
   ]
  },
  {
   "prompt": "Name something that makes a hike memorable",
   "responses": [
    {
     "label": "summit view",
     "count": 23,
     "aliases": [
      "view",
      "overlook"
     ]
    },
    {
     "label": "waterfall",
     "count": 19,
     "aliases": [
      "falls",
      "swimming hole"
     ]
    },
    {
     "label": "wildlife sighting",
     "count": 16,
     "aliases": [
      "deer",
      "bear sighting",
      "animals"
     ]
    },
    {
     "label": "getting lost a little",
     "count": 14,
     "aliases": [
      "wrong trail",
      "detour"
     ]
    },
    {
     "label": "picnic at top",
     "count": 11,
     "aliases": [
      "trail lunch",
      "snacks"
     ]
    },
    {
     "label": "photos",
     "count": 9,
     "aliases": [
      "pictures",
      "summit photo"
     ]
    },
    {
     "label": "sore legs next day",
     "count": 8,
     "aliases": [
      "soreness",
      "blisters"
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
   "prompt": "Name something you'd hear at a flea market",
   "responses": [
    {
     "label": "haggling",
     "count": 33,
     "aliases": [
      "bargaining",
      "price haggling",
      "negotiating"
     ]
    },
    {
     "label": "live music",
     "count": 24,
     "aliases": [
      "busker",
      "musician"
     ]
    },
    {
     "label": "dogs barking",
     "count": 15,
     "aliases": [
      "dogs",
      "dog"
     ]
    },
    {
     "label": "vendor pitches",
     "count": 11,
     "aliases": [
      "vendors shouting",
      "sales pitch"
     ]
    },
    {
     "label": "kids asking for toys",
     "count": 8,
     "aliases": [
      "kids begging",
      "children"
     ]
    },
    {
     "label": "food truck sizzle",
     "count": 5,
     "aliases": [
      "food trucks",
      "grilling"
     ]
    },
    {
     "label": "parking complaints",
     "count": 4,
     "aliases": [
      "parking gripes",
      "no parking"
     ]
    }
   ]
  },
  {
   "prompt": "Name a chore kids fight over doing",
   "responses": [
    {
     "label": "taking out trash",
     "count": 30,
     "aliases": [
      "trash",
      "garbage"
     ]
    },
    {
     "label": "dishes",
     "count": 23,
     "aliases": [
      "washing dishes"
     ]
    },
    {
     "label": "mowing lawn",
     "count": 17,
     "aliases": [
      "mowing",
      "yard work"
     ]
    },
    {
     "label": "cleaning bathroom",
     "count": 12,
     "aliases": [
      "toilet cleaning"
     ]
    },
    {
     "label": "vacuuming",
     "count": 8,
     "aliases": [
      "vacuuming floors"
     ]
    },
    {
     "label": "feeding pet",
     "count": 6,
     "aliases": [
      "walking dog",
      "dog walking"
     ]
    },
    {
     "label": "dusting",
     "count": 4,
     "aliases": [
      "sweeping"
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
   "prompt": "Name a place where whispering feels required",
   "responses": [
    {
     "label": "library",
     "count": 26,
     "aliases": [
      "public library"
     ]
    },
    {
     "label": "church",
     "count": 20,
     "aliases": [
      "chapel",
      "service"
     ]
    },
    {
     "label": "movie theater",
     "count": 17,
     "aliases": [
      "cinema",
      "theater"
     ]
    },
    {
     "label": "hospital",
     "count": 15,
     "aliases": [
      "waiting room"
     ]
    },
    {
     "label": "funeral",
     "count": 11,
     "aliases": [
      "memorial"
     ]
    },
    {
     "label": "sleeping baby room",
     "count": 7,
     "aliases": [
      "nursery"
     ]
    },
    {
     "label": "museum",
     "count": 4,
     "aliases": [
      "art museum"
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
   "prompt": "Name something you'd pack for a cabin weekend",
   "responses": [
    {
     "label": "flannel shirt",
     "count": 34,
     "aliases": [
      "flannel",
      "hoodie"
     ]
    },
    {
     "label": "board games",
     "count": 24,
     "aliases": [
      "cards",
      "board game"
     ]
    },
    {
     "label": "coffee",
     "count": 15,
     "aliases": [
      "coffee maker",
      "grounds"
     ]
    },
    {
     "label": "hiking boots",
     "count": 11,
     "aliases": [
      "boots",
      "trail shoes"
     ]
    },
    {
     "label": "marshmallows",
     "count": 7,
     "aliases": [
      "smores stuff",
      "hot dogs"
     ]
    },
    {
     "label": "book",
     "count": 5,
     "aliases": [
      "novel",
      "reading"
     ]
    },
    {
     "label": "bug spray",
     "count": 4,
     "aliases": [
      "insect repellent",
      "sunscreen"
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
   "prompt": "Name something that gets signed",
   "responses": [
    {
     "label": "contracts",
     "count": 25,
     "aliases": [
      "contract",
      "lease",
      "agreement"
     ]
    },
    {
     "label": "checks",
     "count": 20,
     "aliases": [
      "paycheck",
      "check"
     ]
    },
    {
     "label": "yearbooks",
     "count": 17,
     "aliases": [
      "yearbook"
     ]
    },
    {
     "label": "casts",
     "count": 15,
     "aliases": [
      "broken arm cast",
      "cast"
     ]
    },
    {
     "label": "autographs",
     "count": 11,
     "aliases": [
      "baseballs",
      "programs"
     ]
    },
    {
     "label": "permission slips",
     "count": 7,
     "aliases": [
      "forms",
      "documents"
     ]
    },
    {
     "label": "walls at restaurants",
     "count": 5,
     "aliases": [
      "graffiti wall",
      "dollar bills"
     ]
    }
   ]
  },
  {
   "prompt": "Name a place where time moves slowly",
   "responses": [
    {
     "label": "waiting room",
     "count": 23,
     "aliases": [
      "doctors office",
      "dmv"
     ]
    },
    {
     "label": "work on friday",
     "count": 19,
     "aliases": [
      "friday afternoon",
      "office"
     ]
    },
    {
     "label": "traffic jam",
     "count": 17,
     "aliases": [
      "traffic",
      "rush hour"
     ]
    },
    {
     "label": "dentist chair",
     "count": 14,
     "aliases": [
      "dentist"
     ]
    },
    {
     "label": "line at store",
     "count": 11,
     "aliases": [
      "checkout line",
      "queue"
     ]
    },
    {
     "label": "airport layover",
     "count": 9,
     "aliases": [
      "layover",
      "delay"
     ]
    },
    {
     "label": "treadmill",
     "count": 7,
     "aliases": [
      "exercise bike",
      "plank"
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
   "prompt": "Name a reason a garden hose kinks",
   "responses": [
    {
     "label": "cheap hose",
     "count": 32,
     "aliases": [
      "thin hose",
      "flimsy"
     ]
    },
    {
     "label": "stored coiled wrong",
     "count": 24,
     "aliases": [
      "bad coiling",
      "tangled storage"
     ]
    },
    {
     "label": "pulling around corner",
     "count": 16,
     "aliases": [
      "corner snag",
      "fence corner"
     ]
    },
    {
     "label": "heat softened it",
     "count": 11,
     "aliases": [
      "sun baked",
      "hot hose"
     ]
    },
    {
     "label": "stepped on",
     "count": 8,
     "aliases": [
      "driven over",
      "crushed"
     ]
    },
    {
     "label": "old and stiff",
     "count": 5,
     "aliases": [
      "aged rubber",
      "cracked"
     ]
    },
    {
     "label": "too long",
     "count": 4,
     "aliases": [
      "excess length"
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
   "prompt": "Name a thing people do with a broken mug",
   "responses": [
    {
     "label": "throw away",
     "count": 27,
     "aliases": [
      "trash",
      "toss"
     ]
    },
    {
     "label": "plant succulent",
     "count": 22,
     "aliases": [
      "planter",
      "small plant"
     ]
    },
    {
     "label": "pen holder",
     "count": 18,
     "aliases": [
      "pencil cup",
      "desk organizer"
     ]
    },
    {
     "label": "glue it",
     "count": 13,
     "aliases": [
      "repair",
      "glue handle"
     ]
    },
    {
     "label": "pet water dish",
     "count": 9,
     "aliases": [
      "cat bowl",
      "dog dish"
     ]
    },
    {
     "label": "mosaic craft",
     "count": 6,
     "aliases": [
      "craft pieces",
      "mosaic"
     ]
    },
    {
     "label": "keep for memories",
     "count": 5,
     "aliases": [
      "sentimental",
      "display"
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
   "prompt": "Name a reason a library book is overdue",
   "responses": [
    {
     "label": "forgot due date",
     "count": 24,
     "aliases": [
      "forgot",
      "misplaced book"
     ]
    },
    {
     "label": "still reading",
     "count": 19,
     "aliases": [
      "not finished",
      "slow reader"
     ]
    },
    {
     "label": "lost under car seat",
     "count": 16,
     "aliases": [
      "lost book",
      "under seat"
     ]
    },
    {
     "label": "kids hid it",
     "count": 14,
     "aliases": [
      "kids room",
      "under bed"
     ]
    },
    {
     "label": "vacation",
     "count": 11,
     "aliases": [
      "travel",
      "away"
     ]
    },
    {
     "label": "renewals ran out",
     "count": 9,
     "aliases": [
      "max renewals",
      "holds"
     ]
    },
    {
     "label": "thought returned",
     "count": 7,
     "aliases": [
      "returned wrong branch",
      "mix up"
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
   "prompt": "Name something people save for a special occasion",
   "responses": [
    {
     "label": "good wine",
     "count": 30,
     "aliases": [
      "expensive wine",
      "champagne"
     ]
    },
    {
     "label": "fancy candles",
     "count": 22,
     "aliases": [
      "candles"
     ]
    },
    {
     "label": "good china",
     "count": 18,
     "aliases": [
      "fine china",
      "dishes"
     ]
    },
    {
     "label": "nice clothes",
     "count": 12,
     "aliases": [
      "dress",
      "suit"
     ]
    },
    {
     "label": "perfume",
     "count": 8,
     "aliases": [
      "cologne"
     ]
    },
    {
     "label": "gift cards",
     "count": 6,
     "aliases": [
      "gift card"
     ]
    },
    {
     "label": "vacation days",
     "count": 4,
     "aliases": [
      "pto",
      "days off"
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
   "prompt": "Name something that gets tangled",
   "responses": [
    {
     "label": "Christmas lights",
     "count": 26,
     "aliases": [
      "holiday lights",
      "string lights"
     ]
    },
    {
     "label": "necklaces",
     "count": 20,
     "aliases": [
      "jewelry",
      "chains"
     ]
    },
    {
     "label": "earbuds",
     "count": 17,
     "aliases": [
      "headphones",
      "cords"
     ]
    },
    {
     "label": "garden hose",
     "count": 15,
     "aliases": [
      "hose"
     ]
    },
    {
     "label": "fishing line",
     "count": 11,
     "aliases": [
      "fishing string"
     ]
    },
    {
     "label": "yarn",
     "count": 7,
     "aliases": [
      "string"
     ]
    },
    {
     "label": "hair",
     "count": 4,
     "aliases": [
      "long hair"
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
   "prompt": "Name something people name besides pets",
   "responses": [
    {
     "label": "cars",
     "count": 21,
     "aliases": [
      "car",
      "truck"
     ]
    },
    {
     "label": "plants",
     "count": 18,
     "aliases": [
      "houseplants",
      "plant"
     ]
    },
    {
     "label": "boats",
     "count": 16,
     "aliases": [
      "boat",
      "sailboat"
     ]
    },
    {
     "label": "guitars",
     "count": 13,
     "aliases": [
      "instrument"
     ]
    },
    {
     "label": "wifi networks",
     "count": 12,
     "aliases": [
      "wifi name",
      "router"
     ]
    },
    {
     "label": "stuffed animals",
     "count": 10,
     "aliases": [
      "teddy bear",
      "plush"
     ]
    },
    {
     "label": "houses",
     "count": 10,
     "aliases": [
      "home"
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
   "prompt": "Name something that makes a neighborhood feel friendly",
   "responses": [
    {
     "label": "block parties",
     "count": 32,
     "aliases": [
      "cookouts",
      "barbecues"
     ]
    },
    {
     "label": "people waving",
     "count": 24,
     "aliases": [
      "waving",
      "neighbors wave"
     ]
    },
    {
     "label": "kids playing outside",
     "count": 16,
     "aliases": [
      "kids outside",
      "bikes"
     ]
    },
    {
     "label": "porches",
     "count": 11,
     "aliases": [
      "front porches",
      "people outside"
     ]
    },
    {
     "label": "dogs",
     "count": 8,
     "aliases": [
      "dog walkers",
      "people walking dogs"
     ]
    },
    {
     "label": "little libraries",
     "count": 5,
     "aliases": [
      "book box",
      "garden"
     ]
    },
    {
     "label": "holiday lights",
     "count": 4,
     "aliases": [
      "decorations"
     ]
    }
   ]
  },
  {
   "prompt": "Name a reason a plant gets moved to a bigger pot",
   "responses": [
    {
     "label": "roots outgrew",
     "count": 30,
     "aliases": [
      "root bound",
      "roots showing"
     ]
    },
    {
     "label": "growing too tall",
     "count": 22,
     "aliases": [
      "too big",
      "outgrew pot"
     ]
    },
    {
     "label": "soil exhausted",
     "count": 18,
     "aliases": [
      "old soil",
      "needs fresh soil"
     ]
    },
    {
     "label": "tipping over",
     "count": 12,
     "aliases": [
      "top heavy",
      "falling over"
     ]
    },
    {
     "label": "new growth",
     "count": 8,
     "aliases": [
      "spring growth",
      "pups"
     ]
    },
    {
     "label": "looks cramped",
     "count": 6,
     "aliases": [
      "cramped"
     ]
    },
    {
     "label": "gift upgrade",
     "count": 4,
     "aliases": [
      "nice pot",
      "decorative pot"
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
   "prompt": "Name a reason to keep a receipt",
   "responses": [
    {
     "label": "returns",
     "count": 21,
     "aliases": [
      "return item",
      "exchange"
     ]
    },
    {
     "label": "warranty",
     "count": 18,
     "aliases": [
      "warranty claim",
      "proof of purchase"
     ]
    },
    {
     "label": "taxes",
     "count": 16,
     "aliases": [
      "tax deduction",
      "business expense"
     ]
    },
    {
     "label": "reimbursement",
     "count": 14,
     "aliases": [
      "work expense",
      "expense report"
     ]
    },
    {
     "label": "budgeting",
     "count": 12,
     "aliases": [
      "track spending",
      "records"
     ]
    },
    {
     "label": "gift receipt",
     "count": 10,
     "aliases": [
      "gift return"
     ]
    },
    {
     "label": "serial number",
     "count": 9,
     "aliases": [
      "model number"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name a smell that means a storm is coming",
   "responses": [
    {
     "label": "rain on dirt",
     "count": 35,
     "aliases": [
      "petrichor",
      "wet earth"
     ]
    },
    {
     "label": "ozone",
     "count": 23,
     "aliases": [
      "electric smell",
      "metallic air"
     ]
    },
    {
     "label": "cut grass before rain",
     "count": 16,
     "aliases": [
      "grass",
      "humidity smell"
     ]
    },
    {
     "label": "damp basement",
     "count": 11,
     "aliases": [
      "musty air",
      "wet wood"
     ]
    },
    {
     "label": "sea air",
     "count": 7,
     "aliases": [
      "salt air",
      "ocean breeze"
     ]
    },
    {
     "label": "worms on sidewalk",
     "count": 5,
     "aliases": [
      "earthworms"
     ]
    },
    {
     "label": "nothing specific",
     "count": 3,
     "aliases": [
      "humidity",
      "heavy air"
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
   "prompt": "Name a reason a neighborhood cat visits your porch",
   "responses": [
    {
     "label": "food bowl",
     "count": 30,
     "aliases": [
      "feeding",
      "cat food"
     ]
    },
    {
     "label": "sunny spot",
     "count": 22,
     "aliases": [
      "sun patch",
      "warm concrete"
     ]
    },
    {
     "label": "bird feeder to watch",
     "count": 18,
     "aliases": [
      "birds",
      "bird watching"
     ]
    },
    {
     "label": "friendly human",
     "count": 12,
     "aliases": [
      "petting",
      "attention"
     ]
    },
    {
     "label": "catnip plant",
     "count": 8,
     "aliases": [
      "catnip",
      "herbs"
     ]
    },
    {
     "label": "hiding from dogs",
     "count": 6,
     "aliases": [
      "safety",
      "shelter"
     ]
    },
    {
     "label": "routine patrol",
     "count": 4,
     "aliases": [
      "territory",
      "habit"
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
   "prompt": "Name a reason a plant sale table empties fast",
   "responses": [
    {
     "label": "low prices",
     "count": 20,
     "aliases": [
      "cheap plants",
      "bargains"
     ]
    },
    {
     "label": "rare varieties",
     "count": 17,
     "aliases": [
      "rare plants",
      "heirloom"
     ]
    },
    {
     "label": "healthy seedlings",
     "count": 15,
     "aliases": [
      "strong starts",
      "seedlings"
     ]
    },
    {
     "label": "free advice",
     "count": 14,
     "aliases": [
      "gardening tips",
      "advice"
     ]
    },
    {
     "label": "local grown",
     "count": 12,
     "aliases": [
      "local",
      "adapted plants"
     ]
    },
    {
     "label": "pretty pots",
     "count": 11,
     "aliases": [
      "decorative pots",
      "presentation"
     ]
    },
    {
     "label": "early birds",
     "count": 11,
     "aliases": [
      "first come",
      "opening rush"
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
   "prompt": "Name a thing that is always in a junk drawer",
   "responses": [
    {
     "label": "batteries",
     "count": 30,
     "aliases": [
      "aa batteries",
      "dead batteries"
     ]
    },
    {
     "label": "tape",
     "count": 22,
     "aliases": [
      "scotch tape",
      "masking tape"
     ]
    },
    {
     "label": "scissors",
     "count": 18,
     "aliases": [
      "kitchen scissors"
     ]
    },
    {
     "label": "rubber bands",
     "count": 12,
     "aliases": [
      "twist ties"
     ]
    },
    {
     "label": "pens that don't work",
     "count": 9,
     "aliases": [
      "dead pens",
      "pens"
     ]
    },
    {
     "label": "keys to nothing",
     "count": 5,
     "aliases": [
      "mystery keys",
      "old keys"
     ]
    },
    {
     "label": "takeout menus",
     "count": 4,
     "aliases": [
      "menus",
      "coupons"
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
   "prompt": "Name a reason someone wears sunglasses indoors",
   "responses": [
    {
     "label": "hangover",
     "count": 25,
     "aliases": [
      "headache",
      "bright lights"
     ]
    },
    {
     "label": "trying to look cool",
     "count": 20,
     "aliases": [
      "look cool",
      "fashion"
     ]
    },
    {
     "label": "eye surgery",
     "count": 17,
     "aliases": [
      "dilated pupils",
      "eye doctor"
     ]
    },
    {
     "label": "hiding tears",
     "count": 15,
     "aliases": [
      "crying"
     ]
    },
    {
     "label": "celebrity disguise",
     "count": 11,
     "aliases": [
      "avoid recognition"
     ]
    },
    {
     "label": "forgot regular glasses",
     "count": 7,
     "aliases": [
      "prescription sunglasses"
     ]
    },
    {
     "label": "movie star vibe",
     "count": 5,
     "aliases": [
      "style"
     ]
    }
   ]
  },
  {
   "prompt": "Name something that beeps in a house",
   "responses": [
    {
     "label": "smoke detector",
     "count": 23,
     "aliases": [
      "smoke alarm",
      "low battery beep"
     ]
    },
    {
     "label": "microwave",
     "count": 19,
     "aliases": [
      "microwave timer"
     ]
    },
    {
     "label": "dryer",
     "count": 17,
     "aliases": [
      "washer",
      "laundry done"
     ]
    },
    {
     "label": "oven timer",
     "count": 14,
     "aliases": [
      "timer",
      "kitchen timer"
     ]
    },
    {
     "label": "fridge door",
     "count": 11,
     "aliases": [
      "refrigerator alarm"
     ]
    },
    {
     "label": "alarm clock",
     "count": 9,
     "aliases": [
      "alarm"
     ]
    },
    {
     "label": "dishwasher",
     "count": 7,
     "aliases": [
      "dishwasher done"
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
   "prompt": "Name something that squeaks",
   "responses": [
    {
     "label": "shoes on gym floor",
     "count": 34,
     "aliases": [
      "sneakers",
      "squeaky shoes"
     ]
    },
    {
     "label": "door hinge",
     "count": 24,
     "aliases": [
      "door",
      "hinge"
     ]
    },
    {
     "label": "dog toy",
     "count": 15,
     "aliases": [
      "squeaky toy",
      "toy"
     ]
    },
    {
     "label": "chair",
     "count": 11,
     "aliases": [
      "office chair",
      "floorboards"
     ]
    },
    {
     "label": "brakes",
     "count": 7,
     "aliases": [
      "car brakes"
     ]
    },
    {
     "label": "balloon",
     "count": 5,
     "aliases": [
      "balloon animal"
     ]
    },
    {
     "label": "mouse",
     "count": 4,
     "aliases": [
      "rubber duck"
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
   "prompt": "Name a thing that is hard to throw away",
   "responses": [
    {
     "label": "old photos",
     "count": 27,
     "aliases": [
      "photos",
      "pictures"
     ]
    },
    {
     "label": "kids artwork",
     "count": 22,
     "aliases": [
      "artwork",
      "drawings"
     ]
    },
    {
     "label": "cords and cables",
     "count": 18,
     "aliases": [
      "cables",
      "chargers"
     ]
    },
    {
     "label": "boxes",
     "count": 13,
     "aliases": [
      "cardboard boxes",
      "good box"
     ]
    },
    {
     "label": "old clothes",
     "count": 9,
     "aliases": [
      "jeans",
      "shirts"
     ]
    },
    {
     "label": "broken electronics",
     "count": 6,
     "aliases": [
      "old phone",
      "laptop"
     ]
    },
    {
     "label": "greeting cards",
     "count": 5,
     "aliases": [
      "cards",
      "letters"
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
   "prompt": "Name a place where you always run into someone you know",
   "responses": [
    {
     "label": "grocery store",
     "count": 23,
     "aliases": [
      "supermarket",
      "store"
     ]
    },
    {
     "label": "gym",
     "count": 19,
     "aliases": [
      "fitness center"
     ]
    },
    {
     "label": "coffee shop",
     "count": 17,
     "aliases": [
      "cafe"
     ]
    },
    {
     "label": "church",
     "count": 14,
     "aliases": [
      "service",
      "congregation"
     ]
    },
    {
     "label": "school pickup",
     "count": 11,
     "aliases": [
      "school",
      "drop off"
     ]
    },
    {
     "label": "hometown bar",
     "count": 9,
     "aliases": [
      "local bar",
      "restaurant"
     ]
    },
    {
     "label": "airport",
     "count": 7,
     "aliases": [
      "flight home"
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
   "prompt": "Name something you'd hear at a spelling bee",
   "responses": [
    {
     "label": "can you use it in a sentence",
     "count": 34,
     "aliases": [
      "sentence please",
      "definition",
      "use it in a sentence"
     ]
    },
    {
     "label": "nervous breathing",
     "count": 24,
     "aliases": [
      "silence",
      "shuffling"
     ]
    },
    {
     "label": "buzzer",
     "count": 15,
     "aliases": [
      "bell",
      "ding"
     ]
    },
    {
     "label": "applause",
     "count": 11,
     "aliases": [
      "clapping",
      "cheers"
     ]
    },
    {
     "label": "letter by letter whispering",
     "count": 7,
     "aliases": [
      "whispering letters"
     ]
    },
    {
     "label": "parents filming",
     "count": 5,
     "aliases": [
      "camera clicks",
      "phones"
     ]
    },
    {
     "label": "gasp at hard word",
     "count": 4,
     "aliases": [
      "groans",
      "oohs"
     ]
    }
   ]
  },
  {
   "prompt": "Name a reason a kite comes down",
   "responses": [
    {
     "label": "wind died",
     "count": 32,
     "aliases": [
      "no wind",
      "calm",
      "wind stopped"
     ]
    },
    {
     "label": "string tangled",
     "count": 24,
     "aliases": [
      "tangled string",
      "knot",
      "string broke"
     ]
    },
    {
     "label": "stuck in a tree",
     "count": 16,
     "aliases": [
      "tree",
      "branches"
     ]
    },
    {
     "label": "kid let go",
     "count": 11,
     "aliases": [
      "let go of string",
      "dropped string"
     ]
    },
    {
     "label": "nosedive",
     "count": 8,
     "aliases": [
      "crash",
      "dove",
      "crash landing"
     ]
    },
    {
     "label": "rain",
     "count": 5,
     "aliases": [
      "drizzle",
      "storm"
     ]
    },
    {
     "label": "boredom",
     "count": 4,
     "aliases": [
      "lost interest",
      "gave up"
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
   "prompt": "Name a thing people do with a finished puzzle",
   "responses": [
    {
     "label": "glue and frame",
     "count": 27,
     "aliases": [
      "frame it",
      "glue it"
     ]
    },
    {
     "label": "take photo then box",
     "count": 22,
     "aliases": [
      "photo",
      "disassemble"
     ]
    },
    {
     "label": "leave on table",
     "count": 18,
     "aliases": [
      "display on table",
      "admire"
     ]
    },
    {
     "label": "swap with friend",
     "count": 13,
     "aliases": [
      "trade puzzles",
      "exchange"
     ]
    },
    {
     "label": "donate",
     "count": 9,
     "aliases": [
      "give away",
      "library"
     ]
    },
    {
     "label": "redo next winter",
     "count": 6,
     "aliases": [
      "store it",
      "repeat"
     ]
    },
    {
     "label": "lose one piece",
     "count": 5,
     "aliases": [
      "missing piece"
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
   "prompt": "Name a sound that means summer",
   "responses": [
    {
     "label": "ice cream truck",
     "count": 32,
     "aliases": [
      "ice cream truck music"
     ]
    },
    {
     "label": "cicadas",
     "count": 24,
     "aliases": [
      "crickets",
      "bugs chirping"
     ]
    },
    {
     "label": "pool splashing",
     "count": 16,
     "aliases": [
      "splashing",
      "kids in pool"
     ]
    },
    {
     "label": "lawn mower",
     "count": 11,
     "aliases": [
      "mowing"
     ]
    },
    {
     "label": "fireworks",
     "count": 8,
     "aliases": [
      "firecrackers"
     ]
    },
    {
     "label": "waves",
     "count": 5,
     "aliases": [
      "ocean waves",
      "beach"
     ]
    },
    {
     "label": "grill sizzling",
     "count": 4,
     "aliases": [
      "barbecue"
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
   "prompt": "Name something that melts",
   "responses": [
    {
     "label": "ice cream",
     "count": 26,
     "aliases": [
      "icecream cone"
     ]
    },
    {
     "label": "cheese",
     "count": 20,
     "aliases": [
      "grilled cheese"
     ]
    },
    {
     "label": "chocolate",
     "count": 17,
     "aliases": [
      "chocolate bar"
     ]
    },
    {
     "label": "butter",
     "count": 15,
     "aliases": [
      "stick of butter"
     ]
    },
    {
     "label": "ice",
     "count": 11,
     "aliases": [
      "ice cubes",
      "snowman"
     ]
    },
    {
     "label": "candles",
     "count": 7,
     "aliases": [
      "wax"
     ]
    },
    {
     "label": "popsicles",
     "count": 4,
     "aliases": [
      "popsicle"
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
   "prompt": "Name something people do while brushing teeth",
   "responses": [
    {
     "label": "scroll phone",
     "count": 20,
     "aliases": [
      "check phone"
     ]
    },
    {
     "label": "walk around",
     "count": 17,
     "aliases": [
      "pace",
      "wander"
     ]
    },
    {
     "label": "stare in mirror",
     "count": 15,
     "aliases": [
      "look in mirror"
     ]
    },
    {
     "label": "plan day",
     "count": 14,
     "aliases": [
      "think",
      "daydream"
     ]
    },
    {
     "label": "dance",
     "count": 12,
     "aliases": [
      "hum",
      "sing"
     ]
    },
    {
     "label": "make faces",
     "count": 11,
     "aliases": [
      "faces in mirror"
     ]
    },
    {
     "label": "water plants",
     "count": 11,
     "aliases": [
      "multitask chores"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name a thing that gets louder as it gets older",
   "responses": [
    {
     "label": "car",
     "count": 35,
     "aliases": [
      "old car",
      "muffler"
     ]
    },
    {
     "label": "washing machine",
     "count": 23,
     "aliases": [
      "washer",
      "spin cycle"
     ]
    },
    {
     "label": "refrigerator",
     "count": 16,
     "aliases": [
      "fridge hum",
      "fridge"
     ]
    },
    {
     "label": "furnace",
     "count": 11,
     "aliases": [
      "heater",
      "ac unit"
     ]
    },
    {
     "label": "knees",
     "count": 7,
     "aliases": [
      "joints",
      "creaking knees"
     ]
    },
    {
     "label": "snoring",
     "count": 5,
     "aliases": [
      "snore"
     ]
    },
    {
     "label": "dryer",
     "count": 3,
     "aliases": [
      "clothes dryer"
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
   "prompt": "Name a reason a book is hard to finish",
   "responses": [
    {
     "label": "slow start",
     "count": 30,
     "aliases": [
      "boring beginning",
      "slow"
     ]
    },
    {
     "label": "too long",
     "count": 22,
     "aliases": [
      "length",
      "thick book"
     ]
    },
    {
     "label": "confusing plot",
     "count": 18,
     "aliases": [
      "too many characters",
      "confusing"
     ]
    },
    {
     "label": "no time",
     "count": 12,
     "aliases": [
      "busy",
      "life"
     ]
    },
    {
     "label": "small print",
     "count": 8,
     "aliases": [
      "font",
      "dense pages"
     ]
    },
    {
     "label": "unlikeable characters",
     "count": 6,
     "aliases": [
      "characters"
     ]
    },
    {
     "label": "lost interest",
     "count": 4,
     "aliases": [
      "distractions",
      "phone"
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
   "prompt": "Name something that expires in a pantry",
   "responses": [
    {
     "label": "spices",
     "count": 23,
     "aliases": [
      "old spices",
      "seasoning"
     ]
    },
    {
     "label": "baking powder",
     "count": 19,
     "aliases": [
      "baking soda",
      "yeast"
     ]
    },
    {
     "label": "canned soup",
     "count": 16,
     "aliases": [
      "cans",
      "canned goods"
     ]
    },
    {
     "label": "crackers",
     "count": 14,
     "aliases": [
      "stale crackers",
      "chips"
     ]
    },
    {
     "label": "oils",
     "count": 11,
     "aliases": [
      "olive oil",
      "cooking oil"
     ]
    },
    {
     "label": "condiments",
     "count": 9,
     "aliases": [
      "ketchup packets",
      "sauces"
     ]
    },
    {
     "label": "tea",
     "count": 8,
     "aliases": [
      "coffee beans",
      "coffee"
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
   "prompt": "Name something that makes a museum visit better",
   "responses": [
    {
     "label": "audio guide",
     "count": 32,
     "aliases": [
      "headphones tour",
      "guide"
     ]
    },
    {
     "label": "fewer crowds",
     "count": 24,
     "aliases": [
      "quiet galleries",
      "weekday visit"
     ]
    },
    {
     "label": "hands on exhibits",
     "count": 16,
     "aliases": [
      "interactive exhibits"
     ]
    },
    {
     "label": "cafe break",
     "count": 11,
     "aliases": [
      "museum cafe",
      "coffee"
     ]
    },
    {
     "label": "gift shop",
     "count": 8,
     "aliases": [
      "shop",
      "souvenirs"
     ]
    },
    {
     "label": "bench seating",
     "count": 5,
     "aliases": [
      "benches",
      "rest spots"
     ]
    },
    {
     "label": "special exhibit",
     "count": 4,
     "aliases": [
      "traveling exhibit",
      "blockbuster show"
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
   "prompt": "Name something people do with a snow globe",
   "responses": [
    {
     "label": "shake it",
     "count": 27,
     "aliases": [
      "shake",
      "watch snow fall"
     ]
    },
    {
     "label": "display on shelf",
     "count": 22,
     "aliases": [
      "shelf display",
      "mantel"
     ]
    },
    {
     "label": "gift it",
     "count": 18,
     "aliases": [
      "souvenir gift",
      "gift"
     ]
    },
    {
     "label": "collect cities",
     "count": 13,
     "aliases": [
      "travel collection",
      "cities"
     ]
    },
    {
     "label": "desk decoration",
     "count": 9,
     "aliases": [
      "desk",
      "office decor"
     ]
    },
    {
     "label": "photograph it",
     "count": 6,
     "aliases": [
      "photos",
      "social posts"
     ]
    },
    {
     "label": "store with holiday decor",
     "count": 5,
     "aliases": [
      "christmas box",
      "seasonal storage"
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
   "prompt": "Name a reason a recipe card is unreadable",
   "responses": [
    {
     "label": "sauce splatters",
     "count": 20,
     "aliases": [
      "splatters",
      "stains"
     ]
    },
    {
     "label": "faded ink",
     "count": 17,
     "aliases": [
      "faded writing",
      "pencil faded"
     ]
    },
    {
     "label": "grandma handwriting",
     "count": 15,
     "aliases": [
      "cursive",
      "handwriting"
     ]
    },
    {
     "label": "abbreviations",
     "count": 14,
     "aliases": [
      "short hand",
      "measurements shorthand"
     ]
    },
    {
     "label": "torn corner",
     "count": 12,
     "aliases": [
      "torn",
      "missing piece"
     ]
    },
    {
     "label": "water damage",
     "count": 11,
     "aliases": [
      "wet card",
      "warped"
     ]
    },
    {
     "label": "notes in margins",
     "count": 11,
     "aliases": [
      "scribbles",
      "adjustments"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name a thing that is harder to fold than it looks",
   "responses": [
    {
     "label": "fitted sheet",
     "count": 35,
     "aliases": [
      "fitted sheets",
      "bed sheet"
     ]
    },
    {
     "label": "road map",
     "count": 23,
     "aliases": [
      "map",
      "paper map"
     ]
    },
    {
     "label": "tent",
     "count": 16,
     "aliases": [
      "camping tent"
     ]
    },
    {
     "label": "dress shirt",
     "count": 11,
     "aliases": [
      "button up shirt"
     ]
    },
    {
     "label": "origami crane",
     "count": 7,
     "aliases": [
      "origami",
      "paper crane"
     ]
    },
    {
     "label": "sleeping bag",
     "count": 5,
     "aliases": [
      "sleeping bags"
     ]
    },
    {
     "label": "burrito",
     "count": 3,
     "aliases": [
      "wrap"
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
   "prompt": "Name a reason a cat knocks things off a table",
   "responses": [
    {
     "label": "boredom",
     "count": 26,
     "aliases": [
      "bored",
      "entertainment"
     ]
    },
    {
     "label": "attention",
     "count": 20,
     "aliases": [
      "wants attention",
      "look at me"
     ]
    },
    {
     "label": "hunting instinct",
     "count": 17,
     "aliases": [
      "instinct",
      "playing"
     ]
    },
    {
     "label": "spite",
     "count": 15,
     "aliases": [
      "being a jerk",
      "chaos"
     ]
    },
    {
     "label": "curiosity",
     "count": 11,
     "aliases": [
      "curious",
      "testing gravity"
     ]
    },
    {
     "label": "in the way",
     "count": 7,
     "aliases": [
      "clearing space"
     ]
    },
    {
     "label": "accident",
     "count": 4,
     "aliases": [
      "clumsy"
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
   "prompt": "Name a thing that is always cold in a house",
   "responses": [
    {
     "label": "basement",
     "count": 20,
     "aliases": [
      "cellar"
     ]
    },
    {
     "label": "bathroom tile",
     "count": 18,
     "aliases": [
      "tile floor",
      "bathroom floor"
     ]
    },
    {
     "label": "bedroom",
     "count": 16,
     "aliases": [
      "guest room"
     ]
    },
    {
     "label": "garage",
     "count": 14,
     "aliases": [
      "attached garage"
     ]
    },
    {
     "label": "kitchen floor",
     "count": 12,
     "aliases": [
      "tile"
     ]
    },
    {
     "label": "windows",
     "count": 10,
     "aliases": [
      "drafty windows"
     ]
    },
    {
     "label": "stairs",
     "count": 10,
     "aliases": [
      "stairwell"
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
   "prompt": "Name a food people eat with chopsticks besides sushi",
   "responses": [
    {
     "label": "noodles",
     "count": 32,
     "aliases": [
      "ramen",
      "lo mein",
      "pad thai"
     ]
    },
    {
     "label": "dumplings",
     "count": 24,
     "aliases": [
      "potstickers",
      "gyoza"
     ]
    },
    {
     "label": "stir fry",
     "count": 16,
     "aliases": [
      "rice bowl",
      "fried rice"
     ]
    },
    {
     "label": "spring rolls",
     "count": 11,
     "aliases": [
      "egg rolls"
     ]
    },
    {
     "label": "dim sum",
     "count": 8,
     "aliases": [
      "bao",
      "buns"
     ]
    },
    {
     "label": "salad",
     "count": 5,
     "aliases": [
      "asian salad"
     ]
    },
    {
     "label": "popcorn",
     "count": 4,
     "aliases": [
      "snacks"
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
   "prompt": "Name a reason a garden fails",
   "responses": [
    {
     "label": "drought",
     "count": 27,
     "aliases": [
      "no rain",
      "watering"
     ]
    },
    {
     "label": "pests",
     "count": 22,
     "aliases": [
      "bugs",
      "aphids",
      "rabbits",
      "deer"
     ]
    },
    {
     "label": "weeds",
     "count": 18,
     "aliases": [
      "weed takeover"
     ]
    },
    {
     "label": "wrong season",
     "count": 13,
     "aliases": [
      "planted too late",
      "frost"
     ]
    },
    {
     "label": "poor soil",
     "count": 9,
     "aliases": [
      "soil",
      "clay"
     ]
    },
    {
     "label": "shade",
     "count": 6,
     "aliases": [
      "not enough sun"
     ]
    },
    {
     "label": "neglect",
     "count": 5,
     "aliases": [
      "forgot about it",
      "vacation"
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
   "prompt": "Name a thing that gets passed around a campfire",
   "responses": [
    {
     "label": "marshmallow sticks",
     "count": 23,
     "aliases": [
      "roasting sticks",
      "smores"
     ]
    },
    {
     "label": "stories",
     "count": 19,
     "aliases": [
      "ghost stories"
     ]
    },
    {
     "label": "guitar",
     "count": 16,
     "aliases": [
      "songs",
      "singing"
     ]
    },
    {
     "label": "drinks",
     "count": 14,
     "aliases": [
      "beer",
      "hot chocolate"
     ]
    },
    {
     "label": "flashlight",
     "count": 11,
     "aliases": [
      "torch"
     ]
    },
    {
     "label": "blanket",
     "count": 9,
     "aliases": [
      "shared blanket"
     ]
    },
    {
     "label": "bug spray",
     "count": 8,
     "aliases": [
      "insect repellent"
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
   "prompt": "Name a reason a farmers market vendor sells out",
   "responses": [
    {
     "label": "ripe peaches",
     "count": 32,
     "aliases": [
      "peaches",
      "stone fruit"
     ]
    },
    {
     "label": "fresh eggs",
     "count": 24,
     "aliases": [
      "eggs",
      "dozen eggs"
     ]
    },
    {
     "label": "sourdough loaves",
     "count": 16,
     "aliases": [
      "bread",
      "sourdough"
     ]
    },
    {
     "label": "flowers bouquets",
     "count": 11,
     "aliases": [
      "bouquets",
      "flowers"
     ]
    },
    {
     "label": "sweet corn",
     "count": 8,
     "aliases": [
      "corn",
      "first corn"
     ]
    },
    {
     "label": "honey jars",
     "count": 5,
     "aliases": [
      "honey",
      "local honey"
     ]
    },
    {
     "label": "limited batch jam",
     "count": 4,
     "aliases": [
      "jam",
      "preserves"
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
   "prompt": "Name a thing people do with a beach umbrella",
   "responses": [
    {
     "label": "anchor with sand",
     "count": 27,
     "aliases": [
      "bury pole",
      "sand anchor"
     ]
    },
    {
     "label": "chase it in wind",
     "count": 22,
     "aliases": [
      "wind blown",
      "run after it"
     ]
    },
    {
     "label": "shade cooler",
     "count": 18,
     "aliases": [
      "shade drinks",
      "cooler shade"
     ]
    },
    {
     "label": "mark territory",
     "count": 13,
     "aliases": [
      "spot marker",
      "home base"
     ]
    },
    {
     "label": "nap under it",
     "count": 9,
     "aliases": [
      "sleep in shade",
      "nap"
     ]
    },
    {
     "label": "hang towels on it",
     "count": 6,
     "aliases": [
      "dry towels",
      "towel rack"
     ]
    },
    {
     "label": "photograph stripes",
     "count": 5,
     "aliases": [
      "photos",
      "striped umbrella"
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
   "prompt": "Name something people do with a porch swing",
   "responses": [
    {
     "label": "morning coffee",
     "count": 20,
     "aliases": [
      "coffee",
      "tea"
     ]
    },
    {
     "label": "read",
     "count": 17,
     "aliases": [
      "book",
      "reading"
     ]
    },
    {
     "label": "nap",
     "count": 15,
     "aliases": [
      "doze",
      "sleep"
     ]
    },
    {
     "label": "watch storms",
     "count": 14,
     "aliases": [
      "storm watching",
      "rain watching"
     ]
    },
    {
     "label": "chat with neighbors",
     "count": 12,
     "aliases": [
      "talk",
      "visit"
     ]
    },
    {
     "label": "shell peas",
     "count": 11,
     "aliases": [
      "food prep",
      "peeling"
     ]
    },
    {
     "label": "rock and think",
     "count": 11,
     "aliases": [
      "thinking",
      "rocking"
     ]
    }
   ]
  }
 ]
];
