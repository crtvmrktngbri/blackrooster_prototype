/* LIFE STAGES
   Isang item bawat stage ng manok. Sariling sulat ito ng Black Rooster Learning Center.
   photo  : id ng litrato sa photos.js
   blocks : [pamagat, id ng litrato, "maikling paliwanag", ["listahan", ...]]
   module : id ng kaugnay na NGZSA module sa academy.js
   stage  : dapat tugma sa STAGES sa data.js para lumabas ang related resources */
const LIFE = [
  { id: "stage-itlog", stage: "itlog", title: "Itlog", age: "Day 0 hanggang 21", photo: "hatch-rate", module: "module-5",
    intro: "Dito nagsisimula ang lahat. Malinis na itlog, stable na init at tamang humidity ang kailangan hanggang mapisa.",
    goal: "Mataas na hatch rate at malalakas na sisiw.",
    blocks: [
      ["Egg selection at storage", "hatchery-guide", "Hindi lahat ng itlog ay dapat isalang. Piliin ang may pinakamagandang chance na mapisa.", ["Malinis, buo ang shell at normal ang shape.", "I-store sa mga 13 hanggang 18°C, nakaturo pababa ang pointed end.", "Isalang within seven days kung kaya."]],
      ["Incubation", "pagpili-ng-itlog", "Consistent na init ang pinakaimportante. Maliit na pagbabago sa temperature, malaki ang effect sa hatch.", ["Mga 37.5 hanggang 37.8°C para sa incubator na may fan. Sundin pa rin ang manual ng machine mo.", "Iikot at least three times a day hanggang day 18.", "I-candle sa day 7 at day 14 para makita kung nagde-develop."]],
      ["Hatch days", "hatch-date", "Sa last three days, hayaan ang sisiw na magtrabaho.", ["Itigil ang pag-ikot sa day 18 at taasan ang humidity.", "Iwasang buksan ang incubator.", "Hintaying matuyo ang sisiw bago ilipat sa brooder."]]
    ],
    watch: ["Clear na itlog sa candling: posibleng hindi fertile.", "May amoy o tumatagas: alisin agad bago pumutok.", "Maraming buo pero hindi napisa: i-check ang init, humidity at pag-ikot."],
    daily: ["I-check ang temperature at humidity.", "I-check kung gumagana ang turner.", "Isulat ang readings."] },

  { id: "stage-sisiw", stage: "sisiw", title: "Sisiw", age: "0 hanggang 8 weeks", photo: "brooding-guide", module: "module-5",
    intro: "Pinakamabilis lumaki at pinakamadaling magkasakit sa stage na ito. Init, tubig at starter feeds ang unahin.",
    goal: "Busog, mainit at active na sisiw na pantay-pantay ang laki.",
    blocks: [
      ["Brooder setup", "v-sapin", "I-ready ang brooder bago dumating ang sisiw, hindi pagkatapos.", ["Mga 32 hanggang 35°C sa first week, then ibaba nang mga 3°C every week.", "Dry at absorbent na litter.", "Enough space para makalapit o makalayo sa init."]],
      ["Feeding", "v-unang-araw", "Maliit ang tuka at mabilis ang paglaki, kaya kailangan ng maliliit na crumble na mataas sa protein.", ["Chick starter feeds na pang-sisiw ang label.", "Laging may available na feeds at clean water.", "I-check ang butse ilang oras after ilagay sa brooder: dapat malambot at may laman."]],
      ["Health at protection", "init-ng-sisiw", "Mahina pa ang immune system nila, kaya prevention ang pinakamagandang gamot.", ["Magtanong sa vet tungkol sa vaccination schedule sa area ninyo.", "Unahin silang asikasuhin bago ang mas matatandang manok.", "Panatilihing dry ang litter para makaiwas sa coccidiosis."]]
    ],
    watch: ["Nagkukumpulan sa ilaw: nilalamig.", "Humihingal at malayo sa ilaw: naiinitan.", "May dugo sa ipot, nanghihina o ayaw kumain: tumawag agad sa vet."],
    daily: ["Palitan ang tubig at linisin ang drinker.", "I-check ang init ayon sa kilos ng sisiw.", "Alisin ang basang litter."] },

  { id: "stage-bata", stage: "bata", title: "Stag at Pullet", age: "2 hanggang 12 months", photo: "tamang-pagtimbang", module: "module-2",
    intro: "Growing stage. Dito nabubuo ang buto, muscles, balahibo at ugali ng manok.",
    goal: "Steady na paglaki, matibay na katawan at calm na ugali.",
    blocks: [
      ["Feeding", "feed-cost", "Dahan-dahang mag-shift mula starter papuntang grower feeds.", ["Haluin ang luma at bagong feeds sa loob ng mga isang linggo.", "Same feeding time araw-araw.", "Huwag munang bigyan ng layer feeds ang pullet na hindi pa malapit mangitlog, dahil sobra ang calcium nito para sa kanila."]],
      ["Space at separation", "asal-at-pag-aalaga-ng-stag", "Kailangan ng galaw para sa malakas na paa at katawan.", ["Enough space para makalakad, makakahig at makapagaspas.", "I-separate ang mga stag kapag nagsisimula nang magpangabot.", "Maglagay ng shelter sa init at ulan."]],
      ["Handling at timbang", "v-pagtimbang", "Mas madaling alagaan ang manok na sanay sa tao.", ["Hawakan nang calm at sa same way araw-araw.", "Timbangin every week, same day at same time.", "I-record ang band number, date at timbang."]]
    ],
    watch: ["Naiiwan ang timbang kumpara sa iba: i-check ang kain at parasites.", "Pilay o hindi tuwid ang paa.", "Biglang tumahimik o lumalayo sa grupo."],
    daily: ["Magpakain sa same time.", "I-check kung may sugat o nag-aaway.", "Clean water, lalo na kapag mainit."] },

  { id: "stage-tandang", stage: "tandang", title: "Tandang", age: "1 year pataas", photo: "hero", module: "module-4",
    intro: "Mature na ang katawan. Maintenance, consistent na routine at sapat na rest ang susi.",
    goal: "Stable na timbang, makintab na balahibo at mataas na energy.",
    blocks: [
      ["Feeding at body condition", "pahinga-at-kondisyon", "Hindi na lumalaki, kaya ang goal ay ma-maintain ang tamang katawan.", ["Maintenance feeds ayon sa label.", "Kapain ang dibdib: hindi dapat payat, hindi rin mataba.", "Dahan-dahan ang anumang pagbabago sa feeds."]],
      ["Molting season", "balahibo-at-kalusugan", "Tuwing nagpapalit ng balahibo, mas mataas ang need sa protein.", ["Bawasan ang handling dahil masakit ang tumutubong balahibo.", "Quality protein at consistent na schedule.", "Shade, clean water at tahimik na pahingahan."]],
      ["Housing at comfort", "alaga-sa-tag-init", "Mas madaling ma-stress ang tandang sa matinding init.", ["May shade at airflow buong araw.", "May sariling space bawat tandang.", "Dry na tulugan na ligtas sa hayop na umaatake."]]
    ],
    watch: ["Maputla o nangingitim ang palong.", "Bumababa ang timbang o walang gana.", "Humihingal kahit hindi mainit: i-separate at tumawag sa vet."],
    daily: ["Tingnan ang mata, palong at ipot.", "I-check ang paa at balahibo.", "Palitan ang tubig."] },

  { id: "stage-breeder", stage: "breeder", title: "Breeder", age: "Mature na broodcock at hen", photo: "breeder-guide", module: "module-5",
    intro: "Sila ang pinanggagalingan ng susunod na generation. Health at records muna bago pairing.",
    goal: "Fertile na itlog at malulusog na sisiw bawat season.",
    blocks: [
      ["Selection at pairing", "gamefowl-management-guide", "Magsimula sa healthy na magulang na may malinaw na record.", ["Maliwanag ang mata, active at balanced ang tindig.", "Walang history ng madalas na pagkakasakit.", "Iwasan ang sobrang lapit na magkakamag-anak."]],
      ["Feeding ng breeder", "paano-basahin-ang-label", "Napupunta sa itlog ang kinakain ng hen.", ["Breeder o layer feeds kapag malapit na at habang nangingitlog.", "May sapat na calcium para sa matibay na shell.", "Iwasan ang overweight dahil humihina ang pangingitlog."]],
      ["Nest at egg production", "liwanag-at-pangingitlog", "Malinis na nest, malinis na itlog.", ["Dry at medyo madilim na nest.", "Mag-collect ng itlog nang ilang beses a day.", "I-maintain ang light hours habang nangingitlog."]]
    ],
    watch: ["Manipis o malambot ang eggshell: i-check ang calcium at feeds.", "Bumababa ang fertility: i-check ang broodcock at edad ng itlog.", "Hen na nahihirapang mangitlog: tumawag sa vet."],
    daily: ["Mag-collect at i-label ang itlog.", "I-check ang nest at litter.", "Isulat ang bilang ng itlog bawat pair."] }
];
