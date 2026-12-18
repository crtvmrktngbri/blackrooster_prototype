/* GAMEFOWL ZOOTECHNICS ACADEMY
   SUBSCRIBE_URL: ang Web app URL mula sa Google Apps Script (tingnan ang backend/SETUP.md).
   Habang walang laman, Facebook button muna ang lalabas sa halip na form.

   Huwag maglagay dito ng link o file ng naka-lock na module. Nababasa ng kahit sino ang file na ito.
   May "file" = libre. Walang "file" = para sa subscriber. */
const SUBSCRIBE_URL = "";

const MODULES = [
  { id: "module-intro", no: "Intro", title: "Introduction to BRI Gamefowl Zootechnics", pages: 18, mb: 1.8, file: "assets/modules/intro.pdf",
    intro: "Ang mga prinsipyo at pamantayan ng tamang pag-aalaga, at ang usapin sa antibiotics.",
    topics: ["Principles, parameters at standards ng gamefowl zootechnics", "Bacteria at antibiotics, at ang epekto sa gamefowl", "Gut health at performance", "Antibacterial resistance sa gamefowl sector", "Bakit nag-aalaga ng gamefowl"] },
  { id: "module-1", no: "1", title: "History of the Chicken", pages: 20, mb: 1.6,
    intro: "Pinagmulan ng manok, likas na kilos, at pag-iwas sa stress.",
    topics: ["Mula jungle fowl hanggang domesticated na manok", "Apat na yugto ng domestication", "Chicken ethology: kilos ng sisiw at ng mature na manok", "Stress sa gamefowl: senyales, uri at sanhi", "Nutritional program para makaiwas sa stress"] },
  { id: "module-1-2", no: "1.2", title: "Farm Management Practices", pages: 23, mb: 1.5,
    intro: "Pagpili ng farm, pagbiyahe ng manok, at kumpletong biosecurity.",
    topics: ["Farm selection", "Paglipat at pagbiyahe ng manok", "Farm standards para sa biosecurity", "Mga daanan ng pagkalat ng sakit", "Sampung mahalagang bahagi ng biosecurity", "Sanitation, disinfection at uri ng disinfectant"] },
  { id: "module-2", no: "2", title: "Walkthrough and Overview of Gamefowl Husbandry", pages: 18, mb: 1.4,
    intro: "Mga yugto ng paglaki, at paghahanda sa pagdating ng sisiw.",
    topics: ["Growth stage milestones", "Nutrisyon ng sisiw, breeder at laying hen", "Pagtukoy kung lalaki o babae ang sisiw", "Mga gagawin bago kumuha ng sisiw", "Baby chick care at unang araw sa farm"] },
  { id: "module-3", no: "3", title: "Common Gamefowl Diseases", pages: 65, mb: 24.5,
    intro: "Maagang pagkilala sa sakit, bakuna, at pagpupurga.",
    topics: ["Paggamit ng pandama sa maagang pagtukoy ng sakit", "Sanhi at pagkalat ng sakit", "Bacterial, viral, fungal at protozoan na sakit", "Newcastle, Coryza, Marek’s, Fowl Pox, Coccidiosis at iba pa", "Supportive care sa may sakit", "Pagbabakuna: paraan at mga karaniwang tanong", "Worming at worming rotation"] },
  { id: "module-4", no: "4", title: "Nutrition, Digestion and Feeding Strategies", pages: 48, mb: 1.8,
    intro: "Uri ng pakain, gana sa pagkain, sustansiya, tubig at gut health.",
    topics: ["Mga uri ng gamefowl feed", "Dry feeding, pellets at concentrates", "Appetite at palatability", "Macro-nutrients, micro-nutrients at vitamins", "Water quality at management", "Digestive system ng manok", "Gut health at antibiotic-free na pag-aalaga"] },
  { id: "module-5", no: "5", title: "Laying, Hatching and Brooding", pages: 89, mb: 2.5,
    intro: "Pangingitlog, incubation, brooding, at molting.",
    topics: ["Mga hamon sa laying hens", "Breeding at production calendar", "Troubleshooting ng hindi napipisang itlog", "Pitong batayan ng brooding", "Pangangalaga, pag-iimbak at incubation ng itlog", "Mga sanhi ng paghina ng pangingitlog", "Rotational grazing at molting"] }
];
