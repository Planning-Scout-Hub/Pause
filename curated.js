// PausKIT: hand-written curiosity items (checked against their source). Day N after CURATED_START shows item N.
// Every item: text (catchy one-liner), more (clear context), why (how it changes how you see things), source {name,url}.
// Books also carry book {title, author, year, genre, forWho}. Added daily by the 'PausKIT curiosity writer' scheduled task.
export const CURATED_START = "2026-12-21";
// Topics added later start on their own date (day N after it shows item N)
export const TOPIC_START = { "history": "2027-01-01" };
export const CURATED = {
 "history": [
  {
   "text": "In 1983, one Soviet officer decided not to believe his computer, and quite possibly prevented a nuclear war.",
   "more": "On 26 September 1983, Stanislav Petrov was on duty at a Soviet early-warning centre near Moscow when the system reported US missiles heading for the USSR. With no confirmation from radar, he judged it a false alarm and reported a malfunction instead of an attack. He was right: the satellites had been fooled by an unlikely optical illusion.",
   "why": "We increasingly hand decisions to machines. Petrov's story asks: when should a human be allowed, or even required, to say 'no, the computer is wrong'?",
   "source": {
    "name": "APS News: 1983, averting potential nuclear war",
    "url": "https://www.aps.org/apsnews/2026/09/1983-averting-potential-nuclear-war"
   }
  },
  {
   "text": "The doctor who proved that washing hands saves mothers' lives was ridiculed by other doctors.",
   "more": "In 1847, Ignaz Semmelweis made doctors and students at Vienna General Hospital wash their hands with a chlorine solution, and deaths from childbed fever on his ward fell dramatically. Many colleagues rejected the idea, partly because it blamed doctors themselves for their patients' deaths, and the hospital later dropped mandatory handwashing.",
   "why": "Being right isn't always enough. How often do we resist a good idea because accepting it would mean admitting we caused harm?",
   "source": {
    "name": "National Geographic",
    "url": "https://www.nationalgeographic.com/history/article/handwashing-once-controversial-medical-advice"
   }
  },
  {
   "text": "London only fixed its deadly sewage problem when the smell reached Parliament's windows.",
   "more": "In the hot summer of 1858, untreated sewage baking on the banks of the Thames created the 'Great Stink'. MPs sitting right beside the river finally felt it themselves, and funding followed: engineer Joseph Bazalgette built a vast network of sewers, completed in 1875, much of which London still uses today.",
   "why": "Problems that hurt ordinary people for years can change overnight once they touch the powerful. What problems today are still 'downwind' of decision-makers?",
   "source": {
    "name": "London Museum: Great Stink of 1858",
    "url": "https://londonmuseum.org.uk/collections/london-stories/great-stink-of-1858"
   }
  },
  {
   "text": "A volcano in Indonesia helped create Frankenstein.",
   "more": "Mount Tambora's gigantic eruption in 1815 filled the sky with ash and gases, making 1816 a 'year without a summer' in Europe and North America, with cold, rain and failed harvests. Stuck indoors by the awful weather beside Lake Geneva that summer, Mary Shelley and her friends told ghost stories, and Frankenstein was born.",
   "why": "Everything is connected: an eruption on one side of the planet changed harvests, hunger and even literature on the other. Our climate shapes our stories more than we notice.",
   "source": {
    "name": "Oxford University Press blog",
    "url": "https://blog.oup.com/2016/06/frankenstein-tambora-volcano-eruption/"
   }
  },
  {
   "text": "The famous 'tulip mania' crash that supposedly ruined the Dutch economy probably never happened like that.",
   "more": "The story of people losing everything on tulip bulbs in 1637 comes largely from a popular 1841 book by Charles Mackay. When historian Anne Goldgar searched the Dutch archives, she found few people involved, minor economic effects, and couldn't find anyone who went bankrupt.",
   "why": "A great story about human foolishness can outlive the facts for nearly two centuries. Which 'lessons from history' do we repeat without checking?",
   "source": {
    "name": "Smithsonian Magazine",
    "url": "https://www.smithsonianmag.com/history/there-never-was-a-real-tulip-fever-180964915/"
   }
  },
  {
   "text": "Young women were told to shape their brushes with their lips while painting watch dials with radioactive paint.",
   "more": "In the 1910s and 1920s, factory workers in the US painted glowing radium paint onto watch and instrument dials, pointing the brushes with their lips. Radium was thought to be safe, even healthy. As many fell ill, a group of them took their employers to court, and their fight helped shape the workplace safety protections we take for granted.",
   "why": "Many rights we now see as obvious exist because people fought for them while they were dying. What 'safe' things today might future generations be shocked by?",
   "source": {
    "name": "Marketplace",
    "url": "https://www.marketplace.org/2017/11/28/economy/radium-girls-workers-rights-labor-law"
   }
  },
  {
   "text": "On Christmas 1914, enemy soldiers climbed out of their trenches and met in no man's land.",
   "more": "In the first winter of the First World War, along parts of the Western Front, British and German soldiers stopped fighting at Christmas, sang carols, shook hands, swapped small gifts and buried their dead. It was so unusual that many people at the time, and since, thought it was a myth.",
   "why": "Even in the worst circumstances, people can recognise each other as human. It raises a hard question: if ordinary soldiers could make peace for a day, who keeps wars going?",
   "source": {
    "name": "Imperial War Museums",
    "url": "https://www.iwm.org.uk/history/the-christmas-truce-of-1914"
   }
  },
  {
   "text": "In 1518, hundreds of people in Strasbourg danced for days and couldn't stop.",
   "more": "It began on 14 July 1518, when a woman known as Frau Troffea started dancing in the street. Dozens joined her, and by August the outbreak had reached as many as 400 people. Believing the dancers had to dance it out, the authorities even built a stage and brought in musicians. Historians still debate the cause; one leading theory links it to fear of a curse by St Vitus in a time of hardship.",
   "why": "Beliefs can move bodies. The story is a reminder of how powerfully fear, stress and what a community expects can shape what we feel and do.",
   "source": {
    "name": "History.com",
    "url": "https://www.history.com/articles/what-was-the-dancing-plague-of-1518"
   }
  },
  {
   "text": "In 1918, Philadelphia went ahead with a huge parade in the middle of a flu pandemic. Within 72 hours its hospitals were full.",
   "more": "On 28 September 1918, about 200,000 people packed Broad Street for a parade to sell war bonds, even though the flu was already spreading and some medical experts were worried. The city's health director let it go ahead. Within 72 hours every bed in Philadelphia's 31 hospitals was full, and more than 12,000 people in the city died within weeks.",
   "why": "One official's decision to carry on as normal shaped thousands of lives. How do we weigh a city's wish for normality against a warning that feels unlikely until it comes true?",
   "source": {
    "name": "Smithsonian Magazine: Philadelphia Threw a WWI Parade That Gave Thousands of Onlookers the Flu",
    "url": "https://www.smithsonianmag.com/history/philadelphia-threw-wwi-parade-gave-thousands-onlookers-flu-180970372/"
   }
  }
 ],
 "past": [
  {
   "text": "The people who built Egypt's pyramids were partly paid in beer.",
   "more": "In ancient Egypt, bread and beer were the two everyday staples, so rations of both worked like wages for labourers. Egyptian beer was part of the daily diet rather than a party drink.",
   "why": "Many things we now call treats started out as ordinary food, or even as money. What counts as a 'luxury' keeps changing.",
   "source": {
    "name": "Wikipedia: Ancient Egyptian cuisine",
    "url": "https://en.wikipedia.org/wiki/Ancient_Egyptian_cuisine"
   }
  },
  {
   "text": "Courting couples were once put to bed together, fully dressed, sometimes with a wooden board between them.",
   "more": "The custom, called bundling, let a young couple spend a cold night talking in a warm bed instead of by an expensive fire or candle. Families set the rules: stay clothed, and in some homes a 'bundling board' ran down the middle of the bed.",
   "why": "Dating rules have always been shaped by practical things like cold houses and costly light, not only by morals.",
   "source": {
    "name": "Wikipedia: Bundling (tradition)",
    "url": "https://en.wikipedia.org/wiki/Bundling_(tradition)"
   }
  },
  {
   "text": "For centuries, Europeans swallowed powdered Egyptian mummies as medicine.",
   "more": "It was called 'mummia'. The word first meant bitumen, a natural tar used as a remedy, but a mix-up led people to believe the embalmed bodies themselves could heal. Apothecaries sold ground-up mummy for all sorts of complaints.",
   "why": "Medicine once ran on rarity and trust. The idea that a cure must be tested before it's sold is surprisingly new.",
   "source": {
    "name": "Wikipedia: Mummia",
    "url": "https://en.wikipedia.org/wiki/Mummia"
   }
  },
  {
   "text": "Over 3,000 years ago, Egyptians tested for pregnancy by watering wheat and barley seeds with a woman's urine.",
   "more": "An ancient Egyptian papyrus describes it: if the seeds sprouted, she was pregnant; which grain sprouted first was said to predict a boy or a girl. Modern scientists who tried it found the pregnancy part often worked, while the boy-or-girl part didn't.",
   "why": "Ancient people were sharp observers. Long before labs, they spotted real signals in nature, even when their explanations were wrong.",
   "source": {
    "name": "Wikipedia: Pregnancy test",
    "url": "https://en.wikipedia.org/wiki/Pregnancy_test"
   }
  },
  {
   "text": "The first mass-produced toothbrush in England was dreamed up in a prison cell.",
   "more": "For thousands of years people cleaned their teeth with frayed twigs called chew sticks, and many still do. China had brushes made with hog bristles by the Tang dynasty. In England, William Addis, jailed around 1770, fixed bristles into a carved bone, and after his release turned it into a business.",
   "why": "The everyday objects you never think about each have an inventor and a story. Good ideas often come from boredom and a problem right in front of you.",
   "source": {
    "name": "Wikipedia: Toothbrush",
    "url": "https://en.wikipedia.org/wiki/Toothbrush"
   }
  },
  {
   "text": "The Romans built enough roads to circle the Earth about ten times.",
   "more": "At its height the Roman state ran over 400,000 km of roads, and more than 80,500 km of them were paved with stone. Soldiers, traders and messengers could cross an empire on them, and many modern routes in Europe still follow the same lines.",
   "why": "Good infrastructure can outlive the empire that built it by 2,000 years.",
   "source": {
    "name": "Wikipedia: Roman roads",
    "url": "https://en.wikipedia.org/wiki/Roman_roads"
   }
  },
  {
   "text": "Medieval Europeans thought some geese grew from shellfish, so they ate them when meat was forbidden.",
   "more": "Barnacle geese breed in the far Arctic, so no one in Europe ever saw their nests. People decided the birds hatched from barnacles on driftwood, which made them a kind of 'fish' in some eyes, and some people ate them during Lent and other fast days when meat was off the menu.",
   "why": "When people can't see how something happens, they fill the gap with a story, and that story can end up deciding what's on their plate.",
   "source": {
    "name": "Wikipedia: Barnacle goose myth",
    "url": "https://en.wikipedia.org/wiki/Barnacle_goose_myth"
   }
  },
  {
   "text": "The Romans' favourite sauce was made from fish guts left to ferment in salty water.",
   "more": "Garum was a fermented fish sauce made by crushing the innards of oily fish and leaving them in brine. It came in different grades and was eaten by all social classes, while the best fetched extraordinarily high prices. Its taste is thought to have been similar to today's Asian fish sauces.",
   "why": "That savoury kick from a splash of fish sauce or soy sauce is a taste people have been chasing for over 2,000 years.",
   "source": {
    "name": "Wikipedia: Garum",
    "url": "https://en.wikipedia.org/wiki/Garum"
   }
  },
  {
   "text": "Romans may have cleaned up after the toilet with a sea sponge on a stick.",
   "more": "The xylospongium, or 'sponge on a stick', was a wooden stick with a sea sponge fixed to one end, found in Roman latrines. It has traditionally been seen as a shared wiping tool, rinsed in water or vinegar, but the ancient sources are vague and some researchers think it was really a toilet brush.",
   "why": "Even the most private everyday habits have a history, and people have solved the same small problems in very different ways.",
   "source": {
    "name": "Wikipedia: Xylospongium",
    "url": "https://en.wikipedia.org/wiki/Xylospongium"
   }
  },
  {
   "text": "In medieval Europe, your dinner plate was often a thick slice of stale bread.",
   "more": "These bread 'plates' were called trenchers, from the French word trancher, 'to cut'. After the meal, a sauce-soaked trencher could be eaten, or handed out to servants or the poor. Later the name passed to small flat plates of wood or metal.",
   "why": "Even something as ordinary as a plate has a history: the crockery we take for granted was once something you could eat.",
   "source": {
    "name": "Wikipedia: Trencher (tableware)",
    "url": "https://en.wikipedia.org/wiki/Trencher_(tableware)"
   }
  },
  {
   "text": "In ancient Egypt, when the family cat died, everyone in the house shaved off their eyebrows.",
   "more": "The Greek historian Herodotus, who travelled in Egypt about 2,500 years ago, wrote that when a household cat died a natural death, the people living there shaved their eyebrows in mourning. For a dog, he said, they shaved their whole bodies, head and all.",
   "why": "Grieving a pet can feel like something we're shy about. People thousands of years ago mourned theirs openly, in a way the whole street could see.",
   "source": {
    "name": "World History Encyclopedia: Herodotus on Cats in Egypt",
    "url": "https://www.worldhistory.org/article/88/"
   }
  },
  {
   "text": "For centuries, England's new year didn't begin on 1 January, but on 25 March.",
   "more": "By the 18th century, the English legal year had for centuries begun on 25 March, a feast day called Lady Day. A law passed in 1750 moved the start to 1 January for England and Wales (Scotland had already switched in 1600), and to line up with the calendar used across much of Europe, Wednesday 2 September 1752 was followed straight by Thursday 14 September. Stories of crowds rioting to 'give us our eleven days' are very likely a myth.",
   "why": "1 January feels like a natural beginning, but it's an agreement people made, and changed. A fresh start can be any day you choose.",
   "source": {
    "name": "Wikipedia: Calendar (New Style) Act 1750",
    "url": "https://en.wikipedia.org/wiki/Calendar_(New_Style)_Act_1750"
   }
  },
  {
   "text": "Many ancient Egyptians didn't sleep on a soft pillow: they rested their heads on a headrest of wood or stone.",
   "more": "A headrest was a curved support on a little stand that held the head up off the bed. Many surviving ones show signs of wear and linen padding; a headrest was cooler, and it kept the sleeper's face up away from insects and scorpions. Pillows did exist, and some fine stone headrests were made just for tombs, because waking up was linked to the sun rising and being reborn.",
   "why": "Something as 'obvious' as a pillow is really a choice shaped by climate and worries we no longer have. Comfort means different things in different places.",
   "source": {
    "name": "The Met: Headrest of Khentika",
    "url": "https://metmuseum.org/art/collection/search/551282"
   }
  },
  {
   "text": "Rich Georgians paid real men to live in their gardens as 'ornamental hermits', unwashed and silent.",
   "more": "In 18th-century England, a fashionable estate might have a little hermitage, and some owners hired a man to live in it for effect. At Painshill, Charles Hamilton offered a contract of seven years on the estate: wear a goat's hair robe, never speak to the servants, and never cut your hair, beard or nails. The legend goes that his hermit, a Mr Remington, was found drinking in the local pub three weeks later.",
   "why": "Garden gnomes have a strange ancestor. Each era has its status symbols, and some look baffling once the fashion passes.",
   "source": {
    "name": "Smithsonian Magazine: Ornamental Hermits Were 18th-Century England's Must-Have Garden Accessory",
    "url": "https://www.smithsonianmag.com/history/ornamental-hermits-were-18th-century-englands-must-have-garden-accessory-180982469/"
   }
  },
  {
   "text": "Egyptian paintings show people wearing cones on their heads, and in 2019 archaeologists finally found real ones.",
   "more": "For centuries, Egyptian art showed guests and nobles with tall cones on top of their heads, and some scholars thought they were just an artist's symbol. Then archaeologists at Amarna, a city built by the pharaoh Akhenaten more than 3,300 years ago, found two real cones buried with two people. They were hollow and made of wax, probably beeswax; what they were for is still unknown, though the lead researcher suspects they were meant to help in the afterlife.",
   "why": "Sometimes a strange detail in an old picture isn't imagination at all. People in the past did things we'd never guess, and they left the clues in plain sight.",
   "source": {
    "name": "Science News: Archaeologists have finally found ancient Egyptian wax head cones",
    "url": "https://www.sciencenews.org/article/ancient-egyptians-head-cones"
   }
  },
  {
   "text": "Nearly 2,000 years ago, people in Pompeii grabbed hot food from street counters, the Roman version of a takeaway.",
   "more": "In Pompeii, the Roman town buried by a volcano in 79 AD, archaeologists fully dug out one of these snack bars, called a thermopolium ('hot drinks counter'), in the area known as Regio V. Deep terracotta jars set into its counter still held traces of pork, fish, snails and beef. The front of the counter is painted with bright pictures, including a chicken and two ducks hanging upside down, which experts think show at least some of what was on sale.",
   "why": "Grabbing a quick hot bite on the way somewhere feels modern, but ordinary Romans were doing it too. Some everyday habits are far older than we think.",
   "source": {
    "name": "RTÉ News (2020): Ancient street food shop uncovered in Pompeii",
    "url": "https://www.rte.ie/news/world/2020/1226/1186515-pompeii-italy"
   }
  },
  {
   "text": "Roman gladiators ate mostly grains and beans, and may have drunk plant ash to strengthen their bones.",
   "more": "Scientists studied the bones of 22 gladiators buried at Ephesus, an ancient city in today's Turkey, in the 2nd and 3rd centuries AD. Like ordinary people in the city, they lived mainly on wheat, barley and beans, with little animal protein. But their bones held far more strontium, a mineral the researchers think may have come from a plant-ash drink mentioned in ancient texts.",
   "why": "We picture gladiators as meat-eating hulks, but their fuel was humble grains and beans. A special drink to help the body recover after hard exercise is a very old idea.",
   "source": {
    "name": "PLOS ONE (Lösch et al., 2014)",
    "url": "https://doi.org/10.1371/journal.pone.0110489"
   }
  },
  {
   "text": "For over 150 years, England taxed windows, so people bricked theirs up to pay less.",
   "more": "In 1696, King William III brought in a tax based on how many windows a house had, to make up money the government was losing. Soon after, people began bricking up windows to avoid paying. It lasted until 1851, when doctors and others argued that living without daylight was making people ill.",
   "why": "Next time you pass an old building with a 'window' filled in with bricks, it may be a 300-year-old way of dodging a tax bill.",
   "source": {
    "name": "The National Archives (UK): Window tax",
    "url": "https://www.nationalarchives.gov.uk/education/resources/georgian-britain-age-modernity/window-tax/"
   }
  },
  {
   "text": "Over 3,200 years ago, Egyptian tomb builders had a register of why they missed work, including 'drinking with Khonsu'.",
   "more": "On a flake of limestone found at Deir el-Medina, the village of the craftsmen who built Egypt's royal tombs, a scribe listed forty workmen and their absences over 280 days in Year 40 of Ramesses II's reign. The reasons include illness (often eye trouble), a relative's death, 'building his house', 'his festival' and 'drinking with Khonsu', and one man was often away because he worked as the others' doctor. Only about 70 of those days seem to have been full working days.",
   "why": "Sick days, family troubles and the odd creative excuse are as old as work itself. The people behind the pharaohs' tombs were colleagues with lives much like ours.",
   "source": {
    "name": "British Museum (Google Arts & Culture): Limestone ostrakon with a register of workmen's absences",
    "url": "https://artsandculture.google.com/asset/limestone-ostrakon-with-a-register-of-workmen-s-absences/NQH9qIBqeBg6Pg"
   }
  },
  {
   "text": "In Elizabethan England, the law decided who was allowed to wear purple silk: only the royal family.",
   "more": "England's 'sumptuary laws' set out which fabrics, furs and colours each rank of society could wear. Under the 1574 rules, only the monarch and close royal family could wear silk of the colour purple, cloth of gold tissue or sable fur, and the punishment could be a fine of £10 a day and three months in prison. The laws were hard to enforce and were finally scrapped in 1604.",
   "why": "The laws had two aims: to stop people overspending on clothes and to make everyone's rank visible at a glance. We don't need laws for that any more, but do logos and labels still quietly do the same job?",
   "source": {
    "name": "Shakespeare's Globe: Elizabethan sumptuary laws, fashion policing in Shakespeare's England",
    "url": "https://www.shakespearesglobe.com/discover/blogs-and-features/2022/08/29/elizabethan-sumptuary-laws-fashion-policing-in-shakespeares-england"
   }
  }
 ],
 "countries": [
  {
   "text": "North Korea has its own closed-off 'internet', and most citizens can't reach the real one.",
   "more": "It's called Kwangmyong: a national network of a few thousand state-approved sites, with no connection to the global internet. Access to the real internet is limited to a small number of officials, researchers and visitors.",
   "why": "If you control what people can read, you shape what a whole country thinks is normal. It's a reminder of how much a free internet is worth.",
   "source": {
    "name": "Wikipedia: Kwangmyong (network)",
    "url": "https://en.wikipedia.org/wiki/Kwangmyong_(network)"
   }
  },
  {
   "text": "Bhutan officially judges its progress by how happy its people are, not just by money.",
   "more": "In the 1970s Bhutan's king said Gross National Happiness matters more than Gross Domestic Product. The country now measures things like wellbeing, health, time use, community and the environment, and uses them when deciding policies.",
   "why": "It raises a question every country, and every person, faces: what should 'doing well' really mean?",
   "source": {
    "name": "Wikipedia: Gross National Happiness",
    "url": "https://en.wikipedia.org/wiki/Gross_National_Happiness"
   }
  },
  {
   "text": "In Japan, a bucket of KFC is a Christmas tradition for many families.",
   "more": "Christmas isn't a religious holiday for most people in Japan, so there was no traditional Christmas meal. A KFC advertising campaign in the 1970s filled the gap, and fried chicken on Christmas Eve became a custom; many people order days ahead.",
   "why": "Traditions feel ancient, but many are surprisingly recent, and some were started by an advert.",
   "source": {
    "name": "Wikipedia: Observance of Christmas by country",
    "url": "https://en.wikipedia.org/wiki/Observance_of_Christmas_by_country"
   }
  },
  {
   "text": "Nepal's flag is the only national flag in the world that isn't a rectangle.",
   "more": "It's made of two stacked triangular pennants, with a white moon in the top one and a white sun in the bottom one. Nepal's constitution even spells out exactly how to draw it, step by step.",
   "why": "Small details like a flag show how a country sees itself, and Nepal chose to stand out rather than fit the standard.",
   "source": {
    "name": "Wikipedia: Flag of Nepal",
    "url": "https://en.wikipedia.org/wiki/Flag_of_Nepal"
   }
  },
  {
   "text": "Russia is so wide that when it's breakfast in the west, it's already evening in the far east.",
   "more": "Russia spans 11 time zones, from Kaliningrad on the Baltic Sea to Kamchatka on the Pacific, ten hours apart. A family call across the country has to be planned like an international one.",
   "why": "'Today' isn't the same moment everywhere, even inside one country.",
   "source": {
    "name": "Wikipedia: Time in Russia",
    "url": "https://en.wikipedia.org/wiki/Time_in_Russia"
   }
  },
  {
   "text": "Finland has at least 2 million saunas, for about 5.6 million people.",
   "more": "In Finland a sauna isn't a spa luxury but a normal part of life, found in homes, apartment blocks and summer cottages. For many Finns it's a regular ritual of heat, quiet and a cool-off afterwards.",
   "why": "What one culture treats as a treat, another treats as part of an ordinary week. It's worth asking which 'luxuries' you could make normal.",
   "source": {
    "name": "Wikipedia: Sauna",
    "url": "https://en.wikipedia.org/wiki/Sauna"
   }
  },
  {
   "text": "Iceland was one of the last places on Earth without mosquitoes, until October 2025.",
   "more": "Three mosquitoes of the species Culiseta annulata were found north of Reykjavik and confirmed by the Natural Science Institute of Iceland, which said they likely arrived by freight. Iceland is warming, which may help such insects survive there.",
   "why": "Climate change isn't only heat waves: it quietly redraws the map of where animals, and the diseases they can carry, are able to live.",
   "source": {
    "name": "NPR",
    "url": "https://www.npr.org/2025/10/22/nx-s1-5582748/iceland-mosquitoes-first-time"
   }
  },
  {
   "text": "Switzerland has around 370,000 nuclear fallout shelters, with room for over nine million people.",
   "more": "A Swiss law from 1963 aims for a protected place for every inhabitant and made shelters part of new homes. About 5,000 of the shelters are public; coverage varies by region, from 107% of residents in the canton of Bern to 76% in Geneva. Many sit unused, and some owners turn theirs into wine cellars or party rooms.",
   "why": "A country's history and worries can be hiding right under people's houses, in rooms they now use to store wine.",
   "source": {
    "name": "Swissinfo (2026)",
    "url": "https://www.swissinfo.ch/eng/demographics/switzerland-trying-to-keep-nuclear-shelters-up-and-running-with-some-being-turned-into-wine-cellars-or-party-rooms/91560820"
   }
  },
  {
   "text": "A Japanese rail company once publicly apologised because a train left 20 seconds early.",
   "more": "In November 2017, a train on the Tsukuba Express line between Tokyo and Tsukuba departed at 9:44:20 instead of 9:44:40. The company said the crew hadn't checked the departure time properly and apologised for the inconvenience, even though no passengers had complained.",
   "why": "'On time' means very different things around the world; in some places, a few seconds really count.",
   "source": {
    "name": "RTÉ News: Japanese rail operator issues apology for early departure",
    "url": "https://www.rte.ie/news/world/2017/1116/920617-japan-rail-apology-for-early-departure"
   }
  },
  {
   "text": "One Pacific country moved the International Date Line so all its islands could share the same day.",
   "more": "Kiribati, a nation of islands in the middle of the Pacific, was founded in 1979 with the date line running through it, so its western islands were nearly a full day ahead of its eastern ones. On 31 December 1994 the eastern islands jumped forward to UTC+13 and UTC+14, the most advanced time zone on Earth. Its Line Islands, including Kiritimati (Christmas Island), are now the first places to see each new day, and started the year 2000 before any other country.",
   "why": "The date at the top of your page is a human agreement, not a law of nature. In a few days, Kiribati will be among the very first to welcome 2027.",
   "source": {
    "name": "Wikipedia: Time in Kiribati",
    "url": "https://en.wikipedia.org/wiki/Time_in_Kiribati"
   }
  },
  {
   "text": "Until 2023, every South Korean got one year older on New Year's Day, not on their birthday.",
   "more": "Under the traditional 'Korean age' system, babies were counted as one year old on the day they were born, and a year was added to everyone's age each 1 January. So a baby born on New Year's Eve became two the very next day. A law that took effect in June 2023 switched official ages to the international way of counting.",
   "why": "Even something that feels as fixed as your age is partly a choice a society makes about how to count.",
   "source": {
    "name": "Al Jazeera: Why are South Koreans suddenly younger? New age system explained",
    "url": "https://www.aljazeera.com/news/2023/6/28/why-are-south-koreans-one-year-younger-today"
   }
  },
  {
   "text": "While most of the world enters 2027, in Ethiopia it's still the year 2019, and the year has 13 months.",
   "more": "Ethiopia's official calendar has twelve months of 30 days each, plus a thirteenth month, Pagumen, of five days (six in a leap year). Its New Year, Enkutatash, falls on 11 September (12 September in some years). The years are counted from a different ancient calculation of the date of Jesus's Annunciation, which leaves them seven or eight years behind the Gregorian calendar most countries use.",
   "why": "The date feels universal, but it's only one of several ways humans count time, and a whole country lives happily by another.",
   "source": {
    "name": "Wikipedia: Ethiopian calendar",
    "url": "https://en.wikipedia.org/wiki/Ethiopian_calendar"
   }
  },
  {
   "text": "Iceland is so small that people can use an app to check they aren't dating a relative.",
   "more": "Iceland is home to fewer than 330,000 people. An app by Sad Engineers Studios draws on an online family-tree database that goes back more than a thousand years and holds information on over 720,000 Icelanders. Two people who both have the app can simply bump their phones to see how closely related they are.",
   "why": "In a small country, the family tree is never far away. It's a reminder of how closely linked we all are once you go back a few generations.",
   "source": {
    "name": "Mental Floss: This App Keeps Icelanders from Dating Their Relatives",
    "url": "https://www.mentalfloss.com/article/76323/app-keeps-icelanders-dating-their-relatives"
   }
  },
  {
   "text": "Quebec keeps a strategic reserve of maple syrup, the way some countries stockpile oil.",
   "more": "Quebec makes nearly 70% of the world's maple syrup, and its producers' group keeps barrels of it in storage for bad years. In 2021, after a short, warm spring cut the harvest, it released about 50 million pounds, roughly half the stockpile. In 2012 thieves had stolen more than 3,000 tons of it over several months, worth nearly 19 million Canadian dollars.",
   "why": "A pancake topping can matter as much to a region as oil or grain. What a place treats as precious says a lot about it.",
   "source": {
    "name": "NPR: Canada taps into strategic reserves to deal with massive shortage of maple syrup",
    "url": "https://www.npr.org/2021/11/25/1059236116/canada-taps-into-strategic-reserves-to-deal-with-massive-shortage-of-maple-syrup"
   }
  },
  {
   "text": "In Turkmenistan's desert, a giant gas crater nicknamed the 'Gateway to Hell' has been on fire since 1971.",
   "more": "In 1971, Soviet scientists drilling for gas accidentally hit an underground pocket of gas, and the ground collapsed into a crater about 70 metres wide. They set the gas on fire, hoping it would burn off, but it kept burning for decades and became a tourist sight about five hours' drive north of the capital, Ashgabat. In 2022 the president ordered the fire put out, and by 2025 officials said only a faint flame remained.",
   "why": "A quick fix meant to last a few weeks turned into a landmark that burned for half a century. Some 'temporary' decisions end up shaping a place for generations.",
   "source": {
    "name": "RTÉ News (2025)",
    "url": "https://www.rte.ie/news/newslens/2025/0806/1527158-turkmenistan"
   }
  },
  {
   "text": "The Netherlands has more bicycles than people: over 22 million bikes for about 18 million residents.",
   "more": "In the Netherlands, cycling is simply how many people get around. A 2018 UN Environment Programme article counted over 22 million bicycles for 18 million residents, so many Dutch people own more than one. One study it mentions estimates that cycling adds about half a year to Dutch life expectancy.",
   "why": "How a country designs its streets shapes how its people live every day. If cycling is safe and easy, it stops being a sport and simply becomes the way you get about.",
   "source": {
    "name": "UN Environment Programme: #FridayFact: The Netherlands is home to more bicycles than people",
    "url": "https://www.unep.org/en/news-and-stories/story/fridayfact-netherlands-home-more-bicycles-people"
   }
  },
  {
   "text": "In Norway, you can look up almost anyone's income and tax bill online, but they can see that you looked.",
   "more": "Norway's tax office publishes lists showing each person's name, year of birth, area, net income, net wealth and the tax they paid. Anyone aged 16 or over can log in and search, for up to 500 people a month. The searches aren't secret: people can log in and see the name of everyone who looked them up.",
   "why": "In many countries, asking what someone earns feels rude. What we treat as private is often a matter of local custom, not a law of nature.",
   "source": {
    "name": "Skatteetaten (Norwegian Tax Administration): Search the tax lists",
    "url": "https://www.skatteetaten.no/en/forms/search-the-tax-lists/?pageid=10599"
   }
  },
  {
   "text": "In one Canadian town, people often leave their car and house doors unlocked, in case a neighbour meets a polar bear.",
   "more": "Churchill, on the shore of Hudson Bay in Manitoba, is famous for the polar bears that pass close by each year. Residents often leave doors unlocked so anyone who runs into a bear has a quick place to escape. The town also uses radar to spot bears approaching.",
   "why": "Locking up is so automatic for most of us that it's strange to imagine a place where an open door is the safety rule.",
   "source": {
    "name": "CBC News (2019): Manitoba town learns to coexist with polar bears, thanks to radar and unlocked car doors",
    "url": "https://www.cbc.ca/amp/1.5019273"
   }
  },
  {
   "text": "In La Paz, Bolivia, thousands of people ride to work by cable car, gliding high above the rooftops.",
   "more": "La Paz sits in a steep mountain valley at about 3,600 metres, with the city of El Alto on the plateau above it at about 4,000 metres, and the roads between them were badly jammed. So a cable car network was built as everyday public transport: the first line opened in 2014, and by 2019 there were ten lines covering over 30 km, carrying about 100,000 passengers a day and cutting journey times by about 22% on average.",
   "why": "We think of cable cars as something for ski trips, but here they're the daily bus. The best solution to a problem often depends on the shape of the land.",
   "source": {
    "name": "deutschland.de (2019): Umbilical cord for millions of people",
    "url": "https://www.deutschland.de/en/topic/life/la-paz-transports-commuters-through-the-city-by-cable-car"
   }
  },
  {
   "text": "Dubai sits next to a desert, yet the sand for the world's tallest building was shipped in from Australia.",
   "more": "Desert sand is the wrong kind for concrete: its grains are too smooth and rounded, and beach sand holds too much salt. So the sand in the concrete for Dubai's 829-metre Burj Khalifa was imported from Australia, and desert countries may still need to import building sand. Worldwide, people use about 50 billion tonnes of sand a year, more than any resource except water.",
   "why": "Something as ordinary as sand is quietly running short where it matters. Could the cities we build one day be limited by something we think of as endless?",
   "source": {
    "name": "AGBI (Arabian Gulf Business Insight): Gulf construction may face imminent sand shortage",
    "url": "https://www.agbi.com/analysis/construction/2022/07/gulf-construction-may-face-imminent-sand-shortage/"
   }
  }
 ],
 "science": [
  {
   "text": "Almost every atom in your body, apart from hydrogen, was made inside a star.",
   "more": "After the Big Bang, the universe was mostly hydrogen and helium. Heavier elements, like the carbon in your cells, the oxygen you breathe and the calcium in your bones, were forged by nuclear fusion inside stars and scattered into space when those stars died.",
   "why": "You are, quite literally, made of recycled stars. The universe isn't only around you; it's in you.",
   "source": {
    "name": "Wikipedia: Stellar nucleosynthesis",
    "url": "https://en.wikipedia.org/wiki/Stellar_nucleosynthesis"
   }
  },
  {
   "text": "Bananas are slightly radioactive, and so are you.",
   "more": "Bananas are rich in potassium, and a tiny share of all potassium is a naturally radioactive form, potassium-40. The dose from one banana is so small that scientists jokingly use it as a unit, the 'banana equivalent dose'. Your own body contains potassium-40 too.",
   "why": "'Radioactive' sounds scary, but radiation is part of the natural world. What matters is the dose, not the word.",
   "source": {
    "name": "Wikipedia: Banana equivalent dose",
    "url": "https://en.wikipedia.org/wiki/Banana_equivalent_dose"
   }
  },
  {
   "text": "A teaspoon of neutron star would weigh more than 900 Great Pyramids of Giza.",
   "more": "A neutron star is what's left when a giant star collapses: more mass than our Sun squeezed into a ball roughly the size of a city. Matter there is crushed so tightly that the empty space inside atoms is gone.",
   "why": "Everything that feels solid around you is mostly empty space. Neutron stars show what matter is like when that space is squeezed out.",
   "source": {
    "name": "Wikipedia: Neutron star",
    "url": "https://en.wikipedia.org/wiki/Neutron_star"
   }
  },
  {
   "text": "The sunlight on your face left the Sun about 8 minutes ago.",
   "more": "Light is the fastest thing there is, but the Sun is about 150 million km away, so its light takes around 8 minutes 20 seconds to reach us. Light from distant stars can be hundreds or thousands of years old by the time you see it.",
   "why": "Looking up is looking back in time: you never see the sky as it is, only as it was.",
   "source": {
    "name": "Wikipedia: Sunlight",
    "url": "https://en.wikipedia.org/wiki/Sunlight"
   }
  },
  {
   "text": "If ice didn't float, lakes would freeze from the bottom up and fish couldn't survive winter.",
   "more": "Most substances get denser when they freeze, but water does the opposite: ice is lighter than liquid water. So ice forms a lid on lakes and seas that insulates the water underneath, where fish and other life get through the winter.",
   "why": "One odd property of a simple molecule shapes whole ecosystems. Small details can matter enormously.",
   "source": {
    "name": "Wikipedia: Ice",
    "url": "https://en.wikipedia.org/wiki/Ice"
   }
  },
  {
   "text": "There are more possible games of chess than atoms in the observable universe.",
   "more": "Mathematician Claude Shannon estimated around 10^120 possible chess games, a figure now called the Shannon number. The observable universe has roughly 10^80 atoms. That's why no computer can 'solve' chess by checking every game.",
   "why": "A board of 64 squares holds a practically endless world. Simple rules can create infinite possibilities, in games and in life.",
   "source": {
    "name": "Wikipedia: Shannon number",
    "url": "https://en.wikipedia.org/wiki/Shannon_number"
   }
  },
  {
   "text": "Hot water can sometimes freeze faster than cold water, and scientists still argue about why.",
   "more": "It's called the Mpemba effect, after Erasto Mpemba, a Tanzanian schoolboy who noticed it in the 1960s while making ice cream and wouldn't let it go. Some experiments show it and others don't, and there's no agreed explanation.",
   "why": "Even kitchen science holds open questions, and a curious teenager can start a debate that lasts decades.",
   "source": {
    "name": "Wikipedia: Mpemba effect",
    "url": "https://en.wikipedia.org/wiki/Mpemba_effect"
   }
  },
  {
   "text": "Raindrops aren't tear-shaped: bigger ones look more like the top of a hamburger bun.",
   "more": "Small raindrops, under 1 millimetre in radius, are almost perfect spheres. Larger drops get flattened underneath as they fall, into a bun shape. Once a drop's radius passes about 4 millimetres, it bends into a parachute shape and breaks into smaller drops.",
   "why": "The neat teardrop in every drawing of rain is a myth; nature often looks different from the symbols we use for it.",
   "source": {
    "name": "USGS: Raindrops are Different Shapes",
    "url": "https://www.usgs.gov/water-science-school/science/are-raindrops-shaped-teardrops"
   }
  },
  {
   "text": "Violet light bounces around the sky even more than blue, so why isn't the sky purple?",
   "more": "Sunlight contains every colour. Tiny air molecules scatter short-wavelength light, the blue end of the rainbow, much more than red, so blue light reaches your eyes from all over the sky. Violet scatters even more, but sunlight contains less violet than blue, and our eyes are more sensitive to blue.",
   "why": "The colour of the sky is partly about the air and partly about your eyes: what you see is always teamwork between the world and your body.",
   "source": {
    "name": "Royal Observatory Greenwich: Why is the sky blue?",
    "url": "https://www.rmg.co.uk/stories/space-astronomy/why-sky-blue"
   }
  },
  {
   "text": "Old church windows aren't thicker at the bottom because glass slowly 'flows'. That's a myth.",
   "more": "A popular story says glass is really a liquid that sags over the centuries. Glass scientists calculated that medieval window glass would flow at most about 1 nanometre (a millionth of a millimetre) in a billion years, far too little to ever see. The real reason is how it was made: panes were cut from spun discs of glass that were thicker in the middle, and builders naturally put the thicker edge at the bottom.",
   "why": "A neat explanation can be passed down for generations without being true. Sometimes the answer is in how a thing was made, not in strange physics.",
   "source": {
    "name": "The American Ceramic Society: Glass viscosity calculations definitively debunk the myth of observable flow in medieval windows",
    "url": "https://ceramics.org/news/glass-viscosity-calculations-definitively-debunk-the-myth-of-observable-flow-in-medieval-windows/"
   }
  },
  {
   "text": "Deep inside Neptune and Uranus, it may rain diamonds.",
   "more": "Scientists have long suspected that the crushing pressure deep inside these icy giant planets squeezes carbon out of gases like methane and packs it into diamonds that sink like rain. In 2017, a team at SLAC laboratory in California blasted a plastic with lasers to recreate conditions about 10,000 kilometres below the planets' surfaces, and tiny diamonds formed. It's strong lab support for the idea, but no one has seen it happen on the planets themselves.",
   "why": "Diamonds feel rare and precious to us, yet the same rules of nature may be making them by the tonne on worlds where nobody will ever wear them.",
   "source": {
    "name": "Eos: Diamonds Really Do Rain on Neptune, Experiments Conclude",
    "url": "https://eos.org/articles/diamonds-really-do-rain-on-neptune-experiments-conclude"
   }
  },
  {
   "text": "In 1999, scientists slowed light down to 17 metres per second, about the speed of a car in town.",
   "more": "In empty space, light travels about 300,000 km every second. Physicist Lene Vestergaard Hau and her team at the Rowland Institute for Science in the US shone it through a gas of sodium atoms chilled until they formed a Bose-Einstein condensate, a special state of matter in which all the atoms are in the same quantum state and behave almost as one. Inside it, light moved 20 million times slower than in a vacuum.",
   "why": "Light's famous speed is its top speed in empty space; what it travels through can slow it right down to the pace of traffic.",
   "source": {
    "name": "Physics World: Putting the quantum brakes on light",
    "url": "https://physicsworld.com/a/putting-the-quantum-brakes-on-light/"
   }
  },
  {
   "text": "People have known about static electricity for over 2,500 years, and scientists still can't fully explain it.",
   "more": "Thales of Miletus recorded around 585 BC that amber attracts light things when rubbed, and our word 'electron' comes from the Greek word for amber. Touching and rubbing two materials, like a shoe on a carpet or a hand stroking a cat, makes charge move between them. But exactly how and why this happens is still not settled science, and researchers still disagree about the details.",
   "why": "Even the little shock from a door handle hides an unsolved puzzle. Everyday life is full of things nobody fully understands yet.",
   "source": {
    "name": "Wikipedia: Triboelectric effect",
    "url": "https://en.wikipedia.org/wiki/Triboelectric_effect"
   }
  },
  {
   "text": "At one exact temperature and pressure, water can be ice, liquid water and vapour all at the same time.",
   "more": "This is called water's 'triple point': 0.01 °C at a pressure of about 0.006 atmospheres, less than 1% of the air pressure around us. At that point ice, liquid water and water vapour can all exist together in balance.",
   "why": "Whether something is solid, liquid or gas isn't fixed; it depends on both heat and pressure. Change the pressure and even familiar water behaves strangely.",
   "source": {
    "name": "Chemistry LibreTexts: Phase Diagrams",
    "url": "https://chem.libretexts.org/Bookshelves/General_Chemistry/ChemPRIME_(Moore_et_al.)/10%3A_Solids_Liquids_and_Solutions/10.14%3A_Phase_Diagrams"
   }
  },
  {
   "text": "About a trillion tiny particles from the Sun and space are shooting straight through your body every second.",
   "more": "They're called neutrinos: particles so small and so shy that they almost never bump into anything, so they pass through people, buildings and even the whole Earth. Most of the ones hitting you come from the Sun and other objects in our galaxy, and huge numbers left over from the first moments of the universe are still around. Because they so rarely interact, scientists need giant detectors to catch even a few.",
   "why": "You feel perfectly still, yet right now you're being crossed by an invisible stream from the Sun. The universe is far busier around us than our senses let on.",
   "source": {
    "name": "Fermilab NOvA Experiment: What is a neutrino?",
    "url": "https://novaexperiment.fnal.gov/what-is-a-neutrino/"
   }
  },
  {
   "text": "If you squeezed all the empty space out of every human's atoms, all 8 billion of us would fit inside a sugar cube.",
   "more": "An atom is mostly empty space: almost all its mass sits in a tiny centre called the nucleus, with even tinier electrons far around it. Astronomy magazine explains that if you took the whole human race and removed the empty space in and between our atoms, everyone's combined nuclei would fill just about 1 cubic centimetre, the size of a sugar cube. That cube would still weigh as much as all of humanity of people.",
   "why": "Everything that feels solid, from your hand to the table, is mostly emptiness held in shape by invisible forces. 'Solid' is more of a feeling than a fact.",
   "source": {
    "name": "Astronomy: The cubic centimeter: A cosmic measuring cup",
    "url": "https://www.astronomy.com/science/the-cubic-centimeter-a-cosmic-measuring-cup/"
   }
  },
  {
   "text": "In space, two clean pieces of metal can touch and simply fuse together, with no heat and no glue.",
   "more": "On Earth, metal is covered by a very thin layer that forms when it reacts with oxygen in the air, and this stops the atoms of two pieces from bonding. In the near-empty vacuum of space, if that layer gets rubbed off, there's almost no oxygen to rebuild it, so the bare metal can join up. This is called cold welding, and it's widely thought to be why the main antenna of NASA's Galileo probe never fully opened in 1991.",
   "why": "Things that look solid and separate are kept apart by a film you can't even see. Spacecraft engineers have to plan around a problem you'll never meet in your kitchen.",
   "source": {
    "name": "Live Science: Why does metal stick together in space?",
    "url": "https://livescience.com/chemistry/why-does-metal-stick-together-in-space"
   }
  },
  {
   "text": "The huge 2011 earthquake in Japan made Earth spin slightly faster, shortening the day by about 1.8 millionths of a second.",
   "more": "The magnitude 9.0 earthquake on 11 March 2011 moved a vast amount of rock, changing how Earth's mass is spread out. A NASA scientist, Richard Gross, calculated that this made the planet rotate a little faster, and shifted the axis Earth's mass balances around by about 17 centimetres. These were early estimates that could be refined.",
   "why": "The ground under our feet feels perfectly fixed, but the whole planet is a spinning ball that tiny shifts inside it can speed up or slow down.",
   "source": {
    "name": "NASA Jet Propulsion Laboratory: Japan Quake May Have Shortened Earth Days, Moved Axis",
    "url": "https://www.jpl.nasa.gov/news/japan-quake-may-have-shortened-earth-days-moved-axis/"
   }
  },
  {
   "text": "In 1883 a volcano exploded so loudly that people heard it about 3,000 miles (4,800 km) away.",
   "more": "On 27 August 1883, the volcanic island of Krakatoa in Indonesia blew apart. On the island of Rodrigues, near Mauritius in the Indian Ocean, about 3,000 miles away, people thought they were hearing 'the distant roar of heavy guns'. The blast's pressure wave, a huge push of air, was picked up by barometers (instruments that measure air pressure) all over the world as it circled the globe three to four times in each direction.",
   "why": "Sound is just air being pushed, and with enough force that push can travel around the whole planet. It's a reminder of how much energy the Earth can release in a single moment.",
   "source": {
    "name": "Nautilus: The Sound So Loud That It Circled the Earth Four Times",
    "url": "https://nautil.us/the-sound-so-loud-that-it-circled-the-earth-four-times-235101/"
   }
  },
  {
   "text": "The Moon is drifting away from Earth by about 3.8 cm a year.",
   "more": "Apollo astronauts left small mirrors on the Moon. Observatories on Earth still fire lasers at them and time how long the light takes to bounce back, measuring the distance to within about 2 cm. The results show the Moon moving away about 3.8 cm (1.5 inches) a year, because of the tides it raises in Earth's oceans.",
   "why": "The night sky looks fixed, but it is slowly changing. Does it feel different to know the Moon your great-great-grandchildren see will be a tiny bit further away?",
   "source": {
    "name": "NASA Jet Propulsion Laboratory: Apollo 11 Experiment Continues to Return Valuable Data",
    "url": "https://www.jpl.nasa.gov/news/apollo-11-experiment-continues-to-return-valuable-data/"
   }
  }
 ],
 "body": [
  {
   "text": "Getting daylight in the morning can help you fall asleep earlier at night.",
   "more": "Your body clock resets itself mostly with light. In a 2026 study in BMC Public Health, every extra 30 minutes of sunlight before 10 a.m. was linked to people's sleep shifting about 23 minutes earlier. Bright light late in the evening pushes the clock the other way.",
   "why": "If you struggle to feel sleepy at night, the fix may start in the morning: a short walk outside or breakfast by a window.",
   "source": {
    "name": "PsyPost (on the BMC Public Health study)",
    "url": "https://www.psypost.org/morning-sunlight-shifts-sleep-cycles-earlier-and-boosts-quality/"
   }
  },
  {
   "text": "A short, easy walk after eating can soften your blood-sugar spike.",
   "more": "A 2022 review in Sports Medicine pooled studies comparing sitting with standing or light walking after meals. Light walking, even for a few minutes, lowered the rise in blood sugar more than sitting did; standing helped a little.",
   "why": "You don't need a gym session to help your body: small movements at the right moment count.",
   "source": {
    "name": "Sports Medicine (Buffey et al., 2022)",
    "url": "https://doi.org/10.1007/s40279-022-01649-4"
   }
  },
  {
   "text": "Staying awake for 17 to 19 hours can slow you down as much as being legally drunk.",
   "more": "In a 2000 study, people kept awake performed some reaction and coordination tests as badly as when their blood alcohol was 0.05%, the drink-driving limit in many countries. Staying awake longer made it worse.",
   "why": "Tiredness isn't just a mood: it's real impairment. A long day followed by a late drive is riskier than it feels.",
   "source": {
    "name": "Occupational and Environmental Medicine (Williamson & Feyer, 2000)",
    "url": "https://doi.org/10.1136/oem.57.10.649"
   }
  },
  {
   "text": "You may not need 10,000 steps: around 7,000 a day brings much of the health benefit.",
   "more": "A 2025 review in The Lancet Public Health pooled studies of daily steps and health. Compared with about 2,000 steps, around 7,000 a day was linked to markedly lower risks of early death and several diseases; more steps still helped, but the gains grew more slowly.",
   "why": "Steady, realistic habits beat perfect targets. If 10,000 feels impossible, 7,000 is a goal worth aiming for.",
   "source": {
    "name": "The Lancet Public Health (Ding et al., 2025)",
    "url": "https://doi.org/10.1016/S2468-2667(25)00164-1"
   }
  },
  {
   "text": "Your body replaces about 330 billion cells every day.",
   "more": "A 2021 study in Nature Medicine estimated that around 1% of your cells are replaced daily, mostly blood cells and the cells lining your gut. Over roughly three months, that adds up to a number of new cells similar to the number in your whole body.",
   "why": "You're less a fixed object than a river, constantly being rebuilt. That's why sleep, food and movement matter every single day.",
   "source": {
    "name": "Nature Medicine (Sender & Milo, 2021)",
    "url": "https://doi.org/10.1038/s41591-020-01182-9"
   }
  },
  {
   "text": "Your gut has its own nervous system, often called your 'second brain'.",
   "more": "The enteric nervous system is a mesh of hundreds of millions of nerve cells lining your digestive tract. It can run digestion largely on its own and is in constant contact with the brain, which helps explain why stress can upset your stomach.",
   "why": "Mind and body aren't separate: how you feel and how your gut works affect each other, in both directions.",
   "source": {
    "name": "Wikipedia: Enteric nervous system",
    "url": "https://en.wikipedia.org/wiki/Enteric_nervous_system"
   }
  },
  {
   "text": "Spending at least two hours a week in nature is linked to better health and wellbeing.",
   "more": "A 2019 study of about 20,000 people in England found that those who spent 120 minutes or more a week in natural places, like parks, woods or beaches, were more likely to report good health and wellbeing than those who spent none.",
   "why": "It's one of the easiest, cheapest health habits there is: a few walks in the park a week.",
   "source": {
    "name": "Scientific Reports (White et al., 2019)",
    "url": "https://doi.org/10.1038/s41598-019-44097-3"
   }
  },
  {
   "text": "People with strong friendships and family ties are linked to a 50% higher chance of survival over time.",
   "more": "In 2010, researchers combined 148 studies covering 308,849 people, followed for 7.5 years on average. Those with stronger social relationships had a 50% higher likelihood of survival, an effect the authors called comparable with well-established risk factors for death. These studies are observational, so they show a link, not proof of cause.",
   "why": "Time with friends and family isn't only pleasant; it may belong on the list of things that look after your health, next to sleep and movement.",
   "source": {
    "name": "PLOS Medicine (Holt-Lunstad, Smith & Layton, 2010)",
    "url": "https://doi.org/10.1371/journal.pmed.1000316"
   }
  },
  {
   "text": "A few one-to-two-minute bursts of breathless everyday activity are linked to a lower risk of early death.",
   "more": "A 2022 study used wearable devices to track 25,241 UK adults who didn't exercise, for about 7 years on average. Those who did around three short bursts a day of vigorous activity as part of daily life (not workouts) had a 38–40% lower risk of dying from any cause or from cancer, and a 48–49% lower risk of dying from heart and blood-vessel disease. It's an observational study, so it shows a link, not proof.",
   "why": "Healthy movement doesn't have to mean a gym session; the brisk, puffing moments already in your day may count too.",
   "source": {
    "name": "Nature Medicine (Stamatakis et al., 2022)",
    "url": "https://doi.org/10.1038/s41591-022-02100-x"
   }
  },
  {
   "text": "Owning a dog is linked to a 24% lower risk of dying from any cause.",
   "more": "A 2019 review in the journal Circulation: Cardiovascular Quality and Outcomes combined 10 studies covering over 3.8 million people. Compared with people without dogs, dog owners had a 24% lower risk of death from any cause and a 31% lower risk of dying from heart and blood-vessel problems. These studies show a link, not proof: the researchers couldn't account for things like dog owners already being fitter or living more healthily.",
   "why": "Health isn't only made in clinics. Ordinary daily life, including who (or what) you share it with, may be part of the picture too.",
   "source": {
    "name": "American Heart Association News (2019): Here's more evidence your dog might lengthen your life",
    "url": "https://www.heart.org/en/news/2019/10/08/heres-more-evidence-your-dog-might-lengthen-your-life"
   }
  },
  {
   "text": "Squeezing your week's exercise into one or two days is linked to heart benefits similar to spreading it out.",
   "more": "Researchers looked at about 89,600 people in the UK who wore an activity tracker on their wrist for a week. 'Weekend warriors', who got at least 150 minutes of moderate-to-vigorous activity but did half or more of it in one or two days, had a similarly lower risk of heart problems as people who were active more evenly. This was an observational study, so it shows a link, not proof of cause.",
   "why": "If weekdays are packed, a busy weekend walk, ride or game may count for more than you'd think. The total seems to matter a lot.",
   "source": {
    "name": "JAMA (Khurshid et al., 2023)",
    "url": "https://doi.org/10.1001/jama.2023.10875"
   }
  },
  {
   "text": "Going to bed and getting up at regular times is linked to a lower risk of early death, even more than sleep length.",
   "more": "Researchers tracked the sleep of about 61,000 UK adults with wrist sensors for a week, then followed their health over the following years. People in the groups with more regular sleep patterns had a 20–48% lower risk of dying from any cause than the least regular group, and regularity predicted that risk better than how long people slept. It's an observational study, so it shows a link, not proof of cause.",
   "why": "Your body clock seems to like routine. A steady bedtime and wake-up time may deserve as much attention as the number of hours.",
   "source": {
    "name": "Sleep (Windred et al., 2024)",
    "url": "https://doi.org/10.1093/sleep/zsad253"
   }
  },
  {
   "text": "Your nose may be able to tell apart at least a trillion different smells.",
   "more": "For years, books repeated that humans can tell apart about 10,000 smells, a number nobody had ever properly tested. In 2014, researchers asked 26 volunteers to pick the odd one out among mixtures made from 128 scent molecules, and used the results to estimate at least one trillion. They call it a lower limit worked out with maths from a small study, not an exact count.",
   "why": "We often think of smell as our weakest sense, but it may be far sharper than we give it credit for. Next time you smell coffee or rain, notice how much detail is there.",
   "source": {
    "name": "Science (Bushdid et al., 2014)",
    "url": "https://doi.org/10.1126/science.1249168"
   }
  },
  {
   "text": "People over 50 who read books were linked to a 20% lower risk of dying over 12 years.",
   "more": "Researchers followed 3,635 people aged 50 and over from a long-running US health study for up to 12 years. After allowing for other factors, book readers had a 20% lower risk of death than non-readers. Reading books was linked to a bigger advantage than reading newspapers or magazines. This is an observational study, so it shows a link, not proof that reading causes a longer life.",
   "why": "Curling up with a book may be more than a pleasure. Time spent deep in a story could be part of looking after yourself.",
   "source": {
    "name": "Social Science & Medicine (Bavishi, Slade & Levy, 2016)",
    "url": "https://doi.org/10.1016/j.socscimed.2016.07.014"
   }
  },
  {
   "text": "In a sleep-lab study, writing a to-do list before bed helped people fall asleep faster than writing about what they'd done.",
   "more": "Researchers at Baylor University had 57 healthy adults aged 18 to 30 spend five minutes before bed writing either tomorrow's to-do list or a list of tasks they had already finished, then measured their sleep overnight. The to-do group fell asleep in about 16 minutes on average, compared with about 25 minutes for the other group, and the more specific their lists, the faster they dropped off. It was a small study of young people without sleep problems, so the authors say larger studies are needed.",
   "why": "Parking tomorrow's tasks on paper may stop your mind circling them in the dark. A few lines in a notebook could be a gentle way to end the day.",
   "source": {
    "name": "Journal of Experimental Psychology: General (Scullin et al., 2018)",
    "url": "https://doi.org/10.1037/xge0000374"
   }
  },
  {
   "text": "In a sleep study, caffeine taken six hours before bed still cut sleep by more than an hour, and people didn't notice.",
   "more": "In 2013, researchers gave 12 healthy sleepers a strong caffeine pill or a dummy pill at bedtime, 3 hours before, or 6 hours before, without them knowing which. A sleep monitor showed caffeine reduced sleep even when taken 6 hours before bed, by more than an hour. But in their own sleep diaries, people didn't report a problem at the 6-hour mark. It was a small study using a large dose, so it shows what can happen rather than what happens to everyone.",
   "why": "How long caffeine lingers is easy to underestimate, because the effect can be real even when you don't feel it. That afternoon coffee may be quietly part of the story of a restless night.",
   "source": {
    "name": "Journal of Clinical Sleep Medicine (Drake et al., 2013)",
    "url": "https://doi.org/10.5664/jcsm.3170"
   }
  },
  {
   "text": "When a favourite song gives you chills, your brain releases dopamine, a chemical linked to reward and pleasure.",
   "more": "In a 2011 study at McGill University in Canada, volunteers listened to instrumental music they had chosen because it gave them chills, while scanners watched their brains. Their brains released more dopamine during that music than during music they felt neutral about. One brain area was busiest in the seconds before the big moment, and another during the chills themselves; it was a small study, with dopamine scans from eight people.",
   "why": "The thrill of a great song is something very physical happening inside you. Even waiting for the best bit is part of the pleasure.",
   "source": {
    "name": "Nature Neuroscience (Salimpoor et al., 2011)",
    "url": "https://doi.org/10.1038/nn.2726"
   }
  },
  {
   "text": "In a classic hospital study, patients whose window looked out on trees went home sooner than those facing a brick wall.",
   "more": "Researcher Roger Ulrich compared 23 pairs of patients recovering from gall bladder surgery in a hospital between 1972 and 1981. Those with a view of trees stayed an average of 7.96 days, against 8.70 days for those facing a brick wall, and needed fewer strong painkillers. It was a small study that looked back at hospital records rather than a controlled trial, so it shows a link rather than proof.",
   "why": "What we can see from where we sit may matter more than it seems, so a desk by a window or a plant in sight could be worth a thought.",
   "source": {
    "name": "Science (Ulrich, 1984)",
    "url": "https://doi.org/10.1126/science.6143402"
   }
  },
  {
   "text": "Writing words by hand lit up far more connections across the brain than typing them, in a 2024 brain-scan study.",
   "more": "Researchers at the Norwegian University of Science and Technology fitted university students with caps of 256 sensors that record the brain's electrical activity (EEG). The students either wrote words in joined-up handwriting with a digital pen or typed them on a keyboard. Handwriting produced much more widespread connectivity, especially in the middle and upper-back (parietal) regions of the brain; it was a small study of 36 students, so it shows what happens in the brain rather than proving better learning.",
   "why": "The slower, more physical act of shaping letters seems to get more of the brain talking. It might be worth picking up a pen when you really want to think something through.",
   "source": {
    "name": "Frontiers in Psychology (Van der Weel & Van der Meer, 2024)",
    "url": "https://doi.org/10.3389/fpsyg.2023.1219945"
   }
  },
  {
   "text": "In a study of nearly 87,000 people wearing light sensors, more light at night was linked to more depression.",
   "more": "Researchers in the UK Biobank study measured the light that 86,772 adults were actually exposed to, using a sensor worn on the body. People who got more light at night had a higher risk of depression and anxiety, while those who got more daylight had a lower risk of depression. It was an observational study, so it shows a link, not proof that light causes the difference.",
   "why": "Bright screens and lamps late at night are now normal, and many of us spend our days indoors. What would change if we treated daylight and darkness as things our minds need?",
   "source": {
    "name": "Nature Mental Health (Burns et al., 2023)",
    "url": "https://doi.org/10.1038/s44220-023-00135-8"
   }
  }
 ],
 "mysteries": [
  {
   "text": "In 1872 a ship was found drifting in the Atlantic with no one aboard, and its crew was never seen again.",
   "more": "The Mary Celeste was spotted sailing on its own between the Azores and Portugal. There was still food and water on board and its cargo was almost untouched, but the lifeboat was gone. Theories range from a storm scare to fumes from the cargo, but none has been proven.",
   "why": "Sometimes the most chilling mysteries are the quiet ones: everything left in place except the people.",
   "source": {
    "name": "Wikipedia: Mary Celeste",
    "url": "https://en.wikipedia.org/wiki/Mary_Celeste"
   }
  },
  {
   "text": "Divers found a 2,000-year-old Greek 'computer' in a shipwreck.",
   "more": "The Antikythera mechanism is a box of bronze gearwheels that predicted eclipses and tracked the Sun and Moon. It was found in a wreck off the Greek island of Antikythera in 1901. Nothing this complex is known again for many centuries, and how its makers learned to build it is still unclear.",
   "why": "Progress isn't a straight line: knowledge can be gained, then lost for a very long time.",
   "source": {
    "name": "Wikipedia: Antikythera mechanism",
    "url": "https://en.wikipedia.org/wiki/Antikythera_mechanism"
   }
  },
  {
   "text": "Amelia Earhart vanished over the Pacific in 1937, and her plane has never been found.",
   "more": "She was trying to become the first woman to fly around the world, with navigator Fred Noonan, and disappeared near tiny Howland Island. The main theories: they ran out of fuel and crashed into the sea, or landed on a remote island and died there.",
   "why": "Even famous, carefully planned journeys can end in silence, and the search for answers can last almost a century.",
   "source": {
    "name": "Wikipedia: Amelia Earhart",
    "url": "https://en.wikipedia.org/wiki/Amelia_Earhart"
   }
  },
  {
   "text": "There's a 600-year-old illustrated book that no one has ever been able to read.",
   "more": "The Voynich manuscript is written in an unknown script and filled with drawings of strange plants, stars and figures. Its pages date to the early 1400s. Codebreakers and linguists have tried for over a century; none has convincingly decoded it, and some suspect it could be an elaborate hoax.",
   "why": "Even with modern tools, some human creations still outsmart us.",
   "source": {
    "name": "Wikipedia: Voynich manuscript",
    "url": "https://en.wikipedia.org/wiki/Voynich_manuscript"
   }
  },
  {
   "text": "In 1590, a whole English colony in America had vanished, leaving one clue carved into a post: 'CROATOAN'.",
   "more": "Over a hundred settlers had been left on Roanoke Island in 1587. When their governor finally returned with supplies three years later, the houses were gone. Croatoan was the name of a nearby island and its people. Did the settlers move there, join local communities, or die? Archaeologists are still searching.",
   "why": "History has gaps, and filling them takes patience, new evidence and humility about what we don't know.",
   "source": {
    "name": "Wikipedia: Roanoke Colony",
    "url": "https://en.wikipedia.org/wiki/Roanoke_Colony"
   }
  },
  {
   "text": "In 1845 two British ships sailed into the Arctic and never came back.",
   "more": "Sir John Franklin's expedition, aboard HMS Erebus and HMS Terror, set out to find the Northwest Passage. For around 170 years their fate was a puzzle; the two wrecks were finally found in 2014 and 2016. The ships were trapped in ice, and the crews died, but much of the story is still unknown.",
   "why": "Some mysteries take generations to solve: the sea and the ice keep their secrets well.",
   "source": {
    "name": "Wikipedia: Franklin's lost expedition",
    "url": "https://en.wikipedia.org/wiki/Franklin's_lost_expedition"
   }
  },
  {
   "text": "In 2014 a passenger jet vanished, and the main wreckage has never been found.",
   "more": "Malaysia Airlines Flight 370 disappeared on its way from Kuala Lumpur to Beijing. Satellite data suggest it flew for hours far off course and ended in the remote southern Indian Ocean. Pieces of debris later washed ashore, but why the plane turned around remains unknown.",
   "why": "Even in a world watched by satellites, a modern airliner can disappear: a humbling reminder of how vast the oceans are.",
   "source": {
    "name": "Wikipedia: Malaysia Airlines Flight 370",
    "url": "https://en.wikipedia.org/wiki/Malaysia_Airlines_Flight_370"
   }
  },
  {
   "text": "A clay disc found in 1908 is covered in stamped symbols that no one has ever been able to read.",
   "more": "Italian archaeologist Luigi Pernier found the Phaistos Disc in a Minoan palace on the Greek island of Crete; it dates from the second millennium BC. It's about 16 cm across, made of fired clay, with 45 different signs, each pressed in with its own stamp, spiralling over both sides. Many people have claimed to decipher it, but no reading is accepted.",
   "why": "One of the oldest examples of 'printing' we know is a message we still can't read; much of the past is still locked away.",
   "source": {
    "name": "Wikipedia: Phaistos Disc",
    "url": "https://en.wikipedia.org/wiki/Phaistos_Disc"
   }
  },
  {
   "text": "In December 1900, three lighthouse keepers vanished from a tiny Scottish island.",
   "more": "A passing ship noticed the Flannan Isles light was out on 15 December 1900. When the relief boat Hesperus arrived on 26 December, keepers James Ducat, Thomas Marshall and Donald McArthur were gone; the clocks had stopped, and one set of oilskins was still inside. The official inquiry concluded that an extra-large wave probably swept them away, but no one was ever found.",
   "why": "The sea can change in an instant, and when there are no witnesses, people fill the gaps with stories.",
   "source": {
    "name": "Wikipedia: Flannan Isles Lighthouse",
    "url": "https://en.wikipedia.org/wiki/Flannan_Isles_Lighthouse"
   }
  },
  {
   "text": "In 1925 a British explorer walked into the Brazilian wilderness looking for a lost city, and was never seen again.",
   "more": "Percy Fawcett was convinced that an ancient city he called 'Z' lay hidden somewhere in Mato Grosso, Brazil. He set off with his eldest son Jack and Jack's friend Raleigh Rimmel, and the three vanished in 1925. Many rescue expeditions failed, and bones handed over in 1951 turned out not to be his.",
   "why": "Even a century later, there are places on Earth where people can disappear without a trace, and questions that may never be answered.",
   "source": {
    "name": "Wikipedia: Percy Fawcett",
    "url": "https://en.wikipedia.org/wiki/Percy_Fawcett"
   }
  },
  {
   "text": "Easter Island had its own written script, and no one alive can read it.",
   "more": "It's called rongorongo: rows of tiny carved symbols on wooden tablets, which outsiders first noticed around 1864. Only 27 inscribed wooden objects are known to survive, none of them still on the island, and the script has never been deciphered. A 2024 study dated the wood of one tablet to well before Europeans arrived, hinting that the islanders may have invented writing on their own, though experts still debate it.",
   "why": "Writing was invented only a handful of times in human history. A small, remote island may be one of those places, and its message is still waiting.",
   "source": {
    "name": "IFLScience: Rongorongo: The Mysterious Writing Of Easter Island Is Still Undeciphered",
    "url": "https://www.iflscience.com/rongorongo-the-mysterious-writing-of-easter-island-is-still-undeciphered-75342"
   }
  },
  {
   "text": "In 1945, five US Navy planes vanished off Florida, and so did one of the planes sent to look for them.",
   "more": "Flight 19, a training flight of five Avenger torpedo bombers with 14 airmen, left Naval Air Station Fort Lauderdale on 5 December 1945. The flight leader radioed that both his compasses were out and that he was sure he was over the Florida Keys, though he was not. A search plane with 13 crew was also lost, which the Navy put down to a mid-air explosion, and none of the Flight 19 planes has ever been confirmed found; the Navy's final verdict on the flight was 'cause unknown'.",
   "why": "Flight 19 became one of the most famous 'Bermuda Triangle' stories, yet the likeliest explanation is very human: getting lost over a vast sea as the fuel ran low.",
   "source": {
    "name": "Wikipedia: Flight 19",
    "url": "https://en.wikipedia.org/wiki/Flight_19"
   }
  },
  {
   "text": "An ancient clay jar found near Baghdad looks a bit like a battery, and no one is sure what it was for.",
   "more": "The object, found in 1936 near Khujut Rabu in Iraq, is a ceramic pot holding a copper tube and an iron rod, fixed with bitumen (a natural tar). In 1938 Wilhelm König suggested it worked as a battery, perhaps for coating objects in gold. Most archaeologists and scientists reject that idea: there are no wires, and similar jars were used to store sacred scrolls, so it may have held written spells instead.",
   "why": "A thrilling theory can spread far faster than the evidence for it. It's worth asking what an object most likely was, not just what it looks like.",
   "source": {
    "name": "Wikipedia: Baghdad Battery",
    "url": "https://en.wikipedia.org/wiki/Baghdad_Battery"
   }
  },
  {
   "text": "Over 4,000 years ago, people in today's Pakistan and India stamped writing on little seals, and no one can read it.",
   "more": "The Indus civilisation flourished along rivers in what is now Pakistan and northwest India, and left small seals with short inscriptions, usually about five signs long. With no 'Rosetta Stone' giving the same text in a known language, and no certainty about what language its people spoke, the script is still undeciphered. Indian officials have offered $1 million for a convincing solution, and a 2026 claim using AI has been strongly disputed by other researchers.",
   "why": "A whole civilisation can leave us its writing and still keep its voice to itself. Not everything from the past is ours to understand.",
   "source": {
    "name": "National Geographic: Can AI crack the code to the Indus script? A new study ignites debate",
    "url": "https://www.nationalgeographic.com/history/article/indus-script-ai-debate"
   }
  },
  {
   "text": "A cargo ship abandoned in the Arctic ice in 1931 kept being spotted drifting with no crew for 38 years.",
   "more": "The SS Baychimo belonged to the Hudson's Bay Company and got trapped in pack ice off Alaska in October 1931. After a blizzard in November, the ship was simply gone, but people kept seeing it: in 1933, 1934, 1935, 1939, and on and off until 1969. A few groups even climbed aboard in the 1930s but couldn't tow it ashore, and searches in the 2000s have never found it.",
   "why": "We imagine lost ships sinking in a moment. This one wandered the ocean on its own for decades, a reminder that the sea keeps its own secrets.",
   "source": {
    "name": "ExplorersWeb: Exploration Mysteries: The SS Baychimo, 38 Years as a Ghost Ship",
    "url": "https://explorersweb.com/exploration-mysteries-baychimo-ghost-ship/"
   }
  },
  {
   "text": "A Roman legion of around 5,400 soldiers seems to vanish from history, and no one knows what happened to it.",
   "more": "The Ninth Legion was stationed in Roman Britain, and its last record there is an inscription in York from around 108 AD saying it built a gate. After that it disappears from the written records. For a long time people believed it was wiped out in Britain, but there is no physical evidence for that; others think it was moved to the Netherlands, where an altar mentioning it was found, or destroyed later in the east. Historians still debate it.",
   "why": "Even an army of thousands can slip through the gaps in history when the records stop. Much of what we 'know' about the past is pieced together from a few lucky survivors.",
   "source": {
    "name": "ExplorersWeb: Exploration Mysteries: Disappearance of the Ninth Legion",
    "url": "https://explorersweb.com/exploration-mysteries-disappearance-of-the-ninth-legion/"
   }
  },
  {
   "text": "Nearly 4,000 years ago, people on Crete wrote in a script that no one today can read.",
   "more": "The Minoans, a Bronze Age civilisation centred on the Greek island of Crete, used a script now called Linear A from about 1850 to 1450 BCE, mostly on clay tablets for keeping records. A later script, Linear B, reused about 70% of its symbols and was deciphered in 1952: it turned out to be an early form of Greek. Linear A still can't be read, mainly because the texts that survive are too few and too short to crack.",
   "why": "We can see the words these people wrote, yet their meaning stays locked away. Some of the past may always stay just out of reach.",
   "source": {
    "name": "World History Encyclopedia: Linear A Script",
    "url": "https://www.worldhistory.org/Linear_A_Script/"
   }
  },
  {
   "text": "In 1518, a woman in Strasbourg began dancing in the street, and within a month about 400 people were dancing too.",
   "more": "It began on 14 July 1518, when a woman called Frau Troffea started dancing and couldn't stop. Over 30 people had joined her by the end of the week, and the city later sent the dancers to a shrine to be cured. Ideas about the cause range from a poisonous mould on rye bread to mass hysteria brought on by hard times, but no one knows for sure.",
   "why": "It's a reminder that people in a group can be swept along by something none of them would do alone, and that we still don't fully understand how.",
   "source": {
    "name": "National Geographic: France's strangest epidemic wasn't the bubonic plague. It was a dance.",
    "url": "https://www.nationalgeographic.com/history/article/dancing-plague-of-1518-strasbourg-choreomania"
   }
  },
  {
   "text": "About 11,000 years ago, people who hadn't invented farming or pottery carved giant stone pillars, then buried them.",
   "more": "Göbekli Tepe, on a hilltop in southeastern Turkey, has rings of carved limestone pillars up to about 16 feet (5 metres) tall, some weighing seven to ten tons, carved with animals including vultures and predators. It is around 6,000 years older than Stonehenge and was built by hunter-gatherers with no metal tools, who later covered the rings over with earth. No writing survives to explain it, and experts still debate what it was for: a holy place, a site for honouring the dead, or something else.",
   "why": "We usually imagine people settled down and farmed first, then built grand monuments. Göbekli Tepe hints it may sometimes have been the other way round.",
   "source": {
    "name": "Smithsonian Magazine: Göbekli Tepe: The World's First Temple?",
    "url": "https://www.smithsonianmag.com/history/gobekli-tepe-the-worlds-first-temple-83613665/"
   }
  },
  {
   "text": "Around 1200 BCE, mysterious 'Sea Peoples' swept across the Mediterranean, and we still don't know who they were.",
   "more": "Egyptian inscriptions describe groups of raiders arriving by sea at a time when great powers were falling apart: the Hittite state was destroyed and cities such as Ugarit were wiped out. Pharaoh Ramesses III recorded defeating them in 1178 BCE. Historians have suggested origins from Italy, the Aegean or Crete, but these are guesses, and the name 'Sea Peoples' was only invented in the 1800s.",
   "why": "Whole civilisations collapsed, and the people blamed left almost no trace of their own. How much of what we 'know' about the past depends on who got to carve the story in stone?",
   "source": {
    "name": "World History Encyclopedia: Sea Peoples",
    "url": "https://www.worldhistory.org/Sea_Peoples/"
   }
  }
 ],
 "myths": [
  {
   "text": "In Norse myth, mighty Thor once disguised himself as a bride to get his stolen hammer back.",
   "more": "A giant stole Thor's hammer and would only return it if the goddess Freyja married him. So Thor put on a wedding dress and veil, with the trickster Loki as his bridesmaid. At the wedding feast the 'bride' wolfed down enormous amounts of food, and when the hammer was brought out to bless the marriage, Thor grabbed it.",
   "why": "Even the gods of war got comedy stories: humour has always been part of how people passed down their legends.",
   "source": {
    "name": "Wikipedia: Þrymskviða",
    "url": "https://en.wikipedia.org/wiki/Þrymskviða"
   }
  },
  {
   "text": "The Greek god Hermes stole a herd of cattle on the day he was born.",
   "more": "As a newborn, Hermes slipped out of his cradle, stole his brother Apollo's cattle and covered his tracks. When Apollo caught him, the baby calmed him down with a brand-new invention: the lyre, made from a tortoise shell.",
   "why": "Greek myths gave even their gods mischief and charm, which is part of why these stories have lasted 2,500 years.",
   "source": {
    "name": "Wikipedia: Hermes",
    "url": "https://en.wikipedia.org/wiki/Hermes"
   }
  },
  {
   "text": "Legend says the rat is first in the Chinese zodiac because it hitched a ride on the ox, then jumped off at the finish.",
   "more": "In the story, a great race decided the order of the 12 zodiac animals. The clever rat rode across the river on the kind ox's back and leapt ahead at the last moment to win.",
   "why": "Myths often explain everyday things, and this one has a small life lesson: brains can beat brawn.",
   "source": {
    "name": "Wikipedia: Chinese zodiac",
    "url": "https://en.wikipedia.org/wiki/Chinese_zodiac"
   }
  },
  {
   "text": "Saint Patrick is said to have driven all the snakes out of Ireland, but there were none to begin with.",
   "more": "The legend is centuries old and still told every St Patrick's Day. But scientists say there's no sign that snakes lived in Ireland after the last Ice Age: the island was cut off by sea before they could arrive.",
   "why": "Many legends explain something real (no snakes!) with a story; checking the facts makes them even more interesting.",
   "source": {
    "name": "Wikipedia: Saint Patrick",
    "url": "https://en.wikipedia.org/wiki/Saint_Patrick"
   }
  },
  {
   "text": "In Japanese folklore, you can defeat a dangerous river creature just by bowing politely.",
   "more": "The kappa is a water spirit said to lurk in rivers and ponds. It carries water in a dish-shaped hollow on top of its head, which gives it strength. Kappa are very polite, so if you bow, it bows back, spills the water and loses its power.",
   "why": "Good manners as a superpower: folklore often teaches values through funny stories.",
   "source": {
    "name": "Wikipedia: Kappa (folklore)",
    "url": "https://en.wikipedia.org/wiki/Kappa_(folklore)"
   }
  },
  {
   "text": "Medieval Europeans believed in a plant that grew live sheep.",
   "more": "The 'Vegetable Lamb of Tartary' was said to be a lamb attached to a stalk, grazing on the plants around it. The legend most likely came from travellers' tales of cotton, a fluffy 'wool' that grew on plants, which Europeans had never seen growing.",
   "why": "When people hear about something new from far away, they describe it with what they know, and sometimes invent a legend in the process.",
   "source": {
    "name": "Wikipedia: Vegetable Lamb of Tartary",
    "url": "https://en.wikipedia.org/wiki/Vegetable_Lamb_of_Tartary"
   }
  },
  {
   "text": "In Norse myth, the trickster Loki turned himself into a horse and ended up the mother of an eight-legged foal.",
   "more": "A builder was about to win a big bet with the gods thanks to his amazing stallion. To stop him, Loki turned into a mare and lured the stallion away. Later Loki gave birth to Sleipnir, the eight-legged horse ridden by the god Odin.",
   "why": "Norse myths were wild, funny and surprisingly flexible about who could be what, far from the serious image they often have today.",
   "source": {
    "name": "Wikipedia: Sleipnir",
    "url": "https://en.wikipedia.org/wiki/Sleipnir"
   }
  },
  {
   "text": "In Iceland, 13 cheeky Yule Lads visit at Christmas, including one whose whole job is slamming doors.",
   "more": "In Icelandic folklore, the Yule Lads arrive one by one from 12 December and leave one by one until 6 January. Each has his own silly habit: Spoon Licker steals cooking spoons, Sausage Swiper snatches sausages from the rafters, and Door Slammer bangs doors at night to wake everyone up. Children leave shoes on the windowsill for small gifts, or a rotten potato if they've been naughty.",
   "why": "Every culture invents its own Christmas visitors; Iceland's are less jolly gift-giver and more mischievous houseguest.",
   "source": {
    "name": "Wikipedia: Icelandic Christmas folklore",
    "url": "https://en.wikipedia.org/wiki/Icelandic_Christmas_folklore"
   }
  },
  {
   "text": "China's Monkey King bet he could leap out of the Buddha's hand, then scribbled on a 'pillar' that was a finger.",
   "more": "In the classic Chinese novel Journey to the West, Sun Wukong can travel 108,000 li (about 54,000 km) in one somersault. He flies to what he thinks are pillars at the edge of the world, writes a boast calling himself 'Great Sage Equal to Heaven' and, cheekily, wees on one, only to learn they're the Buddha's fingers. The Buddha traps him under a mountain for 500 years to learn patience and humility.",
   "why": "However clever we feel, there's often a bigger picture we can't see, and the oldest stories knew how to laugh about it.",
   "source": {
    "name": "Wikipedia: Sun Wukong",
    "url": "https://en.wikipedia.org/wiki/Sun_Wukong"
   }
  },
  {
   "text": "Greek goblins cause mischief at Christmas, but leave a colander out and they'll waste the night counting its holes.",
   "more": "In Greek folklore, the kalikantzaroi are small goblins said to spend the year underground, sawing at the great tree that holds up the world. From Christmas Day until Epiphany on 6 January they come up to make trouble. A colander by the door keeps them busy all night, because they never manage to count past two.",
   "why": "People everywhere have found playful ways to make long winter nights less scary, and a kitchen colander may be the humblest hero in all of folklore.",
   "source": {
    "name": "Greek Reporter: Kalikantzaroi: Greece's Goblins Said to Appear From Christmas Until January 6",
    "url": "https://greekreporter.com/2024/12/25/kalikantzaroi-greek-goblins-christmas/"
   }
  },
  {
   "text": "Polish legend says a dragon was beaten by a shoemaker, a stuffed lamb and a very bad case of thirst.",
   "more": "A dragon living in a cave under Wawel Hill in Kraków kept demanding to be fed. In the popular fairytale, a cobbler's apprentice called Skuba stuffed a lamb with sulphur and left it outside the cave; the dragon gobbled it up, got so thirsty it drank from the Vistula River until it burst, and Skuba married the king's daughter. Today a bronze dragon statue outside the cave breathes real fire every few minutes, thanks to a gas nozzle.",
   "why": "In this story the hero isn't a knight with a sword but a clever tradesman with a snack. Brains beat brawn.",
   "source": {
    "name": "Wikipedia: Wawel Dragon",
    "url": "https://en.wikipedia.org/wiki/Wawel_Dragon"
   }
  },
  {
   "text": "In Japanese folklore, old umbrellas, lanterns and sandals can come alive, and they hate being thrown away.",
   "more": "They're called tsukumogami: household tools that, after about 100 years, gain a spirit of their own. The folklore includes a paper umbrella that comes to life (kasa-obake), a living paper lantern (chōchin-obake) and a possessed straw sandal (bakezōri). In one old picture scroll, objects thrown out just before their 100th birthday get angry and band together to take revenge on the wasteful people who discarded them.",
   "why": "It's a funny way of saying something wise: look after your things, because the objects around you have stories too.",
   "source": {
    "name": "Wikipedia: Tsukumogami",
    "url": "https://en.wikipedia.org/wiki/Tsukumogami"
   }
  },
  {
   "text": "In Māori legend, the days were too short, so the hero Māui lassoed the Sun and made it slow down.",
   "more": "Long ago, the story goes, the Sun raced across the sky so fast there wasn't enough daylight to work and eat. Māui and his brothers crept to the pit where the Sun slept, laid a huge noose of rope around it and hid behind a clay wall. When the Sun was caught, Māui fought it with his grandmother's magic jawbone until it promised to travel slowly from then on.",
   "why": "Every long summer evening is, in this story, thanks to one stubborn hero. Myths are often people's way of saying 'thank you' for the things we take for granted.",
   "source": {
    "name": "Wikipedia: Māui (Māori mythology)",
    "url": "https://en.wikipedia.org/wiki/M%C4%81ui"
   }
  },
  {
   "text": "A Ghanaian folk tale says all the world's wisdom once fitted in one pot, until a know-it-all dropped it.",
   "more": "In this Fante tale, Father Anansi gathers all the wisdom in the world into a great pot and tries to hide it at the top of the tallest tree. The pot hangs in front of him, so he keeps failing to climb. His son, Kweku Tsin, calls up: why not hang it on your back? Furious that he didn't have all the wisdom after all, Anansi throws the pot down, it smashes, and wisdom spreads everywhere.",
   "why": "Nobody holds all the good ideas, not even the cleverest person in the story. Sometimes the best advice comes from the person you least expect.",
   "source": {
    "name": "A Reader's Guide to African Folktales (Laura Gibbs): Wisdom and the Human Race",
    "url": "https://pressbooks.pub/africanguide/chapter/2-wisdom-and-the-human-race/"
   }
  },
  {
   "text": "Scottish folklore says the wild haggis has legs shorter on one side, so it can run round hills without falling over.",
   "more": "Haggis is a real Scottish dish, but Scottish folklore jokingly describes the wild haggis as a little animal of the Highland hills. Its legs are said to be of unequal length so it can lope easily along steep hillsides. A 2003 survey by a haggis company of 1,000 American visitors to Scotland found about a third believed in it.",
   "why": "Every culture loves a good leg-pull, and the best ones are told with a perfectly straight face. A little playful nonsense keeps traditions alive and fun.",
   "source": {
    "name": "Atlas Obscura: The Myth and Mystery of Scotland's Wild Haggis",
    "url": "https://www.atlasobscura.com/articles/what-is-haggis"
   }
  },
  {
   "text": "Italy's Christmas witch turned down an invitation from the Three Wise Men because she had too much housework.",
   "more": "In Italian folklore, La Befana is a kindly old woman on a broom who visits homes at Epiphany, on 6 January, often coming down the chimney to leave sweets, fruit and presents for children. The legend says the Wise Men stopped at her house on their way to see baby Jesus and asked her to come, but she waved them on because she was too busy with chores. She later set off after them with her broom, too late, and has been flying around delivering gifts ever since, even sweeping up as she goes.",
   "why": "Every culture has someone who can't leave the cleaning, and Italy made her a gift-bringer. It's a gentle joke about putting off what matters for the dusting.",
   "source": {
    "name": "JSTOR Daily: A Visit from La Befana",
    "url": "https://daily.jstor.org/a-visit-from-la-befana"
   }
  },
  {
   "text": "Slavic folklore's famous witch skips the broomstick: she flies in a grinding bowl and rows with the masher.",
   "more": "Baba Yaga comes from the folk tales of Eastern Europe. Instead of a broom, she gets around in a mortar, the heavy bowl used for pounding grain or spices, with the pestle as her oar, and she lives in a house that stands on chicken legs. In some tales she's a fearsome villain, in others a kind old woman who helps the hero.",
   "why": "Every culture builds its witches out of the things in its own kitchen. Even a scary story turns wonderfully silly when you really picture it.",
   "source": {
    "name": "Mental Floss: Why Baba Yaga flies in a mortar instead of a broomstick",
    "url": "https://www.mentalfloss.com/culture/folklore-mythology/why-baba-yaga-flies-mortar-instead-broomstick"
   }
  },
  {
   "text": "In Norse myth, Thor lost a drinking contest, a cat-lifting contest and a wrestling match with an old woman, all in one evening.",
   "more": "In the Prose Edda, written down in Iceland by Snorri Sturluson, Thor visits a giant king called Utgarda-Loki and is set three tests he fails. The next day the giant admits it was all trickery: the drinking horn was connected to the sea, the cat was the giant serpent that circles the world, and the old woman was Old Age herself, who beats everyone in the end.",
   "why": "Even the god of thunder looked silly until he learned the tests were rigged. Sometimes 'failing' just means you were up against something impossible.",
   "source": {
    "name": "Norse Mythology for Smart People: The Tale of Utgarda-Loki",
    "url": "https://norse-mythology.org/tale-utgarda-loki/"
   }
  },
  {
   "text": "In Norse myth, a squirrel spends its days running up and down the world tree, passing on insults.",
   "more": "The Vikings pictured the universe held together by a giant ash tree called Yggdrasil. An eagle lives at the top and a serpent, Níðhöggr, gnaws at the roots, and a squirrel called Ratatoskr races between them carrying their spiteful messages. His name is usually translated as 'Drill-tooth', and the old Icelandic writer Snorri Sturluson says the words he carries are envious ones.",
   "why": "Even the Vikings' grand picture of the cosmos had room for a gossip who stirs up trouble. Every group seems to have one, and now we know it could be a squirrel.",
   "source": {
    "name": "Encyclopedia Mythica: Ratatoskr",
    "url": "https://pantheon.org/articles/r/ratatoskr.html"
   }
  },
  {
   "text": "In Welsh tradition, a horse skull on a sheet knocks at your door in winter, and you must out-rhyme it to keep it out.",
   "more": "The Mari Lwyd ('Grey Mare') is a decorated horse's skull with glass-bottle eyes and a snapping jaw, draped in a long white cloth and carried from house to house with singers between Christmas and Old New Year. At each door the Mari party and the household swap cheeky improvised verses, sometimes for up to an hour. The household rarely 'won', because letting the Mari in was thought to bring good luck.",
   "why": "A spooky skull turns into a game of wit and welcome. Would your street be more fun with a rap battle at the front door every January?",
   "source": {
    "name": "Amgueddfa Cymru – Museum Wales: Winter Folklore and Tradition, The Mari Lwyd",
    "url": "https://museum.wales/blog/1187/Christmas-Traditions-The-Mari-Lwyd/"
   }
  }
 ],
 "inventions": [
  {
   "text": "The microwave oven was invented after a chocolate bar melted in an engineer's pocket.",
   "more": "In the 1940s Percy Spencer was working on radar equipment when he noticed the sweet in his pocket had melted. He tested popcorn next, and it popped. The first microwave ovens were huge, heavy and very expensive.",
   "why": "Many breakthroughs start as accidents that a curious person didn't ignore. Paying attention is a superpower.",
   "source": {
    "name": "Wikipedia: Microwave oven",
    "url": "https://en.wikipedia.org/wiki/Microwave_oven"
   }
  },
  {
   "text": "The world's first webcam watched a coffee pot, so scientists wouldn't walk to an empty one.",
   "more": "In 1991, researchers at the University of Cambridge pointed a camera at the coffee machine in the 'Trojan Room' and sent the picture to their computers. It later went on the web and became famous worldwide.",
   "why": "Big technologies often start as a fix for a tiny, everyday annoyance.",
   "source": {
    "name": "Wikipedia: Trojan Room coffee pot",
    "url": "https://en.wikipedia.org/wiki/Trojan_Room_coffee_pot"
   }
  },
  {
   "text": "Bubble wrap was first sold as wallpaper.",
   "more": "In 1957 two engineers sealed two plastic sheets together, trapping air bubbles, hoping to sell a textured wallpaper. It flopped as a home decoration, then found its real calling as protective packaging.",
   "why": "A 'failed' invention may simply be in the wrong job. Keep looking for where an idea fits.",
   "source": {
    "name": "Wikipedia: Bubble wrap",
    "url": "https://en.wikipedia.org/wiki/Bubble_wrap"
   }
  },
  {
   "text": "Post-it notes exist because a scientist made a glue that wasn't sticky enough.",
   "more": "At 3M, Spencer Silver created a weak, reusable adhesive that nobody knew what to do with. Years later a colleague wanted bookmarks that wouldn't fall out of his hymn book, and the sticky note was born.",
   "why": "An idea without a use can wait years for its moment. Sharing half-finished ideas helps them find one.",
   "source": {
    "name": "Wikipedia: Post-it note",
    "url": "https://en.wikipedia.org/wiki/Post-it_note"
   }
  },
  {
   "text": "The computer that guided astronauts to the Moon had about 4 KB of working memory.",
   "more": "The Apollo Guidance Computer had 2,048 words of erasable memory, far less than a single photo on your phone. Engineers made up for it with brilliantly efficient software.",
   "why": "Limits can drive creativity: clever thinking took humans to the Moon with less computing power than a modern toaster has.",
   "source": {
    "name": "Wikipedia: Apollo Guidance Computer",
    "url": "https://en.wikipedia.org/wiki/Apollo_Guidance_Computer"
   }
  },
  {
   "text": "QR codes were invented to keep track of car parts.",
   "more": "In 1994 Denso Wave, a company in the Toyota group, created the QR ('quick response') code so factory workers could scan parts quickly. Decades later, it's how we open menus, pay and board planes.",
   "why": "Tools built for one small job can end up changing everyday life everywhere.",
   "source": {
    "name": "Wikipedia: QR code",
    "url": "https://en.wikipedia.org/wiki/QR_code"
   }
  },
  {
   "text": "The first computer 'bug' ever written down was a real moth.",
   "more": "In 1947, operators of the Harvard Mark II computer found a moth stuck in a relay and taped it into their logbook with a joke: the 'first actual case of bug being found'. Engineers already called glitches 'bugs', which is what made it funny.",
   "why": "Words have stories too, and a bit of humour in a logbook can survive for generations.",
   "source": {
    "name": "Wikipedia: Software bug",
    "url": "https://en.wikipedia.org/wiki/Software_bug"
   }
  },
  {
   "text": "The Slinky was invented after an engineer watched a spring 'walk' off a shelf.",
   "more": "In 1943, American naval engineer Richard James saw a spring step its way downward after it was knocked off a shelf. He and his wife Betty turned it into a toy, and when it was demonstrated at the Gimbels department store in 1945, the first 400 sold in 90 minutes. About 300 million were sold in its first 60 years.",
   "why": "Great ideas often hide in small accidents; the trick is noticing when something odd is also delightful.",
   "source": {
    "name": "Wikipedia: Slinky",
    "url": "https://en.wikipedia.org/wiki/Slinky"
   }
  },
  {
   "text": "Super Glue was set aside as 'too sticky' twice before it became a product.",
   "more": "In 1942, chemist Harry Coover came across cyanoacrylates while searching for materials for military plane cockpit covers, but they were deemed too sticky and set aside. In 1951, while he was overseeing Kodak chemists testing materials for jet canopies, they ran into the same stickiness again. In 1958 it went on sale as Eastman 910, and then as Super Glue.",
   "why": "A 'failure' is sometimes a success waiting for the right question.",
   "source": {
    "name": "Wikipedia: Harry Coover",
    "url": "https://en.wikipedia.org/wiki/Harry_Coover"
   }
  },
  {
   "text": "Velcro was invented after a hunting trip left a Swiss engineer and his dog covered in sticky burrs.",
   "more": "In 1941 George de Mestral looked at burdock burrs under a microscope and saw tiny hooks that caught on anything with a loop. He copied the trick with two fabric strips, one of hooks and one of loops, applied for a Swiss patent in 1951 and was granted it in 1955. The name joins two French words: velours (velvet) and crochet (hook).",
   "why": "Nature solved many of our problems first. The next great invention might be stuck to your trousers after a walk.",
   "source": {
    "name": "Wikipedia: Velcro",
    "url": "https://en.wikipedia.org/wiki/Velcro"
   }
  },
  {
   "text": "The Frisbee is named after a pie company whose empty pie tins people loved to throw.",
   "more": "The Frisbie Pie Company, founded in Bridgeport, Connecticut, in 1871, sold pies in tins known as 'Frisbies'. Workers tossed the tins around on their breaks, and the game spread to nearby college campuses. When the Wham-O toy company brought out a plastic flying disc in 1957, it borrowed the name, changing the spelling to 'Frisbee' to avoid a trademark clash.",
   "why": "A whole sport and a billion backyard games began with people playing with the packaging. Fun often hides in what we throw away.",
   "source": {
    "name": "Wikipedia: Frisbie Pie Company",
    "url": "https://en.wikipedia.org/wiki/Frisbie_Pie_Company"
   }
  },
  {
   "text": "A coin-operated vending machine was described around 2,000 years ago, and it gave out water.",
   "more": "Hero of Alexandria, a Greek engineer who probably lived in the 1st or 2nd century AD, described a machine that released a set amount of water for ritual washing when a coin was dropped into a slot on top. The coin fell onto a small pan attached to a lever, which opened a valve; when the coin slid off, a counterweight closed it again. Hero also described the aeolipile, the first recorded steam engine.",
   "why": "Many 'modern' ideas are far older than we think: ancient inventors got there first with nothing but levers, weights and clever thinking.",
   "source": {
    "name": "Wikipedia: Hero of Alexandria",
    "url": "https://en.wikipedia.org/wiki/Hero_of_Alexandria"
   }
  },
  {
   "text": "Play-Doh started life as a putty for cleaning soot off wallpaper.",
   "more": "In the 1930s, Noah McVicker of Kutol Products in Cincinnati made the putty because a grocery chain wanted something to clean coal residue from wallpaper. Then a nursery-school teacher, Kay Zufall, read about children making art with it, tried it with her pupils and persuaded the McVickers to sell it as a toy. She and her husband came up with the name Play-Doh, and it launched as a toy in the mid-1950s.",
   "why": "When a product's first job disappears, a fresh pair of eyes can find it a better one. Sometimes the best ideas come from outside the company.",
   "source": {
    "name": "Wikipedia: Play-Doh",
    "url": "https://en.wikipedia.org/wiki/Play-Doh"
   }
  },
  {
   "text": "The ice lolly is said to have been invented by an 11-year-old who left his drink outside overnight.",
   "more": "The story goes that in 1905 Frank Epperson, a boy in the San Francisco Bay Area, left a sugary soda drink with a stirring stick in it outside overnight, and found it frozen solid the next morning. Years later he sold his 'Epsicle' at an amusement park and filed a patent in 1924. His children called it 'Pop's 'sicle', and the name Popsicle stuck. Sources differ on some details of the origin story.",
   "why": "Some inventions start not in labs but with a kid's forgotten mistake. Paying attention to happy accidents is a skill anyone can have.",
   "source": {
    "name": "NPR: How An 11-Year-Old Boy Invented The Popsicle",
    "url": "https://www.npr.org/sections/thesalt/2015/07/22/425294957/how-an-11-year-old-boy-invented-the-popsicle"
   }
  },
  {
   "text": "Silly Putty was a failed attempt to make fake rubber during World War II.",
   "more": "When Japan's invasion of Southeast Asia in 1942 cut the Allies off from natural rubber, scientists searched for a substitute. Earl Warrick at Dow Corning and James Wright at General Electric each mixed silicone oil with boric acid, but the stretchy, bouncy goo didn't behave like rubber, so it was set aside. An advertising consultant, Peter Hodgson, renamed it Silly Putty and sold it in plastic eggs for Easter 1950; Apollo 8 astronauts even took some to the Moon's orbit in 1968.",
   "why": "Something useless for one job can be perfect for another. A 'failure' may just be waiting for the right person to see it differently.",
   "source": {
    "name": "Science History Institute: A Successful Failure",
    "url": "https://www.sciencehistory.org/stories/magazine/a-successful-failure/"
   }
  },
  {
   "text": "Tea bags may have caught on by accident, when customers brewed tea samples still in their little silk bags.",
   "more": "The best-known story says that in 1908 a tea merchant, Thomas Sullivan, sent out samples in small silk bags. Customers who had used the bags to brew their tea complained, and Sullivan soon began selling his tea in bags. Historians say there's little documented proof of the details, and two women in Milwaukee had already applied for a patent for a mesh 'tea-leaf holder' in 1901.",
   "why": "Sometimes the customer invents the product, and the seller just has to notice. Many handy things began as someone using an item 'wrong'.",
   "source": {
    "name": "Smithsonian Magazine: Ever Wonder Who Invented the Tea Bag?",
    "url": "https://www.smithsonianmag.com/smart-news/ever-wonder-who-invented-tea-bag-180961469/"
   }
  },
  {
   "text": "The implantable pacemaker was born when an engineer fitted the wrong part into a circuit.",
   "more": "In 1956, Wilson Greatbatch was building a device to record the sounds of the heart when he put in a resistor with the wrong value. The circuit began giving off a steady electrical pulse, and he realised a pulse like that could help keep a human heart beating in rhythm. The first Greatbatch pacemaker was implanted in a patient in 1960.",
   "why": "A mistake is only a mistake until someone notices what it could be for. Some of the most useful things began with something going wrong on a workbench.",
   "source": {
    "name": "University at Buffalo: Internal Pacemaker",
    "url": "https://www.buffalo.edu/research/about-us/units.host.html/content/shared/smbs/research_highlights/pacemaker.detail.html"
   }
  },
  {
   "text": "A popular sweetener was discovered when a chemist spilled something on his hands, then found his dinner roll tasted sweet.",
   "more": "In 1878, Constantin Fahlberg was working in Ira Remsen's chemistry lab at Johns Hopkins University in the US. That evening at dinner he noticed his roll had a remarkably sweet crust, so he went back to the lab and tasted the things on his workbench until he found the source. The sweet substance became saccharin.",
   "why": "Some of the stuff in our kitchen cupboards exists only because someone was curious about a strange surprise instead of ignoring it.",
   "source": {
    "name": "Science History Institute (Distillations): The Pursuit of Sweet",
    "url": "https://sciencehistory.org/distillations/the-pursuit-of-sweet"
   }
  },
  {
   "text": "An early American alarm clock could ring at only one time: 4 a.m.",
   "more": "In 1787, Levi Hutchins of New Hampshire built himself an alarm that woke him at 4 a.m. every day, because he had a firm rule of getting up before sunrise, even though his work didn't require it. He never patented it, so it stayed a personal gadget. Long before, around the 4th century BCE, the Greek philosopher Plato is said to have used a water clock to wake himself for dawn lectures.",
   "why": "The alarm that wakes you was first built for one man's stubborn habit. Many everyday gadgets began as someone solving their own small problem.",
   "source": {
    "name": "Atlas Obscura: A 2,000-Year History of Alarm Clocks",
    "url": "https://www.atlasobscura.com/articles/a-2000year-history-of-alarm-clocks"
   }
  },
  {
   "text": "Safety glass was invented because a French chemist dropped a flask that broke but refused to shatter.",
   "more": "In 1903, Édouard Bénédictus dropped a glass flask that had held a plastic solution; a thin film had dried on the inside and held the broken pieces together. After reading about a girl cut by glass in one of the first car accidents, he developed layered 'safety glass' and applied for a patent in 1909. It was first used in gas-mask face shields in the First World War, and by the 1920s it was standard in American cars.",
   "why": "A clumsy moment only mattered because someone noticed it and connected it to a real problem. How many useful 'accidents' do we sweep up without a second look?",
   "source": {
    "name": "McGill University Office for Science and Society: The Right Chemistry, safety glass",
    "url": "https://www.mcgill.ca/oss/node/8774"
   }
  }
 ],
 "music": [
  {
   "text": "The oldest known musical instruments are bone flutes over 35,000 years old.",
   "more": "In the Hohle Fels cave in Germany, archaeologists found a flute carved from a bird's wing bone, made by some of the first modern humans in Europe. Music is far older than farming, writing or cities.",
   "why": "Making music may be one of the oldest things that makes us human. Humming a tune connects you to people from the Ice Age.",
   "source": {
    "name": "Wikipedia: Hohle Fels",
    "url": "https://en.wikipedia.org/wiki/Hohle_Fels"
   }
  },
  {
   "text": "The piano's full name, 'pianoforte', means 'soft-loud', and that was a revolution.",
   "more": "Before the piano, the harpsichord plucked its strings at the same volume however you pressed the keys. The piano's hammers let players play softly or loudly by touch alone, opening up a whole new range of expression.",
   "why": "Sometimes a single new possibility, like playing quietly, changes an entire art form.",
   "source": {
    "name": "Wikipedia: Piano",
    "url": "https://en.wikipedia.org/wiki/Piano"
   }
  },
  {
   "text": "There's an instrument you play without touching it.",
   "more": "The theremin, invented in the 1920s by Léon Theremin, has two antennas that sense where your hands are: one controls the pitch, the other the volume. Its eerie, wavering sound later became a favourite for old sci-fi films.",
   "why": "Music isn't limited to strings and keys; imagination and a bit of physics can turn thin air into an instrument.",
   "source": {
    "name": "Wikipedia: Theremin",
    "url": "https://en.wikipedia.org/wiki/Theremin"
   }
  },
  {
   "text": "Beethoven wrote his famous Ninth Symphony when he was almost completely deaf.",
   "more": "His hearing declined from his late twenties until he could barely hear at all. He kept composing by hearing the music in his head, and the Ninth Symphony, with its 'Ode to Joy', is now one of the most performed pieces in the world.",
   "why": "Music lives in the imagination first. Limits don't have to stop creation; sometimes they shape it.",
   "source": {
    "name": "Wikipedia: Ludwig van Beethoven",
    "url": "https://en.wikipedia.org/wiki/Ludwig_van_Beethoven"
   }
  },
  {
   "text": "Hip-hop was born at a party in the Bronx in 1973.",
   "more": "DJ Kool Herc noticed people danced hardest during the short instrumental 'break' in funk records. Using two copies of the same record on two turntables, he switched between them to stretch the break out. That looping trick became the foundation of hip-hop.",
   "why": "You don't need new instruments to invent a new genre: creativity can come from using what you already have in a new way.",
   "source": {
    "name": "Wikipedia: DJ Kool Herc",
    "url": "https://en.wikipedia.org/wiki/DJ_Kool_Herc"
   }
  },
  {
   "text": "Streaming now brings in about 70% of the recorded music industry's money.",
   "more": "In 2025 recorded music earned $31.7 billion worldwide, and 69.6% came from streaming, with 837 million paid subscription accounts. Because artists are paid per play, streaming rewards songs that grab listeners quickly and keep them from skipping.",
   "why": "Streaming saved the industry's income but changed the incentives, which is one reason many modern songs get to the hook so fast.",
   "source": {
    "name": "IFPI Global Music Report 2026",
    "url": "https://www.ifpi.org/global-music-report-2026-global-recorded-music-revenues-grow-6-4-as-record-companies-drive-innovation/"
   }
  },
  {
   "text": "Since the 1990s, much pop and rock has been made louder and flatter on purpose.",
   "more": "In the 'loudness war', recordings were processed so the quiet parts were pushed up close to the loud parts, making tracks sound louder on radio and in playlists. The cost is dynamic range: the contrast that makes a quiet verse feel intimate and a chorus explode.",
   "why": "If some modern music feels tiring, this is part of the reason. Try an older recording and listen for the difference.",
   "source": {
    "name": "Wikipedia: Loudness war",
    "url": "https://en.wikipedia.org/wiki/Loudness_war"
   }
  },
  {
   "text": "The first music ever played in space was 'Jingle Bells', on a tiny harmonica and sleigh bells.",
   "more": "In December 1965, Gemini 6 astronauts Tom Stafford and Wally Schirra jokingly radioed that they'd spotted an object going from north to south, hinting at Santa's sleigh. Then they played 'Jingle Bells' on a small harmonica and sleigh bells. In 1967 they gave the instruments to the Smithsonian's National Air and Space Museum.",
   "why": "Even in the most high-tech, high-stakes places, people bring along a little fun and a piece of home.",
   "source": {
    "name": "Smithsonian Magazine: Sixty Years Ago, When Instruments Were Played in Space for the First Time, It Was 'Jingle Bells' All the Way",
    "url": "https://www.smithsonianmag.com/smithsonian-institution/sixty-years-ago-when-instruments-were-played-in-space-for-the-first-time-it-was-jingle-bells-all-the-way-180987851/"
   }
  },
  {
   "text": "A music company once earned an estimated $2 million a year from 'Happy Birthday to You'.",
   "more": "The tune goes back to 'Good Morning to All', a children's song by Kentucky sisters Mildred and Patty Hill, published in 1893. Warner/Chappell collected royalties mainly for commercial uses such as films, until a US judge ruled in September 2015 that it didn't own a copyright to the lyrics. A settlement followed, which was expected to put the song in the public domain.",
   "why": "Even songs that feel as if they belong to everyone can be owned by someone; music is a business as well as an art.",
   "source": {
    "name": "Fortune (2015): 'Happy Birthday' Song Is About to Become Public Domain",
    "url": "https://fortune.com/2015/12/09/happy-birthday-song-public-domain/"
   }
  },
  {
   "text": "Auto-Tune was made to quietly fix singers' off-key notes, until Cher turned it into a sound of its own.",
   "more": "Auto-Tune, created by engineer Andy Hildebrand, was released in 1997 by Antares Audio Technologies to correct pitch. Cher's 1998 hit 'Believe' was the first commercial recording to use it as an obvious, robotic effect, and it went on to shape pop and hip-hop. It has also drawn protest: at the 2009 Grammys the band Death Cab for Cutie wore blue ribbons against it.",
   "why": "Critics like Brian Eno say it 'turns a voice into every other voice', while many artists treat it as just another creative tool. Next time a voice sounds perfect, you might wonder: the singer, or the software?",
   "source": {
    "name": "Wikipedia: Auto-Tune",
    "url": "https://en.wikipedia.org/wiki/Auto-Tune"
   }
  },
  {
   "text": "The oldest song we can still (roughly) play is about 3,400 years old, written on a clay tablet.",
   "more": "Around 1400 BCE, in the city of Ugarit in what is now northern Syria, someone pressed a hymn to the goddess Nikkal into clay, with instructions for a singer and a nine-stringed instrument, probably a lyre. It is the oldest surviving substantially complete piece of written-down music. Experts have proposed at least five different ways to read the notation, and each one sounds entirely different.",
   "why": "People wanted to save a tune for the future long before recordings existed. And every modern performance of it is part history, part imagination.",
   "source": {
    "name": "Wikipedia: Hurrian songs",
    "url": "https://en.wikipedia.org/wiki/Hurrian_songs"
   }
  },
  {
   "text": "The oldest recording of a human voice we can make out was never meant to be played back.",
   "more": "In 1857 Frenchman Édouard-Léon Scott de Martinville patented the phonautograph, which traced sound waves as wavy lines on smoke-blackened paper or glass so people could study them by eye. On 9 April 1860 he recorded someone singing the folk song 'Au Clair de la Lune'. In 2008 researchers turned the lines into sound for the first time: played too fast, it seemed to be a woman or child, but at the right speed it's a man, almost certainly Scott himself, singing very slowly.",
   "why": "Before anyone dreamed of listening to recordings, people wanted to capture sound just to see it. Every song you stream has a soot-smudged ancestor.",
   "source": {
    "name": "Wikipedia: Phonautogram",
    "url": "https://en.wikipedia.org/wiki/Phonautogram"
   }
  },
  {
   "text": "On Spotify, a song now earns nothing at all until it reaches 1,000 plays in a year.",
   "more": "Since April 2024, a track must reach at least 1,000 streams in the previous 12 months (and a minimum number of different listeners) before it earns royalties, the money paid to artists and rights holders. The money that tiny tracks would have earned isn't kept by Spotify: it's shared out among the eligible tracks instead. Spotify says the total royalty pool stays the same, about two-thirds of its music revenue.",
   "why": "Behind every play is a set of rules deciding who gets paid, and changing them quietly moves money between the smallest artists and everyone else.",
   "source": {
    "name": "Spotify for Artists: Track monetization eligibility",
    "url": "https://support.spotify.com/ie/artists/article/track-monetization-eligibility/"
   }
  },
  {
   "text": "At 14, Mozart is said to have heard a secret, guarded piece of music once and written it all down from memory.",
   "more": "Allegri's Miserere was sung in the Vatican's Sistine Chapel, and copying it or sharing it outside was forbidden, reportedly under threat of excommunication. In 1770, the story goes, young Mozart heard it in Rome and wrote out the whole thing that day. Some historians doubt parts of the tale: he may have known the music already, and he went back that week to check his copy.",
   "why": "Even legends about genius tend to grow in the telling. It's fun to ask how much is talent, how much is practice, and how much is storytelling.",
   "source": {
    "name": "Classic FM: Did a teenage Mozart really transcribe Allegri's Miserere?",
    "url": "https://www.classicfm.com/composers/mozart/guides/mozart-allegri-miserere"
   }
  },
  {
   "text": "Pop songs are often about three minutes long because of the size of old records.",
   "more": "From around the 1920s, music was sold on 10-inch shellac 'singles' that could hold just over three minutes of music; squeezing the grooves closer stored more, but made the sound worse. Decades later, a song still usually needed to be on a single to be played on radio or jukeboxes. So songwriters learned to say everything in about three minutes, and the habit stuck.",
   "why": "The length of the songs you hum today was shaped by a technical limit from a century ago. Even creative art is quietly moulded by the tools it's made with.",
   "source": {
    "name": "Classic FM: Why are pop songs 3 minutes long?",
    "url": "https://www.classicfm.com/discover-music/why-are-pop-songs-3-minutes/"
   }
  },
  {
   "text": "In blind tests, top violinists usually couldn't tell a priceless old Italian violin from a brand-new one.",
   "more": "Researcher Claudia Fritz ran tests where players couldn't see which violin they were holding. In 2012, 21 professional violinists tried new violins and old ones by Stradivari or Guarneri, and 62 percent chose a new one to take home. In a 2014 follow-up with 10 soloists in a home and a 300-seat concert hall, the new violins scored far better, and players guessed old versus new wrongly half the time.",
   "why": "Part of what we hear is what we know: a famous name can make something sound better. It's a useful reminder when people say old things are always more 'authentic'.",
   "source": {
    "name": "National Geographic: Stradivarius Violins Aren't Better Than New Ones: Round Two",
    "url": "https://www.nationalgeographic.com/science/article/stradivarius-violins-arent-better-than-new-ones-round-two"
   }
  },
  {
   "text": "The saxophone was invented by one man, Adolphe Sax, and his very first designs were made of wood.",
   "more": "Adolphe Sax was a Belgian-born instrument maker working in Paris. He wanted to combine the easy-to-play mouthpiece of a clarinet with the easy fingering of large woodwinds, and in 1846 he applied for patents on his new instruments. He soon switched to brass, and French army bands were among the first to take it up.",
   "why": "An instrument that now feels timeless was once one person's brand-new idea, and it still carries his name.",
   "source": {
    "name": "Smithsonian Magazine (Smart News, 2017)",
    "url": "https://www.smithsonianmag.com/smart-news/first-saxophone-made-of-wood-180962541/"
   }
  },
  {
   "text": "A six-second drum solo from a forgotten 1960s B-side is used in at least 2,000 songs, and the band never saw a cent.",
   "more": "The 'Amen break' comes from 'Amen, Brother', the flip side of a record by the Winstons, a soul and funk band from Washington, D.C. Its drummer, Gregory Coleman, played a short burst that producers in many genres later copied, or 'sampled', over and over, but the band never earned money from it.",
   "why": "Songs you love may be built on someone else's few seconds of brilliance, which makes 'who really made this?' a more complicated question than it looks.",
   "source": {
    "name": "NPR: Funk Band Behind 'Amen Break' Drum Riff Receives Long Overdue Notoriety",
    "url": "https://www.npr.org/transcripts/542087087"
   }
  },
  {
   "text": "The world's first keyboard instrument, built over 2,200 years ago, ran on water.",
   "more": "In the 3rd century BC, the engineer Ctesibius of Alexandria, in Egypt, invented the hydraulis, or water organ. Air was pumped into a chamber sitting in a tank of water, and the water pressing back kept a steady stream of air flowing to the pipes, so the notes didn't wobble. It spread across the Roman Empire to arenas, theatres and royal courts, and later versions swapped the water for bellows, becoming the ancestor of today's church pipe organs.",
   "why": "The huge organ in a cathedral began as a clever trick with water. Musicians have always borrowed from engineers to find new sounds.",
   "source": {
    "name": "Greek Reporter: The Ancient Greek Water-Organ: World's Oldest Keyboard Instrument",
    "url": "https://greekreporter.com/2026/11/01/ancient-greek-water-organ-sounds-again-at-acropolis-museum/"
   }
  },
  {
   "text": "In 2025, a rock band with over a million monthly Spotify listeners admitted it wasn't real: it was made with AI.",
   "more": "The Velvet Sundown released rock songs that quickly picked up more than a million monthly listeners on Spotify. After days of speculation about whether the group existed, it admitted in July 2025 that it was an AI-generated music project. The case sparked a debate over whether AI-made music should be clearly labelled for listeners.",
   "why": "Plenty of people enjoyed the songs before they knew. Does it matter to you whether a real person made the music you love, and should you have the right to know?",
   "source": {
    "name": "CTV News (AFP, 2025): 'We're AI,' popular indie rock band admits",
    "url": "https://www.ctvnews.ca/entertainment/article/were-ai-popular-indie-rock-band-admits/"
   }
  }
 ],
 "books": [
  {
   "text": "Seven generations, one magical village and a rain that lasts for years.",
   "more": "It follows the Buendía family in the fictional town of Macondo, where miracles and everyday life sit side by side, from the village's founding to its end.",
   "why": "One of the most celebrated novels of the 20th century, it made magical realism famous around the world. García Márquez won the Nobel Prize in Literature in 1982.",
   "source": {
    "name": "Wikipedia: One Hundred Years of Solitude",
    "url": "https://en.wikipedia.org/wiki/One_Hundred_Years_of_Solitude"
   },
   "book": {
    "title": "One Hundred Years of Solitude",
    "author": "Gabriel García Márquez",
    "year": 1967,
    "genre": "Magical realism · family saga",
    "forWho": "Readers who love big family stories and dreamlike worlds"
   }
  },
  {
   "text": "A desert planet, giant sandworms and the most valuable substance in the universe.",
   "more": "Young Paul Atreides and his family are sent to rule the desert planet Arrakis, the only source of a precious spice. Betrayal forces him into the desert, where he joins its people.",
   "why": "It won both the Hugo and the first Nebula Award for best novel and is often called one of the greatest science-fiction books ever written; it has inspired films, games and generations of writers.",
   "source": {
    "name": "Wikipedia: Dune (novel)",
    "url": "https://en.wikipedia.org/wiki/Dune_(novel)"
   },
   "book": {
    "title": "Dune",
    "author": "Frank Herbert",
    "year": 1965,
    "genre": "Science fiction",
    "forWho": "Anyone who loves epic worlds, power struggles and big ideas about nature"
   }
  },
  {
   "text": "A psychiatrist who survived the Nazi camps on what keeps people going.",
   "more": "Viktor Frankl describes his years in concentration camps and what he noticed about the prisoners who kept going. He then explains his idea that finding meaning, even in suffering, is our deepest drive.",
   "why": "Short and deeply human, it's regularly named among the most influential books ever written and has helped millions of readers through difficult times.",
   "source": {
    "name": "Wikipedia: Man's Search for Meaning",
    "url": "https://en.wikipedia.org/wiki/Man's_Search_for_Meaning"
   },
   "book": {
    "title": "Man's Search for Meaning",
    "author": "Viktor Frankl",
    "year": 1946,
    "genre": "Memoir · psychology",
    "forWho": "Anyone going through a hard time or wondering what gives life purpose"
   }
  },
  {
   "text": "A pilot stranded in the desert meets a little prince from a tiny planet.",
   "more": "The prince tells of his travels between small planets and the odd grown-ups he met there, and of the rose he loves. It's a children's story that speaks just as much to adults.",
   "why": "It's one of the most translated books in the world. Its line about seeing clearly only with the heart is quoted everywhere.",
   "source": {
    "name": "Wikipedia: The Little Prince",
    "url": "https://en.wikipedia.org/wiki/The_Little_Prince"
   },
   "book": {
    "title": "The Little Prince",
    "author": "Antoine de Saint-Exupéry",
    "year": 1943,
    "genre": "Fable · novella",
    "forWho": "All ages, especially if you want a short, tender read (an evening is enough)"
   }
  },
  {
   "text": "Ten strangers, one island, and no way to leave.",
   "more": "Ten people are invited to a mansion on an island off the English coast. One by one they start to die, and they realise the killer must be one of them.",
   "why": "It's the best-selling mystery novel of all time, with millions of copies sold, and its clever plot is still copied by writers and filmmakers today.",
   "source": {
    "name": "Wikipedia: And Then There Were None",
    "url": "https://en.wikipedia.org/wiki/And_Then_There_Were_None"
   },
   "book": {
    "title": "And Then There Were None",
    "author": "Agatha Christie",
    "year": 1939,
    "genre": "Mystery · thriller",
    "forWho": "Anyone who loves suspense and trying to guess 'who did it'"
   }
  },
  {
   "text": "A world where Big Brother is always watching.",
   "more": "Winston Smith works rewriting history for a government that watches everyone and controls what's true. He begins to doubt, and to hope, in secret.",
   "why": "Its ideas, from 'Big Brother' to 'thought police', entered everyday language, and it's still one of the most discussed novels about surveillance and propaganda.",
   "source": {
    "name": "Wikipedia: Nineteen Eighty-Four",
    "url": "https://en.wikipedia.org/wiki/Nineteen_Eighty-Four"
   },
   "book": {
    "title": "Nineteen Eighty-Four",
    "author": "George Orwell",
    "year": 1949,
    "genre": "Dystopian fiction",
    "forWho": "Readers who like stories that make them think about power, truth and freedom"
   }
  },
  {
   "text": "An English butler takes a road trip and slowly realises what his loyalty cost him.",
   "more": "Stevens, a devoted butler, drives across England to visit a former colleague and looks back on decades of service in a grand house, and on a love he never admitted.",
   "why": "It won the Booker Prize in 1989, and its author, Kazuo Ishiguro, later won the Nobel Prize in Literature. It was also made into an acclaimed film.",
   "source": {
    "name": "Wikipedia: The Remains of the Day",
    "url": "https://en.wikipedia.org/wiki/The_Remains_of_the_Day"
   },
   "book": {
    "title": "The Remains of the Day",
    "author": "Kazuo Ishiguro",
    "year": 1989,
    "genre": "Literary fiction",
    "forWho": "Readers who enjoy quiet, emotional stories about regret and what we leave unsaid"
   }
  },
  {
   "text": "A sharp-witted young woman and a proud rich man get each other completely wrong.",
   "more": "In early 19th-century England, Elizabeth Bennet, the second-eldest of the Bennet daughters, meets the wealthy and aloof Mr Darcy, and their first impressions of each other are poor. Jane Austen's original title for the novel was 'First Impressions'.",
   "why": "It has sold over 20 million copies and keeps appearing near the top of lists of most-loved books, and its opening line is one of the most famous in English. Readers love its wit, its sharp eye for social games and Elizabeth herself.",
   "source": {
    "name": "Wikipedia: Pride and Prejudice",
    "url": "https://en.wikipedia.org/wiki/Pride_and_Prejudice"
   },
   "book": {
    "title": "Pride and Prejudice",
    "author": "Jane Austen",
    "year": 1813,
    "genre": "Classic · romantic comedy of manners",
    "forWho": "Anyone who enjoys witty dialogue, slow-burn romance and people-watching"
   }
  },
  {
   "text": "Nine strangers, one thing in common: trees change their lives.",
   "more": "The novel weaves together nine Americans across several generations whose experiences with trees slowly draw them together, some of them into the fight against forest destruction. One character, botanist Patricia Westerford, is heavily inspired by the life and work of forest ecologist Suzanne Simard.",
   "why": "It won the 2019 Pulitzer Prize for Fiction and was shortlisted for the 2018 Man Booker Prize. The Pulitzer judges praised its 'ingeniously structured narrative that branches and canopies like the trees'.",
   "source": {
    "name": "Wikipedia: The Overstory",
    "url": "https://en.wikipedia.org/wiki/The_Overstory"
   },
   "book": {
    "title": "The Overstory",
    "author": "Richard Powers",
    "year": 2018,
    "genre": "Literary fiction · nature",
    "forWho": "Readers who love nature, big ideas and stories that weave many lives together"
   }
  },
  {
   "text": "A comfort-loving hobbit is dragged out of his cosy home on a quest to rob a dragon.",
   "more": "Bilbo Baggins likes his quiet life and his meals on time. Then the wizard Gandalf and thirteen dwarves turn up and sweep him off on a long journey to win back the dwarves' home and treasure from the dragon Smaug.",
   "why": "It won a New York Herald Tribune prize for the best children's fiction of 1938, was nominated for the Carnegie Medal, and has sold an estimated 35 to 100 million copies. W. H. Auden called it 'one of the best children's stories of this century'.",
   "source": {
    "name": "Wikipedia: The Hobbit",
    "url": "https://en.wikipedia.org/wiki/The_Hobbit"
   },
   "book": {
    "title": "The Hobbit",
    "author": "J. R. R. Tolkien",
    "year": 1937,
    "genre": "Fantasy · adventure",
    "forWho": "Anyone, of any age, who wants a warm, funny adventure to read alone or aloud"
   }
  },
  {
   "text": "A travel writer who knew almost nothing about science set out to learn it all, and wrote a prize-winning bestseller.",
   "more": "Bill Bryson was unhappy with how little science he knew, so he spent years asking experts the questions he'd never dared ask. The result is a friendly, funny tour from the Big Bang through atoms, the age of the Earth, dinosaurs and evolution to the arrival of humans. Each chapter is a story about the discoveries and the often eccentric people who made them.",
   "why": "It won the Aventis Prize for best general science book in 2004 and the EU's Descartes Prize for science communication in 2005, and it was one of the UK's bestselling popular science books of 2005. Readers love that it makes them feel curious rather than lost.",
   "source": {
    "name": "Wikipedia: A Short History of Nearly Everything",
    "url": "https://en.wikipedia.org/wiki/A_Short_History_of_Nearly_Everything"
   },
   "book": {
    "title": "A Short History of Nearly Everything",
    "author": "Bill Bryson",
    "year": 2003,
    "genre": "Popular science · non-fiction",
    "forWho": "Anyone who wishes they'd paid more attention in science class"
   }
  },
  {
   "text": "A man lives alone in an endless house of statues, where the tides of an ocean surge through the halls.",
   "more": "The narrator, Piranesi, lives in a vast building of halls and vestibules filled with statues, with clouds on its upper level and an ocean on its lower one. He keeps careful journals and meets the only other person he knows, a well-dressed man he calls the Other, who is searching the House for hidden knowledge. Little by little, his own journals suggest that his world is not quite what he believes.",
   "why": "It won the 2021 Women's Prize for Fiction and was a finalist for the Hugo Award for Best Novel. The Washington Post called it 'infinitely clever', and The Times said it was 'close to perfect'.",
   "source": {
    "name": "Wikipedia: Piranesi (novel)",
    "url": "https://en.wikipedia.org/wiki/Piranesi_(novel)"
   },
   "book": {
    "title": "Piranesi",
    "author": "Susanna Clarke",
    "year": 2020,
    "genre": "Fantasy · mystery",
    "forWho": "Readers who love puzzles, quiet wonder and strange, beautiful places"
   }
  },
  {
   "text": "A proud village wrestling champion watches his whole world change when strangers arrive.",
   "more": "Okonkwo is a feared warrior and respected leader in Umuofia, a fictional Igbo community in what is now southeastern Nigeria. The first part of the novel draws you into his family, his fears and the customs of village life. Then European missionaries and colonial rulers arrive in the late 1800s, and the community has to face what they bring.",
   "why": "Published in 1958, it is seen as the archetypal modern African novel in English and one of the first to win worldwide critical acclaim. It's a staple in schools across Africa and widely studied around the English-speaking world.",
   "source": {
    "name": "Wikipedia: Things Fall Apart",
    "url": "https://en.wikipedia.org/wiki/Things_Fall_Apart"
   },
   "book": {
    "title": "Things Fall Apart",
    "author": "Chinua Achebe",
    "year": 1958,
    "genre": "Classic · literary fiction",
    "forWho": "Readers who like short, powerful stories about people caught up in history"
   }
  },
  {
   "text": "A girl who never went to school until she was 17 ends up studying at Cambridge.",
   "more": "Educated is Tara Westover's memoir of growing up in the mountains of Idaho, in a family of survivalists; she first set foot in a classroom at 17. She went on to earn a PhD from Cambridge University. It's a story about how education can change not only what you know, but who you are.",
   "why": "It debuted at number one on the New York Times bestseller list and stayed on the list for more than two years. It was a finalist for the National Book Critics Circle Award and was one of Barack Obama's favourite books of the year.",
   "source": {
    "name": "Penguin Random House: Educated by Tara Westover",
    "url": "https://www.penguinrandomhouse.com/books/550168/educated-by-tara-westover/"
   },
   "book": {
    "title": "Educated",
    "author": "Tara Westover",
    "year": 2018,
    "genre": "Memoir",
    "forWho": "Anyone who loves true stories of grit and reinvention"
   }
  },
  {
   "text": "A boy in 1945 Barcelona finds a forgotten book, then discovers someone is burning every copy of it.",
   "more": "In Carlos Ruiz Zafón's novel, Daniel, the son of a bookseller still mourning his mother, discovers a mysterious novel called The Shadow of the Wind by Julián Carax, in a city slowly healing after the Spanish Civil War. When he looks for more of Carax's books, he learns that someone has been systematically destroying every copy. His search pulls him into the hidden side of Barcelona and a story of secrets and doomed love.",
   "why": "It became a New York Times bestseller, and The New York Times Book Review described it as 'Gabriel García Márquez meets Umberto Eco meets Jorge Luis Borges'. Readers love it as a love letter to books and to Barcelona itself.",
   "source": {
    "name": "Penguin Random House: The Shadow of the Wind by Carlos Ruiz Zafón",
    "url": "https://www.penguinrandomhouse.com/books/158823"
   },
   "book": {
    "title": "The Shadow of the Wind",
    "author": "Carlos Ruiz Zafón",
    "year": 2001,
    "genre": "Translated fiction · gothic mystery",
    "forWho": "Book lovers who enjoy a page-turning mystery with a strong sense of place"
   }
  },
  {
   "text": "A blacksmith's son becomes the most powerful man at Henry VIII's court.",
   "more": "Wolf Hall is set in 1520s England, when King Henry VIII wants to end his twenty-year marriage to marry Anne Boleyn, against the wishes of the Pope and most of Europe. It follows Thomas Cromwell, the son of a blacksmith, as he rises to power as a sharp political operator at the king's side. You see the famous Tudor story from inside his head, as it happens.",
   "why": "It won the Booker Prize in 2009, and its sequel Bring Up the Bodies won it too. The judges called it 'extraordinary in its technique, its confidence', and the BBC series made from it won BAFTA and Golden Globe awards.",
   "source": {
    "name": "The Booker Prizes: Wolf Hall",
    "url": "https://thebookerprizes.com/the-booker-library/books/wolf-hall"
   },
   "book": {
    "title": "Wolf Hall",
    "author": "Hilary Mantel",
    "year": 2009,
    "genre": "Historical fiction",
    "forWho": "Anyone who loves history, palace power games or a gripping, clever narrator"
   }
  },
  {
   "text": "An envoy from Earth lands on a frozen planet where people have no fixed gender.",
   "more": "A lone human envoy is sent to an icebound world called Winter to invite it to join a growing union of planets. Its people are neither always male nor always female, taking on a male or female identity only for a short time each month. To succeed, he has to bridge the gap between his own way of seeing the world and theirs.",
   "why": "It won both of science fiction's top prizes, the Hugo and the Nebula, and is still praised as startlingly ahead of its time. The Minneapolis Star-Tribune called it 'an instant classic'.",
   "source": {
    "name": "Penguin Random House: The Left Hand of Darkness by Ursula K. Le Guin",
    "url": "https://www.penguinrandomhouse.com/books/342990/"
   },
   "book": {
    "title": "The Left Hand of Darkness",
    "author": "Ursula K. Le Guin",
    "year": 1969,
    "genre": "Science fiction",
    "forWho": "Anyone who likes big ideas, icy landscapes and stories about understanding someone very different from you."
   }
  },
  {
   "text": "A medieval monastery, a hidden library and a friar who solves puzzles like Sherlock Holmes.",
   "more": "In 1327, the Franciscan friar William of Baskerville arrives at a wealthy abbey in northern Italy, where the monks are suspected of heresy. When a series of mysterious deaths strikes the abbey, he turns detective, and the clues lead to its great, forbidden library. Around the mystery swirl puzzles about books, faith and the power struggles of the time.",
   "why": "Written by the Italian philosopher Umberto Eco, it was a sensation when it came out in 1980 and has sold more than 50 million copies. TIME counts it among the 100 best mystery and thriller books of all time, and readers love that it works both as a gripping whodunit and a feast of ideas.",
   "source": {
    "name": "TIME: The 100 Best Mystery and Thriller Books of All Time, The Name of the Rose",
    "url": "https://time.com/collection/best-mystery-thriller-books/6309187/the-name-of-the-rose"
   },
   "book": {
    "title": "The Name of the Rose",
    "author": "Umberto Eco (translated by William Weaver)",
    "year": 1980,
    "genre": "Historical mystery (translated fiction)",
    "forWho": "Anyone who loves a clever whodunit, history and a big, rich book to sink into"
   }
  },
  {
   "text": "The Devil visits 1930s Moscow with a huge talking cat, and the city's stuffy writers get what's coming.",
   "more": "Satan turns up in Moscow disguised as a foreign professor called Woland, with a strange band of helpers including Behemoth, a giant black cat who walks on two legs and loves chess, vodka and sarcasm. They cause chaos among the city's officials and literary bigwigs. Woven through it is a second story, set in ancient Jerusalem, about Pontius Pilate, and a love story: when the Master, a writer, vanishes, Margarita strikes a bargain with the Devil to save him.",
   "why": "Mikhail Bulgakov worked on it from 1928 until his death in 1940, and it was only published, censored, in 1966 to 1967, more than 25 years later. Many critics rank it among the best novels of the 20th century, it made Le Monde's '100 Books of the Century', and it inspired Mick Jagger's 'Sympathy for the Devil'.",
   "source": {
    "name": "Wikipedia: The Master and Margarita",
    "url": "https://en.wikipedia.org/wiki/The_Master_and_Margarita"
   },
   "book": {
    "title": "The Master and Margarita",
    "author": "Mikhail Bulgakov",
    "year": 1967,
    "genre": "Fantasy satire (translated classic)",
    "forWho": "Anyone who enjoys wild, funny, magical stories with a serious heart"
   }
  },
  {
   "text": "After a pandemic ends the modern world, a troupe of actors travels the ruins performing Shakespeare.",
   "more": "Twenty years after a flu pandemic has killed most of the world's people, Kirsten travels with the Travelling Symphony, a small company of musicians and actors who perform for scattered settlements around the Great Lakes. The story moves back and forth in time, linking a famous actor's last night on stage before the collapse with the lives of those who survive it. Along the way the troupe runs into a dangerous self-styled prophet.",
   "why": "It won the Arthur C. Clarke Award and was a finalist for the National Book Award and the PEN/Faulkner Award, and it has been translated into 27 languages. Readers love that it's less about disaster than about what's worth keeping: art, memory and friendship.",
   "source": {
    "name": "National Endowment for the Arts (NEA Big Read): Station Eleven",
    "url": "https://arts.gov/initiatives/nea-big-read/station-eleven"
   },
   "book": {
    "title": "Station Eleven",
    "author": "Emily St. John Mandel",
    "year": 2014,
    "genre": "Literary fiction / post-apocalyptic",
    "forWho": "Readers who like hopeful, beautifully written stories about art and survival, even if they don't usually read science fiction"
   }
  }
 ],
 "games": [
  {
   "text": "GTA VI made an estimated $3.79 billion on its first day, a record for any entertainment launch.",
   "more": "Grand Theft Auto VI came out on 19 November 2026, the first new game in the series in 13 years. Rockstar says its day-one retail sales beat any film, album or game launch in history, and on 10 December it won Game of the Year at The Game Awards.",
   "why": "Video games are now one of the biggest forms of entertainment on the planet, with launches bigger than blockbuster films.",
   "source": {
    "name": "AP via The Boston Globe",
    "url": "https://www.bostonglobe.com/2026/11/20/business/grand-theft-auto-first-day-sales/"
   }
  },
  {
   "text": "Nintendo was founded in 1889, to make playing cards.",
   "more": "The company started in Kyoto making hanafuda, traditional Japanese flower cards. It took on many different businesses over the decades before toys and then video games turned it into a global name.",
   "why": "Companies, like people, can completely reinvent themselves, even after 70 years.",
   "source": {
    "name": "Wikipedia: Nintendo",
    "url": "https://en.wikipedia.org/wiki/Nintendo"
   }
  },
  {
   "text": "Tetris was invented in 1984 by a Soviet computer scientist, who earned nothing from it for years.",
   "more": "Alexey Pajitnov created it at a research centre in Moscow, inspired by a puzzle game with shapes. It spread across the world, but under Soviet rules the rights belonged to the state, so for years he got no royalties.",
   "why": "A simple idea, built in spare time, became one of the most played games ever. Big hits don't need big budgets.",
   "source": {
    "name": "Wikipedia: Tetris",
    "url": "https://en.wikipedia.org/wiki/Tetris"
   }
  },
  {
   "text": "Super Mario is named after the landlord of Nintendo's warehouse in America.",
   "more": "Mario first appeared in Donkey Kong (1981) as 'Jumpman'. Staff at Nintendo of America later named him after Mario Segale, who rented them their warehouse.",
   "why": "One of the world's most famous characters got his name from an everyday business relationship. Great things often have ordinary origins.",
   "source": {
    "name": "Wikipedia: Mario",
    "url": "https://en.wikipedia.org/wiki/Mario"
   }
  },
  {
   "text": "Minecraft is the best-selling video game of all time.",
   "more": "Swedish programmer Markus 'Notch' Persson started it as a small indie project in 2009. Players build anything they can imagine out of blocks, and it has sold hundreds of millions of copies and is even used in schools.",
   "why": "Games aren't only about winning: giving people tools to create can be the most powerful idea of all.",
   "source": {
    "name": "Wikipedia: Minecraft",
    "url": "https://en.wikipedia.org/wiki/Minecraft"
   }
  },
  {
   "text": "Pac-Man's shape came from a pizza with a slice missing.",
   "more": "Toru Iwatani designed Pac-Man in 1980 for Namco. He has said a pizza with one slice taken out gave him the idea for the hungry yellow hero, in a game built around eating rather than shooting.",
   "why": "Inspiration can come from your dinner plate; everyday life is full of design ideas.",
   "source": {
    "name": "Wikipedia: Pac-Man",
    "url": "https://en.wikipedia.org/wiki/Pac-Man"
   }
  },
  {
   "text": "The only award GTA VI lost at The Game Awards 2026 went to a remake of a 1998 classic.",
   "more": "GTA VI won eight of the nine awards it was nominated for, but Best Art Direction went to the new version of The Legend of Zelda: Ocarina of Time, first released in 1998.",
   "why": "Classic games are being rebuilt for new generations, proof that great design doesn't age.",
   "source": {
    "name": "NPR (via KUOW)",
    "url": "https://www.kuow.org/npr-news/2026-12-10/the-game-awards-all-2026-winners-and-nominees"
   }
  },
  {
   "text": "Hollow Knight: Silksong just got a whole new expansion for free, explored by sailing between areas.",
   "more": "Sea of Sorrow, the first free expansion for Team Cherry's Silksong, came out on 11 December 2026. Instead of one big new map, it adds several smaller ones that you reach by sailing. Nintendo Life gave it 9 out of 10, calling it 'excellent, and completely free'.",
   "why": "Not every big update costs money; some studios keep giving players more long after launch.",
   "source": {
    "name": "Nintendo Life: Hollow Knight: Silksong - Sea Of Sorrow review",
    "url": "https://www.nintendolife.com/reviews/nintendo-switch-2/hollow-knight-silksong-sea-of-sorrow"
   }
  },
  {
   "text": "The James Bond game 007 First Light has sold over 5 million copies, and a sequel is now official.",
   "more": "On 18 December 2026, developer IO Interactive and Amazon MGM Studios confirmed that a sequel is in development. First Light came out on 27 May for PlayStation 5, Xbox Series X|S and PC, and is IO Interactive's fastest-selling and highest-rated game. No release date for the sequel has been announced.",
   "why": "Film heroes increasingly live in games too; for many people, the next big Bond adventure may be one they play rather than watch.",
   "source": {
    "name": "VGC: 007 First Light is officially getting a sequel",
    "url": "https://www.videogameschronicle.com/news/007-first-light-is-officially-getting-a-sequel/"
   }
  },
  {
   "text": "Pokémon began with a boy in Tokyo who loved catching insects so much he was nicknamed 'Dr. Bug'.",
   "more": "Satoshi Tajiri grew up in Machida, Tokyo, collecting insects. As a game designer he wanted children to feel the joy of catching and collecting creatures, and seeing two Game Boys joined by a link cable gave him the idea for a game. The first Pokémon games took six years to make and came out in 1996.",
   "why": "A childhood hobby can grow into something the whole world shares. The things you loved as a kid may still hold your best ideas.",
   "source": {
    "name": "Wikipedia: Satoshi Tajiri",
    "url": "https://en.wikipedia.org/wiki/Satoshi_Tajiri"
   }
  },
  {
   "text": "One of the first video games was made in 1958 to stop visitors getting bored at a science lab's open day.",
   "more": "Physicist William Higinbotham built 'Tennis for Two' for the public exhibition at Brookhaven National Laboratory in New York. A ball bounced over a net on the small round screen of an oscilloscope, a lab instrument for showing signals, and players used two aluminium controllers. He designed it in a few hours and it was assembled in three weeks; he felt it wasn't worth patenting.",
   "why": "An industry now worth billions began as a friendly gesture to liven up a day out. Big things often start as small kindnesses to an audience.",
   "source": {
    "name": "Wikipedia: Tennis for Two",
    "url": "https://en.wikipedia.org/wiki/Tennis_for_Two"
   }
  },
  {
   "text": "Nintendo just showed the first trailer for a Legend of Zelda movie, coming to cinemas in April 2027.",
   "more": "On 22 December 2026, Nintendo revealed the trailer in a Nintendo Direct presentation devoted entirely to the Sony Pictures film. It's directed by Wes Ball, best known for The Maze Runner trilogy, and stars Benjamin Evan Ainsworth as Link and Bo Bragason as Zelda. It opens on 30 April 2027 in the US, UK and Canada, and a day earlier in Japan and most of Europe.",
   "why": "The worlds people grew up playing are becoming films, made for audiences who may never have held a controller.",
   "source": {
    "name": "VGC: Nintendo reveals the first trailer from The Legend of Zelda movie",
    "url": "https://www.videogameschronicle.com/news/nintendo-reveals-the-first-trailer-from-the-legend-of-zelda-movie/"
   }
  },
  {
   "text": "Before Angry Birds became a worldwide hit, its makers had already made 51 games for other companies.",
   "more": "The Finnish studio Rovio worked for hire for publishers such as Electronic Arts, and by 2009 it only had the money to make one more game of its own. Angry Birds came out on 11 December 2009; the pigs are believed to have been inspired by that year's swine flu pandemic. A year later it had been downloaded 50 million times, and the series passed five billion downloads by April 2022.",
   "why": "Overnight successes are often years of quiet practice in disguise. The 52nd try can be the one that works.",
   "source": {
    "name": "Wikipedia: Angry Birds (video game)",
    "url": "https://en.wikipedia.org/wiki/Angry_Birds_(video_game)"
   }
  },
  {
   "text": "One of the first video game Easter eggs was a designer secretly hiding his name, because Atari wouldn't credit him.",
   "more": "In Atari's 1980 game Adventure, Warren Robinett hid a secret room that displays 'Created by Warren Robinett' in colour-changing letters. To open it, players had to find a hidden one-pixel 'dot' and carry it to the right spot. Atari didn't name its developers at the time, and the room was only found after the game shipped.",
   "why": "Today's hidden secrets in games began as a small protest by someone who wanted his work noticed. Wanting credit for what you make is very human.",
   "source": {
    "name": "Wikipedia: Adventure (1980 video game)",
    "url": "https://en.wikipedia.org/wiki/Adventure_(1980_video_game)"
   }
  },
  {
   "text": "Memory chips have become so pricey that Sony's boss says there's no rush to bring out a PlayStation 6.",
   "more": "In an interview posted on Sony's website in December 2026, Sony's president Hiroki Totoki said the company doesn't need to push a move to a new console generation aggressively, and wants to hear players' feedback first. Prices of the memory chips used in consoles have been rising, and an analyst in the interview estimated they could rise 50% to 60% on average. Sony has sold 100 million PS5s, and a PS5 Pro now costs $900 in the US.",
   "why": "A new console isn't just about better graphics: the cost of tiny parts decides when we get it and what we pay. The gadgets we buy are tied to a worldwide chain of supply and demand.",
   "source": {
    "name": "VGC: Sony president and CEO says there's no need to aggressively push PS6 yet",
    "url": "https://www.videogameschronicle.com/news/sony-president-and-ceo-says-theres-no-need-to-aggressively-push-ps6-yet-as-memory-shortages-continue-to-raise-costs/"
   }
  },
  {
   "text": "The most famous cheat code in gaming exists because its creator found his own game too hard.",
   "more": "In 1986, Kazuhisa Hashimoto was bringing Konami's space shooter Gradius to the Nintendo NES and couldn't beat it while testing. So he added a secret button sequence, Up, Up, Down, Down, Left, Right, Left, Right, B, A, Start, that gave his ship all the power-ups. It stayed in the finished game, gave players 30 lives in Contra, and has since turned up in hundreds of games and even on websites.",
   "why": "Even the people who make something sometimes need a little help with it. A private shortcut can turn into something millions of people share.",
   "source": {
    "name": "Atlas Obscura: Cheating Wonders: A Brief History of the Konami Code",
    "url": "https://www.atlasobscura.com/articles/cheating-wonders-a-brief-history-of-the-konami-code"
   }
  },
  {
   "text": "Americans spent a record $7.14 billion on video games in November, beating a record set in the 2020 pandemic boom.",
   "more": "Figures from the research firm Circana show US spending on games in November 2026 rose 31% on a year earlier, passing the previous November record of $6.97 billion from 2020. Grand Theft Auto VI, launched on 19 November, drove much of it; a remake of the Zelda classic Ocarina of Time came second, and the Nintendo Switch 2 was the best-selling console.",
   "why": "Games are now one of the biggest ways people spend their free time and money. A single long-awaited release can lift a whole industry.",
   "source": {
    "name": "VGC: GTA 6 smashes US sales records, fuelling the games industry's biggest November on record",
    "url": "https://www.videogameschronicle.com/news/gta-6-smashes-us-sales-records-fuelling-the-games-industrys-biggest-november-on-record/"
   }
  },
  {
   "text": "Monopoly grew out of a game designed to show how unfair greedy landlords could be.",
   "more": "Lizzie Magie, an American woman who wanted to spread her ideas about land and wealth, patented 'The Landlord's Game' in January 1904. It had two sets of rules: one where players built monopolies and drove others out, and one where everyone was rewarded as wealth was created. Decades later a man called Charles Darrow claimed to have invented Monopoly, and Magie was paid $500 for her patent, with no royalties.",
   "why": "The game many families play every holiday was meant as a lesson about winners and losers, which may change how that final bankrupting roll feels.",
   "source": {
    "name": "British Library: Lizzie Magie and the history of Monopoly",
    "url": "https://www.bl.uk/stories/blogs/posts/lizzie-magie-and-the-history-of-monopoly"
   }
  },
  {
   "text": "In the year of GTA VI, PC Gamer's Game of the Year is a gentle co-op walk where talking is often the hard part.",
   "more": "PC Gamer named Big Walk, from the small studio House House, its Game of the Year 2026 in mid-December. Friends explore an island together solving puzzles, but you can only hear each other when close by, or through walkie-talkies, so groups invent their own gestures, shorthand and descriptions to get through. PC Gamer's review scored it 90 out of 100 and called it 'a joyous jaunt through a gentle world'.",
   "why": "Big budgets don't always win hearts: a game about walking and understanding each other stood out in a year of blockbusters. Its real puzzle is just talking to your friends.",
   "source": {
    "name": "PC Gamer: PC Gamer's Game of the Year Awards 2026",
    "url": "https://www.pcgamer.com/games/pc-gamers-game-of-the-year-awards-2026/"
   }
  },
  {
   "text": "The Oregon Trail began in 1971 as a student teacher's class project, played on a machine with no screen.",
   "more": "Three student teachers in Minneapolis, Don Rawitsch, Bill Heinemann and Paul Dillenberger, turned Rawitsch's history lesson on westward migration into a computer game. Schools then had only a teletype machine, a typewriter-like terminal that printed everything on paper, so students took turns in groups. The game was shut down after the term, revived in the mid-1970s, and by 2017 more than 65 million copies had been sold.",
   "why": "One of the best-known educational games came from teachers trying to make a lesson stick, not from a games company. What's the best thing you learned from a game rather than a book?",
   "source": {
    "name": "MNopedia (Minnesota Historical Society): Oregon Trail (computer game)",
    "url": "https://www.mnhs.org/mnopedia/search/index/thing/oregon-trail-computer-game"
   }
  }
 ]
};
