# ProtoQA curation QA (Dec 28, 2026)

Source: dev.crowdsourced.jsonl (52 prompts, CC BY 4.0). Train/scraped splits are Family Feud-derived and were NOT used (IP risk). Existing 21 prompts kept first; 21 new prompts in 3 boards => 6 boards / 42 prompts total. Cutover: day % 6 instead of day % 3, so the board shown on a given date changes at deploy; acceptable pre-launch, no repeat within 6 days.

KEEP top=36% label='age' Name something that is hard to guess about a person you are just meeting.
REJECT What could be some of the reasons you could be called to your kid's school? — incoherent top cluster
REJECT Name something a monk probably would not own. — top cluster 23% (<25%)
REJECT Name a luxury people give up while traveling. — top cluster 24%, vague clusters
KEEP top=41% label='seat belt' Name something that keeps children safe.
KEEP top=62% label='street' Name somewhere that has a pole.
KEEP top=38% label='printer' Name a piece of equipment that you are likely to find at your office and not at home?
KEEP top=40% label='pizza' Name something that an athlete would not keep in her refrigerator.
KEEP top=87% label='underwear' Name an item of clothing that you would not lend to someone.
KEEP top=37% label='cancer' Name a cause you are likely to donate to.
KEEP top=38% label='hug' Name a sign that two people are friends.
KEEP top=33% label='antics' Name something parents tell their kids not to do.
REJECT Name a complaint people have about their gym instructors. — incoherent top cluster (strict/sweat)
REJECT Name something parents would criticize their children for having. — top cluster 16% (<25%), drug-heavy
KEEP top=30% label='play' Name something people do with close friends that they wouldn't do with a stranger.
KEEP top=72% label='work' Instead of going to college, name something a person might do after high school.
KEEP top=32% label='first love' Name something that people often remember for a long time, even when they get old.
REJECT Name something that happens in real life but never makes the news. — incoherent clusters
REJECT Name something specific that gets jumped. — ambiguous prompt/clusters
REJECT Name a word you hear almost every coach say at a high school football game. — weak/ambiguous clusters
KEEP top=25% label='open mouth' Name something people do while getting checked by their dentist.
KEEP top=41% label='hamster' Besides birds, name a pet people keep in a cage.
KEEP top=49% label='bullying' Name a reason why a child may not want to be friends with another child.
KEEP top=26% label='ceo' Name a job which has a lot of power and influence which is not part of the government.
KEEP top=47% label='treason' Name something that would cause you to stop speaking to your best friend.
REJECT Name an activity that's often depicted in movies though people seldom do it in real life. — offensive top cluster
KEEP top=28% label='darkness' Name something scary that people are no longer scared of when they get older.
KEEP top=36% label='emergency' Name something that would make someone change their return flight.
REJECT Tell me something a poor person might have which is smaller than most peoples. — sensitive framing, weak clusters
KEEP top=37% label='exercise' Name something in your life that could cause you to lose weight.
KEEP top=43% label='glass' Name something that you might break on purpose.
KEEP top=33% label='bar' Name a place where you might have a long conversation with someone who works there.
SPARE (quality ok, board cap) Name something people do while getting checked by their dentist.
