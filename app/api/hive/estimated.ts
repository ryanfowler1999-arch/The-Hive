// LLM-estimated boards (Dec 28, 2026) — 24 boards / 168 prompts.
//
// Provenance: prompts and answer distributions are LLM-generated estimates
// of what a US audience would most commonly say (Krillion-style
// precomputation, inverted for consensus), generated in four category
// batches (food/home, animals/nature/weather/body, school/work/tech/travel,
// holidays/clothing/sports/everyday) and spot-checked by hand. Counts are
// estimated percentage shares out of 100, NOT surveyed responses. They are
// priors: Phase 2 replaces/blends them with real player guess data as it
// accumulates. See docs-estimated-boards-qa.md for generation + risks.
import type { BoardData } from "./boards";

export const estimatedBoards: BoardData[] = [
 [
  {
   "prompt": "Name a fruit you'd put in a smoothie",
   "responses": [
    {
     "label": "banana",
     "count": 45,
     "aliases": []
    },
    {
     "label": "strawberry",
     "count": 25,
     "aliases": []
    },
    {
     "label": "mango",
     "count": 12,
     "aliases": []
    },
    {
     "label": "blueberry",
     "count": 8,
     "aliases": []
    },
    {
     "label": "pineapple",
     "count": 6,
     "aliases": []
    },
    {
     "label": "apple",
     "count": 4,
     "aliases": []
    }
   ]
  },
  {
   "prompt": "Name something you keep in a kitchen junk drawer",
   "responses": [
    {
     "label": "batteries",
     "count": 34,
     "aliases": [
      "aa batteries"
     ]
    },
    {
     "label": "scissors",
     "count": 22,
     "aliases": []
    },
    {
     "label": "tape",
     "count": 16,
     "aliases": [
      "scotch tape",
      "masking tape"
     ]
    },
    {
     "label": "pens",
     "count": 12,
     "aliases": [
      "pencils",
      "pencil"
     ]
    },
    {
     "label": "rubber bands",
     "count": 10,
     "aliases": []
    },
    {
     "label": "screws",
     "count": 6,
     "aliases": [
      "nails",
      "nail"
     ]
    }
   ]
  },
  {
   "prompt": "Name a breakfast food you eat with syrup",
   "responses": [
    {
     "label": "pancakes",
     "count": 55,
     "aliases": [
      "flapjacks"
     ]
    },
    {
     "label": "waffles",
     "count": 25,
     "aliases": []
    },
    {
     "label": "french toast",
     "count": 12,
     "aliases": []
    },
    {
     "label": "sausage",
     "count": 5,
     "aliases": [
      "breakfast sausage"
     ]
    },
    {
     "label": "bacon",
     "count": 3,
     "aliases": []
    }
   ]
  },
  {
   "prompt": "Name an appliance you use every morning",
   "responses": [
    {
     "label": "coffee maker",
     "count": 42,
     "aliases": [
      "coffee machine",
      "coffeemaker",
      "espresso machine"
     ]
    },
    {
     "label": "toaster",
     "count": 20,
     "aliases": [
      "toaster oven"
     ]
    },
    {
     "label": "microwave",
     "count": 18,
     "aliases": [
      "microwave oven"
     ]
    },
    {
     "label": "refrigerator",
     "count": 10,
     "aliases": [
      "fridge"
     ]
    },
    {
     "label": "stove",
     "count": 10,
     "aliases": [
      "oven",
      "range"
     ]
    }
   ]
  },
  {
   "prompt": "Name a topping for a hot dog",
   "responses": [
    {
     "label": "mustard",
     "count": 32,
     "aliases": [
      "yellow mustard"
     ]
    },
    {
     "label": "ketchup",
     "count": 28,
     "aliases": [
      "catsup"
     ]
    },
    {
     "label": "relish",
     "count": 18,
     "aliases": [
      "pickle relish"
     ]
    },
    {
     "label": "onions",
     "count": 12,
     "aliases": [
      "diced onions"
     ]
    },
    {
     "label": "chili",
     "count": 10,
     "aliases": [
      "chili sauce"
     ]
    }
   ]
  },
  {
   "prompt": "Name something that hangs on a bathroom wall",
   "responses": [
    {
     "label": "mirror",
     "count": 48,
     "aliases": []
    },
    {
     "label": "towel",
     "count": 28,
     "aliases": [
      "hand towel"
     ]
    },
    {
     "label": "picture",
     "count": 12,
     "aliases": [
      "art",
      "painting",
      "photo"
     ]
    },
    {
     "label": "clock",
     "count": 7,
     "aliases": [
      "wall clock"
     ]
    },
    {
     "label": "shelf",
     "count": 5,
     "aliases": [
      "shelves"
     ]
    }
   ]
  },
  {
   "prompt": "Name a drink served in a mug",
   "responses": [
    {
     "label": "coffee",
     "count": 58,
     "aliases": [
      "cup of coffee"
     ]
    },
    {
     "label": "tea",
     "count": 18,
     "aliases": [
      "hot tea"
     ]
    },
    {
     "label": "hot chocolate",
     "count": 14,
     "aliases": [
      "cocoa",
      "hot cocoa"
     ]
    },
    {
     "label": "apple cider",
     "count": 6,
     "aliases": [
      "cider"
     ]
    },
    {
     "label": "latte",
     "count": 4,
     "aliases": [
      "cafe latte"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name an animal you'd see at a zoo",
   "responses": [
    {
     "label": "elephant",
     "count": 38,
     "aliases": [
      "elephants",
      "pachyderm"
     ]
    },
    {
     "label": "lion",
     "count": 24,
     "aliases": [
      "lions",
      "king of the jungle"
     ]
    },
    {
     "label": "giraffe",
     "count": 16,
     "aliases": [
      "giraffes"
     ]
    },
    {
     "label": "monkey",
     "count": 10,
     "aliases": [
      "monkeys",
      "ape",
      "chimp",
      "chimpanzee"
     ]
    },
    {
     "label": "tiger",
     "count": 7,
     "aliases": [
      "tigers"
     ]
    },
    {
     "label": "zebra",
     "count": 5,
     "aliases": [
      "zebras"
     ]
    }
   ]
  },
  {
   "prompt": "Name something you hear during a thunderstorm",
   "responses": [
    {
     "label": "thunder",
     "count": 58,
     "aliases": [
      "thunderclap",
      "thunder clap",
      "rumble of thunder"
     ]
    },
    {
     "label": "rain",
     "count": 18,
     "aliases": [
      "rainfall",
      "rain on the roof",
      "pouring rain"
     ]
    },
    {
     "label": "wind",
     "count": 10,
     "aliases": [
      "howling wind",
      "gusts",
      "wind blowing"
     ]
    },
    {
     "label": "hail",
     "count": 7,
     "aliases": [
      "hailstones",
      "ice pellets"
     ]
    },
    {
     "label": "a dog barking",
     "count": 4,
     "aliases": [
      "dog barking",
      "dogs barking",
      "barking dog"
     ]
    },
    {
     "label": "sirens",
     "count": 3,
     "aliases": [
      "siren",
      "emergency sirens"
     ]
    }
   ]
  },
  {
   "prompt": "Name a body part that gets sore after a long workout",
   "responses": [
    {
     "label": "legs",
     "count": 42,
     "aliases": [
      "leg",
      "thighs",
      "quads",
      "calves"
     ]
    },
    {
     "label": "arms",
     "count": 22,
     "aliases": [
      "arm",
      "biceps",
      "triceps"
     ]
    },
    {
     "label": "back",
     "count": 14,
     "aliases": [
      "lower back",
      "upper back"
     ]
    },
    {
     "label": "shoulders",
     "count": 10,
     "aliases": [
      "shoulder"
     ]
    },
    {
     "label": "stomach",
     "count": 7,
     "aliases": [
      "abs",
      "abdominals",
      "core",
      "belly"
     ]
    },
    {
     "label": "neck",
     "count": 5,
     "aliases": [
      "neck muscles"
     ]
    }
   ]
  },
  {
   "prompt": "Name something you bring on a camping trip",
   "responses": [
    {
     "label": "tent",
     "count": 48,
     "aliases": [
      "a tent",
      "camping tent"
     ]
    },
    {
     "label": "sleeping bag",
     "count": 20,
     "aliases": [
      "sleeping bags",
      "bedroll"
     ]
    },
    {
     "label": "flashlight",
     "count": 13,
     "aliases": [
      "torch",
      "lantern",
      "headlamp"
     ]
    },
    {
     "label": "cooler",
     "count": 9,
     "aliases": [
      "ice chest",
      "food cooler"
     ]
    },
    {
     "label": "bug spray",
     "count": 6,
     "aliases": [
      "insect repellent",
      "mosquito spray"
     ]
    },
    {
     "label": "camp chair",
     "count": 4,
     "aliases": [
      "chair",
      "folding chair",
      "lawn chair"
     ]
    }
   ]
  },
  {
   "prompt": "Name a tree that loses its leaves in fall",
   "responses": [
    {
     "label": "oak",
     "count": 35,
     "aliases": [
      "oak tree",
      "oaks"
     ]
    },
    {
     "label": "maple",
     "count": 25,
     "aliases": [
      "maple tree",
      "maples"
     ]
    },
    {
     "label": "elm",
     "count": 16,
     "aliases": [
      "elm tree",
      "elms"
     ]
    },
    {
     "label": "birch",
     "count": 11,
     "aliases": [
      "birch tree",
      "birches"
     ]
    },
    {
     "label": "poplar",
     "count": 7,
     "aliases": [
      "poplar tree",
      "poplars"
     ]
    },
    {
     "label": "aspen",
     "count": 6,
     "aliases": [
      "aspen tree",
      "aspens"
     ]
    }
   ]
  },
  {
   "prompt": "Name something you do to cool off on a hot day",
   "responses": [
    {
     "label": "go swimming",
     "count": 40,
     "aliases": [
      "swim",
      "swimming",
      "take a swim",
      "jump in the pool"
     ]
    },
    {
     "label": "drink cold water",
     "count": 22,
     "aliases": [
      "drink water",
      "have a cold drink",
      "drink lemonade",
      "hydrate"
     ]
    },
    {
     "label": "eat ice cream",
     "count": 15,
     "aliases": [
      "ice cream",
      "have a popsicle",
      "eat a popsicle"
     ]
    },
    {
     "label": "sit in the shade",
     "count": 11,
     "aliases": [
      "find shade",
      "stay in the shade",
      "shade"
     ]
    },
    {
     "label": "use a fan",
     "count": 7,
     "aliases": [
      "fan",
      "turn on the fan",
      "air conditioning",
      "ac"
     ]
    },
    {
     "label": "take a cold shower",
     "count": 5,
     "aliases": [
      "cold shower",
      "shower"
     ]
    }
   ]
  },
  {
   "prompt": "Name a bug people are afraid of",
   "responses": [
    {
     "label": "spider",
     "count": 52,
     "aliases": [
      "spiders",
      "tarantula"
     ]
    },
    {
     "label": "cockroach",
     "count": 16,
     "aliases": [
      "cockroaches",
      "roach",
      "roaches"
     ]
    },
    {
     "label": "bee",
     "count": 13,
     "aliases": [
      "bees",
      "wasp",
      "wasps",
      "hornet"
     ]
    },
    {
     "label": "centipede",
     "count": 8,
     "aliases": [
      "centipedes"
     ]
    },
    {
     "label": "mosquito",
     "count": 6,
     "aliases": [
      "mosquitoes",
      "mosquitos"
     ]
    },
    {
     "label": "ant",
     "count": 5,
     "aliases": [
      "ants",
      "fire ant",
      "fire ants"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name a school subject many students find difficult",
   "responses": [
    {
     "label": "math",
     "count": 55,
     "aliases": [
      "maths",
      "mathematics",
      "algebra",
      "geometry",
      "calculus"
     ]
    },
    {
     "label": "science",
     "count": 18,
     "aliases": [
      "general science",
      "chemistry",
      "physics"
     ]
    },
    {
     "label": "english",
     "count": 12,
     "aliases": [
      "english class",
      "language arts",
      "writing"
     ]
    },
    {
     "label": "history",
     "count": 8,
     "aliases": [
      "social studies",
      "world history"
     ]
    },
    {
     "label": "foreign language",
     "count": 7,
     "aliases": [
      "spanish",
      "french",
      "language class"
     ]
    }
   ]
  },
  {
   "prompt": "Name something you should bring to a job interview",
   "responses": [
    {
     "label": "resume",
     "count": 58,
     "aliases": [
      "cv",
      "copy of resume",
      "printed resume"
     ]
    },
    {
     "label": "pen",
     "count": 12,
     "aliases": [
      "ballpoint pen",
      "something to write with"
     ]
    },
    {
     "label": "notebook",
     "count": 10,
     "aliases": [
      "notepad",
      "legal pad",
      "paper to take notes"
     ]
    },
    {
     "label": "questions to ask",
     "count": 8,
     "aliases": [
      "list of questions",
      "prepared questions",
      "questions for them"
     ]
    },
    {
     "label": "portfolio",
     "count": 7,
     "aliases": [
      "work samples",
      "samples of work"
     ]
    },
    {
     "label": "id",
     "count": 5,
     "aliases": [
      "identification",
      "driver's license",
      "drivers license"
     ]
    }
   ]
  },
  {
   "prompt": "Name a device people charge overnight",
   "responses": [
    {
     "label": "phone",
     "count": 62,
     "aliases": [
      "cell phone",
      "cellphone",
      "smartphone",
      "iphone",
      "android"
     ]
    },
    {
     "label": "tablet",
     "count": 14,
     "aliases": [
      "ipad"
     ]
    },
    {
     "label": "laptop",
     "count": 10,
     "aliases": [
      "computer",
      "notebook computer"
     ]
    },
    {
     "label": "smartwatch",
     "count": 8,
     "aliases": [
      "watch",
      "apple watch",
      "fitness tracker"
     ]
    },
    {
     "label": "earbuds",
     "count": 6,
     "aliases": [
      "airpods",
      "headphones",
      "wireless earbuds"
     ]
    }
   ]
  },
  {
   "prompt": "Name a reason a flight might be delayed",
   "responses": [
    {
     "label": "weather",
     "count": 52,
     "aliases": [
      "bad weather",
      "storm",
      "snow",
      "rain",
      "fog"
     ]
    },
    {
     "label": "mechanical issue",
     "count": 20,
     "aliases": [
      "maintenance",
      "plane trouble",
      "technical problem",
      "aircraft issue"
     ]
    },
    {
     "label": "late crew",
     "count": 12,
     "aliases": [
      "crew late",
      "pilot late",
      "staffing"
     ]
    },
    {
     "label": "air traffic",
     "count": 9,
     "aliases": [
      "traffic on runway",
      "congestion",
      "air traffic control"
     ]
    },
    {
     "label": "security",
     "count": 7,
     "aliases": [
      "security issue",
      "security check",
      "screening"
     ]
    }
   ]
  },
  {
   "prompt": "Name something students carry in a backpack",
   "responses": [
    {
     "label": "notebook",
     "count": 32,
     "aliases": [
      "notepad",
      "spiral notebook",
      "binder"
     ]
    },
    {
     "label": "textbooks",
     "count": 26,
     "aliases": [
      "books",
      "school books",
      "textbook"
     ]
    },
    {
     "label": "pencils",
     "count": 18,
     "aliases": [
      "pencil",
      "pens",
      "writing utensils"
     ]
    },
    {
     "label": "laptop",
     "count": 14,
     "aliases": [
      "computer",
      "chromebook",
      "tablet"
     ]
    },
    {
     "label": "water bottle",
     "count": 10,
     "aliases": [
      "water",
      "bottle",
      "drink bottle"
     ]
    }
   ]
  },
  {
   "prompt": "Name a drink many office workers have in the morning",
   "responses": [
    {
     "label": "coffee",
     "count": 64,
     "aliases": [
      "cup of coffee",
      "latte",
      "espresso",
      "iced coffee"
     ]
    },
    {
     "label": "tea",
     "count": 16,
     "aliases": [
      "hot tea",
      "iced tea",
      "green tea"
     ]
    },
    {
     "label": "water",
     "count": 10,
     "aliases": [
      "bottled water",
      "glass of water"
     ]
    },
    {
     "label": "energy drink",
     "count": 6,
     "aliases": [
      "red bull",
      "monster",
      "caffeine drink"
     ]
    },
    {
     "label": "juice",
     "count": 4,
     "aliases": [
      "orange juice",
      "apple juice"
     ]
    }
   ]
  },
  {
   "prompt": "Name something people do when their home wifi stops working",
   "responses": [
    {
     "label": "restart the router",
     "count": 54,
     "aliases": [
      "reset the router",
      "unplug the router",
      "reboot the router",
      "restart router"
     ]
    },
    {
     "label": "check the cables",
     "count": 16,
     "aliases": [
      "check connections",
      "check the cords",
      "plug it back in"
     ]
    },
    {
     "label": "call the internet provider",
     "count": 14,
     "aliases": [
      "call support",
      "call customer service",
      "contact isp"
     ]
    },
    {
     "label": "use mobile data",
     "count": 9,
     "aliases": [
      "use phone data",
      "switch to data",
      "hotspot"
     ]
    },
    {
     "label": "wait it out",
     "count": 7,
     "aliases": [
      "wait",
      "do nothing",
      "hope it comes back"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name something people put on a birthday cake",
   "responses": [
    {
     "aliases": [
      "candle",
      "birthday candles",
      "wax candles"
     ],
     "count": 52,
     "label": "candles"
    },
    {
     "aliases": [
      "icing",
      "frosting icing"
     ],
     "count": 18,
     "label": "frosting"
    },
    {
     "aliases": [
      "jimmies",
      "colorful sprinkles"
     ],
     "count": 12,
     "label": "sprinkles"
    },
    {
     "aliases": [
      "message",
      "name",
      "writing",
      "happy birthday message"
     ],
     "count": 8,
     "label": "a written message"
    },
    {
     "aliases": [
      "cherry",
      "maraschino cherries"
     ],
     "count": 6,
     "label": "cherries"
    },
    {
     "aliases": [
      "flower",
      "frosting flowers"
     ],
     "count": 4,
     "label": "flowers"
    }
   ]
  },
  {
   "prompt": "Name something you wear to stay warm in winter",
   "responses": [
    {
     "aliases": [
      "jacket",
      "winter coat",
      "parka",
      "heavy coat"
     ],
     "count": 45,
     "label": "coat"
    },
    {
     "aliases": [
      "winter hat",
      "beanie",
      "knit hat",
      "cap"
     ],
     "count": 18,
     "label": "hat"
    },
    {
     "aliases": [
      "glove",
      "mittens",
      "mitten"
     ],
     "count": 14,
     "label": "gloves"
    },
    {
     "aliases": [
      "neck scarf",
      "winter scarf"
     ],
     "count": 11,
     "label": "scarf"
    },
    {
     "aliases": [
      "sweatshirt",
      "hoodie",
      "pullover"
     ],
     "count": 7,
     "label": "sweater"
    },
    {
     "aliases": [
      "boot",
      "winter boots",
      "snow boots"
     ],
     "count": 5,
     "label": "boots"
    }
   ]
  },
  {
   "prompt": "Name a sport played on ice",
   "responses": [
    {
     "aliases": [
      "ice hockey"
     ],
     "count": 48,
     "label": "hockey"
    },
    {
     "aliases": [
      "ice skating",
      "skating"
     ],
     "count": 28,
     "label": "figure skating"
    },
    {
     "aliases": [
      "speed skate"
     ],
     "count": 10,
     "label": "speed skating"
    },
    {
     "aliases": [
      "curling match"
     ],
     "count": 8,
     "label": "curling"
    },
    {
     "aliases": [
      "ice dance"
     ],
     "count": 6,
     "label": "ice dancing"
    }
   ]
  },
  {
   "prompt": "Name something often written on a grocery list",
   "responses": [
    {
     "aliases": [
      "gallon of milk",
      "whole milk"
     ],
     "count": 38,
     "label": "milk"
    },
    {
     "aliases": [
      "egg",
      "dozen eggs"
     ],
     "count": 24,
     "label": "eggs"
    },
    {
     "aliases": [
      "loaf of bread",
      "sandwich bread"
     ],
     "count": 16,
     "label": "bread"
    },
    {
     "aliases": [
      "sliced cheese",
      "cheddar"
     ],
     "count": 9,
     "label": "cheese"
    },
    {
     "aliases": [
      "apples",
      "bananas",
      "fresh fruit"
     ],
     "count": 7,
     "label": "fruit"
    },
    {
     "aliases": [
      "chicken breast",
      "meat"
     ],
     "count": 6,
     "label": "chicken"
    }
   ]
  },
  {
   "prompt": "Name an instrument in a rock band",
   "responses": [
    {
     "aliases": [
      "electric guitar",
      "lead guitar"
     ],
     "count": 52,
     "label": "guitar"
    },
    {
     "aliases": [
      "drum",
      "drum kit",
      "drum set"
     ],
     "count": 24,
     "label": "drums"
    },
    {
     "aliases": [
      "bass"
     ],
     "count": 12,
     "label": "bass guitar"
    },
    {
     "aliases": [
      "keyboards",
      "synthesizer",
      "synth"
     ],
     "count": 7,
     "label": "keyboard"
    },
    {
     "aliases": [
      "mic",
      "vocals",
      "singing"
     ],
     "count": 5,
     "label": "microphone"
    }
   ]
  },
  {
   "prompt": "Name a side dish served at Thanksgiving dinner",
   "responses": [
    {
     "aliases": [
      "mashed potato",
      "potatoes"
     ],
     "count": 34,
     "label": "mashed potatoes"
    },
    {
     "aliases": [
      "dressing",
      "bread stuffing"
     ],
     "count": 26,
     "label": "stuffing"
    },
    {
     "aliases": [
      "green beans",
      "casserole"
     ],
     "count": 14,
     "label": "green bean casserole"
    },
    {
     "aliases": [
      "cranberries",
      "cranberry"
     ],
     "count": 11,
     "label": "cranberry sauce"
    },
    {
     "aliases": [
      "mac and cheese",
      "macaroni cheese"
     ],
     "count": 8,
     "label": "macaroni and cheese"
    },
    {
     "aliases": [
      "sweet potato",
      "yams",
      "candied yams"
     ],
     "count": 7,
     "label": "sweet potatoes"
    }
   ]
  },
  {
   "prompt": "Name an item of clothing that usually has pockets",
   "responses": [
    {
     "aliases": [
      "jean",
      "denim jeans",
      "blue jeans"
     ],
     "count": 38,
     "label": "jeans"
    },
    {
     "aliases": [
      "coat",
      "winter jacket"
     ],
     "count": 22,
     "label": "jacket"
    },
    {
     "aliases": [
      "trousers",
      "slacks",
      "khakis"
     ],
     "count": 18,
     "label": "pants"
    },
    {
     "aliases": [
      "hooded sweatshirt",
      "sweatshirt"
     ],
     "count": 12,
     "label": "hoodie"
    },
    {
     "aliases": [
      "short pants",
      "cargo shorts"
     ],
     "count": 10,
     "label": "shorts"
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name a vegetable you put on a burger",
   "responses": [
    {
     "label": "lettuce",
     "count": 38,
     "aliases": []
    },
    {
     "label": "tomato",
     "count": 32,
     "aliases": []
    },
    {
     "label": "onion",
     "count": 18,
     "aliases": []
    },
    {
     "label": "pickle",
     "count": 8,
     "aliases": []
    },
    {
     "label": "jalapeno",
     "count": 4,
     "aliases": [
      "jalapeño"
     ]
    }
   ]
  },
  {
   "prompt": "Name something you find under a couch cushion",
   "responses": [
    {
     "label": "coins",
     "count": 38,
     "aliases": [
      "change",
      "quarters",
      "quarter"
     ]
    },
    {
     "label": "remote",
     "count": 22,
     "aliases": [
      "remote control",
      "tv remote"
     ]
    },
    {
     "label": "crumbs",
     "count": 18,
     "aliases": [
      "food crumbs"
     ]
    },
    {
     "label": "phone",
     "count": 12,
     "aliases": [
      "cell phone",
      "smartphone"
     ]
    },
    {
     "label": "sock",
     "count": 10,
     "aliases": []
    }
   ]
  },
  {
   "prompt": "Name a flavor of ice cream",
   "responses": [
    {
     "label": "vanilla",
     "count": 38,
     "aliases": []
    },
    {
     "label": "chocolate",
     "count": 30,
     "aliases": []
    },
    {
     "label": "strawberry",
     "count": 12,
     "aliases": []
    },
    {
     "label": "mint chocolate chip",
     "count": 10,
     "aliases": [
      "mint chip"
     ]
    },
    {
     "label": "cookies and cream",
     "count": 10,
     "aliases": [
      "cookies n cream"
     ]
    }
   ]
  },
  {
   "prompt": "Name something you use to clean a kitchen counter",
   "responses": [
    {
     "label": "sponge",
     "count": 42,
     "aliases": []
    },
    {
     "label": "paper towel",
     "count": 28,
     "aliases": []
    },
    {
     "label": "dishcloth",
     "count": 14,
     "aliases": [
      "dish cloth",
      "washcloth",
      "rag"
     ]
    },
    {
     "label": "spray cleaner",
     "count": 10,
     "aliases": [
      "cleaning spray",
      "disinfectant spray"
     ]
    },
    {
     "label": "scrub brush",
     "count": 6,
     "aliases": [
      "brush"
     ]
    }
   ]
  },
  {
   "prompt": "Name a food you eat at a fair",
   "responses": [
    {
     "label": "funnel cake",
     "count": 32,
     "aliases": []
    },
    {
     "label": "corn dog",
     "count": 28,
     "aliases": [
      "corndog"
     ]
    },
    {
     "label": "cotton candy",
     "count": 18,
     "aliases": []
    },
    {
     "label": "popcorn",
     "count": 12,
     "aliases": []
    },
    {
     "label": "turkey leg",
     "count": 10,
     "aliases": []
    }
   ]
  },
  {
   "prompt": "Name something in a laundry room",
   "responses": [
    {
     "label": "washing machine",
     "count": 45,
     "aliases": [
      "washer"
     ]
    },
    {
     "label": "dryer",
     "count": 30,
     "aliases": [
      "clothes dryer"
     ]
    },
    {
     "label": "detergent",
     "count": 15,
     "aliases": [
      "laundry detergent",
      "soap"
     ]
    },
    {
     "label": "laundry basket",
     "count": 7,
     "aliases": [
      "hamper",
      "basket"
     ]
    },
    {
     "label": "iron",
     "count": 3,
     "aliases": [
      "ironing board"
     ]
    }
   ]
  },
  {
   "prompt": "Name a sandwich filling",
   "responses": [
    {
     "label": "peanut butter",
     "count": 30,
     "aliases": [
      "pb"
     ]
    },
    {
     "label": "ham",
     "count": 24,
     "aliases": []
    },
    {
     "label": "turkey",
     "count": 20,
     "aliases": []
    },
    {
     "label": "cheese",
     "count": 14,
     "aliases": []
    },
    {
     "label": "tuna",
     "count": 12,
     "aliases": [
      "tuna salad"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name a bird you might see in your backyard",
   "responses": [
    {
     "label": "robin",
     "count": 34,
     "aliases": [
      "robins",
      "american robin"
     ]
    },
    {
     "label": "cardinal",
     "count": 26,
     "aliases": [
      "cardinals",
      "red bird",
      "red cardinal"
     ]
    },
    {
     "label": "sparrow",
     "count": 17,
     "aliases": [
      "sparrows"
     ]
    },
    {
     "label": "blue jay",
     "count": 11,
     "aliases": [
      "blue jays",
      "jay"
     ]
    },
    {
     "label": "crow",
     "count": 7,
     "aliases": [
      "crows",
      "raven"
     ]
    },
    {
     "label": "hummingbird",
     "count": 5,
     "aliases": [
      "hummingbirds"
     ]
    }
   ]
  },
  {
   "prompt": "Name something people do when it snows",
   "responses": [
    {
     "label": "build a snowman",
     "count": 38,
     "aliases": [
      "make a snowman",
      "snowman",
      "build snowmen"
     ]
    },
    {
     "label": "shovel the driveway",
     "count": 22,
     "aliases": [
      "shovel snow",
      "shovel",
      "clear the driveway"
     ]
    },
    {
     "label": "go sledding",
     "count": 16,
     "aliases": [
      "sledding",
      "sled",
      "go tobogganing"
     ]
    },
    {
     "label": "stay inside",
     "count": 12,
     "aliases": [
      "stay home",
      "stay indoors",
      "curl up inside"
     ]
    },
    {
     "label": "have a snowball fight",
     "count": 7,
     "aliases": [
      "snowball fight",
      "throw snowballs"
     ]
    },
    {
     "label": "drink hot chocolate",
     "count": 5,
     "aliases": [
      "hot chocolate",
      "hot cocoa",
      "cocoa"
     ]
    }
   ]
  },
  {
   "prompt": "Name a healthy food people eat for breakfast",
   "responses": [
    {
     "label": "oatmeal",
     "count": 36,
     "aliases": [
      "oats",
      "porridge",
      "steel cut oats"
     ]
    },
    {
     "label": "eggs",
     "count": 24,
     "aliases": [
      "egg",
      "scrambled eggs",
      "boiled eggs"
     ]
    },
    {
     "label": "yogurt",
     "count": 16,
     "aliases": [
      "greek yogurt",
      "yoghurt"
     ]
    },
    {
     "label": "fruit",
     "count": 11,
     "aliases": [
      "berries",
      "banana",
      "fresh fruit"
     ]
    },
    {
     "label": "smoothie",
     "count": 8,
     "aliases": [
      "smoothies",
      "fruit smoothie",
      "green smoothie"
     ]
    },
    {
     "label": "avocado toast",
     "count": 5,
     "aliases": [
      "avocado",
      "toast with avocado"
     ]
    }
   ]
  },
  {
   "prompt": "Name something you wear on a rainy day",
   "responses": [
    {
     "label": "raincoat",
     "count": 44,
     "aliases": [
      "rain coat",
      "rain jacket",
      "waterproof coat"
     ]
    },
    {
     "label": "umbrella",
     "count": 24,
     "aliases": [
      "an umbrella",
      "umbrellas"
     ]
    },
    {
     "label": "rain boots",
     "count": 15,
     "aliases": [
      "galoshes",
      "rubber boots",
      "wellingtons",
      "boots"
     ]
    },
    {
     "label": "waterproof jacket",
     "count": 8,
     "aliases": [
      "jacket",
      "windbreaker",
      "shell jacket"
     ]
    },
    {
     "label": "hat",
     "count": 5,
     "aliases": [
      "rain hat",
      "cap"
     ]
    },
    {
     "label": "poncho",
     "count": 4,
     "aliases": [
      "rain poncho"
     ]
    }
   ]
  },
  {
   "prompt": "Name an animal that lives in the ocean",
   "responses": [
    {
     "label": "shark",
     "count": 40,
     "aliases": [
      "sharks",
      "great white shark"
     ]
    },
    {
     "label": "dolphin",
     "count": 26,
     "aliases": [
      "dolphins"
     ]
    },
    {
     "label": "whale",
     "count": 15,
     "aliases": [
      "whales",
      "blue whale",
      "orca",
      "killer whale"
     ]
    },
    {
     "label": "octopus",
     "count": 9,
     "aliases": [
      "octopuses",
      "octopi"
     ]
    },
    {
     "label": "sea turtle",
     "count": 6,
     "aliases": [
      "turtle",
      "sea turtles"
     ]
    },
    {
     "label": "crab",
     "count": 4,
     "aliases": [
      "crabs"
     ]
    }
   ]
  },
  {
   "prompt": "Name a place to go swimming outdoors",
   "responses": [
    {
     "label": "lake",
     "count": 42,
     "aliases": [
      "a lake",
      "the lake"
     ]
    },
    {
     "label": "beach",
     "count": 28,
     "aliases": [
      "ocean",
      "sea",
      "the beach",
      "seaside"
     ]
    },
    {
     "label": "outdoor pool",
     "count": 14,
     "aliases": [
      "pool",
      "swimming pool",
      "public pool"
     ]
    },
    {
     "label": "river",
     "count": 8,
     "aliases": [
      "a river",
      "the river"
     ]
    },
    {
     "label": "pond",
     "count": 5,
     "aliases": [
      "a pond",
      "swimming hole"
     ]
    },
    {
     "label": "water park",
     "count": 3,
     "aliases": [
      "waterpark",
      "splash park"
     ]
    }
   ]
  },
  {
   "prompt": "Name something you feel when you have a cold",
   "responses": [
    {
     "label": "stuffy nose",
     "count": 36,
     "aliases": [
      "blocked nose",
      "congestion",
      "congested",
      "runny nose"
     ]
    },
    {
     "label": "sore throat",
     "count": 24,
     "aliases": [
      "throat pain",
      "scratchy throat"
     ]
    },
    {
     "label": "tired",
     "count": 16,
     "aliases": [
      "fatigue",
      "exhausted",
      "sleepy",
      "worn out"
     ]
    },
    {
     "label": "headache",
     "count": 11,
     "aliases": [
      "head pain",
      "head ache"
     ]
    },
    {
     "label": "cough",
     "count": 8,
     "aliases": [
      "coughing",
      "a cough"
     ]
    },
    {
     "label": "achy all over",
     "count": 5,
     "aliases": [
      "body aches",
      "aches",
      "achy",
      "sore all over"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name a school subject that involves lab experiments",
   "responses": [
    {
     "label": "science",
     "count": 42,
     "aliases": [
      "general science",
      "science class"
     ]
    },
    {
     "label": "chemistry",
     "count": 28,
     "aliases": [
      "chem",
      "chem class"
     ]
    },
    {
     "label": "biology",
     "count": 16,
     "aliases": [
      "bio",
      "life science"
     ]
    },
    {
     "label": "physics",
     "count": 9,
     "aliases": [
      "physical science"
     ]
    },
    {
     "label": "engineering",
     "count": 5,
     "aliases": [
      "stem",
      "robotics class"
     ]
    }
   ]
  },
  {
   "prompt": "Name a reason someone might call in sick to work",
   "responses": [
    {
     "label": "flu",
     "count": 38,
     "aliases": [
      "the flu",
      "influenza",
      "being sick",
      "sick"
     ]
    },
    {
     "label": "fever",
     "count": 22,
     "aliases": [
      "high temperature",
      "running a fever"
     ]
    },
    {
     "label": "stomach bug",
     "count": 18,
     "aliases": [
      "food poisoning",
      "stomach flu",
      "upset stomach",
      "vomiting"
     ]
    },
    {
     "label": "migraine",
     "count": 12,
     "aliases": [
      "headache",
      "bad headache"
     ]
    },
    {
     "label": "cold",
     "count": 10,
     "aliases": [
      "common cold",
      "bad cold",
      "sinus infection"
     ]
    }
   ]
  },
  {
   "prompt": "Name a reason a phone battery might drain quickly",
   "responses": [
    {
     "label": "watching videos",
     "count": 32,
     "aliases": [
      "streaming",
      "video streaming",
      "watching youtube",
      "screen time"
     ]
    },
    {
     "label": "old battery",
     "count": 26,
     "aliases": [
      "battery is old",
      "worn out battery",
      "battery degradation"
     ]
    },
    {
     "label": "too many apps open",
     "count": 18,
     "aliases": [
      "apps running",
      "background apps",
      "too many apps"
     ]
    },
    {
     "label": "screen brightness",
     "count": 14,
     "aliases": [
      "brightness too high",
      "bright screen"
     ]
    },
    {
     "label": "poor signal",
     "count": 10,
     "aliases": [
      "bad signal",
      "searching for signal",
      "weak reception"
     ]
    }
   ]
  },
  {
   "prompt": "Name something people often forget to pack for a trip",
   "responses": [
    {
     "label": "toothbrush",
     "count": 34,
     "aliases": [
      "toothpaste",
      "dental stuff"
     ]
    },
    {
     "label": "phone charger",
     "count": 28,
     "aliases": [
      "charger",
      "charging cable",
      "cord"
     ]
    },
    {
     "label": "underwear",
     "count": 16,
     "aliases": [
      "underpants",
      "extra underwear",
      "socks"
     ]
    },
    {
     "label": "sunscreen",
     "count": 12,
     "aliases": [
      "sunblock",
      "sun screen"
     ]
    },
    {
     "label": "medication",
     "count": 10,
     "aliases": [
      "medicine",
      "pills",
      "prescription"
     ]
    }
   ]
  },
  {
   "prompt": "Name a place where students usually eat lunch at school",
   "responses": [
    {
     "label": "cafeteria",
     "count": 62,
     "aliases": [
      "school cafeteria",
      "lunchroom",
      "canteen"
     ]
    },
    {
     "label": "classroom",
     "count": 15,
     "aliases": [
      "in class",
      "teacher's classroom"
     ]
    },
    {
     "label": "outside",
     "count": 12,
     "aliases": [
      "courtyard",
      "outdoors",
      "picnic tables",
      "quad"
     ]
    },
    {
     "label": "hallway",
     "count": 6,
     "aliases": [
      "hall",
      "corridor"
     ]
    },
    {
     "label": "library",
     "count": 5,
     "aliases": [
      "school library"
     ]
    }
   ]
  },
  {
   "prompt": "Name a day of the work week many people look forward to",
   "responses": [
    {
     "label": "friday",
     "count": 64,
     "aliases": [
      "fri",
      "payday friday"
     ]
    },
    {
     "label": "thursday",
     "count": 20,
     "aliases": [
      "thu",
      "thurs"
     ]
    },
    {
     "label": "wednesday",
     "count": 8,
     "aliases": [
      "wed",
      "hump day"
     ]
    },
    {
     "label": "tuesday",
     "count": 5,
     "aliases": [
      "tue",
      "tues"
     ]
    },
    {
     "label": "monday",
     "count": 3,
     "aliases": [
      "mon"
     ]
    }
   ]
  },
  {
   "prompt": "Name something people store in the cloud",
   "responses": [
    {
     "label": "photos",
     "count": 56,
     "aliases": [
      "pictures",
      "photo backup",
      "images"
     ]
    },
    {
     "label": "documents",
     "count": 22,
     "aliases": [
      "files",
      "docs",
      "paperwork"
     ]
    },
    {
     "label": "videos",
     "count": 12,
     "aliases": [
      "video files",
      "movies",
      "clips"
     ]
    },
    {
     "label": "music",
     "count": 6,
     "aliases": [
      "songs",
      "playlists"
     ]
    },
    {
     "label": "backups",
     "count": 4,
     "aliases": [
      "phone backup",
      "computer backup",
      "data backup"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name something people wear to bed",
   "responses": [
    {
     "aliases": [
      "pajama",
      "pjs",
      "pyjamas",
      "sleepwear"
     ],
     "count": 52,
     "label": "pajamas"
    },
    {
     "aliases": [
      "tee shirt",
      "tee",
      "shirt"
     ],
     "count": 18,
     "label": "t-shirt"
    },
    {
     "aliases": [
      "boxers",
      "briefs",
      "undies"
     ],
     "count": 12,
     "label": "underwear"
    },
    {
     "aliases": [
      "sleep shorts",
      "gym shorts"
     ],
     "count": 10,
     "label": "shorts"
    },
    {
     "aliases": [
      "nightie",
      "gown",
      "nightshirt"
     ],
     "count": 8,
     "label": "nightgown"
    }
   ]
  },
  {
   "prompt": "Name an outdoor game people play at a picnic",
   "responses": [
    {
     "aliases": [
      "bean bag toss",
      "bags",
      "corn hole"
     ],
     "count": 34,
     "label": "cornhole"
    },
    {
     "aliases": [
      "horseshoe",
      "horseshoe toss"
     ],
     "count": 22,
     "label": "horseshoes"
    },
    {
     "aliases": [
      "volley ball"
     ],
     "count": 18,
     "label": "volleyball"
    },
    {
     "aliases": [
      "disc toss",
      "disc",
      "throw a disc"
     ],
     "count": 12,
     "label": "flying disc"
    },
    {
     "aliases": [
      "bocce",
      "bocci"
     ],
     "count": 8,
     "label": "bocce ball"
    },
    {
     "aliases": [
      "shuttlecock game"
     ],
     "count": 6,
     "label": "badminton"
    }
   ]
  },
  {
   "prompt": "Name something you might find in a desk drawer",
   "responses": [
    {
     "aliases": [
      "battery",
      "aa batteries"
     ],
     "count": 30,
     "label": "batteries"
    },
    {
     "aliases": [
      "duct tape",
      "masking tape",
      "clear tape"
     ],
     "count": 22,
     "label": "tape"
    },
    {
     "aliases": [
      "scissor",
      "pair of scissors"
     ],
     "count": 16,
     "label": "scissors"
    },
    {
     "aliases": [
      "pen",
      "pencils",
      "pencil"
     ],
     "count": 13,
     "label": "pens"
    },
    {
     "aliases": [
      "rubber band",
      "elastic bands"
     ],
     "count": 10,
     "label": "rubber bands"
    },
    {
     "aliases": [
      "screw",
      "nails",
      "nail"
     ],
     "count": 9,
     "label": "screws"
    }
   ]
  },
  {
   "prompt": "Name something people eat while watching a movie at a theater",
   "responses": [
    {
     "aliases": [
      "buttered popcorn",
      "bucket of popcorn"
     ],
     "count": 62,
     "label": "popcorn"
    },
    {
     "aliases": [
      "chocolate candy",
      "sweets",
      "gummy candy"
     ],
     "count": 16,
     "label": "candy"
    },
    {
     "aliases": [
      "nacho",
      "chips and cheese"
     ],
     "count": 9,
     "label": "nachos"
    },
    {
     "aliases": [
      "hotdog",
      "frankfurter"
     ],
     "count": 7,
     "label": "hot dog"
    },
    {
     "aliases": [
      "soft pretzel",
      "pretzels"
     ],
     "count": 6,
     "label": "pretzel"
    }
   ]
  },
  {
   "prompt": "Name a decoration people put out for Halloween",
   "responses": [
    {
     "aliases": [
      "jack-o-lantern",
      "jack o lantern",
      "carved pumpkin",
      "pumpkins"
     ],
     "count": 48,
     "label": "pumpkin"
    },
    {
     "aliases": [
      "spider webs",
      "cobwebs",
      "fake cobwebs"
     ],
     "count": 16,
     "label": "fake spider webs"
    },
    {
     "aliases": [
      "skeletons",
      "bones",
      "skull"
     ],
     "count": 13,
     "label": "skeleton"
    },
    {
     "aliases": [
      "ghosts",
      "ghost decoration"
     ],
     "count": 11,
     "label": "ghost"
    },
    {
     "aliases": [
      "witch decoration"
     ],
     "count": 7,
     "label": "witch"
    },
    {
     "aliases": [
      "tombstones",
      "gravestone",
      "fake grave"
     ],
     "count": 5,
     "label": "tombstone"
    }
   ]
  },
  {
   "prompt": "Name something people wear on their wrist",
   "responses": [
    {
     "aliases": [
      "wristwatch",
      "smartwatch",
      "wrist watch"
     ],
     "count": 58,
     "label": "watch"
    },
    {
     "aliases": [
      "bracelets",
      "bangle"
     ],
     "count": 22,
     "label": "bracelet"
    },
    {
     "aliases": [
      "hair elastic",
      "ponytail holder",
      "scrunchie"
     ],
     "count": 9,
     "label": "hair tie"
    },
    {
     "aliases": [
      "activity tracker",
      "step tracker"
     ],
     "count": 7,
     "label": "fitness tracker"
    },
    {
     "aliases": [
      "sweatband",
      "wrist band"
     ],
     "count": 4,
     "label": "wristband"
    }
   ]
  },
  {
   "prompt": "Name a game played with a deck of cards",
   "responses": [
    {
     "aliases": [
      "texas holdem",
      "holdem",
      "five card draw"
     ],
     "count": 38,
     "label": "poker"
    },
    {
     "aliases": [
      "patience"
     ],
     "count": 22,
     "label": "solitaire"
    },
    {
     "aliases": [
      "twenty-one",
      "21"
     ],
     "count": 18,
     "label": "blackjack"
    },
    {
     "aliases": [
      "gin rummy"
     ],
     "count": 12,
     "label": "rummy"
    },
    {
     "aliases": [
      "gofish"
     ],
     "count": 10,
     "label": "go fish"
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name a soup served in a bread bowl",
   "responses": [
    {
     "label": "clam chowder",
     "count": 48,
     "aliases": [
      "chowder"
     ]
    },
    {
     "label": "broccoli cheddar",
     "count": 22,
     "aliases": [
      "broccoli cheese",
      "broccoli cheddar soup"
     ]
    },
    {
     "label": "tomato",
     "count": 14,
     "aliases": [
      "tomato soup"
     ]
    },
    {
     "label": "chicken noodle",
     "count": 9,
     "aliases": [
      "chicken noodle soup"
     ]
    },
    {
     "label": "chili",
     "count": 7,
     "aliases": []
    }
   ]
  },
  {
   "prompt": "Name something you plug in in the bedroom",
   "responses": [
    {
     "label": "phone charger",
     "count": 52,
     "aliases": [
      "charger",
      "phone"
     ]
    },
    {
     "label": "lamp",
     "count": 20,
     "aliases": []
    },
    {
     "label": "alarm clock",
     "count": 14,
     "aliases": [
      "clock"
     ]
    },
    {
     "label": "fan",
     "count": 8,
     "aliases": []
    },
    {
     "label": "tv",
     "count": 6,
     "aliases": [
      "television"
     ]
    }
   ]
  },
  {
   "prompt": "Name a snack you take to the movies",
   "responses": [
    {
     "label": "popcorn",
     "count": 58,
     "aliases": []
    },
    {
     "label": "candy",
     "count": 18,
     "aliases": [
      "chocolate candy",
      "sweets"
     ]
    },
    {
     "label": "nachos",
     "count": 10,
     "aliases": []
    },
    {
     "label": "pretzel",
     "count": 8,
     "aliases": []
    },
    {
     "label": "peanuts",
     "count": 6,
     "aliases": []
    }
   ]
  },
  {
   "prompt": "Name something on a dining room table",
   "responses": [
    {
     "label": "plates",
     "count": 32,
     "aliases": [
      "dishes"
     ]
    },
    {
     "label": "vase",
     "count": 24,
     "aliases": [
      "flowers",
      "centerpiece"
     ]
    },
    {
     "label": "napkins",
     "count": 18,
     "aliases": []
    },
    {
     "label": "salt shaker",
     "count": 14,
     "aliases": [
      "salt",
      "salt and pepper"
     ]
    },
    {
     "label": "placemats",
     "count": 12,
     "aliases": []
    }
   ]
  },
  {
   "prompt": "Name a sauce you dip chicken wings in",
   "responses": [
    {
     "label": "ranch",
     "count": 48,
     "aliases": [
      "ranch dressing"
     ]
    },
    {
     "label": "buffalo sauce",
     "count": 20,
     "aliases": [
      "hot sauce",
      "buffalo"
     ]
    },
    {
     "label": "blue cheese",
     "count": 18,
     "aliases": [
      "blue cheese dressing",
      "bleu cheese"
     ]
    },
    {
     "label": "barbecue sauce",
     "count": 8,
     "aliases": [
      "bbq sauce",
      "barbeque sauce"
     ]
    },
    {
     "label": "honey mustard",
     "count": 6,
     "aliases": []
    }
   ]
  },
  {
   "prompt": "Name something you store in a garage besides a car",
   "responses": [
    {
     "label": "tools",
     "count": 38,
     "aliases": [
      "toolbox"
     ]
    },
    {
     "label": "boxes",
     "count": 24,
     "aliases": [
      "box",
      "storage boxes"
     ]
    },
    {
     "label": "bike",
     "count": 18,
     "aliases": [
      "bicycle"
     ]
    },
    {
     "label": "lawn mower",
     "count": 12,
     "aliases": [
      "mower"
     ]
    },
    {
     "label": "paint",
     "count": 8,
     "aliases": [
      "paint cans"
     ]
    }
   ]
  },
  {
   "prompt": "Name a pie flavor",
   "responses": [
    {
     "label": "apple",
     "count": 42,
     "aliases": [
      "apple pie"
     ]
    },
    {
     "label": "pumpkin",
     "count": 22,
     "aliases": [
      "pumpkin pie"
     ]
    },
    {
     "label": "cherry",
     "count": 16,
     "aliases": [
      "cherry pie"
     ]
    },
    {
     "label": "pecan",
     "count": 12,
     "aliases": [
      "pecan pie"
     ]
    },
    {
     "label": "blueberry",
     "count": 8,
     "aliases": [
      "blueberry pie"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name an animal that makes a good first pet",
   "responses": [
    {
     "label": "dog",
     "count": 46,
     "aliases": [
      "dogs",
      "puppy",
      "puppies"
     ]
    },
    {
     "label": "cat",
     "count": 24,
     "aliases": [
      "cats",
      "kitten",
      "kittens"
     ]
    },
    {
     "label": "goldfish",
     "count": 14,
     "aliases": [
      "fish",
      "pet fish"
     ]
    },
    {
     "label": "hamster",
     "count": 8,
     "aliases": [
      "hamsters"
     ]
    },
    {
     "label": "rabbit",
     "count": 5,
     "aliases": [
      "rabbits",
      "bunny",
      "bunnies"
     ]
    },
    {
     "label": "turtle",
     "count": 3,
     "aliases": [
      "turtles",
      "pet turtle"
     ]
    }
   ]
  },
  {
   "prompt": "Name a sign that spring has arrived",
   "responses": [
    {
     "label": "flowers blooming",
     "count": 44,
     "aliases": [
      "flowers bloom",
      "blooming flowers",
      "flowers",
      "blossoms"
     ]
    },
    {
     "label": "warmer weather",
     "count": 22,
     "aliases": [
      "warm weather",
      "it gets warmer",
      "temperatures rise"
     ]
    },
    {
     "label": "birds chirping",
     "count": 14,
     "aliases": [
      "birds singing",
      "birdsong",
      "birds return"
     ]
    },
    {
     "label": "trees budding",
     "count": 10,
     "aliases": [
      "leaves on trees",
      "new leaves",
      "buds on trees"
     ]
    },
    {
     "label": "rain showers",
     "count": 6,
     "aliases": [
      "rain",
      "spring rain",
      "showers"
     ]
    },
    {
     "label": "baby animals",
     "count": 4,
     "aliases": [
      "baby birds",
      "lambs",
      "newborn animals"
     ]
    }
   ]
  },
  {
   "prompt": "Name something you do before bed to take care of your body",
   "responses": [
    {
     "label": "brush your teeth",
     "count": 48,
     "aliases": [
      "brush teeth",
      "brushing teeth",
      "toothbrush"
     ]
    },
    {
     "label": "wash your face",
     "count": 20,
     "aliases": [
      "wash face",
      "cleanse your face",
      "skincare"
     ]
    },
    {
     "label": "read a book",
     "count": 13,
     "aliases": [
      "read",
      "reading"
     ]
    },
    {
     "label": "stretch",
     "count": 9,
     "aliases": [
      "stretching",
      "do stretches"
     ]
    },
    {
     "label": "drink water",
     "count": 6,
     "aliases": [
      "have water",
      "hydrate",
      "glass of water"
     ]
    },
    {
     "label": "put your phone away",
     "count": 4,
     "aliases": [
      "turn off your phone",
      "no screens",
      "stop scrolling"
     ]
    }
   ]
  },
  {
   "prompt": "Name something you pack for a picnic",
   "responses": [
    {
     "label": "sandwiches",
     "count": 38,
     "aliases": [
      "sandwich",
      "subs",
      "hoagies"
     ]
    },
    {
     "label": "blanket",
     "count": 22,
     "aliases": [
      "picnic blanket",
      "a blanket"
     ]
    },
    {
     "label": "drinks",
     "count": 16,
     "aliases": [
      "soda",
      "lemonade",
      "water bottles",
      "juice"
     ]
    },
    {
     "label": "chips",
     "count": 11,
     "aliases": [
      "potato chips",
      "crisps"
     ]
    },
    {
     "label": "fruit",
     "count": 8,
     "aliases": [
      "apples",
      "grapes",
      "watermelon",
      "berries"
     ]
    },
    {
     "label": "cooler",
     "count": 5,
     "aliases": [
      "picnic basket",
      "basket",
      "ice chest"
     ]
    }
   ]
  },
  {
   "prompt": "Name a plant that grows in a desert",
   "responses": [
    {
     "label": "cactus",
     "count": 62,
     "aliases": [
      "cacti",
      "cactuses",
      "saguaro"
     ]
    },
    {
     "label": "tumbleweed",
     "count": 14,
     "aliases": [
      "tumbleweeds"
     ]
    },
    {
     "label": "sagebrush",
     "count": 9,
     "aliases": [
      "sage",
      "desert sage"
     ]
    },
    {
     "label": "agave",
     "count": 7,
     "aliases": [
      "agave plant"
     ]
    },
    {
     "label": "joshua tree",
     "count": 5,
     "aliases": [
      "joshua trees"
     ]
    },
    {
     "label": "yucca",
     "count": 3,
     "aliases": [
      "yucca plant"
     ]
    }
   ]
  },
  {
   "prompt": "Name something that melts in the sun",
   "responses": [
    {
     "label": "ice cream",
     "count": 44,
     "aliases": [
      "icecream",
      "popsicle",
      "popsicles"
     ]
    },
    {
     "label": "ice",
     "count": 24,
     "aliases": [
      "ice cubes",
      "an ice cube"
     ]
    },
    {
     "label": "snow",
     "count": 14,
     "aliases": [
      "snowman",
      "snowball"
     ]
    },
    {
     "label": "chocolate",
     "count": 9,
     "aliases": [
      "chocolate bar",
      "candy bar"
     ]
    },
    {
     "label": "butter",
     "count": 5,
     "aliases": [
      "a stick of butter"
     ]
    },
    {
     "label": "candle",
     "count": 4,
     "aliases": [
      "candles",
      "wax",
      "candle wax"
     ]
    }
   ]
  },
  {
   "prompt": "Name a way to get exercise outdoors",
   "responses": [
    {
     "label": "running",
     "count": 38,
     "aliases": [
      "run",
      "jogging",
      "jog",
      "go for a run"
     ]
    },
    {
     "label": "walking",
     "count": 26,
     "aliases": [
      "walk",
      "go for a walk",
      "hiking walk"
     ]
    },
    {
     "label": "biking",
     "count": 15,
     "aliases": [
      "bike riding",
      "cycling",
      "ride a bike"
     ]
    },
    {
     "label": "hiking",
     "count": 10,
     "aliases": [
      "hike",
      "go hiking",
      "trail hiking"
     ]
    },
    {
     "label": "swimming",
     "count": 6,
     "aliases": [
      "swim",
      "lap swimming"
     ]
    },
    {
     "label": "playing soccer",
     "count": 5,
     "aliases": [
      "soccer",
      "playing sports",
      "sports"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name an excuse students give for late homework",
   "responses": [
    {
     "label": "forgot it",
     "count": 44,
     "aliases": [
      "i forgot",
      "left it at home",
      "forgot to do it"
     ]
    },
    {
     "label": "dog ate it",
     "count": 22,
     "aliases": [
      "my dog ate it",
      "dog ate my homework",
      "pet ate it"
     ]
    },
    {
     "label": "was sick",
     "count": 16,
     "aliases": [
      "i was sick",
      "felt ill",
      "was ill"
     ]
    },
    {
     "label": "computer crashed",
     "count": 10,
     "aliases": [
      "computer died",
      "lost the file",
      "printer broke",
      "internet went out"
     ]
    },
    {
     "label": "too much other homework",
     "count": 8,
     "aliases": [
      "too much homework",
      "busy with other classes",
      "ran out of time"
     ]
    }
   ]
  },
  {
   "prompt": "Name a reason someone might quit their job",
   "responses": [
    {
     "label": "low pay",
     "count": 42,
     "aliases": [
      "not enough money",
      "better pay elsewhere",
      "underpaid",
      "salary"
     ]
    },
    {
     "label": "bad boss",
     "count": 24,
     "aliases": [
      "terrible manager",
      "boss",
      "management",
      "toxic workplace"
     ]
    },
    {
     "label": "no growth opportunities",
     "count": 16,
     "aliases": [
      "no advancement",
      "dead end job",
      "no promotion",
      "career growth"
     ]
    },
    {
     "label": "long commute",
     "count": 10,
     "aliases": [
      "commute",
      "too far",
      "drive to work"
     ]
    },
    {
     "label": "burnout",
     "count": 8,
     "aliases": [
      "burned out",
      "stress",
      "overworked",
      "exhaustion"
     ]
    }
   ]
  },
  {
   "prompt": "Name something people do on their phone while waiting in line",
   "responses": [
    {
     "label": "scroll social media",
     "count": 38,
     "aliases": [
      "social media",
      "scrolling",
      "check instagram",
      "check facebook",
      "tiktok"
     ]
    },
    {
     "label": "text someone",
     "count": 27,
     "aliases": [
      "texting",
      "message someone",
      "send texts"
     ]
    },
    {
     "label": "check email",
     "count": 15,
     "aliases": [
      "email",
      "check emails",
      "read email"
     ]
    },
    {
     "label": "play a game",
     "count": 12,
     "aliases": [
      "gaming",
      "mobile game",
      "play games"
     ]
    },
    {
     "label": "read the news",
     "count": 8,
     "aliases": [
      "news",
      "check the news",
      "read articles"
     ]
    }
   ]
  },
  {
   "prompt": "Name a place drivers stop during a long road trip",
   "responses": [
    {
     "label": "gas station",
     "count": 48,
     "aliases": [
      "gas",
      "fuel stop",
      "petrol station",
      "truck stop"
     ]
    },
    {
     "label": "rest stop",
     "count": 24,
     "aliases": [
      "rest area",
      "bathroom break",
      "pit stop"
     ]
    },
    {
     "label": "fast food restaurant",
     "count": 16,
     "aliases": [
      "restaurant",
      "mcdonald's",
      "drive thru",
      "food stop"
     ]
    },
    {
     "label": "hotel",
     "count": 7,
     "aliases": [
      "motel",
      "overnight stop"
     ]
    },
    {
     "label": "scenic overlook",
     "count": 5,
     "aliases": [
      "overlook",
      "viewpoint",
      "tourist attraction"
     ]
    }
   ]
  },
  {
   "prompt": "Name a school supply teachers often ask students to bring",
   "responses": [
    {
     "label": "pencil",
     "count": 40,
     "aliases": [
      "pencils",
      "number two pencil",
      "writing utensil"
     ]
    },
    {
     "label": "notebook",
     "count": 26,
     "aliases": [
      "spiral notebook",
      "composition book",
      "binder"
     ]
    },
    {
     "label": "paper",
     "count": 16,
     "aliases": [
      "loose leaf paper",
      "notebook paper",
      "lined paper"
     ]
    },
    {
     "label": "calculator",
     "count": 10,
     "aliases": [
      "graphing calculator",
      "scientific calculator"
     ]
    },
    {
     "label": "folder",
     "count": 8,
     "aliases": [
      "folders",
      "pocket folder"
     ]
    }
   ]
  },
  {
   "prompt": "Name something coworkers often borrow from each other",
   "responses": [
    {
     "label": "pen",
     "count": 36,
     "aliases": [
      "pens",
      "pencil",
      "something to write with"
     ]
    },
    {
     "label": "phone charger",
     "count": 24,
     "aliases": [
      "charger",
      "charging cable"
     ]
    },
    {
     "label": "stapler",
     "count": 16,
     "aliases": [
      "staples"
     ]
    },
    {
     "label": "tape",
     "count": 13,
     "aliases": [
      "scotch tape",
      "roll of tape"
     ]
    },
    {
     "label": "scissors",
     "count": 11,
     "aliases": [
      "pair of scissors"
     ]
    }
   ]
  },
  {
   "prompt": "Name something drivers check before a long road trip",
   "responses": [
    {
     "label": "fuel level",
     "count": 38,
     "aliases": [
      "gas",
      "gas tank",
      "fuel",
      "fill up"
     ]
    },
    {
     "label": "tire pressure",
     "count": 28,
     "aliases": [
      "tires",
      "tyre pressure",
      "air in tires"
     ]
    },
    {
     "label": "oil",
     "count": 16,
     "aliases": [
      "oil level",
      "engine oil",
      "fluids"
     ]
    },
    {
     "label": "route",
     "count": 12,
     "aliases": [
      "directions",
      "map",
      "gps",
      "navigation"
     ]
    },
    {
     "label": "weather",
     "count": 6,
     "aliases": [
      "forecast",
      "weather forecast",
      "road conditions"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name a sport played with a racket",
   "responses": [
    {
     "aliases": [
      "tennis match"
     ],
     "count": 58,
     "label": "tennis"
    },
    {
     "aliases": [
      "shuttlecock"
     ],
     "count": 16,
     "label": "badminton"
    },
    {
     "aliases": [
      "racketball"
     ],
     "count": 11,
     "label": "racquetball"
    },
    {
     "aliases": [
      "squash game"
     ],
     "count": 9,
     "label": "squash"
    },
    {
     "aliases": [
      "ping pong",
      "ping-pong"
     ],
     "count": 6,
     "label": "table tennis"
    }
   ]
  },
  {
   "prompt": "Name a reason to go to a pharmacy",
   "responses": [
    {
     "aliases": [
      "prescription",
      "get medicine",
      "pick up medicine",
      "fill a prescription"
     ],
     "count": 58,
     "label": "pick up a prescription"
    },
    {
     "aliases": [
      "cold medicine",
      "pain reliever",
      "medicine"
     ],
     "count": 16,
     "label": "buy over-the-counter medicine"
    },
    {
     "aliases": [
      "vaccination",
      "flu shot",
      "shot"
     ],
     "count": 11,
     "label": "get a vaccine"
    },
    {
     "aliases": [
      "toiletries",
      "shampoo",
      "toothpaste"
     ],
     "count": 9,
     "label": "buy toiletries"
    },
    {
     "aliases": [
      "vitamins",
      "supplements"
     ],
     "count": 6,
     "label": "buy vitamins"
    }
   ]
  },
  {
   "prompt": "Name a string instrument",
   "responses": [
    {
     "label": "violin",
     "count": 44,
     "aliases": [
      "fiddle"
     ]
    },
    {
     "label": "guitar",
     "count": 28,
     "aliases": [
      "acoustic guitar",
      "electric guitar"
     ]
    },
    {
     "label": "cello",
     "count": 12,
     "aliases": [
      "violoncello"
     ]
    },
    {
     "label": "harp",
     "count": 9,
     "aliases": [
      "harps"
     ]
    },
    {
     "label": "banjo",
     "count": 7,
     "aliases": [
      "banjos"
     ]
    }
   ]
  },
  {
   "prompt": "Name a gift people give on Mother's Day",
   "responses": [
    {
     "aliases": [
      "flower",
      "bouquet",
      "bouquet of flowers",
      "roses"
     ],
     "count": 52,
     "label": "flowers"
    },
    {
     "aliases": [
      "greeting card",
      "mothers day card"
     ],
     "count": 18,
     "label": "card"
    },
    {
     "aliases": [
      "chocolate",
      "box of chocolates",
      "candy"
     ],
     "count": 12,
     "label": "chocolates"
    },
    {
     "aliases": [
      "necklace",
      "bracelet",
      "earrings"
     ],
     "count": 9,
     "label": "jewelry"
    },
    {
     "aliases": [
      "breakfast",
      "brunch"
     ],
     "count": 5,
     "label": "breakfast in bed"
    },
    {
     "aliases": [
      "gift certificate"
     ],
     "count": 4,
     "label": "gift card"
    }
   ]
  },
  {
   "prompt": "Name something people wear at the beach",
   "responses": [
    {
     "aliases": [
      "bathing suit",
      "swim suit",
      "bikini",
      "swim trunks"
     ],
     "count": 48,
     "label": "swimsuit"
    },
    {
     "aliases": [
      "shades",
      "sun glasses"
     ],
     "count": 18,
     "label": "sunglasses"
    },
    {
     "aliases": [
      "board shorts",
      "beach shorts"
     ],
     "count": 14,
     "label": "shorts"
    },
    {
     "aliases": [
      "sun hat",
      "baseball cap",
      "cap"
     ],
     "count": 11,
     "label": "hat"
    },
    {
     "aliases": [
      "flip-flops",
      "flip flops",
      "sandal"
     ],
     "count": 9,
     "label": "sandals"
    }
   ]
  },
  {
   "prompt": "Name an exercise people do at a gym",
   "responses": [
    {
     "aliases": [
      "weight lifting",
      "lift weights",
      "weights",
      "strength training"
     ],
     "count": 38,
     "label": "lifting weights"
    },
    {
     "aliases": [
      "treadmill",
      "running",
      "jogging"
     ],
     "count": 24,
     "label": "running on a treadmill"
    },
    {
     "aliases": [
      "stationary bike",
      "cycling",
      "exercise bike"
     ],
     "count": 14,
     "label": "riding a stationary bike"
    },
    {
     "aliases": [
      "rowing machine",
      "rower"
     ],
     "count": 9,
     "label": "rowing"
    },
    {
     "aliases": [
      "stretch",
      "yoga"
     ],
     "count": 8,
     "label": "stretching"
    },
    {
     "aliases": [
      "elliptical",
      "elliptical machine"
     ],
     "count": 7,
     "label": "using an elliptical"
    }
   ]
  },
  {
   "prompt": "Name something people do while waiting in a long line",
   "responses": [
    {
     "aliases": [
      "check phone",
      "use phone",
      "scroll phone",
      "text",
      "play on phone"
     ],
     "count": 54,
     "label": "look at their phone"
    },
    {
     "aliases": [
      "chat",
      "talk",
      "conversation"
     ],
     "count": 16,
     "label": "talk to others"
    },
    {
     "aliases": [
      "people watch",
      "watch people",
      "look around"
     ],
     "count": 12,
     "label": "people-watch"
    },
    {
     "aliases": [
      "read a book",
      "reading"
     ],
     "count": 8,
     "label": "read"
    },
    {
     "aliases": [
      "music",
      "listen to headphones"
     ],
     "count": 6,
     "label": "listen to music"
    },
    {
     "aliases": [
      "zone out",
      "stare into space"
     ],
     "count": 4,
     "label": "daydream"
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name a food you grill outdoors",
   "responses": [
    {
     "label": "burgers",
     "count": 38,
     "aliases": [
      "hamburgers",
      "hamburger"
     ]
    },
    {
     "label": "hot dogs",
     "count": 24,
     "aliases": []
    },
    {
     "label": "steak",
     "count": 18,
     "aliases": []
    },
    {
     "label": "chicken",
     "count": 12,
     "aliases": [
      "chicken breast"
     ]
    },
    {
     "label": "ribs",
     "count": 8,
     "aliases": [
      "barbecue ribs"
     ]
    }
   ]
  },
  {
   "prompt": "Name something in a medicine cabinet",
   "responses": [
    {
     "label": "toothpaste",
     "count": 34,
     "aliases": []
    },
    {
     "label": "medicine",
     "count": 28,
     "aliases": [
      "pills",
      "medication",
      "painkillers"
     ]
    },
    {
     "label": "bandages",
     "count": 16,
     "aliases": [
      "band-aids",
      "band aids"
     ]
    },
    {
     "label": "toothbrush",
     "count": 12,
     "aliases": [
      "toothbrushes"
     ]
    },
    {
     "label": "mouthwash",
     "count": 10,
     "aliases": []
    }
   ]
  },
  {
   "prompt": "Name something you put on oatmeal",
   "responses": [
    {
     "label": "brown sugar",
     "count": 34,
     "aliases": [
      "sugar"
     ]
    },
    {
     "label": "berries",
     "count": 24,
     "aliases": [
      "blueberries",
      "strawberries"
     ]
    },
    {
     "label": "banana",
     "count": 18,
     "aliases": []
    },
    {
     "label": "cinnamon",
     "count": 14,
     "aliases": []
    },
    {
     "label": "honey",
     "count": 10,
     "aliases": []
    }
   ]
  },
  {
   "prompt": "Name a room you vacuum most often",
   "responses": [
    {
     "label": "living room",
     "count": 52,
     "aliases": [
      "family room"
     ]
    },
    {
     "label": "bedroom",
     "count": 24,
     "aliases": []
    },
    {
     "label": "hallway",
     "count": 12,
     "aliases": [
      "hall"
     ]
    },
    {
     "label": "dining room",
     "count": 7,
     "aliases": []
    },
    {
     "label": "office",
     "count": 5,
     "aliases": [
      "home office"
     ]
    }
   ]
  },
  {
   "prompt": "Name a cheese you'd put on crackers",
   "responses": [
    {
     "label": "cheddar",
     "count": 42,
     "aliases": [
      "cheddar cheese"
     ]
    },
    {
     "label": "brie",
     "count": 18,
     "aliases": []
    },
    {
     "label": "gouda",
     "count": 16,
     "aliases": []
    },
    {
     "label": "pepper jack",
     "count": 14,
     "aliases": []
    },
    {
     "label": "swiss",
     "count": 10,
     "aliases": [
      "swiss cheese"
     ]
    }
   ]
  },
  {
   "prompt": "Name something that makes a house smell good",
   "responses": [
    {
     "label": "candle",
     "count": 38,
     "aliases": [
      "scented candle"
     ]
    },
    {
     "label": "cookies",
     "count": 24,
     "aliases": [
      "baking cookies",
      "fresh cookies"
     ]
    },
    {
     "label": "air freshener",
     "count": 18,
     "aliases": []
    },
    {
     "label": "flowers",
     "count": 12,
     "aliases": []
    },
    {
     "label": "coffee",
     "count": 8,
     "aliases": [
      "fresh coffee"
     ]
    }
   ]
  },
  {
   "prompt": "Name a drink you order at a diner",
   "responses": [
    {
     "label": "coffee",
     "count": 44,
     "aliases": [
      "cup of coffee"
     ]
    },
    {
     "label": "soda",
     "count": 22,
     "aliases": [
      "cola",
      "pop"
     ]
    },
    {
     "label": "milkshake",
     "count": 16,
     "aliases": [
      "shake"
     ]
    },
    {
     "label": "iced tea",
     "count": 12,
     "aliases": [
      "ice tea",
      "sweet tea"
     ]
    },
    {
     "label": "orange juice",
     "count": 6,
     "aliases": [
      "oj",
      "juice"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name an animal that hibernates in winter",
   "responses": [
    {
     "label": "bear",
     "count": 58,
     "aliases": [
      "bears",
      "grizzly bear",
      "black bear"
     ]
    },
    {
     "label": "groundhog",
     "count": 16,
     "aliases": [
      "groundhogs",
      "woodchuck"
     ]
    },
    {
     "label": "bat",
     "count": 10,
     "aliases": [
      "bats"
     ]
    },
    {
     "label": "chipmunk",
     "count": 7,
     "aliases": [
      "chipmunks"
     ]
    },
    {
     "label": "frog",
     "count": 5,
     "aliases": [
      "frogs"
     ]
    },
    {
     "label": "snake",
     "count": 4,
     "aliases": [
      "snakes"
     ]
    }
   ]
  },
  {
   "prompt": "Name something people complain about in summer heat",
   "responses": [
    {
     "label": "humidity",
     "count": 36,
     "aliases": [
      "humid weather",
      "mugginess",
      "sticky air"
     ]
    },
    {
     "label": "sweating",
     "count": 24,
     "aliases": [
      "sweat",
      "being sweaty"
     ]
    },
    {
     "label": "mosquitoes",
     "count": 16,
     "aliases": [
      "mosquitos",
      "bugs",
      "insects",
      "biting flies"
     ]
    },
    {
     "label": "sunburn",
     "count": 11,
     "aliases": [
      "getting sunburned",
      "burning in the sun"
     ]
    },
    {
     "label": "the electric bill",
     "count": 8,
     "aliases": [
      "air conditioning bill",
      "ac bill",
      "power bill",
      "utility bill"
     ]
    },
    {
     "label": "allergies",
     "count": 5,
     "aliases": [
      "pollen",
      "hay fever"
     ]
    }
   ]
  },
  {
   "prompt": "Name a body part that itches when you have allergies",
   "responses": [
    {
     "label": "nose",
     "count": 42,
     "aliases": [
      "your nose",
      "nostrils"
     ]
    },
    {
     "label": "eyes",
     "count": 30,
     "aliases": [
      "eye",
      "eyelids"
     ]
    },
    {
     "label": "throat",
     "count": 12,
     "aliases": [
      "your throat"
     ]
    },
    {
     "label": "skin",
     "count": 8,
     "aliases": [
      "your skin",
      "arms",
      "hands"
     ]
    },
    {
     "label": "ears",
     "count": 5,
     "aliases": [
      "ear",
      "inner ear"
     ]
    },
    {
     "label": "face",
     "count": 3,
     "aliases": [
      "your face",
      "cheeks"
     ]
    }
   ]
  },
  {
   "prompt": "Name something you see on a nature trail",
   "responses": [
    {
     "label": "trees",
     "count": 40,
     "aliases": [
      "tree",
      "forest",
      "woods"
     ]
    },
    {
     "label": "birds",
     "count": 22,
     "aliases": [
      "bird",
      "birdsong"
     ]
    },
    {
     "label": "wildflowers",
     "count": 15,
     "aliases": [
      "flowers",
      "flower",
      "blooms"
     ]
    },
    {
     "label": "rocks",
     "count": 10,
     "aliases": [
      "rock",
      "boulders",
      "stones"
     ]
    },
    {
     "label": "squirrels",
     "count": 8,
     "aliases": [
      "squirrel",
      "chipmunks",
      "wildlife"
     ]
    },
    {
     "label": "a stream",
     "count": 5,
     "aliases": [
      "stream",
      "creek",
      "brook",
      "river"
     ]
    }
   ]
  },
  {
   "prompt": "Name a fruit that grows on a tree",
   "responses": [
    {
     "label": "apple",
     "count": 48,
     "aliases": [
      "apples",
      "apple tree"
     ]
    },
    {
     "label": "orange",
     "count": 20,
     "aliases": [
      "oranges",
      "orange tree"
     ]
    },
    {
     "label": "pear",
     "count": 12,
     "aliases": [
      "pears",
      "pear tree"
     ]
    },
    {
     "label": "peach",
     "count": 9,
     "aliases": [
      "peaches",
      "peach tree"
     ]
    },
    {
     "label": "cherry",
     "count": 6,
     "aliases": [
      "cherries",
      "cherry tree"
     ]
    },
    {
     "label": "lemon",
     "count": 5,
     "aliases": [
      "lemons",
      "lemon tree"
     ]
    }
   ]
  },
  {
   "prompt": "Name something you do when the power goes out during a storm",
   "responses": [
    {
     "label": "light candles",
     "count": 40,
     "aliases": [
      "candles",
      "light a candle",
      "candlelight"
     ]
    },
    {
     "label": "use a flashlight",
     "count": 26,
     "aliases": [
      "flashlight",
      "torch",
      "lantern"
     ]
    },
    {
     "label": "check your phone",
     "count": 15,
     "aliases": [
      "phone",
      "check the weather",
      "look at your phone"
     ]
    },
    {
     "label": "play board games",
     "count": 9,
     "aliases": [
      "board games",
      "card games",
      "play cards"
     ]
    },
    {
     "label": "go to sleep",
     "count": 6,
     "aliases": [
      "sleep",
      "go to bed",
      "nap"
     ]
    },
    {
     "label": "listen to the radio",
     "count": 4,
     "aliases": [
      "radio",
      "battery radio"
     ]
    }
   ]
  },
  {
   "prompt": "Name a wild animal you'd never want to meet up close",
   "responses": [
    {
     "label": "bear",
     "count": 42,
     "aliases": [
      "bears",
      "grizzly",
      "grizzly bear"
     ]
    },
    {
     "label": "lion",
     "count": 20,
     "aliases": [
      "lions"
     ]
    },
    {
     "label": "shark",
     "count": 15,
     "aliases": [
      "sharks",
      "great white"
     ]
    },
    {
     "label": "snake",
     "count": 10,
     "aliases": [
      "snakes",
      "rattlesnake",
      "venomous snake"
     ]
    },
    {
     "label": "wolf",
     "count": 8,
     "aliases": [
      "wolves"
     ]
    },
    {
     "label": "alligator",
     "count": 5,
     "aliases": [
      "alligators",
      "crocodile",
      "crocodiles"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name an activity students do after school",
   "responses": [
    {
     "label": "sports",
     "count": 42,
     "aliases": [
      "play sports",
      "practice",
      "team sports",
      "athletics"
     ]
    },
    {
     "label": "homework",
     "count": 28,
     "aliases": [
      "studying",
      "study",
      "schoolwork"
     ]
    },
    {
     "label": "clubs",
     "count": 16,
     "aliases": [
      "school clubs",
      "extracurriculars",
      "after school clubs"
     ]
    },
    {
     "label": "video games",
     "count": 9,
     "aliases": [
      "gaming",
      "play games",
      "games"
     ]
    },
    {
     "label": "part-time job",
     "count": 5,
     "aliases": [
      "work",
      "job",
      "after school job"
     ]
    }
   ]
  },
  {
   "prompt": "Name a perk employees might want from their job",
   "responses": [
    {
     "label": "work from home",
     "count": 38,
     "aliases": [
      "remote work",
      "working remotely",
      "wfh",
      "hybrid work"
     ]
    },
    {
     "label": "flexible hours",
     "count": 24,
     "aliases": [
      "flexible schedule",
      "flex time",
      "set own hours"
     ]
    },
    {
     "label": "more vacation days",
     "count": 20,
     "aliases": [
      "more time off",
      "pto",
      "vacation time",
      "paid time off"
     ]
    },
    {
     "label": "health insurance",
     "count": 10,
     "aliases": [
      "healthcare",
      "medical insurance",
      "benefits"
     ]
    },
    {
     "label": "free lunch",
     "count": 8,
     "aliases": [
      "free food",
      "free snacks",
      "catered lunch"
     ]
    }
   ]
  },
  {
   "prompt": "Name a reason someone might buy a new phone",
   "responses": [
    {
     "label": "cracked screen",
     "count": 36,
     "aliases": [
      "broken screen",
      "shattered screen",
      "dropped it"
     ]
    },
    {
     "label": "old phone stopped working",
     "count": 28,
     "aliases": [
      "phone died",
      "broken phone",
      "phone broke",
      "stopped working"
     ]
    },
    {
     "label": "better camera",
     "count": 16,
     "aliases": [
      "camera upgrade",
      "new camera",
      "better photos"
     ]
    },
    {
     "label": "battery problems",
     "count": 12,
     "aliases": [
      "battery dies",
      "bad battery",
      "battery life"
     ]
    },
    {
     "label": "new model release",
     "count": 8,
     "aliases": [
      "upgrade",
      "newer model",
      "latest model"
     ]
    }
   ]
  },
  {
   "prompt": "Name something people do on a long flight",
   "responses": [
    {
     "label": "sleep",
     "count": 40,
     "aliases": [
      "nap",
      "take a nap",
      "sleeping"
     ]
    },
    {
     "label": "watch a movie",
     "count": 30,
     "aliases": [
      "movies",
      "watch movies",
      "inflight entertainment",
      "tv"
     ]
    },
    {
     "label": "read a book",
     "count": 15,
     "aliases": [
      "reading",
      "read",
      "book"
     ]
    },
    {
     "label": "listen to music",
     "count": 9,
     "aliases": [
      "music",
      "headphones",
      "podcast",
      "podcasts"
     ]
    },
    {
     "label": "work",
     "count": 6,
     "aliases": [
      "laptop work",
      "check email",
      "working"
     ]
    }
   ]
  },
  {
   "prompt": "Name a language subject students might study in school",
   "responses": [
    {
     "label": "english",
     "count": 64,
     "aliases": [
      "english class",
      "language arts"
     ]
    },
    {
     "label": "spanish",
     "count": 18,
     "aliases": [
      "spanish class"
     ]
    },
    {
     "label": "french",
     "count": 8,
     "aliases": [
      "french class"
     ]
    },
    {
     "label": "german",
     "count": 6,
     "aliases": [
      "german class"
     ]
    },
    {
     "label": "sign language",
     "count": 4,
     "aliases": [
      "asl",
      "american sign language"
     ]
    }
   ]
  },
  {
   "prompt": "Name something found in an office break room",
   "responses": [
    {
     "label": "coffee maker",
     "count": 34,
     "aliases": [
      "coffee machine",
      "coffee pot",
      "keurig"
     ]
    },
    {
     "label": "refrigerator",
     "count": 28,
     "aliases": [
      "fridge",
      "mini fridge"
     ]
    },
    {
     "label": "microwave",
     "count": 20,
     "aliases": [
      "microwave oven"
     ]
    },
    {
     "label": "table",
     "count": 11,
     "aliases": [
      "tables",
      "lunch table",
      "chairs"
     ]
    },
    {
     "label": "vending machine",
     "count": 7,
     "aliases": [
      "snack machine",
      "drink machine"
     ]
    }
   ]
  },
  {
   "prompt": "Name an amenity travelers look for in a hotel",
   "responses": [
    {
     "label": "free wifi",
     "count": 40,
     "aliases": [
      "wifi",
      "internet",
      "wireless internet"
     ]
    },
    {
     "label": "free breakfast",
     "count": 26,
     "aliases": [
      "breakfast",
      "continental breakfast",
      "hot breakfast"
     ]
    },
    {
     "label": "swimming pool",
     "count": 16,
     "aliases": [
      "pool",
      "indoor pool",
      "hot tub"
     ]
    },
    {
     "label": "gym",
     "count": 10,
     "aliases": [
      "fitness center",
      "workout room",
      "exercise room"
     ]
    },
    {
     "label": "free parking",
     "count": 8,
     "aliases": [
      "parking",
      "parking lot"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name a decoration people put on a Christmas tree",
   "responses": [
    {
     "aliases": [
      "ornament",
      "baubles",
      "christmas ornaments"
     ],
     "count": 42,
     "label": "ornaments"
    },
    {
     "aliases": [
      "christmas lights",
      "string lights",
      "light"
     ],
     "count": 28,
     "label": "lights"
    },
    {
     "aliases": [
      "tree topper",
      "star topper"
     ],
     "count": 15,
     "label": "star"
    },
    {
     "aliases": [
      "garland"
     ],
     "count": 8,
     "label": "tinsel"
    },
    {
     "aliases": [
      "angel topper"
     ],
     "count": 7,
     "label": "angel"
    }
   ]
  },
  {
   "prompt": "Name something people wear to a job interview",
   "responses": [
    {
     "aliases": [
      "business suit",
      "suit and tie"
     ],
     "count": 42,
     "label": "suit"
    },
    {
     "aliases": [
      "button-down shirt",
      "button up shirt",
      "collared shirt"
     ],
     "count": 20,
     "label": "dress shirt"
    },
    {
     "aliases": [
      "sport coat",
      "jacket"
     ],
     "count": 14,
     "label": "blazer"
    },
    {
     "aliases": [
      "necktie"
     ],
     "count": 11,
     "label": "tie"
    },
    {
     "aliases": [
      "slacks",
      "trousers",
      "khakis"
     ],
     "count": 8,
     "label": "dress pants"
    },
    {
     "aliases": [
      "business dress"
     ],
     "count": 5,
     "label": "dress"
    }
   ]
  },
  {
   "prompt": "Name a piece of playground equipment",
   "responses": [
    {
     "aliases": [
      "swings",
      "swing set"
     ],
     "count": 44,
     "label": "swing"
    },
    {
     "aliases": [
      "slides",
      "playground slide"
     ],
     "count": 30,
     "label": "slide"
    },
    {
     "aliases": [
      "monkey bar",
      "jungle gym"
     ],
     "count": 12,
     "label": "monkey bars"
    },
    {
     "aliases": [
      "see-saw",
      "teeter totter"
     ],
     "count": 8,
     "label": "seesaw"
    },
    {
     "aliases": [
      "merry go round",
      "carousel"
     ],
     "count": 6,
     "label": "merry-go-round"
    }
   ]
  },
  {
   "prompt": "Name a chore people do in the kitchen",
   "responses": [
    {
     "aliases": [
      "do dishes",
      "dishes",
      "load dishwasher",
      "unload dishwasher"
     ],
     "count": 48,
     "label": "wash dishes"
    },
    {
     "aliases": [
      "clean counters",
      "wipe countertops",
      "clean up"
     ],
     "count": 16,
     "label": "wipe counters"
    },
    {
     "aliases": [
      "trash",
      "empty trash",
      "garbage"
     ],
     "count": 14,
     "label": "take out the trash"
    },
    {
     "aliases": [
      "sweep",
      "mop the floor",
      "mop"
     ],
     "count": 12,
     "label": "sweep the floor"
    },
    {
     "aliases": [
      "cooking",
      "prepare food",
      "make dinner"
     ],
     "count": 10,
     "label": "cook"
    }
   ]
  },
  {
   "prompt": "Name a job someone has on a movie set",
   "responses": [
    {
     "aliases": [
      "film director"
     ],
     "count": 38,
     "label": "director"
    },
    {
     "aliases": [
      "actress",
      "actors",
      "performer"
     ],
     "count": 26,
     "label": "actor"
    },
    {
     "aliases": [
      "cameraman",
      "camera person",
      "cinematographer"
     ],
     "count": 14,
     "label": "camera operator"
    },
    {
     "aliases": [
      "film producer"
     ],
     "count": 10,
     "label": "producer"
    },
    {
     "aliases": [
      "makeup",
      "make-up artist"
     ],
     "count": 7,
     "label": "makeup artist"
    },
    {
     "aliases": [
      "film editor",
      "video editor"
     ],
     "count": 5,
     "label": "editor"
    }
   ]
  },
  {
   "prompt": "Name something people do to celebrate the Fourth of July",
   "responses": [
    {
     "aliases": [
      "fireworks",
      "see fireworks",
      "fireworks show"
     ],
     "count": 48,
     "label": "watch fireworks"
    },
    {
     "aliases": [
      "barbecue",
      "bbq",
      "cookout",
      "grill"
     ],
     "count": 22,
     "label": "have a barbecue"
    },
    {
     "aliases": [
      "parade",
      "watch a parade"
     ],
     "count": 12,
     "label": "go to a parade"
    },
    {
     "aliases": [
      "picnic"
     ],
     "count": 10,
     "label": "have a picnic"
    },
    {
     "aliases": [
      "swim",
      "pool party",
      "go to the lake"
     ],
     "count": 8,
     "label": "go swimming"
    }
   ]
  },
  {
   "prompt": "Name something people wear when it is raining",
   "responses": [
    {
     "aliases": [
      "rain coat",
      "rain jacket",
      "poncho"
     ],
     "count": 42,
     "label": "raincoat"
    },
    {
     "aliases": [
      "boots",
      "galoshes",
      "rubber boots"
     ],
     "count": 24,
     "label": "rain boots"
    },
    {
     "aliases": [
      "waterproof jacket",
      "coat"
     ],
     "count": 16,
     "label": "jacket"
    },
    {
     "aliases": [
      "rain hat",
      "cap"
     ],
     "count": 10,
     "label": "hat"
    },
    {
     "aliases": [
      "carry an umbrella"
     ],
     "count": 8,
     "label": "umbrella"
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name a pasta shape",
   "responses": [
    {
     "label": "spaghetti",
     "count": 44,
     "aliases": []
    },
    {
     "label": "penne",
     "count": 20,
     "aliases": []
    },
    {
     "label": "macaroni",
     "count": 16,
     "aliases": [
      "elbow macaroni",
      "mac"
     ]
    },
    {
     "label": "fettuccine",
     "count": 12,
     "aliases": [
      "fettucine"
     ]
    },
    {
     "label": "rotini",
     "count": 8,
     "aliases": [
      "spirals"
     ]
    }
   ]
  },
  {
   "prompt": "Name something you keep by the front door",
   "responses": [
    {
     "label": "shoes",
     "count": 38,
     "aliases": [
      "shoe"
     ]
    },
    {
     "label": "keys",
     "count": 24,
     "aliases": [
      "car keys"
     ]
    },
    {
     "label": "coats",
     "count": 18,
     "aliases": [
      "jacket",
      "jackets"
     ]
    },
    {
     "label": "mat",
     "count": 12,
     "aliases": [
      "doormat",
      "welcome mat"
     ]
    },
    {
     "label": "umbrella",
     "count": 8,
     "aliases": []
    }
   ]
  },
  {
   "prompt": "Name a food wrapped in a tortilla",
   "responses": [
    {
     "label": "burrito",
     "count": 48,
     "aliases": []
    },
    {
     "label": "taco",
     "count": 28,
     "aliases": []
    },
    {
     "label": "quesadilla",
     "count": 14,
     "aliases": []
    },
    {
     "label": "fajita",
     "count": 6,
     "aliases": []
    },
    {
     "label": "enchilada",
     "count": 4,
     "aliases": []
    }
   ]
  },
  {
   "prompt": "Name a room with a ceiling fan",
   "responses": [
    {
     "label": "living room",
     "count": 48,
     "aliases": [
      "family room"
     ]
    },
    {
     "label": "bedroom",
     "count": 36,
     "aliases": [
      "master bedroom"
     ]
    },
    {
     "label": "kitchen",
     "count": 8,
     "aliases": []
    },
    {
     "label": "porch",
     "count": 5,
     "aliases": [
      "patio"
     ]
    },
    {
     "label": "office",
     "count": 3,
     "aliases": [
      "home office"
     ]
    }
   ]
  },
  {
   "prompt": "Name a cookie flavor",
   "responses": [
    {
     "label": "chocolate chip",
     "count": 58,
     "aliases": [
      "chocolate chip cookie"
     ]
    },
    {
     "label": "oatmeal",
     "count": 14,
     "aliases": [
      "oatmeal raisin"
     ]
    },
    {
     "label": "sugar",
     "count": 12,
     "aliases": [
      "sugar cookie"
     ]
    },
    {
     "label": "peanut butter",
     "count": 10,
     "aliases": [
      "peanut butter cookie"
     ]
    },
    {
     "label": "snickerdoodle",
     "count": 6,
     "aliases": []
    }
   ]
  },
  {
   "prompt": "Name something you wash by hand",
   "responses": [
    {
     "label": "dishes",
     "count": 42,
     "aliases": [
      "dish",
      "plates"
     ]
    },
    {
     "label": "wine glass",
     "count": 18,
     "aliases": [
      "glasses"
     ]
    },
    {
     "label": "pots",
     "count": 16,
     "aliases": [
      "pans",
      "pan"
     ]
    },
    {
     "label": "knives",
     "count": 14,
     "aliases": [
      "knife"
     ]
    },
    {
     "label": "delicate clothes",
     "count": 10,
     "aliases": [
      "delicates",
      "clothes"
     ]
    }
   ]
  },
  {
   "prompt": "Name a salad dressing",
   "responses": [
    {
     "label": "ranch",
     "count": 46,
     "aliases": [
      "ranch dressing"
     ]
    },
    {
     "label": "caesar",
     "count": 20,
     "aliases": [
      "caesar dressing"
     ]
    },
    {
     "label": "italian",
     "count": 16,
     "aliases": [
      "italian dressing"
     ]
    },
    {
     "label": "vinaigrette",
     "count": 10,
     "aliases": [
      "balsamic vinaigrette"
     ]
    },
    {
     "label": "blue cheese",
     "count": 8,
     "aliases": [
      "bleu cheese"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name an animal with stripes",
   "responses": [
    {
     "label": "zebra",
     "count": 56,
     "aliases": [
      "zebras"
     ]
    },
    {
     "label": "tiger",
     "count": 24,
     "aliases": [
      "tigers"
     ]
    },
    {
     "label": "bee",
     "count": 8,
     "aliases": [
      "bees",
      "bumblebee",
      "wasp"
     ]
    },
    {
     "label": "skunk",
     "count": 5,
     "aliases": [
      "skunks"
     ]
    },
    {
     "label": "chipmunk",
     "count": 4,
     "aliases": [
      "chipmunks"
     ]
    },
    {
     "label": "clownfish",
     "count": 3,
     "aliases": [
      "clown fish",
      "nemo fish"
     ]
    }
   ]
  },
  {
   "prompt": "Name something that grows in a garden",
   "responses": [
    {
     "label": "tomatoes",
     "count": 38,
     "aliases": [
      "tomato",
      "tomato plants"
     ]
    },
    {
     "label": "carrots",
     "count": 20,
     "aliases": [
      "carrot"
     ]
    },
    {
     "label": "flowers",
     "count": 16,
     "aliases": [
      "flower",
      "roses",
      "tulips"
     ]
    },
    {
     "label": "lettuce",
     "count": 11,
     "aliases": [
      "salad greens",
      "greens",
      "kale"
     ]
    },
    {
     "label": "peppers",
     "count": 9,
     "aliases": [
      "pepper",
      "bell peppers",
      "bell pepper"
     ]
    },
    {
     "label": "herbs",
     "count": 6,
     "aliases": [
      "basil",
      "mint",
      "parsley",
      "cilantro"
     ]
    }
   ]
  },
  {
   "prompt": "Name a symptom of being dehydrated",
   "responses": [
    {
     "label": "feeling thirsty",
     "count": 48,
     "aliases": [
      "thirst",
      "thirsty",
      "dry mouth"
     ]
    },
    {
     "label": "headache",
     "count": 20,
     "aliases": [
      "head pain"
     ]
    },
    {
     "label": "tiredness",
     "count": 13,
     "aliases": [
      "fatigue",
      "tired",
      "exhaustion"
     ]
    },
    {
     "label": "dizziness",
     "count": 9,
     "aliases": [
      "dizzy",
      "lightheaded",
      "light-headed"
     ]
    },
    {
     "label": "dry skin",
     "count": 6,
     "aliases": [
      "dry lips",
      "chapped lips"
     ]
    },
    {
     "label": "muscle cramps",
     "count": 4,
     "aliases": [
      "cramps",
      "cramping"
     ]
    }
   ]
  },
  {
   "prompt": "Name something you put on before going out in the sun",
   "responses": [
    {
     "label": "sunscreen",
     "count": 64,
     "aliases": [
      "sunblock",
      "sun screen",
      "spf",
      "sun lotion"
     ]
    },
    {
     "label": "hat",
     "count": 15,
     "aliases": [
      "a hat",
      "cap",
      "sun hat"
     ]
    },
    {
     "label": "sunglasses",
     "count": 10,
     "aliases": [
      "shades",
      "sun glasses"
     ]
    },
    {
     "label": "t-shirt",
     "count": 5,
     "aliases": [
      "shirt",
      "cover-up",
      "long sleeves"
     ]
    },
    {
     "label": "bug spray",
     "count": 4,
     "aliases": [
      "insect repellent",
      "mosquito spray"
     ]
    },
    {
     "label": "lip balm",
     "count": 2,
     "aliases": [
      "chapstick",
      "lip sunscreen"
     ]
    }
   ]
  },
  {
   "prompt": "Name something people do on the first warm day of spring",
   "responses": [
    {
     "label": "go for a walk",
     "count": 34,
     "aliases": [
      "walk",
      "take a walk",
      "go walking"
     ]
    },
    {
     "label": "open the windows",
     "count": 22,
     "aliases": [
      "open windows",
      "air out the house"
     ]
    },
    {
     "label": "have a picnic",
     "count": 17,
     "aliases": [
      "picnic",
      "eat outside",
      "barbecue",
      "bbq"
     ]
    },
    {
     "label": "do yard work",
     "count": 12,
     "aliases": [
      "gardening",
      "garden",
      "yardwork",
      "mow the lawn"
     ]
    },
    {
     "label": "go hiking",
     "count": 9,
     "aliases": [
      "hike",
      "hiking",
      "hit the trails"
     ]
    },
    {
     "label": "wear shorts",
     "count": 6,
     "aliases": [
      "shorts",
      "put on shorts",
      "ditch the coat"
     ]
    }
   ]
  },
  {
   "prompt": "Name a place where you'd go fishing",
   "responses": [
    {
     "label": "lake",
     "count": 52,
     "aliases": [
      "a lake",
      "the lake"
     ]
    },
    {
     "label": "river",
     "count": 20,
     "aliases": [
      "a river",
      "the river"
     ]
    },
    {
     "label": "ocean",
     "count": 12,
     "aliases": [
      "sea",
      "the ocean",
      "beach",
      "coast"
     ]
    },
    {
     "label": "pond",
     "count": 8,
     "aliases": [
      "a pond",
      "fishing pond"
     ]
    },
    {
     "label": "dock",
     "count": 5,
     "aliases": [
      "pier",
      "a dock",
      "the pier"
     ]
    },
    {
     "label": "stream",
     "count": 3,
     "aliases": [
      "creek",
      "a stream",
      "brook"
     ]
    }
   ]
  },
  {
   "prompt": "Name a nocturnal animal",
   "responses": [
    {
     "label": "owl",
     "count": 54,
     "aliases": [
      "owls",
      "barn owl"
     ]
    },
    {
     "label": "bat",
     "count": 22,
     "aliases": [
      "bats"
     ]
    },
    {
     "label": "raccoon",
     "count": 10,
     "aliases": [
      "raccoons",
      "coon"
     ]
    },
    {
     "label": "fox",
     "count": 6,
     "aliases": [
      "foxes",
      "red fox"
     ]
    },
    {
     "label": "opossum",
     "count": 5,
     "aliases": [
      "possum",
      "opossums"
     ]
    },
    {
     "label": "coyote",
     "count": 3,
     "aliases": [
      "coyotes"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name a reason a student might be sent to the principal's office",
   "responses": [
    {
     "label": "fighting",
     "count": 34,
     "aliases": [
      "a fight",
      "got in a fight",
      "hitting someone"
     ]
    },
    {
     "label": "skipping class",
     "count": 26,
     "aliases": [
      "skipped class",
      "cutting class",
      "ditching"
     ]
    },
    {
     "label": "talking back",
     "count": 18,
     "aliases": [
      "disrespecting the teacher",
      "being disrespectful",
      "arguing with teacher"
     ]
    },
    {
     "label": "cheating",
     "count": 12,
     "aliases": [
      "cheated on a test",
      "copying homework"
     ]
    },
    {
     "label": "being late",
     "count": 10,
     "aliases": [
      "tardiness",
      "late to class",
      "repeatedly late"
     ]
    }
   ]
  },
  {
   "prompt": "Name a common reason for being late to work",
   "responses": [
    {
     "label": "traffic",
     "count": 48,
     "aliases": [
      "traffic jam",
      "stuck in traffic",
      "heavy traffic"
     ]
    },
    {
     "label": "oversleeping",
     "count": 26,
     "aliases": [
      "overslept",
      "alarm didn't go off",
      "slept in"
     ]
    },
    {
     "label": "car trouble",
     "count": 12,
     "aliases": [
      "car broke down",
      "flat tire",
      "car wouldn't start"
     ]
    },
    {
     "label": "bad weather",
     "count": 8,
     "aliases": [
      "snow",
      "rain",
      "storm",
      "weather"
     ]
    },
    {
     "label": "public transit delay",
     "count": 6,
     "aliases": [
      "bus was late",
      "train delay",
      "subway delay"
     ]
    }
   ]
  },
  {
   "prompt": "Name something people screenshot on their phone",
   "responses": [
    {
     "label": "text conversation",
     "count": 36,
     "aliases": [
      "texts",
      "text messages",
      "chat",
      "messages"
     ]
    },
    {
     "label": "receipt",
     "count": 24,
     "aliases": [
      "order receipt",
      "proof of purchase",
      "confirmation"
     ]
    },
    {
     "label": "directions",
     "count": 16,
     "aliases": [
      "map",
      "address",
      "route"
     ]
    },
    {
     "label": "social media post",
     "count": 14,
     "aliases": [
      "post",
      "tweet",
      "instagram post",
      "meme"
     ]
    },
    {
     "label": "confirmation number",
     "count": 10,
     "aliases": [
      "booking confirmation",
      "ticket",
      "reservation"
     ]
    }
   ]
  },
  {
   "prompt": "Name a vehicle people use for a road trip",
   "responses": [
    {
     "label": "car",
     "count": 46,
     "aliases": [
      "sedan",
      "automobile",
      "family car"
     ]
    },
    {
     "label": "suv",
     "count": 28,
     "aliases": [
      "sport utility vehicle",
      "crossover"
     ]
    },
    {
     "label": "minivan",
     "count": 12,
     "aliases": [
      "van",
      "mini van"
     ]
    },
    {
     "label": "rv",
     "count": 8,
     "aliases": [
      "recreational vehicle",
      "camper",
      "motorhome"
     ]
    },
    {
     "label": "motorcycle",
     "count": 6,
     "aliases": [
      "bike",
      "motorbike"
     ]
    }
   ]
  },
  {
   "prompt": "Name something a teacher writes on during class",
   "responses": [
    {
     "label": "whiteboard",
     "count": 52,
     "aliases": [
      "dry erase board",
      "white board"
     ]
    },
    {
     "label": "chalkboard",
     "count": 28,
     "aliases": [
      "blackboard",
      "chalk board"
     ]
    },
    {
     "label": "smart board",
     "count": 12,
     "aliases": [
      "interactive board",
      "smartboard",
      "digital board"
     ]
    },
    {
     "label": "paper",
     "count": 5,
     "aliases": [
      "notebook paper",
      "handout",
      "worksheet"
     ]
    },
    {
     "label": "projector screen",
     "count": 3,
     "aliases": [
      "screen",
      "projector",
      "overhead projector"
     ]
    }
   ]
  },
  {
   "prompt": "Name an office supply that often runs out",
   "responses": [
    {
     "label": "pens",
     "count": 32,
     "aliases": [
      "pen",
      "pencils"
     ]
    },
    {
     "label": "paper",
     "count": 28,
     "aliases": [
      "printer paper",
      "copy paper",
      "notebook paper"
     ]
    },
    {
     "label": "printer ink",
     "count": 20,
     "aliases": [
      "ink",
      "toner",
      "ink cartridge"
     ]
    },
    {
     "label": "sticky notes",
     "count": 12,
     "aliases": [
      "post-it notes",
      "post its",
      "sticky note"
     ]
    },
    {
     "label": "staples",
     "count": 8,
     "aliases": [
      "stapler refills"
     ]
    }
   ]
  },
  {
   "prompt": "Name a key on a keyboard people use often",
   "responses": [
    {
     "label": "spacebar",
     "count": 42,
     "aliases": [
      "space bar",
      "space"
     ]
    },
    {
     "label": "enter",
     "count": 24,
     "aliases": [
      "enter key",
      "return",
      "return key"
     ]
    },
    {
     "label": "backspace",
     "count": 18,
     "aliases": [
      "delete",
      "backspace key",
      "delete key"
     ]
    },
    {
     "label": "shift",
     "count": 9,
     "aliases": [
      "shift key"
     ]
    },
    {
     "label": "tab",
     "count": 7,
     "aliases": [
      "tab key"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name something people plug in before bed",
   "responses": [
    {
     "aliases": [
      "cell phone",
      "cellphone",
      "smartphone",
      "mobile phone"
     ],
     "count": 62,
     "label": "phone"
    },
    {
     "aliases": [
      "computer",
      "notebook computer"
     ],
     "count": 14,
     "label": "laptop"
    },
    {
     "aliases": [
      "tablet computer",
      "e-reader"
     ],
     "count": 10,
     "label": "tablet"
    },
    {
     "aliases": [
      "watch",
      "fitness tracker"
     ],
     "count": 8,
     "label": "smartwatch"
    },
    {
     "aliases": [
      "earbuds",
      "wireless earbuds",
      "headphone"
     ],
     "count": 6,
     "label": "headphones"
    }
   ]
  },
  {
   "prompt": "Name a musical instrument with keys",
   "responses": [
    {
     "aliases": [
      "grand piano",
      "upright piano"
     ],
     "count": 62,
     "label": "piano"
    },
    {
     "aliases": [
      "electric keyboard",
      "synthesizer",
      "synth"
     ],
     "count": 18,
     "label": "keyboard"
    },
    {
     "aliases": [
      "pipe organ",
      "church organ"
     ],
     "count": 10,
     "label": "organ"
    },
    {
     "aliases": [
      "accordian"
     ],
     "count": 6,
     "label": "accordion"
    },
    {
     "aliases": [
      "harpsichords"
     ],
     "count": 4,
     "label": "harpsichord"
    }
   ]
  },
  {
   "prompt": "Name something hidden for children to find at an Easter egg hunt",
   "responses": [
    {
     "aliases": [
      "easter eggs",
      "plastic eggs",
      "colored eggs",
      "egg"
     ],
     "count": 58,
     "label": "eggs"
    },
    {
     "aliases": [
      "chocolate",
      "jelly beans",
      "sweets"
     ],
     "count": 22,
     "label": "candy"
    },
    {
     "aliases": [
      "coins",
      "cash",
      "quarters"
     ],
     "count": 9,
     "label": "money"
    },
    {
     "aliases": [
      "toys",
      "toy",
      "prizes"
     ],
     "count": 7,
     "label": "small toys"
    },
    {
     "aliases": [
      "sticker"
     ],
     "count": 4,
     "label": "stickers"
    }
   ]
  },
  {
   "prompt": "Name something kept in a dresser drawer",
   "responses": [
    {
     "aliases": [
      "undies",
      "boxers",
      "briefs",
      "underpants"
     ],
     "count": 34,
     "label": "underwear"
    },
    {
     "aliases": [
      "sock",
      "pairs of socks"
     ],
     "count": 28,
     "label": "socks"
    },
    {
     "aliases": [
      "t-shirt",
      "tee shirts",
      "shirts"
     ],
     "count": 18,
     "label": "t-shirts"
    },
    {
     "aliases": [
      "pjs",
      "sleepwear"
     ],
     "count": 12,
     "label": "pajamas"
    },
    {
     "aliases": [
      "pants",
      "folded pants"
     ],
     "count": 8,
     "label": "jeans"
    }
   ]
  },
  {
   "prompt": "Name a swimming stroke",
   "responses": [
    {
     "aliases": [
      "front crawl",
      "free style"
     ],
     "count": 48,
     "label": "freestyle"
    },
    {
     "aliases": [
      "back stroke"
     ],
     "count": 22,
     "label": "backstroke"
    },
    {
     "aliases": [
      "breast stroke"
     ],
     "count": 16,
     "label": "breaststroke"
    },
    {
     "aliases": [
      "butterfly stroke",
      "fly"
     ],
     "count": 10,
     "label": "butterfly"
    },
    {
     "aliases": [
      "doggy paddle"
     ],
     "count": 4,
     "label": "dog paddle"
    }
   ]
  },
  {
   "prompt": "Name a place people go to get a haircut",
   "responses": [
    {
     "aliases": [
      "barber shop",
      "barber"
     ],
     "count": 38,
     "label": "barbershop"
    },
    {
     "aliases": [
      "salon",
      "beauty salon",
      "hairdresser"
     ],
     "count": 34,
     "label": "hair salon"
    },
    {
     "aliases": [
      "at home",
      "bathroom",
      "kitchen"
     ],
     "count": 16,
     "label": "home"
    },
    {
     "aliases": [
      "shopping mall",
      "mall salon"
     ],
     "count": 7,
     "label": "mall"
    },
    {
     "aliases": [
      "beauty school",
      "cosmetology school"
     ],
     "count": 5,
     "label": "barber school"
    }
   ]
  },
  {
   "prompt": "Name part of a song people are most likely to remember",
   "responses": [
    {
     "aliases": [
      "hook",
      "refrain",
      "catchy part"
     ],
     "count": 52,
     "label": "chorus"
    },
    {
     "aliases": [
      "words",
      "lyric"
     ],
     "count": 22,
     "label": "lyrics"
    },
    {
     "aliases": [
      "tune"
     ],
     "count": 14,
     "label": "melody"
    },
    {
     "aliases": [
      "rhythm"
     ],
     "count": 7,
     "label": "beat"
    },
    {
     "aliases": [
      "song title",
      "name of the song"
     ],
     "count": 5,
     "label": "title"
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name a fruit you peel before eating",
   "responses": [
    {
     "label": "banana",
     "count": 52,
     "aliases": []
    },
    {
     "label": "orange",
     "count": 24,
     "aliases": []
    },
    {
     "label": "mango",
     "count": 10,
     "aliases": []
    },
    {
     "label": "kiwi",
     "count": 8,
     "aliases": []
    },
    {
     "label": "grapefruit",
     "count": 6,
     "aliases": []
    }
   ]
  },
  {
   "prompt": "Name something in a closet",
   "responses": [
    {
     "label": "clothes",
     "count": 54,
     "aliases": [
      "clothing",
      "shirts"
     ]
    },
    {
     "label": "shoes",
     "count": 22,
     "aliases": [
      "shoe"
     ]
    },
    {
     "label": "hangers",
     "count": 12,
     "aliases": []
    },
    {
     "label": "boxes",
     "count": 8,
     "aliases": [
      "box"
     ]
    },
    {
     "label": "hats",
     "count": 4,
     "aliases": []
    }
   ]
  },
  {
   "prompt": "Name a baked good sold at a bakery",
   "responses": [
    {
     "label": "croissant",
     "count": 32,
     "aliases": []
    },
    {
     "label": "muffin",
     "count": 24,
     "aliases": [
      "blueberry muffin"
     ]
    },
    {
     "label": "donut",
     "count": 20,
     "aliases": [
      "doughnut",
      "doughnuts"
     ]
    },
    {
     "label": "bagel",
     "count": 14,
     "aliases": []
    },
    {
     "label": "scone",
     "count": 10,
     "aliases": []
    }
   ]
  },
  {
   "prompt": "Name a piece of furniture in a living room",
   "responses": [
    {
     "label": "couch",
     "count": 58,
     "aliases": [
      "sofa"
     ]
    },
    {
     "label": "coffee table",
     "count": 18,
     "aliases": []
    },
    {
     "label": "chair",
     "count": 14,
     "aliases": [
      "armchair"
     ]
    },
    {
     "label": "bookshelf",
     "count": 6,
     "aliases": [
      "bookcase"
     ]
    },
    {
     "label": "lamp",
     "count": 4,
     "aliases": []
    }
   ]
  },
  {
   "prompt": "Name a condiment in a squeeze bottle",
   "responses": [
    {
     "label": "ketchup",
     "count": 42,
     "aliases": [
      "catsup"
     ]
    },
    {
     "label": "mustard",
     "count": 28,
     "aliases": [
      "yellow mustard"
     ]
    },
    {
     "label": "mayonnaise",
     "count": 16,
     "aliases": [
      "mayo"
     ]
    },
    {
     "label": "hot sauce",
     "count": 8,
     "aliases": []
    },
    {
     "label": "barbecue sauce",
     "count": 6,
     "aliases": [
      "bbq sauce"
     ]
    }
   ]
  },
  {
   "prompt": "Name something you use to hang a picture",
   "responses": [
    {
     "label": "nail",
     "count": 48,
     "aliases": []
    },
    {
     "label": "hook",
     "count": 24,
     "aliases": [
      "picture hook"
     ]
    },
    {
     "label": "hammer",
     "count": 16,
     "aliases": []
    },
    {
     "label": "wire",
     "count": 7,
     "aliases": [
      "picture wire"
     ]
    },
    {
     "label": "adhesive strip",
     "count": 5,
     "aliases": [
      "command strip"
     ]
    }
   ]
  },
  {
   "prompt": "Name a food you eat with chopsticks",
   "responses": [
    {
     "label": "sushi",
     "count": 42,
     "aliases": []
    },
    {
     "label": "noodles",
     "count": 28,
     "aliases": [
      "ramen"
     ]
    },
    {
     "label": "rice",
     "count": 18,
     "aliases": []
    },
    {
     "label": "dumplings",
     "count": 8,
     "aliases": []
    },
    {
     "label": "stir fry",
     "count": 4,
     "aliases": [
      "stir-fry"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name an animal you'd find on a farm",
   "responses": [
    {
     "label": "cow",
     "count": 44,
     "aliases": [
      "cows",
      "cattle",
      "calf"
     ]
    },
    {
     "label": "pig",
     "count": 20,
     "aliases": [
      "pigs",
      "hog",
      "hogs"
     ]
    },
    {
     "label": "chicken",
     "count": 15,
     "aliases": [
      "chickens",
      "hen",
      "hens",
      "rooster"
     ]
    },
    {
     "label": "horse",
     "count": 11,
     "aliases": [
      "horses",
      "pony"
     ]
    },
    {
     "label": "goat",
     "count": 6,
     "aliases": [
      "goats"
     ]
    },
    {
     "label": "sheep",
     "count": 4,
     "aliases": [
      "lamb",
      "lambs",
      "ewe"
     ]
    }
   ]
  },
  {
   "prompt": "Name something you check before deciding what to wear outside",
   "responses": [
    {
     "label": "weather forecast",
     "count": 52,
     "aliases": [
      "the forecast",
      "forecast",
      "weather app",
      "the weather"
     ]
    },
    {
     "label": "temperature",
     "count": 24,
     "aliases": [
      "the temperature",
      "how cold it is",
      "how hot it is"
     ]
    },
    {
     "label": "whether it's raining",
     "count": 12,
     "aliases": [
      "if it's raining",
      "rain",
      "chance of rain"
     ]
    },
    {
     "label": "the sky",
     "count": 6,
     "aliases": [
      "sky",
      "clouds",
      "look outside"
     ]
    },
    {
     "label": "the season",
     "count": 4,
     "aliases": [
      "season",
      "time of year"
     ]
    },
    {
     "label": "the wind",
     "count": 2,
     "aliases": [
      "wind",
      "windy",
      "how windy it is"
     ]
    }
   ]
  },
  {
   "prompt": "Name something that makes your heart beat faster",
   "responses": [
    {
     "label": "exercise",
     "count": 46,
     "aliases": [
      "running",
      "working out",
      "workout",
      "cardio"
     ]
    },
    {
     "label": "being scared",
     "count": 20,
     "aliases": [
      "fear",
      "a scare",
      "being frightened",
      "scary movie"
     ]
    },
    {
     "label": "caffeine",
     "count": 13,
     "aliases": [
      "coffee",
      "energy drinks",
      "espresso"
     ]
    },
    {
     "label": "excitement",
     "count": 10,
     "aliases": [
      "being excited",
      "thrill",
      "roller coaster"
     ]
    },
    {
     "label": "climbing stairs",
     "count": 6,
     "aliases": [
      "stairs",
      "climbing hills",
      "going uphill"
     ]
    },
    {
     "label": "nervousness",
     "count": 5,
     "aliases": [
      "nerves",
      "being nervous",
      "anxiety",
      "stress"
     ]
    }
   ]
  },
  {
   "prompt": "Name something you use to start a campfire",
   "responses": [
    {
     "label": "matches",
     "count": 42,
     "aliases": [
      "match",
      "a match",
      "matchbox"
     ]
    },
    {
     "label": "a lighter",
     "count": 30,
     "aliases": [
      "lighter",
      "lighters"
     ]
    },
    {
     "label": "kindling",
     "count": 12,
     "aliases": [
      "twigs",
      "small sticks",
      "dry leaves"
     ]
    },
    {
     "label": "firewood",
     "count": 8,
     "aliases": [
      "logs",
      "wood",
      "sticks"
     ]
    },
    {
     "label": "newspaper",
     "count": 5,
     "aliases": [
      "paper",
      "old newspaper"
     ]
    },
    {
     "label": "lighter fluid",
     "count": 3,
     "aliases": [
      "fire starter",
      "starter fluid"
     ]
    }
   ]
  },
  {
   "prompt": "Name a flower people give on Mother's Day",
   "responses": [
    {
     "label": "roses",
     "count": 48,
     "aliases": [
      "rose",
      "bouquet of roses"
     ]
    },
    {
     "label": "tulips",
     "count": 20,
     "aliases": [
      "tulip"
     ]
    },
    {
     "label": "lilies",
     "count": 14,
     "aliases": [
      "lily",
      "lillies"
     ]
    },
    {
     "label": "carnations",
     "count": 9,
     "aliases": [
      "carnation"
     ]
    },
    {
     "label": "daisies",
     "count": 5,
     "aliases": [
      "daisy"
     ]
    },
    {
     "label": "orchids",
     "count": 4,
     "aliases": [
      "orchid"
     ]
    }
   ]
  },
  {
   "prompt": "Name something that floats on water",
   "responses": [
    {
     "label": "boat",
     "count": 40,
     "aliases": [
      "boats",
      "a boat",
      "canoe",
      "kayak"
     ]
    },
    {
     "label": "duck",
     "count": 22,
     "aliases": [
      "ducks",
      "a duck"
     ]
    },
    {
     "label": "leaf",
     "count": 15,
     "aliases": [
      "leaves",
      "a leaf"
     ]
    },
    {
     "label": "beach ball",
     "count": 10,
     "aliases": [
      "ball",
      "beach balls"
     ]
    },
    {
     "label": "raft",
     "count": 8,
     "aliases": [
      "rafts",
      "a raft",
      "float",
      "pool float"
     ]
    },
    {
     "label": "log",
     "count": 5,
     "aliases": [
      "logs",
      "a log",
      "driftwood"
     ]
    }
   ]
  },
  {
   "prompt": "Name a reason people go for a walk in the park",
   "responses": [
    {
     "label": "exercise",
     "count": 38,
     "aliases": [
      "get exercise",
      "stay fit",
      "fitness",
      "work out"
     ]
    },
    {
     "label": "fresh air",
     "count": 24,
     "aliases": [
      "get fresh air",
      "be outside",
      "get outdoors"
     ]
    },
    {
     "label": "to relax",
     "count": 16,
     "aliases": [
      "relax",
      "clear your head",
      "unwind",
      "de-stress"
     ]
    },
    {
     "label": "to walk the dog",
     "count": 11,
     "aliases": [
      "walk the dog",
      "dog walking",
      "walk their dog"
     ]
    },
    {
     "label": "to enjoy nature",
     "count": 6,
     "aliases": [
      "enjoy nature",
      "see nature",
      "nature"
     ]
    },
    {
     "label": "to spend time with family",
     "count": 5,
     "aliases": [
      "family time",
      "time with friends",
      "be with friends",
      "socialize"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name a popular college major",
   "responses": [
    {
     "label": "business",
     "count": 36,
     "aliases": [
      "business administration",
      "marketing",
      "finance"
     ]
    },
    {
     "label": "nursing",
     "count": 22,
     "aliases": [
      "nurse",
      "healthcare"
     ]
    },
    {
     "label": "psychology",
     "count": 16,
     "aliases": [
      "psych"
     ]
    },
    {
     "label": "computer science",
     "count": 15,
     "aliases": [
      "cs",
      "comp sci",
      "programming"
     ]
    },
    {
     "label": "engineering",
     "count": 11,
     "aliases": [
      "mechanical engineering",
      "electrical engineering"
     ]
    }
   ]
  },
  {
   "prompt": "Name something people do during their lunch break at work",
   "responses": [
    {
     "label": "eat at their desk",
     "count": 32,
     "aliases": [
      "eat lunch at desk",
      "eat at desk",
      "working lunch"
     ]
    },
    {
     "label": "go out to eat",
     "count": 28,
     "aliases": [
      "eat out",
      "restaurant",
      "grab lunch",
      "get food"
     ]
    },
    {
     "label": "take a walk",
     "count": 18,
     "aliases": [
      "walk",
      "go for a walk",
      "get fresh air"
     ]
    },
    {
     "label": "run errands",
     "count": 12,
     "aliases": [
      "errands",
      "go shopping",
      "personal errands"
     ]
    },
    {
     "label": "take a nap",
     "count": 10,
     "aliases": [
      "nap",
      "sleep",
      "rest"
     ]
    }
   ]
  },
  {
   "prompt": "Name a reason someone forgets their password",
   "responses": [
    {
     "label": "too many passwords",
     "count": 44,
     "aliases": [
      "so many passwords",
      "different password for everything",
      "many accounts"
     ]
    },
    {
     "label": "rarely log in",
     "count": 24,
     "aliases": [
      "don't use it often",
      "haven't logged in",
      "infrequent use"
     ]
    },
    {
     "label": "changed it recently",
     "count": 16,
     "aliases": [
      "just changed it",
      "new password",
      "reset it"
     ]
    },
    {
     "label": "caps lock is on",
     "count": 9,
     "aliases": [
      "caps lock",
      "capital letters",
      "typing error"
     ]
    },
    {
     "label": "account is old",
     "count": 7,
     "aliases": [
      "old account",
      "made it years ago"
     ]
    }
   ]
  },
  {
   "prompt": "Name a reason for a traffic jam",
   "responses": [
    {
     "label": "car accident",
     "count": 46,
     "aliases": [
      "accident",
      "crash",
      "wreck",
      "collision"
     ]
    },
    {
     "label": "rush hour",
     "count": 30,
     "aliases": [
      "too many cars",
      "congestion",
      "commute traffic"
     ]
    },
    {
     "label": "road construction",
     "count": 14,
     "aliases": [
      "construction",
      "road work",
      "lane closure"
     ]
    },
    {
     "label": "bad weather",
     "count": 6,
     "aliases": [
      "rain",
      "snow",
      "storm",
      "weather"
     ]
    },
    {
     "label": "broken traffic light",
     "count": 4,
     "aliases": [
      "traffic light out",
      "stoplight",
      "signal failure"
     ]
    }
   ]
  },
  {
   "prompt": "Name something students keep in a school locker",
   "responses": [
    {
     "label": "textbooks",
     "count": 38,
     "aliases": [
      "books",
      "school books",
      "textbook"
     ]
    },
    {
     "label": "backpack",
     "count": 24,
     "aliases": [
      "book bag",
      "bag",
      "bookbag"
     ]
    },
    {
     "label": "jacket",
     "count": 16,
     "aliases": [
      "coat",
      "hoodie",
      "sweatshirt"
     ]
    },
    {
     "label": "lunch",
     "count": 12,
     "aliases": [
      "lunch box",
      "lunchbox",
      "food"
     ]
    },
    {
     "label": "gym clothes",
     "count": 10,
     "aliases": [
      "gym uniform",
      "change of clothes",
      "sneakers"
     ]
    }
   ]
  },
  {
   "prompt": "Name something employees do during a meeting",
   "responses": [
    {
     "label": "take notes",
     "count": 36,
     "aliases": [
      "notes",
      "write notes",
      "note taking"
     ]
    },
    {
     "label": "check their phone",
     "count": 24,
     "aliases": [
      "look at phone",
      "scroll phone",
      "texting"
     ]
    },
    {
     "label": "ask questions",
     "count": 18,
     "aliases": [
      "questions",
      "ask a question"
     ]
    },
    {
     "label": "present slides",
     "count": 12,
     "aliases": [
      "give a presentation",
      "present",
      "slideshow"
     ]
    },
    {
     "label": "daydream",
     "count": 10,
     "aliases": [
      "zone out",
      "tune out",
      "doodle"
     ]
    }
   ]
  },
  {
   "prompt": "Name a seat many passengers prefer on a plane",
   "responses": [
    {
     "label": "window seat",
     "count": 52,
     "aliases": [
      "window",
      "by the window"
     ]
    },
    {
     "label": "aisle seat",
     "count": 36,
     "aliases": [
      "aisle",
      "on the aisle"
     ]
    },
    {
     "label": "exit row seat",
     "count": 7,
     "aliases": [
      "exit row",
      "extra legroom"
     ]
    },
    {
     "label": "front seat",
     "count": 3,
     "aliases": [
      "front of plane",
      "near the front",
      "first class"
     ]
    },
    {
     "label": "middle seat",
     "count": 2,
     "aliases": [
      "middle",
      "center seat"
     ]
    }
   ]
  }
 ],
 [
  {
   "prompt": "Name something people do at a wedding reception",
   "responses": [
    {
     "aliases": [
      "dancing",
      "dance floor"
     ],
     "count": 44,
     "label": "dance"
    },
    {
     "aliases": [
      "wedding cake",
      "cake"
     ],
     "count": 20,
     "label": "eat cake"
    },
    {
     "aliases": [
      "toast",
      "make a toast",
      "champagne toast"
     ],
     "count": 13,
     "label": "drink champagne"
    },
    {
     "aliases": [
      "photos",
      "pictures",
      "take pictures"
     ],
     "count": 12,
     "label": "take photos"
    },
    {
     "aliases": [
      "dinner",
      "eat",
      "meal",
      "buffet"
     ],
     "count": 11,
     "label": "eat dinner"
    }
   ]
  },
  {
   "prompt": "Name something people wear around their neck",
   "responses": [
    {
     "aliases": [
      "chain",
      "pendant",
      "necklaces"
     ],
     "count": 38,
     "label": "necklace"
    },
    {
     "aliases": [
      "winter scarf",
      "neck scarf"
     ],
     "count": 26,
     "label": "scarf"
    },
    {
     "aliases": [
      "necktie",
      "bow tie",
      "bowtie"
     ],
     "count": 18,
     "label": "tie"
    },
    {
     "aliases": [
      "id badge",
      "badge",
      "work badge"
     ],
     "count": 10,
     "label": "lanyard"
    },
    {
     "aliases": [
      "turtle neck",
      "turtleneck sweater"
     ],
     "count": 8,
     "label": "turtleneck"
    }
   ]
  },
  {
   "prompt": "Name a sport where players wear a helmet",
   "responses": [
    {
     "aliases": [
      "american football"
     ],
     "count": 52,
     "label": "football"
    },
    {
     "aliases": [
      "ice hockey"
     ],
     "count": 18,
     "label": "hockey"
    },
    {
     "aliases": [
      "batting"
     ],
     "count": 14,
     "label": "baseball"
    },
    {
     "aliases": [
      "bike racing",
      "bicycling",
      "biking"
     ],
     "count": 9,
     "label": "cycling"
    },
    {
     "aliases": [
      "lacrosse game"
     ],
     "count": 7,
     "label": "lacrosse"
    }
   ]
  },
  {
   "prompt": "Name something people buy at a hardware store",
   "responses": [
    {
     "aliases": [
      "hammers"
     ],
     "count": 32,
     "label": "hammer"
    },
    {
     "aliases": [
      "nail",
      "screws",
      "screw"
     ],
     "count": 22,
     "label": "nails"
    },
    {
     "aliases": [
      "paint can",
      "house paint"
     ],
     "count": 18,
     "label": "paint"
    },
    {
     "aliases": [
      "light bulb",
      "bulbs",
      "bulb"
     ],
     "count": 12,
     "label": "light bulbs"
    },
    {
     "aliases": [
      "measuring tape",
      "tape"
     ],
     "count": 9,
     "label": "tape measure"
    },
    {
     "aliases": [
      "power drill",
      "electric drill"
     ],
     "count": 7,
     "label": "drill"
    }
   ]
  },
  {
   "prompt": "Name a place where people hear live music",
   "responses": [
    {
     "aliases": [
      "arena",
      "stadium",
      "concert hall",
      "venue"
     ],
     "count": 34,
     "label": "concert venue"
    },
    {
     "aliases": [
      "pub",
      "club",
      "nightclub"
     ],
     "count": 24,
     "label": "bar"
    },
    {
     "aliases": [
      "festival",
      "outdoor festival"
     ],
     "count": 18,
     "label": "music festival"
    },
    {
     "aliases": [
      "theatre",
      "auditorium"
     ],
     "count": 14,
     "label": "theater"
    },
    {
     "aliases": [
      "outdoor park",
      "outdoors"
     ],
     "count": 6,
     "label": "park"
    },
    {
     "aliases": [
      "cafe",
      "coffee shop"
     ],
     "count": 4,
     "label": "restaurant"
    }
   ]
  },
  {
   "prompt": "Name something people do on Valentine's Day",
   "responses": [
    {
     "label": "go out to dinner",
     "count": 42,
     "aliases": [
      "dinner date",
      "eat out",
      "restaurant dinner",
      "date night"
     ]
    },
    {
     "label": "give flowers",
     "count": 22,
     "aliases": [
      "flowers",
      "roses",
      "bouquet"
     ]
    },
    {
     "label": "give chocolates",
     "count": 16,
     "aliases": [
      "chocolates",
      "chocolate",
      "box of chocolates",
      "candy"
     ]
    },
    {
     "label": "watch a movie",
     "count": 12,
     "aliases": [
      "movie",
      "film",
      "go to the movies"
     ]
    },
    {
     "label": "exchange cards",
     "count": 8,
     "aliases": [
      "cards",
      "valentine cards",
      "give a card"
     ]
    }
   ]
  },
  {
   "prompt": "Name an item of clothing people iron",
   "responses": [
    {
     "aliases": [
      "button-down shirt",
      "shirt",
      "button up shirt"
     ],
     "count": 44,
     "label": "dress shirt"
    },
    {
     "aliases": [
      "dress pants",
      "slacks",
      "trousers"
     ],
     "count": 20,
     "label": "pants"
    },
    {
     "aliases": [
      "dresses"
     ],
     "count": 16,
     "label": "dress"
    },
    {
     "aliases": [
      "blouses"
     ],
     "count": 11,
     "label": "blouse"
    },
    {
     "aliases": [
      "suit jacket",
      "blazer"
     ],
     "count": 9,
     "label": "suit"
    }
   ]
  }
 ]
];
