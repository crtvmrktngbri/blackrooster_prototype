/* GAMEFOWL ZOOTECHNICS ACADEMY
   SUBSCRIBE_URL: ang Web app URL mula sa Google Apps Script (tingnan ang backend/SETUP.md).
   Habang walang laman, Facebook button muna ang lalabas sa halip na form.

   Huwag maglagay dito ng link o file ng naka-lock na module. Nababasa ng kahit sino ang file na ito.
   May "file" = libre. Walang "file" = para sa subscriber. */
const SUBSCRIBE_URL = "";

const MODULES = [
  { id: "module-intro", no: "Intro", title: "Introduction to BRI Gamefowl Zootechnics", pages: 18, mb: 1.8, cover: "assets/modules/cover-intro.jpg", file: "assets/modules/intro.pdf",
    intro: "Principles at standards ng tamang gamefowl care, at ang issue ng antibiotics.",
    topics: ["Principles, parameters at standards ng gamefowl zootechnics", "Bacteria at antibiotics, at ang effect nila sa gamefowl", "Gut health at performance", "Antibacterial resistance sa gamefowl sector", "Bakit nag-aalaga ng gamefowl"] },
  { id: "module-1", no: "1", title: "History of the Chicken", pages: 20, mb: 1.6, cover: "assets/modules/cover-1.jpg",
    intro: "Origin ng manok, natural behavior, at pag-iwas sa stress.",
    topics: ["From jungle fowl hanggang domesticated na manok", "Apat na stage ng domestication", "Chicken ethology: behavior ng sisiw at ng mature na manok", "Stress sa gamefowl: signs, types at causes", "Nutritional program para makaiwas sa stress"] },
  { id: "module-1-2", no: "1.2", title: "Farm Management Practices", pages: 23, mb: 1.5, cover: "assets/modules/cover-1-2.jpg",
    intro: "Farm selection, transport ng manok, at complete na biosecurity.",
    topics: ["Farm selection", "Paglipat at pag-transport ng manok", "Farm standards para sa biosecurity", "Paano kumakalat ang sakit", "Sampung key points ng biosecurity", "Sanitation, disinfection at types ng disinfectant"] },
  { id: "module-2", no: "2", title: "Walkthrough and Overview of Gamefowl Husbandry", pages: 18, mb: 1.4, cover: "assets/modules/cover-2.jpg",
    intro: "Growth stages, at preparation bago dumating ang sisiw.",
    topics: ["Growth stage milestones", "Nutrition ng sisiw, breeder at laying hen", "Paano malalaman kung male o female ang sisiw", "Mga gagawin bago kumuha ng sisiw", "Baby chick care at first day sa farm"] },
  { id: "module-3", no: "3", title: "Common Gamefowl Diseases", pages: 65, mb: 24.5, cover: "assets/modules/cover-3.jpg",
    intro: "Early detection ng sakit, vaccination, at deworming.",
    topics: ["Paggamit ng senses para sa early detection", "Causes at pagkalat ng sakit", "Bacterial, viral, fungal at protozoan diseases", "Newcastle, Coryza, Marek’s, Fowl Pox, Coccidiosis at iba pa", "Supportive care sa may sakit", "Vaccination: methods at mga common na tanong", "Worming at worming rotation"] },
  { id: "module-4", no: "4", title: "Nutrition, Digestion and Feeding Strategies", pages: 48, mb: 1.8, cover: "assets/modules/cover-4.jpg",
    intro: "Types ng feeds, appetite, nutrients, tubig at gut health.",
    topics: ["Mga type ng gamefowl feed", "Dry feeding, pellets at concentrates", "Appetite at palatability", "Macro-nutrients, micro-nutrients at vitamins", "Water quality at management", "Digestive system ng manok", "Gut health at antibiotic-free na pag-aalaga"] },
  { id: "module-5", no: "5", title: "Challenges: Laying, Hatching and Brooding", pages: 89, mb: 2.5, cover: "assets/modules/cover-5.jpg",
    intro: "Egg laying, incubation, brooding, at molting.",
    topics: ["Challenges sa laying hens", "Breeding at production calendar", "Troubleshooting ng hindi napipisang itlog", "Pitong basics ng brooding", "Egg care, storage at incubation", "Mga cause ng paghina ng egg production", "Rotational grazing at molting"] }
];
