// ProtoQA crowdsourced development split, CC BY 4.0. See README for attribution.
//
// v3 difficulty pass (Dec 28, 2026): curated down from 6 boards / 42 prompts
// to the 21 hardest, cleanest prompts, regrouped into 3 boards ordered by
// descending top-answer share so each board ramps medium -> hardest like the
// estimated boards. Dropped: gimme prompts whose surveyed top answer took
// 47-87% (dog tricks 87, underwear 84, cake 75, work after high school 68,
// night job 63, dog in yard 61, pole/street 56, head-size vegetable 54,
// pizza cheese 47), a duplicated prompt ("pet in a cage" appeared twice),
// and prompts whose visible answer clusters were offensive, incoherent, or
// brand/politics-adjacent. Prompt text, cluster labels, counts, and aliases
// are unchanged from the published survey data; only selection and grouping
// changed. Counts are surveyed response counts (sums vary; the game
// normalizes to percentages), unlike estimated.ts percentage priors.
export const publishedBoards = [
  [
    {
      "prompt": "Name a reason why someone would wear gloves.",
      "responses": [
        {
          "label": "cold",
          "count": 38,
          "aliases": [
            "cold weather",
            "not get burned",
            "snow",
            "cool",
            "very cold",
            "cook",
            "grabbing something hot",
            "hot",
            "it's cold outside",
            "shoveling snow",
            "temperature",
            "the cold"
          ]
        },
        {
          "label": "cleaning",
          "count": 12,
          "aliases": [
            "wash bathrooms",
            "clean poop",
            "clean the house",
            "pick up trash",
            "scrub",
            "to wash",
            "wash dishes"
          ]
        },
        {
          "label": "surgery",
          "count": 10,
          "aliases": [
            "allergy",
            "exam",
            "for operate",
            "germ",
            "he is a nurse",
            "operation",
            "the germs",
            "to keep their hand cleans"
          ]
        },
        {
          "label": "protection",
          "count": 9,
          "aliases": [
            "hand care",
            "protect my hands",
            "take care of the hands",
            "to protect",
            "to protect your hands"
          ]
        },
        {
          "label": "work",
          "count": 8,
          "aliases": [
            "for work",
            "to do a work",
            "touch dangerous substances",
            "weld"
          ]
        },
        {
          "label": "boxing",
          "count": 7,
          "aliases": [
            "fight",
            "lifting weights",
            "sports",
            "to do exercise"
          ]
        },
        {
          "label": "dirt",
          "count": 5,
          "aliases": [
            "hard work",
            "not get dirty",
            "not getting dirty",
            "not to get dirty"
          ]
        },
        {
          "label": "hygiene",
          "count": 3,
          "aliases": [
            "they don't like touch things"
          ]
        },
        {
          "label": "cutting down tree",
          "count": 2,
          "aliases": [
            "not to cut yourself"
          ]
        },
        {
          "label": "because it's cool",
          "count": 1,
          "aliases": []
        }
      ]
    },
    {
      "prompt": "Name a piece of equipment that you are likely to find at your office and not at home?",
      "responses": [
        {
          "label": "printer",
          "count": 37,
          "aliases": [
            "copier",
            "copiers",
            "fax",
            "fax machine",
            "multifunction printer",
            "photocopier"
          ]
        },
        {
          "label": "desk",
          "count": 15,
          "aliases": [
            "desks",
            "file cabinet",
            "office cabinets",
            "safe"
          ]
        },
        {
          "label": "computer",
          "count": 13,
          "aliases": [
            "internet switch",
            "laptop",
            "my computer",
            "pc",
            "server"
          ]
        },
        {
          "label": "stapler",
          "count": 11,
          "aliases": [
            "clip",
            "clips",
            "electric stapler",
            "staples"
          ]
        },
        {
          "label": "pencil",
          "count": 10,
          "aliases": [
            "archive",
            "calculator",
            "files",
            "notebooks",
            "pen"
          ]
        },
        {
          "label": "microwave",
          "count": 5,
          "aliases": [
            "automatic drip coffee makers",
            "business telephone system",
            "paper shredder",
            "vending machine"
          ]
        },
        {
          "label": "typewriter",
          "count": 4,
          "aliases": []
        },
        {
          "label": "chess",
          "count": 2,
          "aliases": [
            "soccer"
          ]
        },
        {
          "label": "security system",
          "count": 1,
          "aliases": []
        }
      ]
    },
    {
      "prompt": "Name a sport that requires a lot of equipment.",
      "responses": [
        {
          "label": "football",
          "count": 36,
          "aliases": [
            "american football",
            "nfl",
            "rugby"
          ]
        },
        {
          "label": "hockey",
          "count": 23,
          "aliases": []
        },
        {
          "label": "soccer",
          "count": 14,
          "aliases": []
        },
        {
          "label": "baseball",
          "count": 8,
          "aliases": [
            "basseball"
          ]
        },
        {
          "label": "golf",
          "count": 5,
          "aliases": []
        },
        {
          "label": "car racing",
          "count": 4,
          "aliases": [
            "formula 1",
            "motocross",
            "races"
          ]
        },
        {
          "label": "basketball",
          "count": 2,
          "aliases": [
            "hoops"
          ]
        },
        {
          "label": "fencing",
          "count": 2,
          "aliases": []
        },
        {
          "label": "high jump",
          "count": 1,
          "aliases": []
        },
        {
          "label": "sky-diving",
          "count": 1,
          "aliases": []
        },
        {
          "label": "snowboard",
          "count": 1,
          "aliases": []
        },
        {
          "label": "swimming",
          "count": 1,
          "aliases": []
        },
        {
          "label": "tennis",
          "count": 1,
          "aliases": []
        }
      ]
    },
    {
      "prompt": "Name something they give away free to attract customers to a store.",
      "responses": [
        {
          "label": "food",
          "count": 34,
          "aliases": [
            "candies",
            "candy",
            "sweet",
            "food samples",
            "appetizer",
            "cake",
            "cookies",
            "hotdogs",
            "sausages"
          ]
        },
        {
          "label": "samples",
          "count": 26,
          "aliases": [
            "sample",
            "free samples",
            "free examples",
            "free trial",
            "products",
            "tests"
          ]
        },
        {
          "label": "coupon",
          "count": 14,
          "aliases": [
            "coupons",
            "offers",
            "discount",
            "discount coupons",
            "gift card",
            "purchase coupons",
            "tickets"
          ]
        },
        {
          "label": "coffee",
          "count": 7,
          "aliases": [
            "juice",
            "water"
          ]
        },
        {
          "label": "brochures",
          "count": 5,
          "aliases": [
            "advertising flyers",
            "calendar",
            "signs"
          ]
        },
        {
          "label": "fragrance",
          "count": 4,
          "aliases": [
            "scent"
          ]
        },
        {
          "label": "pen",
          "count": 4,
          "aliases": [
            "plastic bags",
            "toys",
            "tshirts"
          ]
        },
        {
          "label": "an iphone",
          "count": 1,
          "aliases": []
        }
      ]
    },
    {
      "prompt": "Name a place where you might have a long conversation with someone who works there.",
      "responses": [
        {
          "label": "bar",
          "count": 31,
          "aliases": [
            "a bar",
            "cafe",
            "cafes",
            "cafeteria",
            "coffee",
            "coffee shop",
            "dining room",
            "in a bar",
            "in the disco",
            "kfc",
            "mcdonald",
            "mcdonalds",
            "nightclub",
            "pub",
            "restaurant"
          ]
        },
        {
          "label": "hospital",
          "count": 14,
          "aliases": [
            "counselor",
            "doctor office",
            "psychiatric hospital",
            "psychologist",
            "therapist"
          ]
        },
        {
          "label": "bank",
          "count": 12,
          "aliases": [
            "a bank",
            "the bank"
          ]
        },
        {
          "label": "park",
          "count": 10,
          "aliases": [
            "amusement park",
            "beach",
            "forest",
            "garden",
            "square"
          ]
        },
        {
          "label": "office",
          "count": 9,
          "aliases": [
            "google",
            "human resources",
            "insurance companies",
            "nasa",
            "the office"
          ]
        },
        {
          "label": "mall",
          "count": 7,
          "aliases": [
            "center mall",
            "cloth store",
            "clothing store",
            "store",
            "supermarket",
            "walmart"
          ]
        },
        {
          "label": "cine",
          "count": 3,
          "aliases": [
            "movie theater",
            "theater"
          ]
        },
        {
          "label": "barbershop",
          "count": 1,
          "aliases": []
        },
        {
          "label": "car dealership",
          "count": 1,
          "aliases": []
        },
        {
          "label": "church",
          "count": 1,
          "aliases": []
        },
        {
          "label": "fire station",
          "count": 1,
          "aliases": []
        },
        {
          "label": "government agencies",
          "count": 1,
          "aliases": []
        },
        {
          "label": "library",
          "count": 1,
          "aliases": []
        },
        {
          "label": "a mechanical workshop",
          "count": 1,
          "aliases": []
        },
        {
          "label": "rest room",
          "count": 1,
          "aliases": []
        }
      ]
    },
    {
      "prompt": "Name a popular dish made with cheese.",
      "responses": [
        {
          "label": "pizza",
          "count": 27,
          "aliases": []
        },
        {
          "label": "mac and cheese",
          "count": 25,
          "aliases": [
            "macaroni and cheese",
            "macaroni",
            "cheeseburger",
            "mac & cheese",
            "arizona cheese crisp",
            "beer mac n cheese",
            "mac n cheese",
            "macaroni with cheeses",
            "macaroni with three cheeses"
          ]
        },
        {
          "label": "cheese burger",
          "count": 11,
          "aliases": [
            "burger",
            "cheese bread",
            "bread with cheese",
            "hamburger",
            "hot dog",
            "reuben sandwich"
          ]
        },
        {
          "label": "cheesecake",
          "count": 9,
          "aliases": [
            "cheese cake",
            "pasty"
          ]
        },
        {
          "label": "lasagna",
          "count": 8,
          "aliases": [
            "spaghetti",
            "pasta"
          ]
        },
        {
          "label": "fondue",
          "count": 3,
          "aliases": []
        },
        {
          "label": "cachapa",
          "count": 2,
          "aliases": []
        },
        {
          "label": "nachos",
          "count": 2,
          "aliases": []
        },
        {
          "label": "quesadilla",
          "count": 2,
          "aliases": []
        },
        {
          "label": "aligot",
          "count": 1,
          "aliases": []
        },
        {
          "label": "arepa",
          "count": 1,
          "aliases": []
        },
        {
          "label": "cheese crisp",
          "count": 1,
          "aliases": []
        },
        {
          "label": "cheese noodles",
          "count": 1,
          "aliases": []
        },
        {
          "label": "cheese sticks",
          "count": 1,
          "aliases": []
        },
        {
          "label": "ricotta",
          "count": 1,
          "aliases": []
        },
        {
          "label": "tartiflette",
          "count": 1,
          "aliases": []
        }
      ]
    },
    {
      "prompt": "Name something that gets caught in your hair.",
      "responses": [
        {
          "label": "gum",
          "count": 23,
          "aliases": [
            "bubble gum",
            "chewing gum"
          ]
        },
        {
          "label": "hair comb",
          "count": 21,
          "aliases": [
            "brush",
            "comb",
            "brush hair"
          ]
        },
        {
          "label": "hook",
          "count": 16,
          "aliases": [
            "cap",
            "hair hook",
            "necklace",
            "band",
            "chain",
            "earring",
            "glasses",
            "gripper",
            "headband",
            "hooks"
          ]
        },
        {
          "label": "dust",
          "count": 10,
          "aliases": [
            "dirt",
            "powder",
            "sand",
            "smoke",
            "snow"
          ]
        },
        {
          "label": "lice",
          "count": 10,
          "aliases": [
            "lies",
            "bee",
            "bugs",
            "fleas",
            "louse"
          ]
        },
        {
          "label": "leaf",
          "count": 7,
          "aliases": [
            "leaves",
            "a leaf"
          ]
        },
        {
          "label": "dandruff",
          "count": 6,
          "aliases": []
        },
        {
          "label": "fingers",
          "count": 1,
          "aliases": []
        },
        {
          "label": "thread",
          "count": 1,
          "aliases": []
        },
        {
          "label": "trash",
          "count": 1,
          "aliases": []
        }
      ]
    }
  ],
  [
    {
      "prompt": "Name something that keeps children safe.",
      "responses": [
        {
          "label": "seat belt",
          "count": 40,
          "aliases": [
            "belt",
            "car children chair",
            "car seat",
            "helmet",
            "safety belt",
            "seat belts",
            "seatbelt"
          ]
        },
        {
          "label": "parents",
          "count": 14,
          "aliases": [
            "baby sitter",
            "kindergarten",
            "parental supervision",
            "people",
            "supervision",
            "the mom"
          ]
        },
        {
          "label": "911",
          "count": 10,
          "aliases": [
            "police"
          ]
        },
        {
          "label": "cot",
          "count": 8,
          "aliases": [
            "baby bed",
            "cradle",
            "crib",
            "pillow",
            "teddy",
            "toys"
          ]
        },
        {
          "label": "locks",
          "count": 7,
          "aliases": [
            "corral",
            "doors",
            "fence",
            "railing",
            "railings"
          ]
        },
        {
          "label": "watch",
          "count": 7,
          "aliases": [
            "rules",
            "save life",
            "sleep",
            "stranger danger",
            "vegetables",
            "watch out"
          ]
        },
        {
          "label": "diapers",
          "count": 5,
          "aliases": [
            "baby bottles",
            "clothes",
            "coats"
          ]
        },
        {
          "label": "vaccines",
          "count": 4,
          "aliases": [
            "doctor",
            "medicine"
          ]
        },
        {
          "label": "cameras",
          "count": 1,
          "aliases": []
        },
        {
          "label": "walker",
          "count": 1,
          "aliases": []
        }
      ]
    },
    {
      "prompt": "Name something at the store you would find on the same aisle as cereal.",
      "responses": [
        {
          "label": "cookies",
          "count": 39,
          "aliases": [
            "candy",
            "cookes",
            "galletas"
          ]
        },
        {
          "label": "milk",
          "count": 26,
          "aliases": [
            "milk powder"
          ]
        },
        {
          "label": "oats",
          "count": 13,
          "aliases": [
            "oatmeal",
            "grains",
            "oat"
          ]
        },
        {
          "label": "bread",
          "count": 3,
          "aliases": []
        },
        {
          "label": "nuts",
          "count": 3,
          "aliases": [
            "seeds"
          ]
        },
        {
          "label": "chocolate",
          "count": 2,
          "aliases": []
        },
        {
          "label": "deodorant",
          "count": 2,
          "aliases": [
            "toothpaste"
          ]
        },
        {
          "label": "doritos",
          "count": 2,
          "aliases": [
            "snack"
          ]
        },
        {
          "label": "nutritional bars",
          "count": 2,
          "aliases": [
            "protein bars"
          ]
        },
        {
          "label": "signs",
          "count": 2,
          "aliases": [
            "spoons"
          ]
        },
        {
          "label": "mayonnaise",
          "count": 1,
          "aliases": []
        },
        {
          "label": "salad",
          "count": 1,
          "aliases": []
        }
      ]
    },
    {
      "prompt": "Name a sign that two people are friends.",
      "responses": [
        {
          "label": "hug",
          "count": 35,
          "aliases": [
            "affected",
            "fellowship",
            "giving kisses on the cheek",
            "hug and laughs",
            "hugs",
            "kiss",
            "love",
            "physical contact",
            "regards",
            "smile",
            "smiles",
            "the way to treat",
            "they hug",
            "they smile",
            "treatment"
          ]
        },
        {
          "label": "trust",
          "count": 19,
          "aliases": [
            "confiance",
            "confidence",
            "loyalty",
            "they know each other secrets"
          ]
        },
        {
          "label": "they are always together",
          "count": 12,
          "aliases": [
            "always seen together",
            "go out often",
            "hang out",
            "hang out together",
            "spending time together",
            "they go together",
            "they spend a lot of time together",
            "time spent together",
            "walk together"
          ]
        },
        {
          "label": "talk",
          "count": 12,
          "aliases": [
            "secrets are shared",
            "talk too much",
            "the way to talk",
            "they say hi to each other",
            "they talk a long time",
            "they talk a lot",
            "they talk everyday",
            "they talk frequently",
            "they're talk even when they're on bathroom"
          ]
        },
        {
          "label": "laughs",
          "count": 4,
          "aliases": [
            "jokes",
            "they tell jokes each other"
          ]
        },
        {
          "label": "calls",
          "count": 3,
          "aliases": [
            "communication"
          ]
        },
        {
          "label": "greeting",
          "count": 3,
          "aliases": [
            "handshakes"
          ]
        },
        {
          "label": "support",
          "count": 2,
          "aliases": [
            "they support each other"
          ]
        },
        {
          "label": "when they treat well",
          "count": 1,
          "aliases": []
        }
      ]
    },
    {
      "prompt": "Name something that would make someone change their return flight.",
      "responses": [
        {
          "label": "emergency",
          "count": 33,
          "aliases": [
            "a love",
            "a message from someone important",
            "a person",
            "an emergency",
            "birth of a son",
            "death of a family member",
            "family",
            "family death",
            "family disease",
            "family emergency",
            "family problem",
            "felt in love",
            "girlfriend",
            "he lost a family member",
            "his poor little angel stays",
            "loss of a relative",
            "love",
            "miss someone",
            "the death of a relative",
            "unexpected",
            "urgency"
          ]
        },
        {
          "label": "weather",
          "count": 29,
          "aliases": [
            "bad weather",
            "blizzard",
            "calamity",
            "harsh weather",
            "hurricanes",
            "snow storm",
            "storm"
          ]
        },
        {
          "label": "disease",
          "count": 7,
          "aliases": [
            "cold",
            "get sick",
            "sickness"
          ]
        },
        {
          "label": "forget something",
          "count": 6,
          "aliases": [
            "forget the passport",
            "forget your phone",
            "time"
          ]
        },
        {
          "label": "lag",
          "count": 6,
          "aliases": [
            "bad service",
            "delay",
            "repentance",
            "the hour of arrival"
          ]
        },
        {
          "label": "work",
          "count": 6,
          "aliases": [
            "found job",
            "have to do another thing",
            "impromptu work meeting"
          ]
        },
        {
          "label": "lost money",
          "count": 3,
          "aliases": [
            "cheaper seats",
            "lack of money"
          ]
        },
        {
          "label": "bad news",
          "count": 1,
          "aliases": []
        }
      ]
    },
    {
      "prompt": "Name something that people often remember for a long time, even when they get old.",
      "responses": [
        {
          "label": "first love",
          "count": 30,
          "aliases": [
            "a kiss",
            "first kiss",
            "first time",
            "first time something happened",
            "lose virginity",
            "love",
            "love of his life",
            "one love",
            "the first person they fell in love",
            "wedding"
          ]
        },
        {
          "label": "parents",
          "count": 20,
          "aliases": [
            "family",
            "family members",
            "friends",
            "grandmother",
            "mother",
            "pets",
            "relations",
            "sons",
            "when a son is born",
            "wife"
          ]
        },
        {
          "label": "name",
          "count": 14,
          "aliases": [
            "age",
            "name of family",
            "names",
            "your age"
          ]
        },
        {
          "label": "childhood",
          "count": 12,
          "aliases": [
            "best childhood moments",
            "children trauma",
            "memories of childness"
          ]
        },
        {
          "label": "birthday",
          "count": 6,
          "aliases": []
        },
        {
          "label": "travel",
          "count": 5,
          "aliases": [
            "happy moment",
            "happy moments",
            "travels"
          ]
        },
        {
          "label": "accidents",
          "count": 2,
          "aliases": [
            "bad experiences"
          ]
        },
        {
          "label": "youth",
          "count": 2,
          "aliases": []
        },
        {
          "label": "achievements",
          "count": 1,
          "aliases": []
        },
        {
          "label": "graduation day",
          "count": 1,
          "aliases": []
        },
        {
          "label": "anniversaries",
          "count": 1,
          "aliases": []
        },
        {
          "label": "heat",
          "count": 1,
          "aliases": []
        }
      ]
    },
    {
      "prompt": "Name something scary that people are no longer scared of when they get older.",
      "responses": [
        {
          "label": "darkness",
          "count": 26,
          "aliases": [
            "dark",
            "shadow"
          ]
        },
        {
          "label": "ghosts",
          "count": 14,
          "aliases": [
            "ghost",
            "ghost in the closet",
            "the ghosts"
          ]
        },
        {
          "label": "death",
          "count": 12,
          "aliases": [
            "dead",
            "die alone",
            "to die",
            "to the dead"
          ]
        },
        {
          "label": "clowns",
          "count": 9,
          "aliases": [
            "clown",
            "the clowns"
          ]
        },
        {
          "label": "monsters",
          "count": 9,
          "aliases": [
            "closet monster",
            "monster",
            "monsters in the closet"
          ]
        },
        {
          "label": "boogeyman",
          "count": 8,
          "aliases": [
            "the boogeyman"
          ]
        },
        {
          "label": "spiders",
          "count": 5,
          "aliases": []
        },
        {
          "label": "dogs",
          "count": 2,
          "aliases": [
            "animals"
          ]
        },
        {
          "label": "films",
          "count": 2,
          "aliases": [
            "movies"
          ]
        },
        {
          "label": "doctor",
          "count": 1,
          "aliases": []
        },
        {
          "label": "oldness",
          "count": 1,
          "aliases": []
        },
        {
          "label": "lightning",
          "count": 1,
          "aliases": []
        },
        {
          "label": "live alone",
          "count": 1,
          "aliases": []
        },
        {
          "label": "police",
          "count": 1,
          "aliases": []
        },
        {
          "label": "raising kids",
          "count": 1,
          "aliases": []
        }
      ]
    },
    {
      "prompt": "Name something around the house that’s often replaced.",
      "responses": [
        {
          "label": "light bulbs",
          "count": 23,
          "aliases": [
            "lamps",
            "glass light",
            "lights bulbs"
          ]
        },
        {
          "label": "toilet paper",
          "count": 15,
          "aliases": [
            "toothpaste",
            "paper",
            "soap",
            "toothbrush"
          ]
        },
        {
          "label": "broom",
          "count": 9,
          "aliases": [
            "bags",
            "brush",
            "cleaning articles",
            "garbage disposal",
            "hose"
          ]
        },
        {
          "label": "food",
          "count": 8,
          "aliases": [
            "spices",
            "vegetable"
          ]
        },
        {
          "label": "furniture",
          "count": 8,
          "aliases": [
            "chairs",
            "fridge"
          ]
        },
        {
          "label": "curtains",
          "count": 7,
          "aliases": [
            "carpet",
            "blankets"
          ]
        },
        {
          "label": "plants",
          "count": 5,
          "aliases": [
            "flowers",
            "grass",
            "vase water"
          ]
        },
        {
          "label": "tv",
          "count": 5,
          "aliases": [
            "computer",
            "power strips",
            "speaker"
          ]
        },
        {
          "label": "paint",
          "count": 4,
          "aliases": []
        },
        {
          "label": "painting",
          "count": 4,
          "aliases": [
            "wall painting"
          ]
        },
        {
          "label": "dishes",
          "count": 3,
          "aliases": [
            "ceramic"
          ]
        },
        {
          "label": "batteries",
          "count": 2,
          "aliases": []
        },
        {
          "label": "door",
          "count": 2,
          "aliases": [
            "fence"
          ]
        },
        {
          "label": "dog",
          "count": 1,
          "aliases": []
        },
        {
          "label": "keys",
          "count": 1,
          "aliases": []
        },
        {
          "label": "water filter",
          "count": 1,
          "aliases": []
        }
      ]
    }
  ],
  [
    {
      "prompt": "Besides birds, name a pet people keep in a cage.",
      "responses": [
        {
          "label": "hamster",
          "count": 40,
          "aliases": [
            "hamsters",
            "hámster",
            "hanters"
          ]
        },
        {
          "label": "monkey",
          "count": 14,
          "aliases": [
            "monkeys"
          ]
        },
        {
          "label": "rabbit",
          "count": 11,
          "aliases": [
            "rabbits",
            "bunnies"
          ]
        },
        {
          "label": "snake",
          "count": 10,
          "aliases": [
            "lizard",
            "lizards",
            "lizars",
            "serpent",
            "snakes",
            "snakes.",
            "turtle"
          ]
        },
        {
          "label": "parrot",
          "count": 7,
          "aliases": [
            "parrots",
            "turkeys"
          ]
        },
        {
          "label": "mouse",
          "count": 5,
          "aliases": []
        },
        {
          "label": "dog",
          "count": 4,
          "aliases": [
            "a puppie",
            "dogs"
          ]
        },
        {
          "label": "lion",
          "count": 4,
          "aliases": [
            "lions",
            "lyon",
            "tiger"
          ]
        },
        {
          "label": "rat",
          "count": 2,
          "aliases": [
            "rodent"
          ]
        },
        {
          "label": "chicken",
          "count": 1,
          "aliases": []
        }
      ]
    },
    {
      "prompt": "Name a reason why you might give a waiter a good tip.",
      "responses": [
        {
          "label": "good service",
          "count": 36,
          "aliases": [
            "great service",
            "service",
            "excellent service",
            "for good service",
            "getting better",
            "good services",
            "very good service",
            "work"
          ]
        },
        {
          "label": "good attention",
          "count": 29,
          "aliases": [
            "attention",
            "attention service",
            "attention.",
            "be attentive to your customers",
            "buena atencion",
            "for being attentive and kind",
            "great attention"
          ]
        },
        {
          "label": "good conduct",
          "count": 9,
          "aliases": [
            "good manners",
            "good person",
            "he is a good person",
            "if they are kind to me",
            "it was kind to me",
            "kind person",
            "kindness",
            "nice"
          ]
        },
        {
          "label": "amiability",
          "count": 8,
          "aliases": [
            "friendly",
            "smile",
            "family",
            "friendliness"
          ]
        },
        {
          "label": "fast service",
          "count": 5,
          "aliases": [
            "efficient",
            "speed"
          ]
        },
        {
          "label": "beauty",
          "count": 2,
          "aliases": []
        },
        {
          "label": "because they lives basically of waiter",
          "count": 2,
          "aliases": [
            "courtesy"
          ]
        },
        {
          "label": "good deal",
          "count": 2,
          "aliases": []
        },
        {
          "label": "being kind",
          "count": 1,
          "aliases": []
        },
        {
          "label": "good treat",
          "count": 1,
          "aliases": []
        },
        {
          "label": "suggestion",
          "count": 1,
          "aliases": []
        }
      ]
    },
    {
      "prompt": "Name something that is hard to guess about a person you are just meeting.",
      "responses": [
        {
          "label": "age",
          "count": 35,
          "aliases": [
            "birth place",
            "birthday",
            "birthday date",
            "sign",
            "their age",
            "year old",
            "zodiac sign"
          ]
        },
        {
          "label": "favorite color",
          "count": 28,
          "aliases": [
            "bad habits",
            "color",
            "dreams",
            "favorite food",
            "favorite movie",
            "favorite song",
            "food taste",
            "his favorite color",
            "honesty",
            "if you like someone",
            "music taste",
            "personality",
            "pleasures",
            "self esteem",
            "the feelings",
            "their thoughts",
            "thought",
            "thoughts",
            "trust",
            "who they like",
            "will have good feelings",
            "your interests"
          ]
        },
        {
          "label": "name",
          "count": 12,
          "aliases": [
            "last name"
          ]
        },
        {
          "label": "job",
          "count": 11,
          "aliases": [
            "education",
            "his religion",
            "his virginity",
            "past",
            "religion",
            "salary",
            "their house",
            "traumas"
          ]
        },
        {
          "label": "dad's name",
          "count": 6,
          "aliases": [
            "mother's name",
            "parents name",
            "partner",
            "who are your parents"
          ]
        },
        {
          "label": "weight",
          "count": 5,
          "aliases": [
            "allergies",
            "height",
            "iq"
          ]
        },
        {
          "label": "underwear",
          "count": 1,
          "aliases": []
        }
      ]
    },
    {
      "prompt": "Name something people might turn their garage into.",
      "responses": [
        {
          "label": "room",
          "count": 29,
          "aliases": [
            "game room",
            "courtyard",
            "gym",
            "family room",
            "games room",
            "garden",
            "movie theater",
            "party room",
            "play room",
            "pool",
            "weight room",
            "work out room",
            "yard"
          ]
        },
        {
          "label": "store",
          "count": 17,
          "aliases": [
            "office",
            "business",
            "car wash",
            "carwash",
            "garage sale",
            "garage sales",
            "restaurant",
            "shop",
            "thrift store"
          ]
        },
        {
          "label": "workshop",
          "count": 11,
          "aliases": [
            "studio",
            "a studio"
          ]
        },
        {
          "label": "bar",
          "count": 10,
          "aliases": [
            "a tavern",
            "bowling alley",
            "cinema",
            "pub",
            "tavern"
          ]
        },
        {
          "label": "bedroom",
          "count": 8,
          "aliases": [
            "home",
            "man cave"
          ]
        },
        {
          "label": "storage",
          "count": 6,
          "aliases": [
            "warehouse",
            "bikes",
            "tools"
          ]
        }
      ]
    },
    {
      "prompt": "Name a reason why a person might prefer to own a cat over a dog.",
      "responses": [
        {
          "label": "they don't bark",
          "count": 22,
          "aliases": [
            "barking",
            "quiet",
            "dogs are friendly",
            "dogs have too much energy",
            "less noisy",
            "more calm",
            "more order",
            "more quiet",
            "noise",
            "reduce stress",
            "they are calmer",
            "they are more quiet",
            "they're quiet",
            "tranquility"
          ]
        },
        {
          "label": "clean",
          "count": 17,
          "aliases": [
            "bath",
            "because cats are less messy",
            "cat doesn't piss everywhere",
            "neat",
            "they are cleaner",
            "they are more neat",
            "they bury their poop",
            "they can bathe alone",
            "they don't need take a shower"
          ]
        },
        {
          "label": "size",
          "count": 12,
          "aliases": [
            "for its size",
            "size men",
            "small",
            "smaller",
            "the are smaller",
            "the size",
            "their smaller"
          ]
        },
        {
          "label": "cats are cute",
          "count": 9,
          "aliases": [
            "cute",
            "empathy",
            "fluffiness",
            "her fur",
            "love",
            "meow",
            "the cats are cuter",
            "they're adorable"
          ]
        },
        {
          "label": "allergies",
          "count": 8,
          "aliases": [
            "affected"
          ]
        },
        {
          "label": "mice",
          "count": 7,
          "aliases": [
            "cats are more disastrous",
            "cats are not friendly",
            "cats hunt mice",
            "they eat mice",
            "to eat mice"
          ]
        },
        {
          "label": "freedom",
          "count": 4,
          "aliases": [
            "independent",
            "they are more independence",
            "they are more independent"
          ]
        },
        {
          "label": "attention",
          "count": 3,
          "aliases": [
            "superior intelligence",
            "they are clever"
          ]
        },
        {
          "label": "don't have to take it outside to use the bathroom",
          "count": 3,
          "aliases": [
            "don't need to be taken for a walk",
            "you don't have to take them out for a walk"
          ]
        },
        {
          "label": "eat little",
          "count": 2,
          "aliases": [
            "food"
          ]
        },
        {
          "label": "loyalty",
          "count": 2,
          "aliases": [
            "partner"
          ]
        },
        {
          "label": "good conduct",
          "count": 1,
          "aliases": []
        },
        {
          "label": "good smell",
          "count": 1,
          "aliases": []
        },
        {
          "label": "gusto personal",
          "count": 1,
          "aliases": []
        }
      ]
    },
    {
      "prompt": "Name something people buy that lasts a long time.",
      "responses": [
        {
          "label": "phone",
          "count": 20,
          "aliases": [
            "computer",
            "batteries",
            "tv",
            "watch",
            "battery",
            "cell phone",
            "console of video games",
            "pc",
            "phones",
            "television",
            "televisor"
          ]
        },
        {
          "label": "house",
          "count": 15,
          "aliases": [
            "a house",
            "houses"
          ]
        },
        {
          "label": "food",
          "count": 14,
          "aliases": [
            "candy",
            "eat",
            "flavoring",
            "food dishes",
            "long lasting milk",
            "sausages",
            "water",
            "wine"
          ]
        },
        {
          "label": "car",
          "count": 9,
          "aliases": [
            "cars",
            "a car",
            "old car"
          ]
        },
        {
          "label": "clothes",
          "count": 9,
          "aliases": [
            "shoes",
            "clothing",
            "jackets"
          ]
        },
        {
          "label": "fridge",
          "count": 7,
          "aliases": [
            "refrigerator",
            "washing machine"
          ]
        },
        {
          "label": "kitchen",
          "count": 6,
          "aliases": []
        },
        {
          "label": "shampoo",
          "count": 5,
          "aliases": [
            "soap",
            "tooth brusher",
            "toothpaste"
          ]
        },
        {
          "label": "anvil",
          "count": 2,
          "aliases": [
            "hammer"
          ]
        },
        {
          "label": "bed",
          "count": 2,
          "aliases": []
        },
        {
          "label": "broom",
          "count": 2,
          "aliases": []
        },
        {
          "label": "ball",
          "count": 1,
          "aliases": []
        },
        {
          "label": "bicycle",
          "count": 1,
          "aliases": []
        },
        {
          "label": "christmas tree",
          "count": 1,
          "aliases": []
        },
        {
          "label": "dishes",
          "count": 1,
          "aliases": []
        },
        {
          "label": "dog",
          "count": 1,
          "aliases": []
        },
        {
          "label": "pool",
          "count": 1,
          "aliases": []
        }
      ]
    },
    {
      "prompt": "Name something people might buy for a house that they would not buy for an apartment.",
      "responses": [
        {
          "label": "pool",
          "count": 19,
          "aliases": [
            "tank",
            "a pool",
            "water tank",
            "tool"
          ]
        },
        {
          "label": "pruner",
          "count": 19,
          "aliases": [
            "plants",
            "trees",
            "a tree",
            "a watering can for the garden",
            "garden",
            "garden supplies",
            "gardening tools",
            "have a garden",
            "lawn mower",
            "tree for yourself"
          ]
        },
        {
          "label": "car",
          "count": 11,
          "aliases": [
            "broom",
            "garage door",
            "a car for my garage",
            "a garage door",
            "garage",
            "garage things"
          ]
        },
        {
          "label": "chimney",
          "count": 11,
          "aliases": [
            "furniture",
            "bed",
            "carpet",
            "chairs",
            "doorbell"
          ]
        },
        {
          "label": "dog",
          "count": 11,
          "aliases": [
            "pet",
            "pets",
            "dog pound",
            "kennel"
          ]
        },
        {
          "label": "a swing",
          "count": 7,
          "aliases": [
            "bicycle",
            "couch",
            "football goals",
            "outdoor couches",
            "piano",
            "trampoline"
          ]
        },
        {
          "label": "courtyard",
          "count": 4,
          "aliases": [
            "land",
            "portal",
            "roof"
          ]
        },
        {
          "label": "grill",
          "count": 4,
          "aliases": [
            "barbecue",
            "barbecue grill"
          ]
        },
        {
          "label": "assurance",
          "count": 1,
          "aliases": []
        }
      ]
    }
  ]
];
