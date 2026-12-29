export type Article = {
  slug: string; title: string; description: string; date: string; minutes: number;
  sections: { heading: string; paragraphs: string[] }[];
};

export const articles: Article[] = [
  {
    slug: "obvious-answer-isnt-always-the-hive-answer",
    title: "Why the Obvious Answer Isn't Always the Hive Answer",
    description: "The first answer that pops into your head feels universal. Consensus games exist to prove how often it isn't — and why that's the fun part.",
    date: "2026-12-29", minutes: 4,
    sections: [
      { heading: "Your brain is not a survey", paragraphs: [
        "Ask a room to name a fruit and someone will shout \"apple\" before the question is finished. Ask the same room to name a fruit you'd put in a smoothie and the answers scatter: banana, strawberry, mango, blueberry. The obvious answer didn't disappear — it just stopped being obvious the moment the question added a twist. That gap between \"the first thing I thought of\" and \"the first thing most people thought of\" is the entire game of The Hive Mind.",
        "Psychologists call the underlying trap the false-consensus effect: we assume our own preferences, memories, and associations are more typical than they are. If you grew up eating oatmeal every morning, oatmeal feels like the default breakfast. If your household ran on eggs and bacon, oatmeal barely registers. Neither of you is wrong about breakfast. You're both wrong about each other, and a consensus game turns that very human error into points.",
      ]},
      { heading: "Specific questions split the hive", paragraphs: [
        "Broad prompts produce landslides. Narrow prompts produce arguments — and arguments are where good daily boards live. \"Name a sport\" is a coin flip between football and basketball. \"Name a sport that's way harder than it looks on TV\" opens the field: golf, gymnastics, figure skating, surfing. Every answer is defensible, nobody is certain, and the top answer might only claim a third of the hive. That uncertainty is not a flaw in the question. It is the question working as designed.",
        "This is why Hive Mind boards are built with flatter answer distributions than a typical survey. When the top answer takes 60% of responses, the question is a formality. When it takes 25%, you have to actually model other people: What did they watch growing up? What did their parents cook? What would a tired person type in twenty seconds without overthinking? The timer matters here. Consensus is a snap judgment, and snap judgments are exactly what the clock forces you to predict.",
      ]},
      { heading: "How to think like everyone else", paragraphs: [
        "The reliable strategy is to answer the question twice. First, notice your own answer. Then ask what the median person — not your friends, not your feed, the whole sprawling hive — would say. Favor the answer that's easiest to spell, easiest to picture, and most often repeated in everyday life. Brand names beat generic descriptions when the brand is the category in most people's heads. Childhood defaults beat adult refinements. The answer from the commercial beats the answer from the documentary.",
        "And when you miss, read the breakdown. The results screen is a tiny ethnography of everyone who played, or of the survey and estimates behind the board. Seeing that \"contest it\" nearly beat \"pay it\" for a parking ticket tells you something true about people. Tomorrow's board will ask something else entirely, but the skill transfers: hold your own taste a little more loosely, and imagine the room before you answer.",
      ]},
    ],
  },
  {
    slug: "psychology-of-consensus-games",
    title: "The Psychology of Consensus Games",
    description: "Why guessing what everyone else will say is so satisfying — focal points, shared culture, and the pleasure of being ordinary on purpose.",
    date: "2026-12-29", minutes: 4,
    sections: [
      { heading: "Focal points: where minds meet", paragraphs: [
        "In 1960, economist Thomas Schelling noticed something odd: ask strangers to meet in New York City without communicating, and a surprising number pick Grand Central Station at noon. Nobody coordinated. They converged because the answer felt like the answer other people would pick. Schelling called these focal points, and every consensus game since — from TV survey shows to daily browser games — is a machine for finding them.",
        "A focal point isn't the correct answer or even the best answer. It's the most salient one: the celebrity chef with the loudest TV presence, the athlete even non-fans know, the streaming-service annoyance everyone has personally experienced. Playing well means sensing salience, which is a genuinely social skill. You're not recalling facts; you're simulating a crowd.",
      ]},
      { heading: "Shared culture is the answer key", paragraphs: [
        "Consensus questions work because culture is genuinely shared, even when it doesn't feel that way. Millions of people watched the same shows, ate in the same chain restaurants, sat through the same school subjects, and learned the same playground rules. When a prompt asks for a celebrity chef people actually cook from, the hive splits among a handful of names because television spent decades putting those names in everyone's kitchen. The board is a map of that common ground.",
        "That also explains why answers drift over time. A prompt about video rental stores would have had a landslide answer in 2005 and a shrug today. Streaming annoyances — price hikes, vanished shows, surprise ads — are the new shared grievance. Good consensus boards have to be re-surveyed, re-estimated, and refreshed, because the hive itself keeps changing its mind. It's one reason Hive Mind is honest about which boards come from published survey data and which use estimated distributions that live player data can eventually replace.",
      ]},
      { heading: "The pleasure of being ordinary", paragraphs: [
        "Most games reward being exceptional: faster, cleverer, more obscure. Consensus games flip the reward. The best move is to be perfectly, deliberately ordinary — to say the thing everyone says. There's a particular delight in nailing the top answer and realizing thousands of strangers had the exact same thought in the exact same twenty seconds. It feels like telepathy, even though it's really just culture plus statistics.",
        "The misses are just as instructive. When your answer lands in the Same Field or the Wrong Hive, you've found a place where your personal map of the world differs from the crowd's. That difference is information about you. Daily play turns it into a streak, a depth score, and a slow education in how other people think — which might be the most useful prize a three-minute game can offer.",
      ]},
    ],
  },
  {
    slug: "how-daily-games-build-streaks",
    title: "How Daily Games Build Streaks (and Why They Work)",
    description: "One board a day, a midnight reset, and a number you're afraid to break. The gentle psychology behind the daily game habit.",
    date: "2026-12-29", minutes: 4,
    sections: [
      { heading: "Scarcity makes it an appointment", paragraphs: [
        "A game you can play endlessly competes with everything else on your phone. A game you can play once a day becomes an appointment. The Hive Mind resets at midnight Central with seven fresh prompts, and that boundary does quiet psychological work: today's board is a shared event. Everyone who plays today faced the same questions, which makes scores comparable, spoilers meaningful, and tomorrow's board worth anticipating.",
        "The twenty-second timer per question keeps the whole ritual near three minutes. That's short enough to fit into a coffee line and long enough to feel like a real contest with yourself. Daily games that respect your time earn a permanent slot in the day; the ones that demand twenty minutes get deleted by February.",
      ]},
      { heading: "The streak is a story you tell yourself", paragraphs: [
        "A streak counter looks trivial — a number that increments — but it represents a promise kept repeatedly. Loss aversion does the heavy lifting: after twelve days, skipping feels like losing twelve days of evidence that you're the kind of person who shows up. Designers know this, which is why streaks should be handled gently. Hive Mind keeps your streak on your device, celebrates depth over perfection, and never punishes a missed day with anything worse than starting the count again.",
        "Depth helps too. Because every matched answer moves you down toward the queen and a wrong answer simply holds you still — never backwards — a bad day still feels like a journey rather than a failure. Progress that only accumulates is progress people return to.",
      ]},
      { heading: "Ritual beats intensity", paragraphs: [
        "The healthiest daily-game habit is boring in the best way: same time, same coffee, same three minutes. Players who attach the board to an existing routine — breakfast, commute, lunch break — keep streaks far longer than players who rely on motivation. If you want a Hive Mind streak, pick your moment and let the midnight Central reset do the rest. The queen will be there tomorrow. She is, after all, very patient.",
      ]},
    ],
  },
  {
    slug: "meet-the-queen-depth-explained",
    title: "Meet the Queen: Depth, Explained",
    description: "Every answer moves you down through the hive — a little, a lot, or not at all. Here's how depth works and what it takes to reach the queen.",
    date: "2026-12-29", minutes: 3,
    sections: [
      { heading: "A journey, not just a score", paragraphs: [
        "Points tell you how you did. Depth shows you where you went. In The Hive Mind, the background is a tall world — meadow, tree, hive entrance, honey stores, brood chambers, royal jelly — and your answers move the camera down through it. A Hive-Minded answer, the top response, descends +3. A Common Thought descends +2. An answer In the Same Field descends +1. A completely wrong answer, the Wrong Hive, descends +0: the hive holds its breath and you stay exactly where you are.",
        "There is no backwards step. That was a deliberate design choice. Real beekeepers will tell you a hive doesn't punish; it just doesn't reward. A miss costs you the descent you could have had, which is penalty enough when the queen is waiting at depth 15 and the maximum possible depth is 21.",
      ]},
      { heading: "What reaching her takes", paragraphs: [
        "Fifteen depth across seven questions means averaging a little better than Common Thought. Three top answers and three common ones, with one miss, gets you there. So does a steadier run with fewer peaks and no misses at all. A strong-but-human run — three Hive-Minded, two Common, one Same Field, one Wrong — lands at 14, close enough to see her crown glow below you in the results. That near-miss is the engine of tomorrow's attempt.",
        "As you descend you'll pass mile markers: the waggle dance fading behind you, honey stores, royal jelly kept only for the queen. Near the bottom she stops being a rumor — first a silhouette behind the wax veil, then, at depth 15, the queen herself, attendants and all. A perfect game, all seven Hive-Minded, earns a full audience. It is rare by design. The hive is not easy to think like; that's why it's worth practicing.",
      ]},
      { heading: "Depth is the shareable story", paragraphs: [
        "Two players can score similar points and have completely different journeys — one steady, one spiky. Depth captures the shape of the run in a single number and a final location: Outer comb, Honey stores, Royal jelly, Queen's chamber. When you compare results with a friend, you're not just comparing totals. You're comparing how deep into the hive each of you got, and whether she received you. That story is the game.",
      ]},
    ],
  },
];

export const articleBySlug = (slug: string) => articles.find((a) => a.slug === slug);
