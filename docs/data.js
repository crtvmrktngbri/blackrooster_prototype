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
  itlog: "Itlog at Hatchery",
  sisiw: "Sisiw",
  bata: "Stag at Pullet",
  tandang: "Tandang",
  breeder: "Breeder"
};

const RESOURCES = [
  /* ---------- MANAGEMENT GUIDES ---------- */
  {
    id: "gamefowl-management-guide", type: "guide", stage: "lahat", featured: true,
    title: "Gamefowl Management Guide",
    intro: "Ang buong taon sa farm, mula itlog hanggang tandang: ano ang uunahin sa bawat yugto at ano ang babantayan araw-araw.",
    body: [
      ["Ang apat na haligi", ["Malinis na tubig, buong araw.", "Tamang pakain ayon sa edad, sa parehong oras araw-araw.", "Tuyo, maaliwalas at ligtas na tirahan.", "Araw-araw na pagtingin sa bawat manok at pagsusulat ng nakita."]],
      ["Itlog hanggang pisa", "Nagsisimula ang magandang manok sa malinis at buong itlog mula sa malusog na breeder. Mga 21 araw ang pagpisa ng itlog ng manok. Panatilihing pantay ang init at iwasang buksan nang madalas ang incubator."],
      ["Sisiw", "Init, tubig at pakain ang kailangan sa unang oras. Ihanda at painitin ang brooder bago dumating ang sisiw, hindi pagkatapos."],
      ["Stag at pullet", "Ito ang panahon ng pagbuo ng buto, kalamnan at balahibo. Bigyan ng sapat na espasyo at timbangin nang regular para makita agad kung sino ang naiiwan."],
      ["Tandang", "Pare-parehong gawain ang sikreto: parehong oras ng pakain, sapat na galaw, at sapat na pahinga. Ang biglaang pagbabago ang madalas na dahilan ng stress."],
      ["Breeder", "Piliin ang malusog, aktibo at maayos ang tindig. Itala kung sino ang magulang ng bawat batch para alam mo kung alin ang uulitin."],
      ["Kailan tatawag ng beterinaryo", "Kapag may biglaang pagkamatay, sabay-sabay na panghihina, hirap sa paghinga, o dugo sa ipot, ihiwalay ang may sakit at tumawag agad sa beterinaryo."]
    ]
  },
  {
    id: "brooding-guide", type: "guide", stage: "sisiw",
    title: "Brooding Management Guide",
    intro: "Gabay sa init, espasyo, tubig at pakain sa unang mga linggo ng sisiw.",
    body: [
      ["Bago dumating ang sisiw", ["Linisin, i-disinfect at patuyuin ang brooder.", "Maglagay ng tuyong sapin na sumisipsip ng basa.", "Painitin ang brooder nang maaga hanggang mainit na pati ang sapin.", "Ihanda ang malinis na inumin at pakain."]],
      ["Gabay sa init", ["Unang linggo: mga 32 hanggang 35°C sa antas ng sisiw.", "Bawat susunod na linggo: ibaba nang mga 3°C.", "Ituloy hanggang kumpleto na ang balahibo at kaya na ang init ng paligid."]],
      ["Ang sisiw ang totoong thermometer", ["Nagkukumpulan sa ilalim ng ilaw: giniginaw.", "Lumalayo sa ilaw at humihingal: naiinitan.", "Nasa isang gilid lang: may draft o pasok ng hangin.", "Kalat, kumakain at tahimik: tama ang init."]],
      ["Suriin ang butse", "Ilang oras pagkalagay, dahan-dahang kapain ang butse ng ilang sisiw. Dapat itong malambot at may laman. Kung marami ang walang laman, hanapin agad ang problema sa init, ilaw, tubig o pakain."]
    ]
  },
  {
    id: "breeder-guide", type: "guide", stage: "breeder",
    title: "Breeder Management Guide",
    intro: "Pagpili, pagpapares at pag-aalaga ng materyales bago at habang nangingitlog.",
    body: [
      ["Pagpili", ["Maliwanag ang mata, malinis ang ilong, aktibo.", "Tuwid ang paa at daliri, balanse ang tindig.", "Walang kasaysayan ng madalas na pagkakasakit.", "May malinaw na rekord ng pinanggalingan."]],
      ["Kondisyon ng katawan", "Hindi dapat payat, hindi rin dapat mataba. Kapain ang dibdib at timbangin sa parehong oras ng araw. Ang sobrang tabang hen ay madalas humina sa pangingitlog."],
      ["Pugad at itlog", ["Isang malinis at madilim-dilim na pugad sa bawat ilang hen.", "Palitan agad ang basa o maruming sapin.", "Mangolekta ng itlog nang ilang beses sa isang araw."]],
      ["Rekord", "Isulat ang petsa, pares, bilang ng itlog, bilang ng fertile at bilang ng napisa. Ang rekord ang magsasabi kung nasa breeder, imbakan o incubator ang problema."]
    ]
  },
  {
    id: "hatchery-guide", type: "guide", stage: "itlog",
    title: "Hatchery Management Guide",
    intro: "Mula pagkolekta ng itlog hanggang paglabas ng sisiw sa incubator.",
    body: [
      ["Pag-iimbak", ["Itabi sa malamig-lamig na lugar, mga 13 hanggang 18°C.", "Nakaturo pababa ang matulis na dulo.", "Mas mabuti kung maisasalang sa loob ng pitong araw."]],
      ["Pagsasalang", ["Patakbuhin muna ang incubator hanggang maging pantay ang init.", "Para sa incubator na may bentilador, mga 37.5 hanggang 37.8°C ang karaniwang gabay.", "Sundin ang manwal ng sarili mong makina."]],
      ["Pag-ikot", "Iikot ang itlog nang hindi bababa sa tatlong beses sa isang araw hanggang ika-18 araw, saka itigil."],
      ["Huling tatlong araw", "Itaas ang halumigmig at iwasang buksan ang incubator. Hintaying matuyo ang sisiw bago ilipat sa brooder."]
    ]
  },

  /* ---------- PRODUCT SUPPLEMENTS ---------- */
  {
    id: "paano-basahin-ang-label", type: "supplement", stage: "lahat",
    title: "Paano Basahin ang Label ng Pakain at Supplement",
    intro: "Ano ang ibig sabihin ng bawat bahagi ng label bago mo ibigay sa manok.",
    body: [
      ["Hanapin muna ito", ["Para saan at para sa anong edad ang produkto.", "Guaranteed analysis: protina, taba, fiber at moisture.", "Listahan ng sangkap.", "Paraan ng paggamit at tamang dami.", "Expiration date at batch number."]],
      ["Huwag hulaan ang dami", "Sundin ang nasa label. Hindi ibig sabihin na mas marami ay mas maganda, at may mga bitamina at mineral na nakakasama kapag sumobra."],
      ["Iwasan ang doble-doble", "Kung may multivitamins na sa pakain, tingnan muna kung may kapareho sa supplement bago pagsabayin. Kapag hindi sigurado, magtanong sa beterinaryo."]
    ]
  },
  {
    id: "pag-iimbak-ng-supplement", type: "supplement", stage: "lahat",
    title: "Tamang Pag-iimbak ng Pakain at Supplement",
    intro: "Nasisira ng init, basa at sikat ng araw ang sustansiyang binayaran mo.",
    body: [
      ["Saan ilalagay", ["Tuyo, malamig-lamig at walang direktang araw.", "Nakapatong sa papag, hindi direkta sa semento.", "May takip at hindi naaabot ng daga at insekto."]],
      ["Una ang luma", "Isulat sa sako o bote kung kailan dumating at kailan binuksan. Gamitin muna ang mas luma."],
      ["Itapon kapag", ["May amag o kakaibang amoy.", "Basa o nagbubuo-buo.", "Lampas na sa expiration date."]]
    ]
  },

  /* ---------- WHITE PAPERS ---------- */
  {
    id: "balahibo-at-kalusugan", type: "paper", stage: "tandang", featured: true, isNew: true,
    title: "Balahibo at Kalusugan ng Gamefowl",
    intro: "Bakit unang nakikita sa balahibo ang problema sa nutrisyon, stress at kapaligiran.",
    body: [
      ["Gawa sa protina ang balahibo", "Halos puro protina, ang keratin, ang balahibo. Kaya sa panahon ng paglulugon, tumataas ang pangangailangan ng manok sa de-kalidad na protina at amino acids."],
      ["Ano ang sinasabi ng balahibo", ["Marupok o may guhit: posibleng nagkaroon ng stress o kulang sa sustansiya habang tumutubo.", "Nalalagas sa isang parte: tingnan kung may kuto, hanip o nagtutukaan.", "Magulo at hindi inaayos: madalas na unang senyales na may dinaramdam."]],
      ["Sa panahon ng lugon", ["Bawasan ang paghawak, dahil masakit ang tumutubong balahibo.", "Panatilihing pareho ang pakain at oras.", "Bigyan ng lilim, malinis na tubig at pahinga."]],
      ["Praktikal na gawain", "Pumili ng araw bawat linggo para buklatin ang pakpak, leeg at ilalim ng buntot. Isulat ang nakita. Mas madaling ayusin ang problemang maagang nahuli."]
    ]
  },
  {
    id: "asal-at-pag-aalaga-ng-stag", type: "paper", stage: "bata", featured: true, isNew: true,
    title: "Asal at Pag-aalaga ng Stag",
    intro: "Paano basahin ang kilos ng lumalaking stag at kailan dapat baguhin ang alaga.",
    body: [
      ["Bakit mahalaga ang asal", "Mas maagang nagbabago ang kilos kaysa sa timbang. Ang stag na biglang tumahimik o ayaw lumapit sa pakain ay nagsasabi na ng problema."],
      ["Paghihiwalay", "Kapag nagsimula nang magpangabot ang mga stag, ihiwalay bago pa magkasugatan. Ihanda ang tirahan nang mas maaga sa inaasahang araw."],
      ["Espasyo at galaw", ["Sapat na lugar para makalakad, makakahig at makapagaspas.", "May masisilungan sa init at ulan.", "Hindi direktang nakaharap sa kalapit na tandang kung laging balisa."]],
      ["Paghawak", "Dahan-dahan, mula sa gilid at sa parehong paraan araw-araw. Ang sanay sa tao ay mas madaling suriin, timbangin at gamutin kung kailangan."]
    ]
  },
  {
    id: "moisture-loss", type: "paper", stage: "itlog",
    title: "Pagbaba ng Timbang ng Itlog sa Incubator",
    intro: "Ang nawawalang tubig ng itlog ang nagsasabi kung tama ang halumigmig.",
    body: [
      ["Ano ang nangyayari", "Habang nakasalang, dahan-dahang nawawalan ng tubig ang itlog at lumalaki ang air cell. Kailangan ito ng sisiw para makahinga bago pumisa."],
      ["Paano sukatin", ["Timbangin ang isang tray bago isalang.", "Timbangin ulit sa ika-18 araw.", "Nabawas ÷ unang timbang × 100 = porsiyento ng nawala."]],
      ["Paano basahin", "Karaniwang gabay sa itlog ng manok ang mga 11 hanggang 13% hanggang ika-18 araw. Kung mas mababa, masyadong mahalumigmig. Kung mas mataas, masyadong tuyo."]
    ]
  },
  {
    id: "liwanag-at-pangingitlog", type: "paper", stage: "breeder",
    title: "Liwanag at Pangingitlog ng Breeder",
    intro: "Paano naaapektuhan ng haba ng araw ang pangingitlog ng hen.",
    body: [
      ["Ang haba ng araw", "Sumusunod sa liwanag ang katawan ng hen. Nakakatulong sa pangingitlog ang humahabang liwanag, at nakakapagpabagal ang umiikling liwanag."],
      ["Mga panuntunan", ["Huwag bawasan ang haba ng liwanag habang nangingitlog.", "Gumamit ng timer para pare-pareho ang oras.", "Unti-unti ang pagdagdag, hindi biglaan.", "Huwag gamitan ng dagdag na ilaw ang mga batang pullet na hindi pa handa."]]
    ]
  },

  /* ---------- ARTICLES ---------- */
  {
    id: "tubig-nakakaligtaang-sustansiya", type: "article", stage: "lahat",
    title: "Tubig: Ang Nakakaligtaang Sustansiya",
    intro: "Mas marami ang iniinom kaysa kinakain ng manok, pero ito ang madalas na huling nililinis.",
    body: [
      ["Gaano karami", "Karaniwang mga doble ng timbang ng kinain ang iniinom ng manok, at mas marami pa kapag mainit. Kapag humina sa inom, hihina rin sa kain."],
      ["Araw-araw", ["Palitan ang tubig, huwag lang dagdagan.", "Kuskusin ang inuman para matanggal ang madulas na kapit.", "Ilagay sa lilim.", "Itaas sa antas ng likod ng manok para hindi madumihan."]],
      ["Simpleng pagsusuri", "Iinumin mo ba ang tubig na nasa inuman? Kung hindi, palitan mo na."]
    ]
  },
  {
    id: "alaga-sa-tag-init", type: "article", stage: "lahat",
    title: "Alaga sa Matinding Init",
    intro: "Walang pawis ang manok. Hingal at pagbuka ng pakpak ang paraan niya para magpalamig.",
    body: [
      ["Mga senyales", ["Nakabuka ang tuka at humihingal.", "Nakalayo ang pakpak sa katawan.", "Mahina kumain, malakas uminom.", "Nanghihina o hindi makatayo: emergency na ito."]],
      ["Ano ang gagawin", ["Dagdagan ang lilim at daloy ng hangin.", "Magdagdag ng inuman at palitan ng malamig-lamig na tubig.", "Magpakain sa maaga at sa hapon, hindi sa tanghali.", "Iwasan ang paghawak at pagbiyahe sa pinakamainit na oras."]],
      ["Kapag nanghihina na", "Ilipat agad sa malamig at maaliwalas na lugar at tumawag sa beterinaryo."]
    ]
  },
  {
    id: "alaga-sa-tag-ulan", type: "article", stage: "lahat",
    title: "Paghahanda ng Kulungan sa Tag-ulan",
    intro: "Basa at hanging malamig ang kalaban. Ayusin ang bubong bago ang unang bagyo.",
    body: [
      ["Bago mag-ulan", ["Tapalan ang butas ng bubong.", "Linisin ang kanal para hindi bumaha.", "Itaas ang imbakan ng pakain.", "Putulin ang sangang puwedeng bumagsak."]],
      ["Habang tag-ulan", ["Palitan agad ang basang sapin.", "Harangan ang anggi pero huwag isara ang hangin.", "Tingnan kung may sipon, hingal o pamamaga ng mukha."]]
    ]
  },
  {
    id: "tamang-pagtimbang", type: "article", stage: "bata",
    title: "Tamang Pagtimbang",
    intro: "Walang silbi ang timbang kung iba-iba ang paraan. Ganito ito gawing maaasahan.",
    body: [
      ["Parehong paraan", ["Parehong araw ng linggo at parehong oras.", "Bago magpakain sa umaga.", "Parehong timbangan, naka-zero bago gamitin."]],
      ["Isulat, huwag tandaan", "Itabi ang band number, petsa at timbang. Ang biglang pagbaba ng isang manok ay mas mahalaga kaysa sa average ng lahat."]
    ]
  },
  {
    id: "daga-kalaban-ng-farm", type: "article", stage: "lahat",
    title: "May Daga Ba sa Farm Mo?",
    intro: "Kumakain ng pakain, nagdadala ng sakit, at umaatake ng itlog at sisiw.",
    body: [
      ["Mga palatandaan", ["Maliliit na dumi malapit sa pakain.", "Ngatngat sa sako, kahoy o kable.", "Lungga sa gilid ng kulungan.", "Nababawasang itlog."]],
      ["Alisin ang dahilan", ["Itabi ang pakain sa lalagyang may takip.", "Walisin ang natapong pakain bago gumabi.", "Tabasin ang damo sa paligid.", "Takpan ang mga butas."]],
      ["Ingat sa lason", "Huwag ilagay ang lason kung saan maaabot ng manok, bata o alagang hayop."]
    ]
  },
  {
    id: "pahinga-at-kondisyon", type: "article", stage: "tandang",
    title: "Pahinga: Bahagi ng Kondisyon",
    intro: "Hindi lang sa ehersisyo nabubuo ang lakas. Sa pahinga bumabawi ang katawan.",
    body: [
      ["Bakit kailangan", "Pagkatapos ng galaw, kailangan ng kalamnan ng oras, tubig at sustansiya para makabawi. Ang walang pahinga ay humihina, hindi lumalakas."],
      ["Mga senyales ng sobrang pagod", ["Walang ganang kumain.", "Bumababa ang timbang.", "Mabagal kumilos at laging nakaupo.", "Maputla ang mukha at palong."]],
      ["Ano ang gagawin", "Bawasan ang gawain, bigyan ng tahimik at madilim-dilim na pahingahan, at bantayan ang kain. Kung hindi bumalik ang sigla, magpatingin sa beterinaryo."]
    ]
  },
  {
    id: "itlog-na-marumi", type: "article", stage: "itlog",
    title: "Huwag Isalang ang Maruming Itlog",
    intro: "Isang maruming itlog ang puwedeng makahawa sa buong tray.",
    body: [
      ["Bakit", "May maliliit na butas ang balat ng itlog. Kapag marumi o basa, puwedeng pumasok ang mikrobyo, at ang itlog na nabulok ay puwedeng pumutok sa incubator."],
      ["Mas mabuting umiwas", ["Panatilihing malinis at tuyo ang pugad.", "Mangolekta nang madalas.", "Ihiwalay ang may lamat, sobrang laki, sobrang liit o kakaibang hugis."]]
    ]
  },

  /* ---------- VIDEOS ---------- */
  { id: "v-unang-araw", type: "video", stage: "sisiw", title: "Unang Araw ng Sisiw", intro: "Paglalagay ng sisiw sa brooder, hakbang-hakbang.", video: "", body: [["Mapapanood mo", ["Paghahanda ng init at sapin.", "Pagtuturo sa sisiw na uminom.", "Pagsusuri ng butse."]]] },
  { id: "v-biosecurity", type: "video", stage: "lahat", title: "Biosecurity Basics", intro: "Ang mga simpleng gawaing humaharang sa sakit.", video: "", body: [["Mapapanood mo", ["Tamang footbath.", "Sapatos na pang-farm lang.", "Paghihiwalay ng bagong dating."]]] },
  { id: "v-butse", type: "video", stage: "sisiw", title: "Pagsusuri ng Butse", intro: "Paano malalaman kung nakakain at nakainom ang sisiw.", video: "", body: [["Mapapanood mo", ["Kailan titingin.", "Tamang pagkapa.", "Ano ang gagawin kapag walang laman."]]] },
  { id: "v-candling", type: "video", stage: "itlog", title: "Candling: Fertile o Hindi?", intro: "Paano silipin ang itlog gamit ang ilaw.", video: "", body: [["Mapapanood mo", ["Tamang hawak at ilaw.", "Itsura ng may ugat at ng malinaw na itlog.", "Kailan aalisin."]]] },
  { id: "v-sapin", type: "video", stage: "lahat", title: "Pag-aalaga ng Sapin", intro: "Tuyong sapin, malusog na paa.", video: "", body: [["Mapapanood mo", ["Pagsubok ng basa gamit ang kamay.", "Pagbaliktad at pagpapalit.", "Pag-ayos ng tumutulong inuman."]]] },
  { id: "v-pagtimbang", type: "video", stage: "bata", title: "Paghawak at Pagtimbang", intro: "Mahinahong paghawak para sa tamang timbang.", video: "", body: [["Mapapanood mo", ["Ligtas na pagbuhat.", "Paggamit ng timbangan.", "Pagsulat ng rekord."]]] },

  /* ---------- POSTERS ---------- */
  {
    id: "10-hakbang-biosecurity", type: "poster", stage: "lahat",
    title: "10 Hakbang sa Biosecurity",
    intro: "I-print at idikit sa gate ng farm.",
    body: [["Araw-araw, bawat tao", ["Isang pasukan lang, laging nakasara.", "Isulat ang pangalan ng bawat bisita.", "Magpalit ng sapatos bago pumasok.", "Gumamit ng footbath at palitan ito kapag marumi.", "Maghugas ng kamay bago at pagkatapos humawak.", "Ihiwalay ang bagong dating nang 30 araw.", "Unahin ang bata, ihuli ang may sakit.", "Huwag manghiram ng gamit nang hindi nililinis.", "Ilayo ang ligaw na ibon at daga.", "Ihiwalay ang may sakit at tumawag sa beterinaryo."]]]
  },
  {
    id: "8-hakbang-paglilinis", type: "poster", stage: "lahat",
    title: "8 Hakbang sa Paglilinis ng Kulungan",
    intro: "Para sa pagitan ng bawat batch.",
    body: [["Sundin ang pagkakasunod", ["Ilabas ang lahat ng manok.", "Tanggalin ang pakain, inuman at gamit.", "Alisin ang lumang sapin at dumi.", "Walisin ang alikabok mula itaas pababa.", "Kuskusin gamit ang tubig at sabon.", "Banlawan at patuyuin nang husto.", "Mag-disinfect ayon sa label.", "Pagpahingahin bago maglagay ng bagong batch."]]]
  },
  {
    id: "pagpili-ng-itlog", type: "poster", stage: "itlog",
    title: "Pagpili ng Itlog na Isasalang",
    intro: "Isalang o ihiwalay? Tingnan dito.",
    body: [
      ["Isalang", ["Malinis at tuyo.", "Buo ang balat.", "Katamtaman ang laki.", "Normal ang hugis."]],
      ["Ihiwalay", ["May lamat o butas.", "Marumi o may dugo.", "Sobrang laki o sobrang liit.", "Magaspang, manipis o baluktot."]]
    ]
  },
  {
    id: "init-ng-sisiw", type: "poster", stage: "sisiw",
    title: "Basahin ang Kilos ng Sisiw",
    intro: "Idikit sa tabi ng brooder.",
    body: [["Ano ang sinasabi nila", ["Kumpol sa ilalim ng ilaw: giniginaw, dagdagan ang init.", "Malayo sa ilaw at humihingal: naiinitan, bawasan ang init.", "Nasa isang gilid: may draft, harangan ang hangin.", "Kalat at kalmado: tama na, huwag galawin."]]]
  },

  /* ---------- TOOLS ---------- */
  { id: "hatch-date", type: "tool", stage: "itlog", tool: "hatch", title: "Hatch Date Calculator", intro: "Ilagay ang petsa ng pagsalang at makukuha mo ang iskedyul hanggang pisa." },
  { id: "hatch-rate", type: "tool", stage: "itlog", tool: "rate", title: "Hatch Rate Calculator", intro: "Alamin kung nasa breeder o nasa incubator ang problema." },
  { id: "feed-cost", type: "tool", stage: "lahat", tool: "feed", title: "Feed Cost Calculator", intro: "Ilang araw tatagal ang sako at magkano ang pakain bawat buwan." }
];
