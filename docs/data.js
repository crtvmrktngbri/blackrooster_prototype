/* LAHAT NG LAMAN NG LIBRARY AY NANDITO.
   Para magdagdag ng resource, kopyahin ang isang item at palitan ang laman.
   type : guide | supplement | article | video | poster | paper | tool
   stage: lahat | itlog | sisiw | bata | tandang | breeder
   Litrato: idagdag sa photos.js gamit ang parehong id (walang litrato = logo ang lalabas).
   body : [pamagat ng bahagi, "talata" o ["listahan", ...]]
   video: ilagay dito ang link ng video kapag meron na
   file : ilagay dito ang path ng sariling PDF kung meron (hal. "assets/guide.pdf") */

const TYPES = {
  supplement: "Product Supplements",
  guide: "Management Guides",
  article: "Articles",
  video: "Videos",
  poster: "Posters",
  paper: "White Papers",
  tool: "Tools"
};

const STAGES = {
  itlog: "Eggs at Hatchery",
  sisiw: "Chicks (sisiw)",
  bata: "Stag at Pullet",
  tandang: "Tandang",
  breeder: "Breeder"
};

const RESOURCES = [
  /* ---------- MANAGEMENT GUIDES ---------- */
  {
    id: "gamefowl-management-guide", type: "guide", stage: "lahat", featured: true,
    title: "Gamefowl Management Guide",
    intro: "Buong taon sa farm, from itlog hanggang tandang: ano ang priority sa bawat stage at ano ang iche-check mo araw-araw.",
    body: [
      ["Ang apat na basics", ["Clean water, buong araw.", "Tamang feeds ayon sa edad, same time araw-araw.", "Housing na dry, well-ventilated at safe.", "Daily check sa bawat manok, at isulat ang napansin mo."]],
      ["Egg hanggang hatch", "Nagsisimula ang magandang manok sa malinis at buong itlog galing sa healthy na breeder. Mga 21 days bago mapisa ang itlog ng manok. I-maintain na pantay ang init, at iwasang buksan nang madalas ang incubator."],
      ["Sisiw", "Init, tubig at feeds ang kailangan sa unang oras. I-ready at painitin ang brooder bago dumating ang sisiw, hindi pagkatapos."],
      ["Stag at pullet", "Dito nabubuo ang buto, muscles at balahibo. Bigyan ng enough space at timbangin nang regular para makita agad kung sino ang naiiwan."],
      ["Tandang", "Consistent na routine ang sikreto: same feeding time, sapat na galaw at sapat na rest. Biglaang pagbabago ang madalas na cause ng stress."],
      ["Breeder", "Piliin ang healthy, active at maganda ang tindig. I-record ang parents ng bawat batch para alam mo kung alin ang uulitin."],
      ["Kailan tatawag ng vet", "Kapag may biglaang pagkamatay, sabay-sabay na panghihina, hirap huminga, o dugo sa ipot, i-separate ang may sakit at tumawag agad sa veterinarian."]
    ]
  },
  {
    id: "brooding-guide", type: "guide", stage: "sisiw",
    title: "Brooding Management Guide",
    intro: "Guide sa init, space, tubig at feeds sa first few weeks ng sisiw.",
    body: [
      ["Bago dumating ang sisiw", ["Linisin, i-disinfect at patuyuin ang brooder.", "Maglagay ng dry litter na absorbent.", "I-preheat nang maaga ang brooder hanggang mainit na pati ang litter.", "I-ready ang clean water at feeds."]],
      ["Temperature guide", ["First week: mga 32 hanggang 35°C sa level ng sisiw.", "Every week after: ibaba nang mga 3°C.", "Ituloy hanggang kumpleto na ang balahibo at kaya na ang init ng paligid."]],
      ["Ang sisiw ang totoong thermometer", ["Nagkukumpulan sa ilalim ng ilaw: nilalamig.", "Lumalayo sa ilaw at humihingal: naiinitan.", "Nasa isang side lang: may draft o pumapasok na hangin.", "Spread out, kumakain at tahimik: tama ang init."]],
      ["I-check ang crop (butse)", "Ilang oras after ilagay sa brooder, dahan-dahang kapain ang butse ng ilang sisiw. Dapat malambot ito at may laman. Kung marami ang empty, i-check agad ang init, ilaw, tubig at feeds."]
    ]
  },
  {
    id: "breeder-guide", type: "guide", stage: "breeder",
    title: "Breeder Management Guide",
    intro: "Selection, pairing at pag-aalaga ng breeding materials bago at habang nangingitlog.",
    body: [
      ["Selection", ["Maliwanag ang mata, malinis ang ilong, active.", "Straight ang paa at daliri, balanced ang tindig.", "Walang history ng madalas na pagkakasakit.", "May malinaw na record ng pinanggalingan."]],
      ["Body condition", "Hindi dapat payat, hindi rin dapat mataba. Kapain ang dibdib at timbangin sa same time ng araw. Madalas humina ang pangingitlog ng overweight na hen."],
      ["Nest at itlog", ["Isang malinis at medyo madilim na nest sa bawat ilang hen.", "Palitan agad ang basa o maduming litter.", "Mag-collect ng itlog nang ilang beses a day."]],
      ["Records", "Isulat ang date, pair, bilang ng itlog, ilan ang fertile at ilan ang napisa. Sa record mo makikita kung nasa breeder, storage o incubator ang problema."]
    ]
  },
  {
    id: "hatchery-guide", type: "guide", stage: "itlog",
    title: "Hatchery Management Guide",
    intro: "From egg collection hanggang paglabas ng sisiw sa incubator.",
    body: [
      ["Egg storage", ["I-store sa cool na lugar, mga 13 hanggang 18°C.", "Nakaturo pababa ang pointed end.", "Mas okay kung maisasalang within seven days."]],
      ["Setting", ["Paandarin muna ang incubator hanggang stable at pantay ang init.", "Para sa incubator na may fan, mga 37.5 hanggang 37.8°C ang usual na guide.", "Sundin ang manual ng sarili mong machine."]],
      ["Turning", "Iikot ang itlog at least three times a day hanggang day 18, then stop."],
      ["Last three days", "Taasan ang humidity at iwasang buksan ang incubator. Hintaying matuyo ang sisiw bago ilipat sa brooder."]
    ]
  },

  /* ---------- PRODUCT SUPPLEMENTS ---------- */
  {
    id: "paano-basahin-ang-label", type: "supplement", stage: "lahat",
    title: "Paano Basahin ang Label ng Feeds at Supplements",
    intro: "Alamin ang meaning ng bawat part ng label bago mo ibigay sa manok.",
    body: [
      ["Hanapin muna ito", ["Para saan at para sa anong age ang product.", "Guaranteed analysis: protein, fat, fiber at moisture.", "List ng ingredients.", "Directions at tamang dosage.", "Expiration date at batch number."]],
      ["Huwag hulaan ang dosage", "Sundin ang nasa label. Hindi ibig sabihin na more is better, dahil may vitamins at minerals na nakakasama kapag sumobra."],
      ["Iwasan ang double dosing", "Kung may multivitamins na sa feeds, i-check muna kung may kapareho sa supplement bago pagsabayin. Kapag hindi sure, magtanong sa vet."]
    ]
  },
  {
    id: "pag-iimbak-ng-supplement", type: "supplement", stage: "lahat",
    title: "Tamang Storage ng Feeds at Supplements",
    intro: "Nasisira ng init, moisture at sikat ng araw ang nutrients na binayaran mo.",
    body: [
      ["Saan ilalagay", ["Dry, cool at walang direct sunlight.", "Nakapatong sa pallet, hindi direkta sa semento.", "May takip at hindi naaabot ng daga at insekto."]],
      ["First in, first out", "Isulat sa sako o bote kung kailan dumating at kailan binuksan. Gamitin muna ang mas luma."],
      ["Itapon kapag", ["May amag o kakaibang amoy.", "Basa o buo-buo na.", "Expired na."]]
    ]
  },

  /* ---------- WHITE PAPERS ---------- */
  {
    id: "balahibo-at-kalusugan", type: "paper", stage: "tandang", featured: true, isNew: true,
    title: "Balahibo at Health ng Gamefowl",
    intro: "Bakit sa balahibo unang nakikita ang problema sa nutrition, stress at environment.",
    body: [
      ["Gawa sa protein ang balahibo", "Halos puro protein, ang keratin, ang balahibo. Kaya kapag molting season, tumataas ang need ng manok sa quality protein at amino acids."],
      ["Ano ang sinasabi ng balahibo", ["Marupok o may guhit: posibleng na-stress o kulang sa nutrients habang tumutubo.", "Nalalagas sa isang part lang: i-check kung may kuto, mites o nagtutukaan.", "Magulo at hindi inaayos: madalas na early sign na may nararamdaman ang manok."]],
      ["Kapag molting season", ["Bawasan ang handling, kasi masakit ang tumutubong balahibo.", "I-maintain ang same feeds at same schedule.", "Bigyan ng shade, clean water at rest."]],
      ["Weekly habit", "Pumili ng isang araw every week para i-check ang pakpak, leeg at ilalim ng buntot. Isulat ang nakita mo. Mas madaling ayusin ang problemang maagang nahuli."]
    ]
  },
  {
    id: "asal-at-pag-aalaga-ng-stag", type: "paper", stage: "bata", featured: true, isNew: true,
    title: "Stag Behavior at Management",
    intro: "Paano basahin ang kilos ng growing stag, at kailan dapat i-adjust ang alaga.",
    body: [
      ["Bakit important ang behavior", "Mas maagang nagbabago ang kilos kaysa sa timbang. Kapag biglang tumahimik ang stag o ayaw lumapit sa feeds, sinasabi na niyang may problema."],
      ["Separation", "Kapag nagsisimula nang magpangabot ang mga stag, i-separate na bago pa magkasugatan. I-ready ang housing nang mas maaga sa expected date."],
      ["Space at galaw", ["Enough space para makalakad, makakahig at makapagaspas.", "May shelter sa init at ulan.", "Hindi direct na nakaharap sa katabing tandang kung laging restless."]],
      ["Handling", "Dahan-dahan, mula sa side, at same way araw-araw. Kapag sanay sa tao ang manok, mas madali itong i-check, timbangin at gamutin kung kailangan."]
    ]
  },
  {
    id: "moisture-loss", type: "paper", stage: "itlog",
    title: "Egg Weight Loss sa Incubator",
    intro: "Sa nawawalang moisture ng itlog mo malalaman kung tama ang humidity.",
    body: [
      ["Ano ang nangyayari", "Habang nasa incubator, unti-unting nababawasan ng moisture ang itlog at lumalaki ang air cell. Kailangan ito ng sisiw para makahinga bago mapisa."],
      ["Paano i-measure", ["Timbangin ang isang tray bago isalang.", "Timbangin ulit sa day 18.", "Nabawas ÷ unang timbang × 100 = percent ng nawala."]],
      ["Paano basahin ang result", "Usual na guide sa itlog ng manok ang mga 11 hanggang 13% hanggang day 18. Kung mas mababa, masyadong humid. Kung mas mataas, masyadong dry."]
    ]
  },
  {
    id: "liwanag-at-pangingitlog", type: "paper", stage: "breeder",
    title: "Lighting at Egg Production ng Breeder",
    intro: "Paano naaapektuhan ng haba ng liwanag ang pangingitlog ng hen.",
    body: [
      ["Day length", "Sumusunod sa liwanag ang katawan ng hen. Nakakatulong sa egg production ang humahabang liwanag, at nakakapagpabagal naman ang umiikling liwanag."],
      ["Basic rules", ["Huwag bawasan ang light hours habang nangingitlog.", "Gumamit ng timer para consistent ang oras.", "Gradual ang pagdagdag, hindi biglaan.", "Huwag gamitan ng extra lighting ang mga batang pullet na hindi pa ready."]]
    ]
  },

  /* ---------- ARTICLES ---------- */
  {
    id: "tubig-nakakaligtaang-sustansiya", type: "article", stage: "lahat",
    title: "Tubig: Ang Nakakalimutang Nutrient",
    intro: "Mas marami ang iniinom kaysa kinakain ng manok, pero ito ang madalas na huling nililinis.",
    body: [
      ["Gaano karami", "Usually mga doble ng timbang ng kinain ang iniinom ng manok, at mas marami pa kapag mainit. Kapag humina sa inom, hihina rin sa kain."],
      ["Daily routine", ["Palitan ang tubig, huwag lang dagdagan.", "I-scrub ang drinker para matanggal ang madulas na buildup.", "Ilagay sa shade.", "I-level sa likod ng manok para hindi madumihan."]],
      ["Simple test", "Iinumin mo ba ang tubig na nasa drinker? Kung hindi, palitan mo na."]
    ]
  },
  {
    id: "alaga-sa-tag-init", type: "article", stage: "lahat",
    title: "Alaga Tips sa Matinding Init",
    intro: "Hindi pinagpapawisan ang manok. Hingal at pagbuka ng pakpak ang paraan niya para mag-cool down.",
    body: [
      ["Signs ng heat stress", ["Nakabuka ang tuka at humihingal.", "Nakalayo ang pakpak sa katawan.", "Mahina kumain, malakas uminom.", "Nanghihina o hindi makatayo: emergency na ito."]],
      ["Ano ang gagawin", ["Dagdagan ang shade at airflow.", "Magdagdag ng drinkers at palitan ng cool water.", "Magpakain sa early morning at sa hapon, hindi sa tanghali.", "Iwasan ang handling at biyahe sa pinakamainit na oras."]],
      ["Kapag nanghihina na", "Ilipat agad sa cool at well-ventilated na lugar, at tumawag sa vet."]
    ]
  },
  {
    id: "alaga-sa-tag-ulan", type: "article", stage: "lahat",
    title: "Rainy Season Prep para sa Kulungan",
    intro: "Basa at malamig na hangin ang kalaban. Ayusin na ang bubong bago ang unang bagyo.",
    body: [
      ["Bago mag-rainy season", ["Tapalan ang butas ng bubong.", "Linisin ang drainage para hindi bumaha.", "Itaas ang feed storage.", "Putulin ang mga sangang puwedeng bumagsak."]],
      ["Habang tag-ulan", ["Palitan agad ang basang litter.", "Harangan ang anggi pero huwag isara ang ventilation.", "I-check kung may sipon, hingal o pamamaga ng mukha."]]
    ]
  },
  {
    id: "tamang-pagtimbang", type: "article", stage: "bata",
    title: "Tamang Pag-weigh ng Manok",
    intro: "Useless ang timbang kung iba-iba ang paraan. Ganito ito gawing reliable.",
    body: [
      ["Same method palagi", ["Same day ng week at same time.", "Bago magpakain sa umaga.", "Same weighing scale, naka-zero bago gamitin."]],
      ["Isulat, huwag i-memorize", "I-record ang band number, date at timbang. Mas important ang biglang pagbaba ng isang manok kaysa sa average ng lahat."]
    ]
  },
  {
    id: "daga-kalaban-ng-farm", type: "article", stage: "lahat",
    title: "May Daga Ba sa Farm Mo?",
    intro: "Kumakain ng feeds, nagdadala ng sakit, at umaatake sa itlog at sisiw.",
    body: [
      ["Mga sign", ["Maliliit na droppings malapit sa feeds.", "May ngatngat ang sako, kahoy o wires.", "May lungga sa gilid ng kulungan.", "Nababawasan ang itlog."]],
      ["Alisin ang cause", ["I-store ang feeds sa container na may takip.", "Walisin ang natapong feeds bago gumabi.", "I-trim ang damo sa paligid.", "Takpan ang mga butas."]],
      ["Ingat sa lason", "Huwag ilagay ang lason kung saan maaabot ng manok, bata o pets."]
    ]
  },
  {
    id: "pahinga-at-kondisyon", type: "article", stage: "tandang",
    title: "Rest: Part ng Conditioning",
    intro: "Hindi lang sa exercise nabubuo ang lakas. Sa rest nagre-recover ang katawan.",
    body: [
      ["Bakit kailangan", "After ng galaw, kailangan ng muscles ng oras, tubig at nutrients para maka-recover. Kapag walang pahinga, humihina ang manok, hindi lumalakas."],
      ["Signs ng overfatigue", ["Walang ganang kumain.", "Bumababa ang timbang.", "Mabagal kumilos at laging nakaupo.", "Maputla ang mukha at palong."]],
      ["Ano ang gagawin", "Bawasan ang activity, bigyan ng tahimik at medyo madilim na resting area, at i-monitor ang kain. Kung hindi bumalik ang energy, magpa-check sa vet."]
    ]
  },
  {
    id: "itlog-na-marumi", type: "article", stage: "itlog",
    title: "Huwag I-incubate ang Maduming Itlog",
    intro: "Isang maduming itlog lang ang puwedeng maka-contaminate sa buong tray.",
    body: [
      ["Bakit", "May maliliit na pores ang eggshell. Kapag madumi o basa, puwedeng pumasok ang bacteria, at puwedeng pumutok sa incubator ang itlog na nabulok."],
      ["Prevention is better", ["I-maintain na malinis at dry ang nest.", "Mag-collect nang madalas.", "I-separate ang may crack, sobrang laki, sobrang liit o kakaiba ang shape."]]
    ]
  },

  /* ---------- VIDEOS ---------- */
  { id: "v-unang-araw", type: "video", stage: "sisiw", title: "First Day ng Sisiw", intro: "Step-by-step na paglalagay ng sisiw sa brooder.", video: "", body: [["Mapapanood mo", ["Pag-prepare ng init at litter.", "Pagtuturo sa sisiw na uminom.", "Pag-check ng butse."]]] },
  { id: "v-biosecurity", type: "video", stage: "lahat", title: "Biosecurity Basics", intro: "Mga simpleng habit na humaharang sa sakit.", video: "", body: [["Mapapanood mo", ["Tamang footbath.", "Sapatos na pang-farm lang.", "Pag-separate ng bagong dating."]]] },
  { id: "v-butse", type: "video", stage: "sisiw", title: "Crop Check: Busog Ba ang Sisiw?", intro: "Paano malalaman kung nakakain at nakainom ang sisiw.", video: "", body: [["Mapapanood mo", ["Kailan magche-check.", "Tamang pagkapa.", "Ano ang gagawin kapag empty ang butse."]]] },
  { id: "v-candling", type: "video", stage: "itlog", title: "Candling: Fertile o Hindi?", intro: "Paano i-check ang itlog gamit ang ilaw.", video: "", body: [["Mapapanood mo", ["Tamang hawak at ilaw.", "Itsura ng may ugat at ng clear na itlog.", "Kailan aalisin."]]] },
  { id: "v-sapin", type: "video", stage: "lahat", title: "Litter Management", intro: "Dry litter, healthy na paa.", video: "", body: [["Mapapanood mo", ["Moisture test gamit ang kamay.", "Pagbaliktad at pagpapalit ng litter.", "Pag-ayos ng tumutulong drinker."]]] },
  { id: "v-pagtimbang", type: "video", stage: "bata", title: "Handling at Pagtimbang", intro: "Calm na handling para accurate ang timbang.", video: "", body: [["Mapapanood mo", ["Safe na pagbuhat.", "Paggamit ng weighing scale.", "Pagsulat ng record."]]] },

  /* ---------- POSTERS ---------- */
  {
    id: "10-hakbang-biosecurity", type: "poster", stage: "lahat",
    title: "10 Steps sa Biosecurity",
    intro: "I-print at idikit sa gate ng farm.",
    body: [["Everyday, para sa lahat", ["Isang entrance lang, laging nakasara.", "I-log ang name ng bawat visitor.", "Magpalit ng sapatos bago pumasok.", "Gumamit ng footbath at palitan ito kapag madumi.", "Maghugas ng kamay before at after humawak.", "I-quarantine ang bagong dating nang 30 days.", "Unahin ang bata, ihuli ang may sakit.", "Huwag manghiram ng gamit nang hindi nililinis.", "Ilayo ang wild birds at daga.", "I-separate ang may sakit at tumawag sa vet."]]]
  },
  {
    id: "8-hakbang-paglilinis", type: "poster", stage: "lahat",
    title: "8 Steps sa Paglilinis ng Kulungan",
    intro: "Para sa pagitan ng bawat batch.",
    body: [["Sundin ang order", ["Ilabas ang lahat ng manok.", "Tanggalin ang feeders, drinkers at gamit.", "Alisin ang lumang litter at dumi.", "Walisin ang alikabok from top to bottom.", "I-scrub gamit ang tubig at sabon.", "Banlawan at patuyuing mabuti.", "Mag-disinfect ayon sa label.", "I-rest ang kulungan bago maglagay ng bagong batch."]]]
  },
  {
    id: "pagpili-ng-itlog", type: "poster", stage: "itlog",
    title: "Egg Selection Guide Bago Magsalang",
    intro: "Isalang o i-reject? I-check dito.",
    body: [
      ["Isalang", ["Malinis at dry.", "Buo ang shell.", "Medium ang size.", "Normal ang shape."]],
      ["I-reject", ["May crack o butas.", "Madumi o may dugo.", "Sobrang laki o sobrang liit.", "Magaspang, manipis o deformed."]]
    ]
  },
  {
    id: "init-ng-sisiw", type: "poster", stage: "sisiw",
    title: "Basahin ang Kilos ng Sisiw",
    intro: "Idikit sa tabi ng brooder.",
    body: [["Ano ang sinasabi nila", ["Kumpol sa ilalim ng ilaw: nilalamig, dagdagan ang init.", "Malayo sa ilaw at humihingal: naiinitan, bawasan ang init.", "Nasa isang side: may draft, harangan ang hangin.", "Spread out at calm: tama na, huwag nang galawin."]]]
  },

  /* ---------- TOOLS ---------- */
  { id: "hatch-date", type: "tool", stage: "itlog", tool: "hatch", title: "Hatch Date Calculator", intro: "I-enter ang date ng pagsalang para makuha ang schedule hanggang hatch day." },
  { id: "hatch-rate", type: "tool", stage: "itlog", tool: "rate", title: "Hatch Rate Calculator", intro: "Alamin kung nasa breeder o nasa incubator ang problema." },
  { id: "feed-cost", type: "tool", stage: "lahat", tool: "feed", title: "Feed Cost Calculator", intro: "Ilang days tatagal ang isang sako, at magkano ang feeds every month." }
];
