// PausKIT: what local animals and plants are doing through the year.
// Months are for the northern hemisphere (Spain / Europe); nearby.js shifts them by 6 months south of the equator.
// Every phase was checked against the sources listed for that species (wildlife trusts, mammal and bat
// societies, museums, universities, peer-reviewed studies, Wikipedia). Add species the same way:
//   "Scientific name": { phases: [{ m: [months], t: "what it's doing" }], year: "true all year (optional)", src: [[name, url], ...] }
const W = (t) => ["Wikipedia: " + t, "https://en.wikipedia.org/wiki/" + t.replace(/ /g, "_")];

export const SEASONS = {
  // ── Mammals ──────────────────────────────────────────────
  "Sus scrofa": {
    phases: [
      { m: [10, 11, 12, 1], t: "Mating season. In Catalonia most conceptions happen between October and January, peaking in November and December. Winter is also when boar root up the most soil, now that rain has softened it." },
      { m: [2, 3, 4, 5], t: "Piglet season: the young conceived in autumn and winter are born now, usually three to six per litter." },
      { m: [6, 7, 8, 9], t: "The hardest time of year: dry, rock-hard ground means little food, so boar from Collserola often wander into the edges of Barcelona looking for something to eat." },
    ],
    src: [["Barcelona Metropolitan", "https://www.barcelona-metropolitan.com/features/new-neighbours/"], ["Animal Biodiversity and Conservation (Catalan wild boar breeding study)", "https://raco.cat/index.php/ABC/article/download/259205/346468"], ["Wildlife Biology (Collserola study)", "https://bioone.org/journals/wildlife-biology/volume-9/issue-4/wlb.2003.058/Spacing-and-nocturnal-activity-of-wild-boar-Sus-scrofa-in/10.2981/wlb.2003.058.full"], ["Ara (Catalan wild boar numbers)", "https://en.ara.cat/society/snapshot-of-the-wild-boar-population-in-catalonia-twice-as-many-animals-km2-as-in-the-early-2000s_130_5585868.html"]],
  },
  "Oryctolagus cuniculus": {
    phases: [
      { m: [1, 2, 3, 4, 5, 6], t: "Rabbits are at their busiest: a Spanish study of wild rabbits in large enclosures found they moved about most from January to June. Their breeding season is switched on by rain, temperature and day length, so a wet winter means an early start." },
    ],
    year: "A keystone species of Spain's wild places: rabbits are the main food of the Iberian lynx and of eagles, so their numbers shape the whole ecosystem.",
    src: [["World Rabbit Science", "https://polipapers.upv.es/index.php/wrs/article/view/1332"], ["PLoS ONE (rabbit breeding and climate)", "https://pmc.ncbi.nlm.nih.gov/articles/PMC3496743"], ["Animals (review on Iberian wild rabbits)", "https://pmc.ncbi.nlm.nih.gov/articles/PMC8388719"], W("European rabbit")],
  },
  "Sciurus vulgaris": {
    phases: [
      { m: [12, 1], t: "No hibernation: it lives off the nuts and seeds it buried in autumn, and sleeps more in winter." },
      { m: [2, 3, 4], t: "Courtship chases through the treetops, and the first litters of two or three babies (called kittens) are born." },
      { m: [5, 6], t: "Many females have a second litter around now." },
      { m: [7, 8, 9, 10, 11], t: "Stockpiling season: it buries nuts and seeds to eat in winter." },
    ],
    src: [["Woodland Trust", "https://woodlandtrust.org.uk/blog/2026/04/red-squirrel-facts/"], ["Cairngorms National Park", "https://cairngorms.co.uk/wildlife/red-squirrel"]],
  },
  "Erinaceus europaeus": {
    phases: [
      { m: [11, 12, 1, 2, 3], t: "Hibernation season: most hedgehogs sleep from about November to March in nests of leaves, waking now and then. In mild weather some stay active into December." },
      { m: [4, 5], t: "Awake and courting: a male circles a female for hours, snorting and puffing, in what's called the 'hedgehog carousel'." },
      { m: [6, 7, 8], t: "Hoglet season: litters of four or five are born." },
      { m: [9, 10], t: "Fattening up: they eat all they can and build winter nests. Young born late may be too small to survive hibernation." },
    ],
    src: [["Hedgehog Street (PTES & BHPS)", "https://www.hedgehogstreet.org/hedgehog-lifecycle/"], ["RSPCA", "https://www.rspca.org.uk/adviceandwelfare/wildlife/animals/hedgehogs"], ["BTO", "https://bto.org/cy/node/62512"]],
  },
  "Vulpes vulpes": {
    phases: [
      { m: [12, 1, 2], t: "Mating season: vixens' screams and dog foxes' barks fill winter nights. Males roam far looking for partners, so many are hit by cars now." },
      { m: [3, 4], t: "Cub season: most cubs are born around mid-March, and by April they start coming out of the den." },
      { m: [5, 6, 7, 8], t: "Cubs play-fight outside the den and learn to hunt; by late summer they can forage for themselves." },
      { m: [9, 10, 11], t: "Families break up: young foxes leave home to find territories of their own." },
    ],
    src: [["The Mammal Society", "https://mammal.org.uk/british-mammals/red-fox"], ["Discover Wildlife (BBC Wildlife)", "https://www.discoverwildlife.com/mammals/a-year-in-the-life-of-an-urban-fox"], ["RSPCA", "https://www.rspca.org.uk/en/adviceandwelfare/wildlife/foxes/cubs"], ["Lancashire Wildlife Trust", "https://www.lancswt.org.uk/node/2225"]],
  },
  "Meles meles": {
    phases: [
      { m: [1, 2, 3], t: "Cubs are born underground, most of them in February. February is also the peak of the badgers' main mating season." },
      { m: [4, 5, 6], t: "Cubs come above ground for the first time (late April or May) and start following the adults on feeding trips." },
      { m: [8, 9, 10], t: "Feeding hard to build up fat for the winter." },
      { m: [11, 12], t: "Spending more time in the sett (badgers don't hibernate). The embryos from earlier matings, paused until now, finally start to grow." },
    ],
    year: "In southern Spain badgers stay fully active all winter, because rabbits, one of their main foods, are easy to find.",
    src: [["Discover Wildlife (BBC Wildlife)", "https://www.discoverwildlife.com/animal-facts/mammals/european-badger-guide-habitat-diet-and-where-to-see"], ["DAERA Northern Ireland", "https://daera-ni.gov.uk/node/1040"]],
  },
  "Capreolus capreolus": {
    phases: [
      { m: [11, 12], t: "Bucks are shedding their antlers and starting to grow new ones." },
      { m: [1, 2, 3, 4], t: "New antlers grow under furry 'velvet', and the does' pregnancies restart: the embryo, almost frozen in time since summer, finally implants." },
      { m: [5, 6], t: "Kids are born." },
      { m: [7, 8], t: "The rut: bucks fight over territories and chase does." },
      { m: [9, 10], t: "Quieter months; the does carry embryos that won't start developing until winter." },
    ],
    src: [["The Wildlife Trusts", "https://wildlifetrusts.org/node/30"], ["The Mammal Society", "https://mammal.org.uk/british-mammals/roe-deer"], ["Game & Wildlife Conservation Trust", "https://www.gwct.org.uk/wildlife/species-of-the-month/2011/august/"]],
  },
  "Genetta genetta": {
    phases: [{ m: [4, 5, 6, 7, 8, 9], t: "Breeding season: females give birth to two to four kits in a nest in a tree hollow or burrow." }],
    year: "Out at night, marking its territory with shared 'latrines' on rocks and branches. Genets aren't originally European: people brought them from North Africa long ago, though exactly when is still debated.",
    src: [["Discover Wildlife (BBC Wildlife)", "https://www.discoverwildlife.com/mammals/genet-mammal"], ["GBIF (Handbook of the Mammals of the World)", "https://gbif.org/species/190309748"], ["Animal Diversity Web (University of Michigan)", "https://animaldiversity.org/accounts/Genetta/"]],
  },
  "Martes foina": {
    phases: [
      { m: [6, 7, 8], t: "Mating season." },
      { m: [9, 10, 11, 12, 1, 2], t: "Pregnant, but on pause: after summer mating, the embryo waits until early spring to start growing (delayed implantation)." },
      { m: [3, 4, 5], t: "Kits are born. Spring is also when martens most often climb into car engines and chew cables, as they patrol and scent-mark parked cars." },
    ],
    src: [["Animal Diversity Web (University of Michigan)", "https://animaldiversity.org/accounts/Martes_foina"], ["European Journal of Wildlife Research (martens and cars)", "https://link.springer.com/doi/10.1007/s10344-009-0263-6"]],
  },
  "Suncus etruscus": {
    year: "The smallest mammal in the world by weight: about 1.8 g. Its heart can beat around 1,200 times a minute, and to save energy it often drops into torpor, letting its body cool down.",
    src: [W("Etruscan shrew"), ["Lab Animal (Nature)", "https://www.nature.com/articles/laban.981.pdf"], ["Journal of Experimental Biology", "https://cob.silverchair.com/jeb/article/200/10/1451/7178/Rates-of-rewarming-heart-and-respiratory-rates-and"]],
  },
  "Balaenoptera physalus": {
    phases: [
      { m: [2, 3, 4, 5, 6], t: "Whale season! From February to June, fin whales, the second-largest animals on Earth, feed on krill just off the Catalan coast, especially the Garraf coast south of Barcelona." },
      { m: [7, 8, 9, 10, 11, 12, 1], t: "Away from the Catalan coast; the next whale season here usually starts around February." },
    ],
    src: [["EDMAKTUB Fin Whale Project", "https://edmaktub.org/en/fin-whale-project/"], ["Frontiers in Marine Science (2022)", "https://www.frontiersin.org/articles/10.3389/fmars.2022.867287"], ["PMC: tracking fin whales", "https://pmc.ncbi.nlm.nih.gov/articles/PMC10915541/"]],
  },
  "Pipistrellus pipistrellus": {
    phases: [
      { m: [11, 12, 1, 2, 3], t: "Hibernating, though on mild nights (above about 7°C) they may wake up to hunt insects." },
      { m: [4, 5], t: "Awake and feeding; females gather in maternity colonies." },
      { m: [6, 7], t: "Each mother has a single pup." },
      { m: [8, 9, 10], t: "Mating season. Females store the sperm over winter and only become pregnant in spring." },
    ],
    src: [["Bat Conservation Trust", "https://www.bats.org.uk/about-bats/a-year-in-the-life-of-a-bat"], ["The Wildlife Trusts", "https://www.wildlifetrusts.org/sites/default/files/2022-03/WAG16%20Bats%20updated%202022%20WEB.pdf"], ["National Trust", "https://www.nationaltrust.org.uk/discover/nature/wildlife/our-guide-to-uk-bats"], ["University of Bristol", "https://www.bio.bris.ac.uk/research/bats/britishbats/batpages/commonpipi.htm"]],
  },
  "Cervus elaphus": {
    phases: [{ m: [9, 10], t: "The rut ('la berrea' in Spain): stags roar to warn off rivals and gather females." }],
    src: [W("Red deer")],
  },
  "Lepus granatensis": {
    year: "Native only to the Iberian Peninsula: the Iberian hare lives nowhere else on Earth.",
    src: [W("Granada hare")],
  },

  // ── Birds ────────────────────────────────────────────────
  "Myiopsitta monachus": {
    year: "Barcelona's parrots: monk parakeets from South America first nested here in the early 1970s, and by 2022 there were about 6,400. Many pairs build huge shared nests of sticks, often in palm trees.",
    src: [["Museu de Ciències Naturals de Barcelona (2024 study)", "https://diposit.ub.edu/dspace/handle/2445/218665"], ["Bird Study (University of Sheffield)", "https://eprints.whiterose.ac.uk/144341"], ["Animal Biodiversity and Conservation", "https://raco.cat/index.php/ABC/article/download/255566/342495"]],
  },
  "Erithacus rubecula": {
    phases: [
      { m: [9, 10, 11, 12, 1, 2], t: "Winter singer: both males and females hold their own winter territories and sing to defend them. Robins from further north also come to spend the winter in Spain." },
      { m: [3, 4, 5, 6, 7], t: "Breeding: pairs share a territory and raise at least two broods a year." },
    ],
    src: [["RSPB", "https://community.rspb.org.uk/wildlife/b/notesonnature/posts/robins-x"], ["Natural History Museum", "https://www.nhm.ac.uk/discover/robin-erithacus-rubecula.html"], ["The Wildlife Trusts", "https://www.wildlifetrusts.org/node/114"]],
  },
  "Anthus pratensis": {
    phases: [
      { m: [10, 11, 12, 1], t: "Winter visitor: meadow pipits come from northern Europe to spend the winter in Spain's fields." },
      { m: [2, 3], t: "Getting ready to leave: from late February, meadow pipits start heading back north to breed." },
    ],
    src: [["Bird Conservation International", "https://www.cambridge.org/core/services/aop-cambridge-core/content/view/6D3C9AD142AECB76B2C282AD22CCB528/S0959270913000191a.pdf/importance_of_northern_spanish_farmland_for_wintering_migratory_passerines_a_quantitative_assessment.pdf"], ["BTO", "https://www.bto.org/cy/node/83176"]],
  },
  "Phylloscopus collybita": {
    phases: [{ m: [10, 11, 12, 1, 2, 3], t: "Winter visitor from further north. On warm days in late winter you may already hear it sing its own name: 'chiff-chaff'." }],
    src: [["The Portugal News (birding column)", "https://www.theportugalnews.com/ro/stiri/2021-07-30/ai-vazut/61411"], ["BTO", "https://www.bto.org/cy/node/81006"]],
  },
  "Vanellus vanellus": {
    phases: [{ m: [10, 11, 12, 1, 2, 3], t: "Herald of winter: flocks of lapwings arrive in Spain's fields from about mid-October and usually stay until March." }],
    src: [["Familia Torres (nature blog)", "https://www.torres.es/en/blog/wine-planet/lapwings-heralds-winter"], W("Northern lapwing")],
  },
  "Fringilla coelebs": {
    phases: [{ m: [10, 11, 12, 1, 2], t: "Winter flocks are swollen by chaffinches from the north. Its Latin name, coelebs, means 'bachelor': Linnaeus noticed that in Swedish winters only the females flew south." }],
    src: [W("Eurasian chaffinch"), ["The Wildlife Trusts", "https://www.wildlifetrusts.org/node/154"]],
  },
  "Chroicocephalus ridibundus": {
    phases: [
      { m: [8, 9, 10, 11, 12, 1, 2], t: "Winter look: the 'black-headed' gull has lost its hood, leaving a white head with a dark spot behind the eye." },
      { m: [3, 4, 5, 6, 7], t: "Breeding look: its hood is back, and it's chocolate-brown, not black." },
    ],
    src: [["RSPB", "https://www.rspb.org.uk/birds-and-wildlife/black-headed-gull"], W("Black-headed gull")],
  },
  "Aegithalos caudatus": {
    phases: [
      { m: [11, 12, 1], t: "Winter survival trick: family flocks sleep huddled side by side along a branch to keep warm." },
      { m: [2, 3, 4], t: "Nest-building: a stretchy domed nest of moss woven with spider silk, camouflaged with lichen and lined with around 1,500 feathers." },
    ],
    src: [["BTO", "https://www.bto.org/volunteer-surveys/gbw/gardens-wildlife/garden-birds/a-z-garden-birds/long-tailed-tit"], ["Cornell Lab: All About Birds", "https://blog.allaboutbirds.org/guide/Long-tailed_Tit/lifehistory"]],
  },
  "Motacilla alba": {
    phases: [{ m: [10, 11, 12, 1, 2, 3], t: "Winter gathering: white wagtails sleep together in big communal roosts." }],
    src: [W("White wagtail")],
  },
  "Phoenicurus ochruros": {
    phases: [{ m: [10, 11, 12, 1, 2], t: "Winter brings extra black redstarts from further north. Look for a small dark bird with a rust-red tail." }],
    src: [W("Black redstart")],
  },
  "Anas crecca": {
    phases: [{ m: [10, 11, 12, 1, 2, 3], t: "Winter visitor: Europe's smallest dabbling duck spends the cold months on wetlands." }],
    src: [W("Eurasian teal")],
  },
  "Saxicola rubicola": {
    year: "Listen for its call: it sounds like two small stones being tapped together, which is how it got its name.",
    src: [W("European stonechat")],
  },

  "Turdus merula": {
    phases: [
      { m: [3, 4, 5, 6, 7, 8], t: "Nesting: blackbirds nest from March to August in bushes, hedges and climbing plants, and can raise several broods a year. The female builds a sturdy cup of twigs and mud and lays about three to four eggs." },
      { m: [3, 4, 5, 6], t: "Peak song: the male's rich song can be heard all year, but most often between March and June." },
      { m: [9, 10, 11], t: "Autumn: berries become a favourite food." },
      { m: [11, 12, 1, 2], t: "Winter: most blackbirds stay put all year, while some from the north move south for the winter." },
    ],
    year: "Almost always feeds on the ground, eating worms, insects, berries and fruit.",
    src: [["RSPB", "https://www.rspb.org.uk/birds-and-wildlife/blackbird"], ["Woodland Trust", "https://woodlandtrust.org.uk/trees-woods-and-wildlife/animals/birds/blackbird"], ["BTO", "https://bto.org/learn/about-birds/birdfacts/blackbird"]],
  },
  "Parus major": {
    phases: [
      { m: [4, 5], t: "Nesting: great tits nest in tree holes and readily use nest boxes, laying seven to nine eggs, usually in April or May. Chicks hatch after about two weeks and leave the nest up to three weeks later." },
      { m: [6, 7, 8], t: "Summer: insects and other small invertebrates make up much of its diet." },
      { m: [11, 12, 1, 2], t: "Winter: with insects hard to find, it turns to seeds and berries, and often visits bird feeders." },
    ],
    year: "Listen for its two-note 'teacher-teacher' call.",
    src: [["Woodland Trust", "https://www.woodlandtrust.org.uk/trees-woods-and-wildlife/animals/birds/great-tit/"], ["BTO", "https://bto.org/understanding-birds/birdfacts/great-tit"]],
  },
  // ── Plants ───────────────────────────────────────────────
  "Arbutus unedo": {
    phases: [
      { m: [10, 11, 12, 1], t: "Flowering and fruiting at the same time: it blooms now while last year's flowers ripen into red 'strawberries', which take about a year. Pliny supposedly said 'I eat only one', which is how it got the name unedo." },
      { m: [2, 3, 4, 5, 6, 7, 8, 9], t: "This year's fruits are slowly ripening, from green to yellow and orange, to turn red next autumn." },
    ],
    year: "The bear eating from a strawberry tree is the symbol of Madrid.",
    src: [["World Agroforestry", "https://apps.worldagroforestry.org/treedb2/AFTPDFS/Arbutus_unedo.PDF"], ["Metropolitan Museum of Art (Cloisters gardens)", "https://blog.metmuseum.org/cloistersgardens/2009/11/04/late-bloomer/"], ["University of Washington Botanic Gardens", "https://depts.washington.edu/hortlib/pal/flowers-and-fruit-on-arbutus-unedo/"], ["Trees and Shrubs Online", "https://treesandshrubsonline.org/articles/arbutus/arbutus-unedo/"]],
  },
  "Araujia sericifera": {
    phases: [
      { m: [5, 6, 7, 8], t: "In flower. Its flowers can trap the tongues of moths, bees and butterflies, which is why it's called the 'cruel plant'." },
    ],
    year: "An invasive vine from South America. Its big pear-shaped pods split to release black seeds on silky parachutes that blow away in the wind.",
    src: [["EPPO (European plant protection organisation)", "https://gd.eppo.int/reporting/article-627"], W("Araujia sericifera"), ["NSW WeedWise", "https://weeds.dpi.nsw.gov.au/Weed?id=92"]],
  },
  "Oxalis pes-caprae": {
    phases: [
      { m: [12, 1, 2, 3, 4, 5], t: "Yellow-carpet season: it flowers from about December to May, and the flowers close as soon as the sun goes in. In the Mediterranean it almost never sets seed: it spreads by tiny underground bulbs." },
      { m: [6, 7, 8, 9], t: "Asleep underground as tiny bulbs through the dry summer." },
      { m: [10, 11], t: "The first autumn rains wake it up: each little bulb sends up a shoot." },
    ],
    year: "Originally from South Africa, it's now one of the most widespread invasive weeds around the Mediterranean.",
    src: [["First Nature", "https://www.first-nature.com/flowers/oxalis-pes-caprae.php"], ["Annals of Botany (2006)", "https://pmc.ncbi.nlm.nih.gov/articles/PMC2803399"], ["Portugal Resident", "https://www.portugalresident.com/bermuda-buttercup-how-to-control-it/"]],
  },
  "Viburnum tinus": {
    phases: [{ m: [12, 1, 2, 3, 4], t: "Winter bloomer: pink buds open into clusters of white flowers. Its berries later turn a metallic blue made by tiny fat droplets, a rare case of 'structural colour' in plants." }],
    src: [W("Viburnum tinus"), ["RHS", "https://www.rhs.org.uk/plants/18950/viburnum-tinus/details"]],
  },
  "Arundo donax": {
    year: "The giant reed: its canes are still the main material for the reeds of clarinets, saxophones, oboes and bassoons. In the Mediterranean it hardly ever makes viable seed, spreading by its roots instead.",
    src: [W("Arundo donax"), ["University of Florida IFAS", "https://edis.ifas.ufl.edu/pdf/AG/AG30700.pdf"], ["Materials (MDPI) study on reed acoustics", "https://mdpi.com/1996-1944/18/12/2759"]],
  },
  "Ceratonia siliqua": {
    year: "The carob gave its name to the carat: its seeds were used as weights for gems. But a 2006 study found they vary in weight as much as other seeds, so the 'perfectly uniform seed' is a myth.",
    src: [["Proceedings of the Royal Society B (2006)", "https://pmc.ncbi.nlm.nih.gov/articles/PMC1686184"], W("Carob")],
  },
  "Olea europaea": {
    phases: [{ m: [10, 11, 12, 1], t: "Olive harvest season: the fruit is picked through late autumn and winter." }],
    year: "Olive trees can live for many centuries; some are thought to be thousands of years old.",
    src: [W("Olive")],
  },
  "Euphorbia peplus": {
    year: "This tiny weed has a surprising use: a medicine made from its sap (ingenol mebutate) was approved to treat sun-damaged skin.",
    src: [W("Euphorbia peplus")],
  },
  "Lobularia maritima": {
    year: "Sweet alyssum: get close and you'll notice its tiny white flowers smell of honey.",
    src: [W("Lobularia maritima")],
  },
  "Mercurialis annua": {
    year: "Male and female flowers grow on separate plants, something most plants don't do.",
    src: [W("Mercurialis annua")],
  },
  "Diplotaxis erucoides": {
    year: "White wall rocket: a wild relative of the rocket in your salad.",
    src: [W("Diplotaxis erucoides")],
  },
  "Borago officinalis": {
    year: "Borage: its star-shaped blue flowers are edible.",
    src: [W("Borage")],
  },
  "Asparagus acutifolius": {
    phases: [{ m: [3, 4], t: "Wild asparagus season: people forage its thin young shoots in spring." }],
    src: [W("Asparagus acutifolius")],
  },
  "Spartium junceum": {
    year: "Spanish broom: famous for its fragrant yellow flowers, its tough stems were once used to make fibre.",
    src: [W("Spartium")],
  },
  "Solanum nigrum": {
    year: "Black nightshade: a wild relative of tomatoes and potatoes.",
    src: [W("Solanum nigrum")],
  },
};
