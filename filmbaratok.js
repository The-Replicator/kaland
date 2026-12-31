const FBN={};
const FBSTART={};
{
const K="Kocka-radar",V="szóvicc-arzenál",M="Marvel-lexikon",J="Space Jam-mez";
const n=(i,t,c,x={})=>FBN[i]={t,...x,...(c?{c}:{end:1})};
const L=(i,t,luck)=>FBN[i]={t,luck};
// indulás városonként
FBSTART.gergo={t:"Szeged, délután. A Filmbarátok este moziba megy Budapesten. A vonat 40 perc múlva indul, a lakásban pedig még fut egy Marvel-maraton.",c:[["Azonnal indulsz",101],["Még megnézed a stáblista utáni jelenetet",102]]};
FBSTART.freddy={t:"Budapest, délután. Neked tíz perc a mozi. Elvileg. A jegyeket viszont neked kell átvenni, és a BKV-nak ma saját forgatókönyve van.",c:[["Metróval mész",121],["Gyalog indulsz",122]]};
FBSTART.sorter={t:"Kecskemét. BlackSheep vezet, te vagy a DJ. A lejátszóban harmadszor megy a Space Jam filmzenéje.",c:[["Irány az autópálya",141],["Előbb tankoltok",142]]};
FBSTART.sheep={t:"Kecskemét. Te vezetsz, Sorter ül melletted. Már a kapuban elsütöttél három szóviccet, és még két órátok van a filmig.",c:[["Irány az autópálya",141],["Előbb tankoltok",142]]};
FBSTART.karoly={t:"Senki nem tudja, honnan jössz. Te már a moziban vagy. Te mindig is ott voltál.",c:[["Körülnézel az előtérben",161]]};
// Szeged
n(101,"Az állomáson a kijelző: a vonat késik. Senki nem lepődik meg.",[["Vársz a peronon",103],["Stoppolsz",104]]);
n(102,"Megérte: utalás a következő filmre. Cserébe futnod kell.",[["Sprint az állomásra",101]],{hp:-1});
n(103,"A vonaton egy utas szerint a Marvel „mind ugyanaz”.",[["Időrendben elmagyarázod a különbségeket",105,M],["Udvariasan vitába szállsz",106]]);
n(104,"Egy kisteherautó vesz fel. A sofőr libákat szállít.",[["Kapaszkodsz",107]]);
n(105,"Kecskemétig beszélsz. Az utas megtörten filmlistát kér.",[["Tovább",108]]);
n(106,"Az utas nem hagyja magát, és feláll.",[["Lezárod a vitát",108]],{foe:["Marvel-utáló utas",7,7]});
L(107,"A libák közt utazni külön műfaj.",[108,109]);
n(109,"Az egyik liba személyes ügynek veszi a jelenlétedet. (−2 életerő)",[["Menekülés az út végén",108]],{hp:-2});
n(108,"Budapest, Nyugati. Még fél óra, és a mozi a város másik felén van.",[["Villamossal",160],["Rollerrel",110]]);
L(110,"A roller fékje inkább javaslat.",[160,111]);
n(111,"Egy bokorban kötsz ki. (−2 életerő)",[["Leporolod magad",160]],{hp:-2});
// Budapest
n(121,"A metró helyett pótlóbusz jár. Tömve van.",[["Felnyomakodsz",123],["Kivársz egy másikat",124]]);
n(122,"Az utcán forgatás zajlik, egy rendező statisztának néz.",[["Beállsz egy jelenetre",125],["Átvágsz a díszleten",126]]);
n(123,"A buszon valaki hangosan azt ecseteli, milyen zseniális a Kocka.",[["Leszállsz, mielőtt megszólalsz",127],["Kiállsz az igazad mellett",128]]);
n(124,"A következő pótlóbusz egy óra múlva jön. Ezt túl későn tudod meg.",[["Gyalog tovább",122]]);
n(125,"Egyetlen mondatod van, és elrontod. A rendező imádja, és ad egy szendvicset.",[["Tovább",129]],{pot:1});
n(126,"A díszlet egy kocka alakú szoba. Az ajtó bezárul mögötted.",[["A Kocka-radar megmutatja a kijáratot",129,K],["Próbálgatod az ajtókat",130]]);
n(127,"Friss levegő, nyugalom, és tíz perc plusz séta.",[["Tovább",129]]);
n(128,"A vita elfajul. Ő komolyan gondolja.",[["Megvéded az álláspontod",129]],{foe:["Kocka-rajongó",7,7]});
L(130,"Hat ajtó, mind egyforma.",[129,131]);
n(131,"Rossz ajtó: egy vödör művér zúdul rád. (−2 életerő)",[["Másik ajtó",129]],{hp:-2});
n(129,"Megvannak a jegyek, a pénztáros szerint „az utolsó négy egymás mellett”. A mozi egy sarokra van.",[["Befordulsz a sarkon",160]]);
// Kecskemét
n(141,"Az M5-ösön BlackSheep szerint ez most „sztráda-mus”. Sorter a műszerfalra hajtja a fejét.",[["Még egy szóvicc",143,V],["Csendben haladtok",144]]);
n(142,"A benzinkúton egy DVD-s kosár: minden darab 300 forint.",[["Beletúrtok",145],["Csak tankoltok",141]]);
n(145,"Suburban Sasquatch, díszkiadás. Sorter gyorsan visszadobja, mintha égetné.",[["Tovább",141]]);
n(143,"A kocsi maga is lefullad a szóvicctől.",[["Betoljátok",146]]);
n(144,"Dugó. Előttetek egy holland kisbusz, New Kids Turbo-matricával.",[["Megelőzitek a leállósávon kívül, türelmesen",147],["Átdudáltok a véleményetekről",148]]);
n(146,"Tolás közben megáll egy autó segíteni. Vagy inkább kötözködni.",[["Elrendezitek",147]],{foe:["Tréninges sofőr",7,8]});
n(148,"A matricás kiszáll. Nem örül.",[["Megoldjátok",147]],{foe:["Turbo-fanatikus",8,7]});
n(147,"Ócsánál elterelés. A navigáció két utat ajánl.",[["A földúton",149],["A kerülőn",150]]);
L(149,"A földút inkább szántás.",[151,152]);
n(152,"Elakadtok a sárban, és ti vagytok a vontató is. (−2 életerő)",[["Kijutottatok",151]],{hp:-2});
n(150,"A kerülő hosszú, de útba esik egy rétes.",[["Vesztek kettőt",151]],{pot:1});
n(151,"Budapest határa. Sorter beveti a titkos fegyvert: a mezt, amiben mindig talál parkolót.",[["Felveszi, és működik",153,J],["Köröztök parkolót keresve",154]]);
n(153,"Pont a mozi előtt nyílik egy hely. Tudomány ezt nem magyarázza.",[["Kiszálltok",160]]);
n(154,"Negyven perc körözés, és egy bírság. (−1 életerő)",[["Futás a moziba",160]],{hp:-1});
// A mozi
n(160,"A mozi előtt összeér a csapat: Gergő, FreddyD, Sorter és BlackSheep. A kirakatban plakát: ma éjjel titkos vetítés, a cím helyén csak egy kérdőjel.",[["Bementek az előtérbe",161]]);
n(161,"Az előtérben a TuneUP csapata áll. Fogadást ajánlanak: aki előbb kitalálja a titkos filmet, nyer.",[["Elfogadjátok",162],["Előbb büfé",163]]);
n(163,"Nachos, popcorn, és egy ár, amin BlackSheep sem tud viccelni.",[["Vissza a TuneUP-hoz",162]],{pot:2});
n(162,"A jegyszedő szerint a titkos terem kulcsa három vetítésen át vezet.",[["Az egyes terem: Szeress ha mersz",164],["A kettes terem: Suburban Sasquatch",165],["A vetítőfülke",166]]);
n(164,"A vásznon mersz, a nézőtéren senki nem mer megmozdulni.",[["Kibírjátok",167],["Szóvicc-ellentámadás",168,V]]);
n(167,"Kijöttök, tíz évvel öregebben. (−2 életerő)",[["A folyosóra",170]],{hp:-2});
n(168,"A vetítő szégyenében leáll, a jegyszedő kulcsot nyújt.",[["A folyosóra",170]]);
n(165,"A jelmezes szörny kilép a vászon elől. Látszik a cipzár, de attól még üt.",[["Lehúzzátok a cipzárt",170]],{foe:["Suburban Sasquatch",7,9]});
n(166,"A fülkében tekercsek tornya inog.",[["Átosontok alatta",169]]);
L(169,"Egy rossz mozdulat, és dől.",[170,171]);
n(171,"Dőlt. (−2 életerő)",[["Kimásztok",170]],{hp:-2});
n(170,"A folyosó kockás padlója gyanúsan kattog.",[["FreddyD ösztöne: lépjetek csak a szélén",172,K],["Átsétáltok",173]]);
L(173,"Kattan egy lap.",[172,174]);
n(174,"Csapóajtó. A raktárba estek. (−2 életerő)",[["Felmásztok",172]],{hp:-2});
n(172,"Egy öreg plakát előtt álltok: Végső harcosok. Ilyen film nincs. A plakáton Tony Jay neve.",[["Megfejtitek a plakátot Gergő tudásával",175,M],["Lefotózzátok, és mentek tovább",176]]);
n(175,"A plakát sarkában aprón: „7-es terem, a stáblista után”.",[["Irány a 7-es",177]]);
n(176,"A büfés súg: „Hetes terem.” Cserébe megeszi a popcornotokat.",[["Irány a 7-es",177]]);
n(177,"A 7-es terem előtt a TuneUP őre áll.",[["Sorter kosárpárbajra hívja",178,J],["Átverekszitek magatokat",179]]);
n(178,"Félpályáról, becsukott szemmel. Az őr meghajol.",[["Bementek",180]]);
n(179,"Az őr nagyot sóhajt, és feltűri az ingujját.",[["Bementek",180]],{foe:["TuneUP-őr",8,9]});
n(180,"A teremben sötét van. A vetítő elindul, és a TuneUP már a tippjét mondja. Mit tippeltek?",[["Végső harcosok",181],["Space Jam, felújított változat",182],["Valami Marvel",183]]);
n(181,"A vásznon felirat jelenik meg. Lélegzet-visszafojtva várjátok.",[["Nézitek",184]]);
L(182,"Az első kocka: kosárpálya? Vagy mégsem?",[185,186]);
L(183,"Piros logó villan. Vagy csak a vészkijárat?",[187,186]);
L(184,"A cím lassan kirajzolódik.",[188,189]);
n(185,"SPACE JAM. Sorter sír, a TuneUP fizeti a vacsorát. Győzelem!");
n(186,"A film a Kocka. Díszkiadás, rendezői kommentárral. FreddyD csendben feláll, és soha többé nem beszéltek erről.");
n(187,"Marvel! Gergő tudja a következő mondatot, mielőtt elhangzik. Megnyertétek, és hazafelé még meg is magyarázza.");
n(188,"VÉGSŐ HARCOSOK. Létezik. Tony Jay a főszereplő, és ti vagytok az egyetlen négy ember a világon, aki látta. LEGENDÁS ESTE.");
n(189,"New Kids Turbo. A TuneUP nyert, ti pedig egyhangúlag kivonultok, és a parkolóban forgattok saját filmet a kocsi fényszórójánál.");
}
Object.defineProperty(FBN,2,{enumerable:true,get:()=>FBSTART[S.hero]||FBSTART.gergo});
const FBH={freddy:["🎬 FreddyD (Budapest)","Kocka-radar. +1 ügyesség, +2 életerő",1,2,0,"Kocka-radar"],
sheep:["🐑 BlackSheep (Kecskemét)","Szóvicc-arzenál. +2 szerencse",0,0,2,"szóvicc-arzenál"],
sorter:["🏀 Sorter (Kecskemét)","Space Jam-mez. +4 életerő",0,4,0,"Space Jam-mez"],
gergo:["🦸 Gergő (Szeged)","Marvel-lexikon. +2 ügyesség",2,0,0,"Marvel-lexikon"]};
const KAROLY=["🗝️ Károly","A titkos karakter. +2 ügyesség, +2 szerencse",2,2,2,"Marvel-lexikon"];
FBN[1]={t:"BEVEZETÉS\n\nÉvek óta csinálod a haverjaiddal a Filmbarátok Podcastet. Megnéztetek remekműveket, és túléltetek olyan alkotásokat is, amelyekről ma is csak suttogva beszéltek: a Szeress ha mersz, a Suburban Sasquatch és a New Kids Turbo nevét a stúdióban tilos kimondani étkezés közben.\n\nEgyetlen seb nem gyógyult be soha. Minden évben Oscar-tippversenyt vívtok a TuneUP ellen, és minden évben kikaptok. Egyszer egy ponttal, egyszer tízzel, egyszer úgy, hogy az egyik szelvény a mosógépben végezte.\n\nTegnap éjjel aztán üzenet érkezett, feladó nélkül: „Holnap éjfélkor titkos vetítés Budapesten. Aki előbb megfejti a film címét, örökre lezárja a versenyt.” A levél alján egyetlen név állt: Tony Jay. Talán vicc. Talán csapda. Ti persze azonnal igent mondtatok.\n\nA sikered a döntéseiden, a kockákon és egy kevés szerencsén múlik. Lapozz, ha mersz!",c:[["Lapozz: kezdődjön a történet",2]]};
{
const L={
101:"Futólépésben érsz a szegedi állomásra, a hátizsákodban egy zacskó keksz és a gyűjtői jegytartód. A kijelző hosszan villog, majd kiírja: a budapesti vonat késik, az okát később közlik. A peronon senki nem lepődik meg, egy néni már a harmadik keresztrejtvényénél tart. Az idő viszont fogy, és a többiek nem fognak örökké várni.",
103:"A vonat végre elindul. A fülkében veled szemben ülő férfi észreveszi a pólódat, és kéretlenül közli, hogy a Marvel-filmek mind ugyanarról szólnak. Érzed, ahogy lassan felemelkedik a szemöldököd. Te az összeset láttad, némelyiket kétszer is, a stáblistákkal együtt. Ezt nem lehet szó nélkül hagyni.",
108:"Nyugati pályaudvar. A tömeg sodor, a hangosbemondó érthetetlen, az órád pedig kíméletlen: alig fél órád maradt, és a mozi a város másik felén van. A megállóban épp befut egy villamos, a járdán pedig gazdátlanul hívogat egy bérelhető roller, gyanúsan ferde kormánnyal.",
121:"Lemész a metróhoz, ahol egy kézzel írt tábla fogad: a vonalat ma pótlóbusz helyettesíti. A busz megérkezik, és úgy fest, mintha egész Budapest rajta utazna. Az ajtó nyílik, egy könyök kilóg, valaki bentről azt kiabálja, hogy még elfér egy vékony ember. Te vagy az a vékony ember?",
122:"A körúton reflektorok, sínek és kávéspoharak: filmet forgatnak. Egy rendező, nyakában három napszemüveggel, hosszan néz rád, majd felkiált, hogy pontosan ilyen arcot keresett. A díszlet mögött ott a rövidebb út a mozi felé. Csak az a kérdés, hogy szereplőként vagy betolakodóként jutsz át rajta.",
126:"Belépsz egy díszletajtón, és egy szabályos, kocka alakú szobában találod magad. Minden falon ajtó, minden ajtó egyforma, a fény pedig hidegkék. Mögötted kattan a zár. Valaki a kellékesek közül nagyon alaposan tanulmányozta azt a filmet, amelyet FreddyD a világon a legjobban utál.",
129:"A pénztáros végigmér, majd a pult alól négy jegyet vesz elő. Azt mondja, ezek az utolsók, és valaki külön kérte, hogy nektek tegyék félre. Hogy ki, azt nem árulja el, csak annyit, hogy mély, bársonyos hangja volt. A jegyek hátán apró betűkkel egy hetes szám áll. A mozi már csak egy sarokra van.",
141:"Kikanyarodtok az M5-ösre. BlackSheep az első kilométertáblánál közli, hogy ez nem út, hanem út-törő élmény, a másodiknál már a visszapillantó is kellemetlenül érzi magát. Sorter felcsavarja a Space Jam zenéjét, hogy ne hallja. Előttetek lassul a forgalom, és valami nagy, matricás jármű tűnik fel.",
147:"Ócsa határában narancssárga bóják terelnek le a pályáról. A navigáció udvarias hangon két lehetőséget kínál: egy földutat, amely a térképen is csak szaggatott vonal, és egy hosszú kerülőt falvakon keresztül. Sorter az órát nézi, BlackSheep pedig azt mondja, hogy a földúton legalább földhözragadtak maradtok.",
151:"Feltűnik Budapest tábla, mögötte végtelen dugó és egyetlen szabad parkolóhely sem. Sorter lassan hátranyúl, és előveszi a gondosan összehajtott Space Jam-mezt. Szerinte amikor ezt viseli, a világ rendje megváltozik. BlackSheep szerint csak az izzadságszag. Valamit azonban tenni kell, mert a vetítés nem vár.",
160:"Ott álltok végre együtt a mozi előtt. Gergő Szegedről, FreddyD a város túlfeléről, Sorter és BlackSheep Kecskemétről, mindenki a maga kalandjával a háta mögött. A neonfelirat fele nem ég, a kirakatban egyetlen plakát lóg: éjféli titkos vetítés, a cím helyén kérdőjel. Az ajtó magától kinyílik. Senki nem akar elsőnek belépni, aztán egyszerre indultok.",
161:"Az előtér vörös szőnyege kopott, a levegőben régi popcorn illata terjeng. A büfé mellett ott áll a TuneUP csapata, gyanúsan kipihenten. Mosolyogva közlik, hogy ők is kaptak üzenetet, és ajánlatot tesznek: aki előbb megmondja, mit vetítenek éjfélkor, az nyert, mindörökre. A vesztes pedig egy egész adáson át dicséri a másikat.",
162:"Egy ősz jegyszedő lép elő a függöny mögül, mintha a plafonról figyelt volna. Halkan elmondja, hogy a titkos teremhez három vetítésen keresztül vezet az út, és eddig még senki nem ért a végére épp ésszel. Választhattok: az egyes teremben romantikus szenvedés fut, a kettesben erdei rém, a vetítőfülke pedig sötét és csendes.",
170:"A hátsó folyosó hosszabb, mint amekkora maga az épület lehetne. A falakon megfakult plakátok, a padlón fekete-fehér kockás minta. Minden harmadik lépésnél valami kattan alattatok. FreddyD arca elsötétül: ő ezt a fajta dramaturgiát ismeri, és egyáltalán nem szereti.",
172:"A folyosó végén bekeretezett plakát ragyog egy magányos lámpa alatt. Végső harcosok. Négyen egyszerre hallgattok el, mert ti pontosan tudjátok, hogy ilyen film nincs. A plakáton mégis ott a gyártási év helye, a szlogen és nagy betűkkel Tony Jay neve. Az üveg még meleg, mintha most tették volna ki.",
177:"A hetes terem ajtaja előtt a TuneUP megbízott őre áll, karba tett kézzel. Azt mondja, a főnökei már bent vannak, a helyek foglaltak, ti pedig jöhettek jövőre, úgyis megszoktátok a várakozást. Ez már személyes. Valakinek lépnie kell.",
180:"A teremben egyetlen sor szék van, rajtuk a neveitek. A TuneUP már a másik oldalon ül, és hangosan bemondja a tippjét. A vetítő felberreg, a fénycsóvában lassan kavarog a por. Még az első képkocka előtt le kell adnotok a saját tippeteket, és ezen most minden eddigi Oscar-éjszaka becsülete múlik.",
185:"A vásznon kosárpálya, pattog a labda, és felharsan az ismerős zene. Sorter először csak mozdulatlanul ül, aztán zokogva feláll, és együtt mondja a szereplőkkel a sorokat. A TuneUP szótlanul számolja a pénzt a vacsorára. Hajnalban a stúdióban felveszitek minden idők legboldogabb adását. GYŐZTETEK!",
187:"Felvillan a jól ismert piros logó. Gergő hátradől, és még a mondat elhangzása előtt elsuttogja, mi következik, majd a stáblista utáni jelenetet is megjósolja. A TuneUP csapata tátott szájjal hallgatja. A verseny eldőlt. Hazafelé Gergő Szegedig magyarázza az összefüggéseket, és ti ma még ezt sem bánjátok. GYŐZTETEK!",
188:"A vászon elsötétül, majd megjelenik a cím: VÉGSŐ HARCOSOK. Egy mély, bársonyos hang tölti be a termet, és Tony Jay neve ragyog fel a sötétben. A film kilencven percig tart, és amikor vége, a tekercs magától elporlad. Senki sem fog hinni nektek soha. A TuneUP viszont látta, és némán meghajol. LEGENDÁS ESTE!"
};
for(const i in L)FBN[i].t=L[i];
const st=document.createElement("style");st.textContent="#page p{white-space:pre-line}";document.head.append(st);
}
{
const S0={
gergo:"Szeged, délután, a nap még melegen süt be a redőny résein. Ma este a Filmbarátok moziba megy Budapesten, és a vonatod negyven perc múlva indul. A tévében viszont még fut a Marvel-maraton, és éppen a harmadik film vége következik. A táskád félig bepakolva, a lelkiismereted félig nyugodt.",
freddy:"Budapest, délután. A többiek irigyelnek, mert neked a mozi csak tíz percre van. Legalábbis papíron. A jegyeket neked kell átvenni, a telefonod tizenkét százalékon áll, és a BKV mára láthatóan saját forgatókönyvet írt, sok fordulattal és kevés busszal.",
sorter:"Kecskemét, a ház előtt. BlackSheep járatja a motort, te pedig átvetted a zene feletti teljhatalmat. A Space Jam betétdalai harmadszor indulnak elölről, és még el sem hagytátok az utcát. Budapest messze van, a vetítés éjfélkor kezdődik, a tankban pedig nagyjából a remény van.",
sheep:"Kecskemét. Te vezetsz, Sorter ül melletted, és gyanakodva figyel, mert még csak a kapun gurultatok ki, de már három szóviccnél tartasz. Budapestig még rengeteg idő van, a készleted pedig kimeríthetetlen. A tank viszont nem az, és az anyósülésen ülő türelme sem.",
karoly:"Senki nem tudja, honnan jössz, és senki nem látott még megérkezni. A jegyszedő biccent, a büfés kérdés nélkül eléd tesz egy kávét. Te már a moziban vagy. A régebbi dolgozók szerint te mindig is ott voltál, még azelőtt, hogy az épületet felhúzták volna."};
for(const k in S0)FBSTART[k].t=S0[k];
const L={
102:"Végignézed a stáblistát, egészen a legutolsó kellékesig, és igazad lett: ott a jelenet, amely mindent megváltoztat a következő filmben. Elégedetten dőlsz hátra, aztán meglátod az órát. A következő három percben olyan gyorsan pakolsz, hogy a cipőd felhúzása közben a lépcsőn elbotlasz.",
104:"Kiállsz az út szélére, és feltartod a hüvelykujjad. Sokáig semmi, aztán egy kopott kisteherautó fékez le melletted. A sofőr barátságos, Budapestre tart, csak egy apróságot elfelejt megemlíteni, amíg be nem csukod az ajtót: a rakomány gágog, és nagyon is éber.",
105:"Részletesen elmagyarázod a különbségeket, fázisról fázisra, mellékszereplőkkel és kihagyott jelenetekkel. Kecskemét táján az utas már nem vitatkozik, csak bólogat. Cegléd környékén elkéri a listát, hol érdemes kezdeni. Életeket változtattál meg, és még jegyzeteltek is hozzá.",
106:"Udvariasan, de határozottan vitatkozni kezdesz. Az utas arca lassan bíborszínűre vált, majd felpattan, és az ülések között elállja az utat. Szerinte a te fajtád tehet mindenről, és ezt most személyesen szeretné megbeszélni veled, mielőtt a vonat beérne.",
107:"A platón helyet szorítasz magadnak a ketrecek között. Az út kátyús, a sofőr lendületes, a libák pedig véleményt formáltak rólad. Ha jól kapaszkodsz, és szerencséd is van, egy darabban érsz a városhatárig. Ha nem, az kizárólag a libákon múlik.",
109:"Egy testes gúnár úgy dönt, hogy a hátizsákod mostantól az övé, és ezt csőrrel is nyomatékosítja. Mire visszaszerzed, a karod tele csípésnyommal, a kekszed pedig odalett. A sofőr a visszapillantóból vigasztal: máskor sokkal barátságtalanabb szokott lenni.",
110:"Feloldod a rollert, és nekilódulsz a körútnak. A szél a hajadba kap, egy pillanatig akciófilm főhősének érzed magad. Aztán jön a lejtő, meghúzod a féket, és kiderül, hogy az inkább csak díszítőelem. Előtted villamossín, bokor és egy rémült virágárus.",
111:"A roller jobbra megy, te egyenesen. A landolás egy sűrű díszbokorban történik, amely sokkal szúrósabb, mint amilyennek látszik. Gallyakkal a hajadban mászol elő. A járókelők tapsolnak, egyikük fel is vette, úgyhogy holnapra valószínűleg híres leszel.",
123:"Sikerül beszuszakolnod magad az ajtó és egy nagybőgő közé. Két megállóig minden rendben, aztán meghallod a mögötted álló hangját: szerinte a Kocka korszakalkotó remekmű, amelyet csak a kevesek értenek. FreddyD szeme rángatózni kezd. A busz lassít a következő megállónál.",
124:"Magabiztosan kihagyod a zsúfolt buszt, mondván, a következő biztosan üresebb lesz. Negyedóra múlva egy kézzel firkált cetliről megtudod, hogy egy óra múlva jön. Nincs mese, lábon kell menned, és a cipőd ma nem erre volt felkészítve.",
125:"Az egyetlen mondatod annyi, hogy „Arra ment!”. Te véletlenül a másik irányba mutatsz, és még el is esel. A rendező talpra ugrik, zsenialitásról beszél, és a saját szendvicsét nyomja a kezedbe. Azt mondja, ilyen őszinte zavart színész nem tud eljátszani.",
127:"Fogcsikorgatva leszállsz, mielőtt olyat mondanál, amit egy buszon nem illik. A hűvös levegő jót tesz, a vérnyomásod lassan visszaáll. Tíz perc sétát buktál, de megőrizted a méltóságodat, és az a mai napon még jól jöhet.",
128:"Megfordulsz, és higgadtan közlöd a véleményedet. A higgadtság nagyjából az első mondat végéig tart. A rajongó szerint te nem értetted meg a filmet, és ezt készséggel elmagyarázza, közvetlen közelről, felgyűrt ingujjal. A busz utasai helyet csinálnak nektek.",
130:"Hat ajtó, hat egyforma kilincs, sehol egy jel. Az egyik a díszlet mögé vezet, a többi ki tudja, hová. Odakintről a rendező hangja szűrődik be: indulhat a felvétel. Jobb lesz gyorsan választanod, és reménykedni, hogy a kellékesek nem voltak túl lelkiismeretesek.",
131:"Feltéped az ajtót, mire a felette egyensúlyozó vödör engedelmesen megbillen. Tetőtől talpig művér borít, ragad, és eperillata van. A statiszták elismerően füttyentenek. Legalább a mozi büféjében senki nem fog tolakodni előtted.",
142:"Megálltok a benzinkúton. A pénztár mellett egy drótkosárban poros DVD-k halmozódnak, rajtuk kézzel írt tábla: minden darab háromszáz forint. Sorter szeme felcsillan, BlackSheep az órára mutat. A tapasztalat azt súgja, hogy az ilyen kosarak mélyén sötét dolgok lapulnak.",
143:"BlackSheep közli, hogy ha már az M5-ön vagytok, adhatna a dolog ötöst. A motor erre kettőt köhög, és leáll. Lehet véletlen egybeesés, de Sorter szerint a kocsinak is van ízlése. A leállósávban álltok, és valakinek tolnia kell.",
144:"Araszoltok a dugóban. Az előttetek álló holland kisbusz hátulján hatalmas New Kids Turbo-matrica virít, az ablakból pedig dübörög a zene. Sorter a fogát szívja. Ez a film régi ellenség, és most karnyújtásnyira gurul előttetek.",
145:"A DVD-halom alján zöld borító bukkan elő: Suburban Sasquatch, díszkiadás, két órányi extrával. Sorter úgy ejti vissza, mintha forró lábas lenne. A benzinkutas megjegyzi, hogy évek óta próbál megszabadulni tőle, és ingyen is nekik adná. Gyorsan távoztok.",
146:"Lihegve toljátok a kocsit, amikor megáll mögöttetek egy autó. Egy pillanatig hálásak vagytok. Aztán kiszáll egy tréningruhás férfi, aki szerint pont az ő útjában fulladtatok le, és ő ezt nem hagyja annyiban. A segítség ma így néz ki.",
148:"Rádudáltok, és BlackSheep a lehúzott ablakon át tömören összefoglalja a filmkritikáját. A kisbusz befékez. Kiszáll egy szőke frizurás, felbőszült rajongó, aki sorról sorra tudja a filmet, és láthatóan a verekedős jeleneteket kedveli a legjobban.",
149:"Lekanyarodtok a földútra. Az első száz méter biztató, aztán a kátyúk akkorák lesznek, mint egy-egy medence, a navigáció pedig elhallgat. A kocsi alja hangosan tiltakozik. Ha a szerencse veletek van, hamar kiértek. Ha nem, sokáig fogjátok emlegetni.",
150:"A hosszabb utat választjátok, és falvakon kanyarogtok keresztül. Egy kerítés mellett idős néni árul meleg rétest, kézzel írt táblával. Időtök nincs rá, de az illat behúz az ablakon. Kettőt kértek, hármat kaptok, és a világ egy percre rendben van.",
152:"A kerekek menthetetlenül elsüllyednek. Egyikőtök tol, a másik gázt ad, és a sár szépen beterít mindent, ami mögötte áll. Félóra küzdelem után kievickéltek, sajgó háttal, barna arccal, de elszántabban, mint valaha.",
153:"Sorter magára ölti a mezt, és méltóságteljesen biccent. Ebben a pillanatban a mozi bejárata előtt kigyullad egy hátsó lámpa, és egy autó kihúzódik. BlackSheep szótlanul beparkol. Nem beszéltek róla, mert vannak dolgok, amelyeket jobb nem firtatni.",
154:"Körbe-körbe jártok a háztömbön, egyre kisebb reménnyel. A negyedik körben bedugtok a kocsit egy gyanús sarokba, és mire visszanéztek, már ott a cédula az ablaktörlő alatt. Nem maradt idő bosszankodni, futni kell.",
163:"A büfés unottan sorolja az árakat, és BlackSheep először ma este nem talál szavakat. Végül összedobjátok, ami a zsebetekben van, és két hatalmas vödör popcornnal tértek vissza. Drága volt, de ostrom alatt nincs jobb útravaló.",
164:"Az egyes teremben a Szeress ha mersz pereg. A vásznon a két főhős már a sokadik kegyetlen játékot játssza egymással, ti pedig egymás karját szorítjátok. Kiút csak a film végén nyílik, hacsak nem tudjátok valahogy megzavarni a vetítést.",
165:"Alig ültök le, a vászon kidudorodik, és kilép belőle a Suburban Sasquatch teljes, rojtos valójában. A jelmez hátán cipzár csillog, a mozgása darabos, a hörgése mintha magnóról szólna. Az ütése viszont sajnos nagyon is valódi.",
166:"A vetítőfülke szűk, a polcokon plafonig tornyosulnak a fémdobozok, a porban lábnyomok. A túlsó falon kis ajtó látszik, a kilincsén kulcs lóg. Egyetlen baj, hogy a legnagyobb torony alatt kell átbújnotok, és az már most is dől egy kicsit.",
167:"Amikor felgyulladnak a lámpák, egymásra néztek, és alig ismertek magatokra. Senki nem szól, BlackSheep még szóviccet sem mond. A jegyszedő részvéttel a kezetekbe nyomja a kulcsot, és azt mondja, ritka, hogy valaki ébren marad a végéig.",
168:"BlackSheep felpattan, és a csend közepén elsüt egy olyan szóviccet, hogy a vászon megremeg. A vetítőgép nyekken egyet, majd füstölve megadja magát. A jegyszedő könnyes szemmel nyújtja a kulcsot, és kéri, hogy ezt soha többé.",
169:"Lábujjhegyen indultok el. Az első két lépés tökéletes, a harmadiknál a padló reccsen, és a tekercsek tornya lassan, méltóságteljesen megindul felétek. Most dől el, hogy kiértek-e alóla, vagy filmtörténelem temet be benneteket.",
171:"A dobozok csattogva zuhannak rátok, a szalagok a nyakatok köré tekerednek. Hosszú percekig bogozzátok magatokat, sajgó vállakkal. Az egyik tekercsen a címke szerint elveszett klasszikus volt. Most már tényleg az.",
173:"Vállat vontok, és elindultok a folyosó közepén. A kockás padló minden lapja más hangot ad, mintha valaki zongorázna rajta. A negyedik lapnál FreddyD azt suttogja, hogy ő szólt. Ekkor valami nagyot kattan alattatok.",
174:"A padló kinyílik, és egy poros raktárban landoltok, régi kartonfigurák és törött székek között. Fájó tagokkal tornyot építetek a kacatokból, és egyesével felhúzzátok egymást. FreddyD egész úton azt motyogja, hogy utálja ezt a filmet.",
175:"Gergő közel hajol, és kiszúrja, hogy a betűtípus, a díszítés és a szereplők sorrendje mind más-más Marvel-plakátot idéz. A kezdőbetűket összeolvasva kirajzolódik az útbaigazítás: a hetes terem, a stáblista után. A többiek elismerően hallgatnak.",
176:"Lefotózzátok a plakátot, de a képen csak üres keret látszik. A büfés közben odalép, halkan megsúgja a terem számát, majd cserébe, kérdés nélkül, elveszi a popcornotokat. Alkunak furcsa, de vitatkozni most nincs idő.",
178:"Sorter a mez ujjával megtörli a homlokát, összegyűr egy popcornos zacskót, és háttal a kukának, félpályányi távolságból eldobja. A zacskó ívben száll, és koppanás nélkül talál be. Az őr sokáig nézi a kukát, aztán némán félreáll.",
179:"Az őr lassan leteszi a kabátját, gondosan összehajtja, és megropogtatja az ujjait. Azt mondja, évek óta várja, hogy valaki megpróbáljon átjutni rajta, és örül, hogy pont ti lesztek azok. A TuneUP az ajtó mögül kuncog.",
181:"Kimondjátok: Végső harcosok. A TuneUP hangosan felnevet, hiszen ilyen film nem létezik. A nevetés aztán elhal, mert a vásznon lassan felirat kezd derengeni, és egy ismerős, mély hang megköszörüli a torkát.",
182:"Sorter a többiek szavába vágva bemondja a Space Jamet. FreddyD a fejét fogja, de már késő, a tipp leadva. A vásznon narancssárga folt jelenik meg, amely lehet kosárlabda, de lehet valami egészen más is.",
183:"Gergő magabiztosan egy Marvel-filmet mond, és indokolja is, három percben. A vásznon vörös fény villan. Lehet a jól ismert stúdiólogó, de lehet egyszerűen a vészkijárat tükröződése. Visszafojtott lélegzettel hajoltok előre.",
184:"A sötétben egyenként gyúlnak ki a betűk. Az első egy V, legalábbis annak látszik, de a vetítő remeg, és a kép elmosódik. A TuneUP csapata előrehajol, ti a széket markoljátok. Most derül ki, ki írta be magát a történelembe.",
186:"Megjelenik egy szürke, kocka alakú szoba, és felhangzik a rendező kommentárja. FreddyD mozdulatlanul bámul maga elé, majd feláll, felveszi a kabátját, és egyetlen szó nélkül kimegy. A verseny eredménye senkit nem érdekel többé. KÍNOS VÉGE.",
189:"Felharsan a holland ordítozás, és a New Kids Turbo címe tölti be a vásznat. A TuneUP diadalmasan ünnepel, ti egyhangúlag kivonultok. A parkolóban, a fényszórók előtt saját filmet forgattok telefonnal, és az jobban sikerül. VERESÉG, DE SZÉP."};
for(const i in L)if(FBN[i])FBN[i].t=L[i];else console.warn("nincs",i);
}
{
const V="szóvicc-arzenál",M="Marvel-lexikon",J="Space Jam-mez",K="Kocka-radar";
for(const k of Object.keys(FBN).filter(k=>k>2)){const x=FBN[k],map={161:201,170:215,180:229};if(x.c)x.c=x.c.map(([a,b,...r])=>[a,map[b]||b,...r]);if(x.luck)x.luck=x.luck.map(b=>map[b]||b)}
const n=(i,t,c,x={})=>FBN[i]={t,...x,c};
const L=(i,t,luck)=>FBN[i]={t,luck};
// Éjfél előtt
n(201,"Az órára néztek: a titkos vetítésig még bő két óra van. Ennyi idő alatt egy átlagos ember megvacsorázik. A Filmbarátok viszont képesek ennyi idő alatt összeveszni egyetlen vágáson. A sarkon egy gyorsétterem világít, mellette egy ódon videotéka, amelyről mindenki azt hitte, hogy évekkel ezelőtt bezárt.",[["Beültök vacsorázni",202],["Bementek a videotékába",203]]);
n(202,"Leültök egy ragacsos asztalhoz. Alig érkezik meg a sült krumpli, máris vita tör ki arról, melyik volt az év legrosszabb filmje. A hangerő olyan gyorsan nő, hogy a szakács kijön a konyhából, fakanállal a kezében, és udvariatlanul érdeklődik, ki fizeti az idegeit.",[["Kifizetitek és megnyugtatjátok",204],["BlackSheep konyhai szóviccekkel békít",205,V]],{pot:1});
n(203,"A videotékában por és régi műanyag szaga fogad. A pult mögött egy szemüveges férfi ül, mintha az utolsó kölcsönző óta nem mozdult volna. Azt mondja, pontosan tudja, miért jöttetek, és ad tanácsot, ha visszahoztok neki egy kazettát, amely a hátsó raktárban lapul.",[["Vállaljátok",206],["Nem értek rá",204]]);
n(204,"Az utcára lépve eleredt az eső. A neonfények szétfolynak az aszfalton, és valahol a távolban egy kutya ugat. Ha most nem indultok vissza, lemaradtok. A rövidebb út egy sötét passzázson át vezet, a hosszabb a kivilágított körúton.",[["A passzázson át",209],["A körúton",210]]);
n(205,"A szakács először meredten néz, aztán a harmadik poénnál térdét csapkodva röhög, és ingyen csomagol egy adag palacsintát az útra. BlackSheep büszkén kihúzza magát. Sorter szerint ez az első alkalom a történelemben, hogy egy szóviccnek haszna volt.",[["Indulás vissza",204]],{pot:1});
L(206,"A raktárban a polcok a plafonig érnek, a lámpa pislákol. A keresett kazetta persze a legfelső sorban van, egy ingatag létra tetején. Valakinek fel kell másznia érte, és a többiek meglepően gyorsan megegyeznek, hogy ez te leszel.",[207,208]);
n(207,"A kazetta a kezedben, a létra egyben, te is. A férfi áhítattal veszi át, majd megsúgja: a titkos teremben soha ne a legkézenfekvőbb tippet mondjátok ki először. Aztán lekapcsolja a villanyt, és mire a szemetek megszokja a sötétet, eltűnik.",[["Vissza az utcára",204]]);
n(208,"A létra kicsúszik alólad, és egy halom romantikus vígjáték között landolsz. A férfi a fejét csóválja, felveszi a kazettát a földről, és tanács helyett csak annyit mond, hogy vigyázzatok magatokra. A hátad még napokig emlékezni fog.",[["Vissza az utcára",204]],{hp:-2});
n(209,"A passzázsban minden kirakat sötét, egy kivételével. Benne régi moziplakátok, előtte pedig egy kapucnis alak, aki jegyet árul a titkos vetítésre, gyanúsan olcsón. Amikor közlitek, hogy már van jegyetek, az arca megkeményedik, és elállja az utat.",[["Utat törtök magatoknak",211]],{foe:["Jegyüzér",7,8]});
n(210,"A körúton forgatag fogad. Egy tévéstáb járókelőket faggat a kedvenc filmjükről, és a mikrofon hirtelen az orrod elé kerül. A riporter mosolyog, a kamera forog, a haverjaid pedig sorban hátralépnek.",[["Gergő tart kiselőadást",212,M],["Sorter a Space Jamről vall",213,J],["Elfuttok a kamera elől",211]]);
n(212,"Gergő belekezd, és tizenöt perccel később még mindig a második fázisnál tart. Az operatőr karja remeg, a riporter sírva kér elnézést, és cserébe egy termosz forró teát ad, csak hagyjátok elmenni.",[["Irány a mozi",214]],{pot:1});
n(213,"Sorter olyan átéléssel beszél, hogy köré gyűlnek az emberek, és a végén tapsvihar tör ki. Egy idős úr meghatottan a kezébe nyom egy zacskó házi pogácsát. A csapat önbizalma soha nem látott magasságba emelkedik.",[["Irány a mozi",214]],{pot:1});
n(211,"Zihálva fordultok ki a mellékutcából. Elázva, megtépázva, de együtt. A mozi felirata ott pislákol előttetek, és úgy tűnik, mintha kacsintana. Senki nem meri megjegyezni, hogy ez hátborzongató.",[["Visszamentek a moziba",214]]);
n(214,"Az ajtóban a jegyszedő int, hogy siessetek. Megtörlitek a cipőtöket, rendbe szeditek magatokat, amennyire lehet, és beléptek. Az éjszaka java még csak most kezdődik.",[["Belépés az előtérbe",161]]);
// A vágószoba
n(215,"A folyosó végén nem a várt ajtó fogad, hanem egy szűk lépcső lefelé. Lent a mozi elfeledett vágószobája terül el: asztalok, ollók, filmszalagok kígyóznak mindenfelé. Az egyik monitor még világít, és rajta a saját legutóbbi adásotok fut, némítva.",[["Megnézitek a monitort",216],["Átkutatjátok az asztalokat",217]]);
n(216,"A felvételen valaki minden alkalommal bekarikázta a tippjeiteket piros filccel. Évekre visszamenőleg. Valaki régóta figyel benneteket, és nem a hangminőség érdekli. FreddyD szerint ez már nem vicces, BlackSheep szerint ez pirossal írva is az.",[["Tovább a szobában",218]]);
n(217,"Az egyik fiókban félig rágott ceruzák, egy kulcscsomó és egy lezárt üdítős rekesz lapul. A kulcsok egyikén biléta lóg: „7”. Zsebre vágjátok, az üdítőt pedig megosztjátok, mert a popcorn sós volt, az éjszaka hosszú.",[["Tovább a szobában",218]],{pot:1});
n(218,"A vágóasztal magától megmozdul. A karján pörgő tekercsekkel egy rozsdás szerkezet emelkedik fel, amely szemlátomást mindent ki akar vágni, ami hosszabb kilencven percnél. A ti adásaitok átlaga ennek a többszöröse.",[["Kikerülitek az asztal alatt",219],["Szembeszálltok vele",220]]);
L(219,"Négykézláb másztok a kábelek között. A gép fölöttetek csattog az ollóival, a por csiklandozza az orrotokat. Egyetlen tüsszentés, és lebuktok.",[221,220]);
n(220,"A szerkezet felbődül, amennyire egy vágóasztal bőgni tud, és az ollóit csattogtatva rátok ront. Itt nincs rendezői változat, csak túlélés.",[["Kikapcsoljátok végleg",221]],{foe:["Vágógép",8,9]});
n(221,"A szoba másik végében két ajtó. Az egyiken kézzel festett felirat: „KIMARADT JELENETEK”. A másikon semmi, csak egy karcolás a kilincs körül, mintha sokan próbálták volna kinyitni nagy sietve.",[["Kimaradt jelenetek",222],["A jelöletlen ajtó",223]]);
n(222,"Bent polcokon sorakoznak mindazok a mondatok, amelyeket valaha kivágtatok az adásból. Ha valaki meghallgatná őket, a podcastnek holnap vége. BlackSheep a zsebébe csúsztat egy tekercset, saját védelmében.",[["Tovább",224]]);
L(223,"Az ajtó mögött vaksötét raktár, a padlón elgurult filmdobozok. Tapogatózva haladtok, egymás vállát fogva.",[224,225]);
n(225,"Valaki rálép egy dobozra, a többiek dominóként dőlnek utána. Mire kikecmeregtek, mindenkinek fáj valamije, és senki nem vállalja, hogy ő kezdte.",[["Feltápászkodtok",224]],{hp:-2});
n(224,"Egy csigalépcső vezet vissza felfelé. Félúton megálltok, mert fentről halk, bársonyos nevetés hallatszik. Ismerős hang, amelyet rajzfilmekből, gonosztevők szájából hallottatok. Aztán csend lesz.",[["A nevetés után mentek",226],["FreddyD radarjára hallgattok",227,K]]);
n(226,"A hang egy kis páholyba csal, ahol csak egy öreg magnó forog. A szalag lejár, sercegni kezd, és a zaj olyan éles, hogy zúg bele a fejetek.",[["Leállítjátok, és tovább",228]],{hp:-1});
n(227,"FreddyD megáll, beleszimatol a levegőbe, és közli, hogy arra kocka alakú csapda szaga van. Kerültök egyet, és a mellékfolyosón egy érintetlen uzsonnás dobozt találtok.",[["Tovább",228]],{pot:1});
n(228,"A lépcső tetején ismét a kockás folyosó fogad, csak most a túlsó végén vagytok. Onnan, ahol álltok, már látszik a plakát fénye.",[["Előre a folyosón",170]]);
// Utolsó próba
n(229,"Mielőtt beléphetnétek, a terem előterében kigyullad egy reflektor. Egy asztalon három boríték, mellettük kártya: „Aki a díjat akarja, ismerje a saját ízlését.” A TuneUP az ajtórésen át leskelődik.",[["Az első borítékot bontjátok",230],["A másodikat",231],["A harmadikat",232]]);
n(230,"A borítékban kérdés: melyik filmet néznétek meg újra büntetésből? Négyen négyfélét mondtok, majd heves vita után egyhangúlag megegyeztek, hogy egyiket sem. A kártya szerint ez a helyes válasz.",[["Tovább",233]]);
n(231,"A borítékból konfetti és egy adag csípős por robban ki. Tüsszögtök, könnyeztek, a TuneUP pedig hangosan kacag az ajtó mögött.",[["Megtörlitek a szemeteket",233]],{hp:-2});
n(232,"A harmadik borítékban egy fénykép: ti négyen, az első adás estéjén, egyetlen mikrofon körül. Hosszan nézitek. Senki nem mond semmit, és ez nálatok ritka. Új erőre kaptok.",[["Tovább",233]],{pot:1});
n(233,"A reflektor átfordul, és egy óriási kartonalak gördül elő: a Nagy Kritikus, aki minden filmre két csillagot ad. A feje helyén pecsét, a keze helyén toll, és mindkettőt fenyegetően lengeti.",[["BlackSheep megpróbálja megnevettetni",234,V],["Nekimentek",235]]);
n(234,"A Nagy Kritikus először csak egy csillagot ad a poénra, aztán kettőt, végül hármat. Ilyet még soha nem tett. A meglepetéstől összecsuklik, mint egy rossz folytatás.",[["Átléptek rajta",236]]);
n(235,"A karton meglepően kemény, a toll meglepően hegyes. Ez a harc a stábok és rendezők nevében is zajlik.",[["Legyűritek",236]],{foe:["Nagy Kritikus",8,8]});
n(236,"A terem ajtaja résnyire nyílik. Bentről hideg levegő csap ki, és a vetítőgép halk zümmögése. Az óra pontosan éjfélt üt.",[["Gergő még egyszer átnézi a jegyeket",237,M],["Azonnal beléptek",238]]);
n(237,"Gergő észreveszi, hogy a jegyek hátoldalán a számok egy dátumot adnak ki: az első közös adásotokét. Bárki is küldte a meghívót, nem ártani akar, hanem emlékezni. Könnyebb szívvel léptek tovább.",[["Beléptek",242]],{pot:1});
L(238,"A küszöbön egy kifeszített kábel húzódik a sötétben.",[239,240]);
n(239,"Az utolsó pillanatban észreveszitek, és sorban átlépitek, mint a profi kémek.",[["Tovább",241]]);
n(240,"Négyen, egymás hegyén-hátán zuhantok be a terembe. A TuneUP tapsol. Méltóságteljesnek nem mondható.",[["Feltápászkodtok",241]],{hp:-1});
n(241,"A sorok között halvány lámpácskák mutatják az utat. Minden lépésnél egy régi filmes emlék jut eszetekbe, és egyre biztosabbak vagytok abban, hogy bármi jön is, együtt nézitek meg.",[["A helyetekre mentek",242]]);
n(242,"Megtaláljátok a neveitekkel jelölt székeket. A karfán pohártartó, benne hideg üdítő. A vetítő felé fordultok, és egyszerre vesztek nagy levegőt.",[["Leültök",180]]);
}
{
const V="szóvicc-arzenál",M="Marvel-lexikon",J="Space Jam-mez",K="Kocka-radar";
for(const k of Object.keys(FBN).filter(k=>k>2)){const x=FBN[k],map={162:301,177:315,229:328};if(x.c)x.c=x.c.map(([a,b,...r])=>[a,map[b]||b,...r]);if(x.luck)x.luck=x.luck.map(b=>map[b]||b)}
const n=(i,t,c,x={})=>FBN[i]={t,...x,c};
const L=(i,t,luck)=>FBN[i]={t,luck};
// A TuneUP előcsatározása
n(301,"A TuneUP nem éri be a fogadással. Az egyikük elővesz egy gyűrött füzetet, és közli, hogy a titkos vetítés előtt illik bemelegíteni: három körös filmes párbaj, itt, a büfépult mellett. A büfés sóhajt, letörli a pultot, és önként jelentkezik zsűrinek, mert úgysincs más dolga.",[["Elfogadjátok a párbajt",302],["Inkább körülnéztek a mozi múzeumában",307]]);
n(302,"Az első kör: idézet nélkül, pusztán elmutogatva kell filmcímet kitaláltatni. BlackSheep vállalja, és olyan hévvel mutogat, hogy leveri a nachos-szószt. Sorter értetlenül bámul, Gergő találgat, FreddyD pedig reméli, hogy nem a Kocka lesz a megfejtés.",[["BlackSheep szóviccben súg",303,V],["Becsülettel mutogattok",304]]);
n(303,"A súgás annyira rossz, hogy a zsűri nem is ismeri fel csalásnak. Az első pont a tiétek. A TuneUP óvást emel, a büfés pedig elutasítja, mert éppen kávét főz.",[["Második kör",305]]);
L(304,"Telik az idő, a homokóra helyett egy popcornos gép pattog. Vagy rátaláltok a címre, vagy a TuneUP nevet utoljára.",[305,306]);
n(306,"Lejárt az idő. A megfejtés Szeress ha mersz volt, és mindannyian megkönnyebbültök, hogy nem kellett kimondani. A pont viszont elúszott, a büszkeség is sajog.",[["Második kör",305]],{hp:-1});
n(305,"A második kör gyorstüzelés: a TuneUP kérdez, ti vágjátok rá a választ. A negyedik kérdés egy szuperhősös stáblista utáni jelenetre vonatkozik, és a TuneUP kapitánya kárörvendően vigyorog.",[["Gergő válaszol",310,M],["Sorter a Space Jamre tereli a témát",311,J],["Vakon tippeltek",312]]);
n(307,"A mozi kis múzeuma egyetlen poros terem, tele kellékekkel. Egy vitrinben gumimaszk, mellette kopott filmes csapó, a sarokban pedig egy embernagyságú viaszfigura, amelynek a tábla szerint fogalmunk sincs, kit kellene ábrázolnia.",[["Megnézitek a csapót",308],["Közelebb mentek a figurához",309]]);
n(308,"A csapón krétával ez áll: „7. jelenet, 1. felvétel – Filmbarátok”. A kréta még porzik. Valaki az imént írta rá. A csapó mögött egy apró üveg energiaital lapul, mintha nektek hagyták volna.",[["Vissza a párbajhoz",305]],{pot:1});
n(309,"A viaszfigura pislant. Aztán nyújtózik egyet, és felháborodva közli, hogy ő itt teremőr, húsz perce aludt el, és ti felébresztettétek. Nem olyan fajta, aki ezt megbocsátja.",[["Lecsillapítjátok",305]],{foe:["Alvó teremőr",7,8]});
n(310,"Gergő a kérdés közepén már válaszol, majd kijavítja magát a kérdést is, mert pontatlanul tették fel. A TuneUP kapitánya lassan becsukja a füzetet. A zsűri állva tapsol, vagyis a büfés felemeli a szemöldökét.",[["Harmadik kör",313]]);
n(311,"Sorter olyan szenvedéllyel kezd a meccsjelenetről beszélni, hogy mindenki elfelejti a kérdést. A zsűri megkönnyezi, és a szabályokra fittyet hányva két pontot ad.",[["Harmadik kör",313]],{pot:1});
n(312,"Rávágtok valamit. Kiderül, hogy az nem is film, hanem egy mosószer. A TuneUP visít a nevetéstől, és ez jobban fáj bármilyen ütésnél.",[["Harmadik kör",313]],{hp:-1});
n(313,"A harmadik körben a TuneUP legnagyobb embere lép elő, felgyűri az ingujját, és közli, hogy a döntő szkander lesz. Senki nem tudja, mi köze ennek a filmekhez, de a zsűri rábólint.",[["Kiálltok ellene",314]],{foe:["Szkanderbajnok",8,8]});
n(314,"A pult nyikorog, a bajnok keze lecsapódik. A TuneUP duzzogva félreáll. Az ősz jegyszedő, aki az egészet a függöny mögül figyelte, elégedetten bólint, és magához int benneteket.",[["Odamentek hozzá",162]]);
// Tony Jay nyomában
n(315,"A hetes terem felé menet egy ajtó mögül ismét meghalljátok azt a mély, bársonyos hangot. Ezúttal tisztán a podcast nevét mondja. Az ajtón kopott tábla: hangstúdió. A kilincs engedelmesen lenyomódik, mintha már vártak volna.",[["Benyittok",316],["Hallgatóztok előbb",317]]);
n(316,"A stúdióban egyetlen mikrofon áll, fölötte ég a piros lámpa. Valaki éppen adásban van, csak senki nem ül a székben. A keverőpulton a csúszkák maguktól mozognak.",[["Átveszitek a mikrofont",318],["Kihúzzátok a kábelt",319]]);
n(317,"Az ajtóra tapasztjátok a fületeket. A hang egy mesét mond négy barátról, akik minden évben veszítenek, mégis minden évben újra nekifutnak. A végét nem halljátok, mert BlackSheep tüsszent, és az ajtó kivágódik.",[["Belestek a terembe",316]]);
n(318,"Leültök, és ösztönösen megszólaltok, ahogy minden héten. Négy hang tölti be a stúdiót, egymás szavába vágva. A lámpa melegebb fénnyel ég, és a pult alól kicsúszik egy fiók, benne frissítő.",[["Megnézitek a fiókot",320]],{pot:1});
n(319,"Rántotok egyet a kábelen, mire az egész kábelköteg felélénkül, és a bokátok köré tekeredik, mint egy sértett kígyófészek.",[["Kiszabadítjátok magatokat",320]],{foe:["Kábelköteg",7,9]});
n(320,"A fiók mélyén egy régi szerepválogatási lista. A tetején a Végső harcosok felirat, alatta négy üres hely a főszereplőknek, és egy megjegyzés: „a megfelelő emberek még nem jelentkeztek”.",[["Beírjátok a neveteket",321],["Visszacsúsztatjátok",322]]);
n(321,"Amint az utolsó név is a papírra kerül, a falon felgyullad egy zöld nyíl. Úgy tűnik, leszerződtetek valamire, aminek a feltételeit senki nem olvasta el.",[["Követitek a nyilat",323]]);
n(322,"Óvatosan visszateszitek. FreddyD szerint ismeretlen papírt aláírni pont úgy kezdődik, mint a rossz filmek. A nyíl helyett csak egy kijárati tábla világít.",[["A kijárat felé",323]]);
L(323,"A folyosón a padló enyhén lejt, és valahonnan egy gördülő filmtekercs dübörög felétek, akkora, mint egy autógumi.",[324,325]);
n(324,"Egy emberként lapultok a falhoz. A tekercs elzúg mellettetek, és csattanva megáll valahol a mélyben.",[["Tovább",326]]);
n(325,"A tekercs elsodorja a lábatokat. Kuglibábuként dőltök, és percekig tart, mire mindenki megtalálja a saját cipőjét.",[["Tovább",326]],{hp:-2});
n(326,"Egy tükörhöz értek. A tükörképetek mögött egy magas, elegáns árnyék áll, és lassan meghajol. Amikor hátrafordultok, nincs ott senki, csak egy névjegykártya a földön: T. J.",[["Felveszitek",327]]);
n(327,"A kártya hátán egy mondat: a hetes terem azé, aki együtt lép be. Zsebre teszitek, és szorosabbra zárjátok a sorokat.",[["Irány a hetes terem",177]]);
// A kihagyott szünet
n(328,"A terem előtt váratlanul felgyulladnak a lámpák, és egy gépi hang közli, hogy technikai okok miatt negyedórás szünet következik. Az ajtó bezárul. A TuneUP a túloldalon rekedt, ti pedig egy elfeledett társalgóban.",[["Leültök pihenni",329],["Kerestek másik bejáratot",332]]);
n(329,"A süppedős kanapén végre mindenki kifújja magát. Valaki felhozza a legelső adást, amelyet rossz mikrofonbeállítással vettetek fel, és csak a zúgás hallatszott. Nevettek, amíg a könnyetek ki nem csordul.",[["Még egy történet",330],["Elég a múltból",331]],{pot:1});
n(330,"A következő történet egy tippszelvényről szól, amelyet valaki a pizzás dobozzal együtt kidobott. Máig vitatott, ki volt. A vita most is kirobban, és egy párna eltalálja a mennyezeti lámpát.",[["Békét kötöttök",331]]);
n(331,"Felálltok, kinyújtóztok, és megfogadjátok, hogy ma este bármi történik, nem egymást okoljátok. A fogadalom várhatóan reggelig tart.",[["Vissza az ajtóhoz",336]]);
n(332,"A társalgó mögött karbantartói járat kanyarog. Csövek sziszegnek, a plafon alacsony, és Sorter minden második lépésnél beveri a fejét.",[["Balra",333],["Jobbra",334]]);
n(333,"Balra egy raktárba jutottok, ahol a régi büfés tartalékai porosodnak. Az üdítők még jók, a csokit jobb nem vizsgálni.",[["Visszamentek",336]],{pot:1});
n(334,"Jobbra a vetítőgép gépháza zúg. Az öreg gépész felnéz, és sértődötten közli, hogy ide idegennek tilos, majd előkap egy hosszú nyelű csavarkulcsot.",[["Meggyőzitek",336]],{foe:["Mogorva gépész",8,9]});
n(336,"Az ajtó még zárva. Mellette régi számzár, fölötte felirat: „Hány filmet láttatok együtt?” Senki nem vezette a listát, csak nagyjából.",[["Gergő kiszámolja",337,M],["Bemondtok egy nagy számot",338]]);
n(337,"Gergő ujjain számol, majd a cipőfűzőin is. A zár kattan. Állítása szerint egyetlen filmet sem hagyott ki, még azokat sem, amelyeket mindenki más átaludt.",[["Tovább",339]]);
L(338,"Bemondtok egy hatalmas számot. A zár gondolkodik rajta.",[339,335]);
n(335,"A zár szerint ez hazugság, és egy rugós boxkesztyű vágódik ki a falból. Másodszorra szerényebben tippeltek.",[["Új számot mondtok",339]],{hp:-2});
n(339,"A szünet véget ér, a lámpák elhalványulnak. A TuneUP kócosan, porosan kerül elő egy szellőzőből, és úgy tesznek, mintha ez lett volna a terv.",[["Egymás szemébe néztek",340]]);
n(340,"Egy pillanatra elfelejtitek a versenyt. Ők is ugyanazért jöttek: mert szeretik a filmeket, még a rosszakat is. Aztán a kapitányuk kinyújtja a nyelvét, és a pillanat elmúlik.",[["Jöhet a döntő",229]]);
}
{
const V="szóvicc-arzenál",M="Marvel-lexikon",J="Space Jam-mez",K="Kocka-radar";
for(const k of Object.keys(FBN).filter(k=>k>2)){const x=FBN[k];if(x.c)x.c=x.c.map(([a,b,...r])=>[a,b===180?401:b,...r])}
const n=(i,t,c,x={})=>FBN[i]={t,...x,c};
const L=(i,t,luck)=>FBN[i]={t,luck};
// Az utolsó tekercs
n(401,"Alighogy leültök, a vetítő köhög egyet, és elhallgat. A sötétben valaki felkiált a gépházból: eltűnt az utolsó tekercs. Film nélkül nincs megfejtés, megfejtés nélkül nincs győzelem, és a TuneUP máris azt javasolja, hogy a döntetlen nekik kedvez.",[["A gépházba rohantok",402],["Átkutatjátok a nézőteret",403]]);
n(402,"A gépházban az orsó üresen forog. A padlón ragacsos lábnyomok vezetnek két irányba: az egyik a ruhatár felé, a másik fel a tetőre, ahonnan hideg levegő csap le.",[["A ruhatár felé",404],["Fel a tetőre",412]]);
n(403,"A sorok között négykézláb tapogatóztok. Rágógumi, aprópénz, egy magányos zokni. Sorter talál egy félig teli vödör popcornt, és kijelenti, hogy ez is eredmény.",[["Irány a gépház",402]],{pot:1});
n(404,"A ruhatárban száz elhagyott kabát lóg, pedig rajtatok kívül alig van vendég az épületben. A kabátok között valami mozog.",[["FreddyD radarja megtalálja a rejtekajtót",406,K],["Átfurakodtok a kabátokon",405]]);
L(405,"A kabátok egyre sűrűbbek, a naftalin szaga fojtogató.",[406,407]);
n(407,"Egy vállfaerdő zúdul rátok. Mire kiszabadultok, BlackSheep egy női bundát visel, és nem hajlandó róla beszélni.",[["Tovább",406]],{hp:-2});
n(406,"A kabátsor mögött ajtó nyílik a személyzeti folyosóra. A falon beosztás: éjféli műszak, egyetlen név, ceruzával: Károly.",[["Követitek a folyosót",408]]);
n(408,"A folyosó végén kis szoba, benne kávéfőző, amely még meleg, és egy fotel, amely még őrzi valakinek a formáját. Az asztalon rejtvényújság, az utolsó sor kitöltetlen: „Ami a film végén jön, és csak a türelmesek látják.”",[["Beírjátok: stáblista utáni jelenet",409,M],["Beírjátok: vége",410]]);
n(409,"Gergő habozás nélkül írja be. A rejtvényújság alól kicsúszik egy kulcs, rajta kis cédula: „Jó válasz. A filmet a tetőn keresd.”",[["Fel a tetőre",412]],{pot:1});
n(410,"A fotel rugója nagyot pattan, mintha helytelenítene. Kulcs nincs, a tetőre a rozsdás tűzlétrán kell felmennetek.",[["Ki a tűzlétrára",411]]);
L(411,"A létra nyikorog, a szél belekap a kabátotokba.",[412,413]);
n(413,"Egy foka letörik. A lábszáratok bánja, de sikerül megkapaszkodni.",[["Felhúzzátok magatokat",412]],{hp:-2});
n(412,"A tetőről egész Budapest látszik. A lámpák úgy ragyognak, mint egy drága nyitójelenetben. A kémény mellett ott a fémdoboz, csakhogy egy hatalmas, borzas galamb ül rajta, és láthatóan sajátjának tekinti.",[["Elzavarjátok",414],["Popcornnal csalogatjátok el",415]]);
n(414,"A galamb nem ijedős. Felborzolja a tollát, és támadásba lendül, mögötte az egész rokonság.",[["Megszerzitek a dobozt",416]],{foe:["Tetőgalamb",7,8]});
n(415,"A galamb mérlegeli az ajánlatot, majd méltóságteljesen arrébb sétál. Békés megoldás, a mai estén az első.",[["Felveszitek a dobozt",416]]);
n(416,"A dobozon felirat: „Utolsó tekercs. Csak együtt nyitható.” Négy kis kallantyú van rajta, mind a négy sarkán egy.",[["Egyszerre nyomjátok meg",417]]);
n(417,"A kallantyúk kattannak. A tekercs mellett egy boríték, benne kézzel írt levél: a feladó évekig hallgatta az adásaitokat egy kórházi ágyon, és azt írja, ti tartottátok benne a lelket. Sokáig senki nem tud megszólalni.",[["Visszaindultok a tekerccsel",418]],{pot:1});
n(418,"A lefelé vezető úton a TuneUP kapitánya állja el a lépcsőt. Ha nincs film, nincs verseny, és ha nincs verseny, az eddigi eredmény számít. A doboz után nyúl.",[["Sorter kicselezi, mint a pályán",420,J],["BlackSheep lefegyverzi egy szóviccel",420,V],["Megvéditek a tekercset",419]]);
n(419,"Dulakodás a lépcsőfordulóban. A dobozt úgy szorítjátok, mint az első Oscar-szobrot, amelyet helyesen tippeltetek volna meg.",[["A tekercs nálatok marad",420]],{foe:["TuneUP-kapitány",8,9]});
n(420,"A kapitány lihegve leül a lépcsőre. Halkan bevallja, hogy ők is meghallgatják minden adásotokat, csak ezt soha nem mondanák ki. Aztán megkéri, hogy ezt felejtsétek el.",[["Magatokkal hívjátok",421],["Otthagyjátok duzzogni",422]]);
n(421,"Meglepődve feltápászkodik, és segít vinni a dobozt. Cserébe átnyújt egy üveg frissítőt. A rivalizálás megmarad, de ma éjjel fegyverszünet van.",[["Vissza a terembe",423]],{pot:1});
n(422,"Ott marad, és motyog valamit a jövő évi bosszúról. Ti fütyörészve mentek tovább.",[["Vissza a terembe",423]]);
n(423,"A gépházban remegő kézzel fűzitek be a szalagot. Gergő az irányt mutatja, Sorter tartja az orsót, BlackSheep magyaráz, FreddyD pedig ellenőrzi, hogy nem kocka alakú-e valami.",[["Elindítjátok a gépet",424]]);
n(424,"A vetítő felzümmög. A fénycsóva átszeli a termet, a vásznon pereg a visszaszámlálás: öt, négy, három.",[["Visszarohantok a székekhez",425]]);
n(425,"Lihegve huppantok le. Az ősz jegyszedő leoltja az utolsó lámpát, és mielőtt eltűnne, visszaszól: most tippeljetek okosan.",[["Jöhet a döntő",180]]);
}
{
const V="szóvicc-arzenál",M="Marvel-lexikon",J="Space Jam-mez",K="Kocka-radar";
for(const k of Object.keys(FBN).filter(k=>k>2)){const x=FBN[k],map={214:501,221:514,423:527};if(x.c)x.c=x.c.map(([a,b,...r])=>[a,map[b]||b,...r]);if(x.luck)x.luck=x.luck.map(b=>map[b]||b)}
const n=(i,t,c,x={})=>FBN[i]={t,...x,c};
const L=(i,t,luck)=>FBN[i]={t,luck};
// Az éjszakai piac
n(501,"A mozi előtti téren időközben éjszakai piac nyílt. Lángosillat száll, egy verklis hamisan tekeri a kart, és az egyik standon filmes relikviákat árulnak gyanúsan olcsón. A vetítésig még van egy kis idő, a zsebetekben pedig néhány gyűrött bankjegy.",[["A relikviás standhoz mentek",502],["A lángososhoz",504],["A jóslógéphez",506]]);
n(502,"Az árus szerint nála minden eredeti: a kosárlabda, amely egyszer állítólag egy rajzfilmben szerepelt, egy szuperhős köpenye, amely gyanúsan hasonlít egy függönyre, és egy szürke dobókocka.",[["Sorter megvizsgálja a labdát",503,J],["Alkudozni kezdtek",503],["Otthagyjátok",507]]);
n(503,"Hosszas alkudozás után az árus feladja, és ajándékba ad egy üveg frissítőt, csak vigyétek el innen a hangoskodást. A labdáról közben lekopik a festék.",[["Tovább a téren",507]],{pot:1});
n(504,"A lángosos sorban előttetek egy hegynyi ember áll, és éppen az utolsó fokhagymás adagot kéri. BlackSheep megjegyzi, hogy ez bizony fokozott helyzet. A hegynyi ember megfordul, és nem nevet.",[["Elnézést kértek, de határozottan",505]],{foe:["Éhes óriás",8,8]});
n(505,"Az óriás tisztelettel bólint: ritkán áll ki érte bárki. Megfelezi veletek a lángost, és még tejfölt is tesz rá.",[["Tovább a téren",507]],{pot:1});
n(506,"A jóslógépbe bedobtok egy érmét. A műanyag varázsló szeme felvillan, és egy kártyát köp ki: „Aki siet, a végét látja előbb.” Senki nem érti, de FreddyD szerint ez akkor is jobb, mint a Kocka forgatókönyve.",[["Tovább a téren",507]]);
L(507,"A tér sarkán céllövölde működik. A fődíj egy plüss oroszlán, a céltáblák pedig apró filmtekercsek. A gazdája fennhangon hirdeti, hogy még soha senki nem nyert.",[508,509]);
n(508,"Mind a három tekercs eldől. A gazda elsápad, átadja az oroszlánt, és mellé egy italt, hogy ne meséljétek el senkinek.",[["Indulás tovább",510]],{pot:1});
n(509,"A lövés a gazda kalapját viszi le. A békés céllövöldés hirtelen egyáltalán nem békés.",[["Rendezitek a kárt",510]],{foe:["Céllövöldés",7,8]});
n(510,"Egy padon idős házaspár vitatkozik arról, hogy egy régi filmben a kutya a végén hazatér-e. Titeket kérnek döntőbírónak, mert úgy néztek ki, mint akik értenek hozzá.",[["Gergő eldönti a kérdést",511,M],["Őszintén bevalljátok, hogy nem tudjátok",512]]);
n(511,"Gergő olyan magabiztosan felel, hogy a házaspár azonnal kibékül, pedig a válasz semmiben sem függ össze a Marvellel. A néni süteményt csomagol nektek.",[["Vissza a mozihoz",513]],{pot:1});
n(512,"A házaspár most már rátok haragszik, és közösen. Legalább őket összehoztátok.",[["Vissza a mozihoz",513]]);
n(513,"A mozi toronyórája üt egyet. A piac árusai pakolni kezdenek, és mire hátranéztek, a tér üres, mintha soha ott sem lett volna senki.",[["A mozi ajtaja felé",214]]);
// A díszletraktár
n(514,"A két ajtó mögött ugyanaz tárul elétek: egy óriási díszletraktár. Papírmasé sziklák, egy űrhajó fele, egy teljes vadnyugati kocsma homlokzata. A túlsó végén halvány zöld fény jelzi a kijáratot.",[["A vadnyugati utcán át",515],["Az űrhajón keresztül",519]]);
n(515,"Alig léptek a kocsma elé, egy kellékbábu cowboy fordul felétek, és gépi hangon párbajra hív. A szerkezet rozsdás, de a reflexei meglepően jók.",[["Elfogadjátok",516],["BlackSheep lovas szóviccel válaszol",517,V]]);
n(516,"A cowboy nem a pisztolyát rántja elő, hanem nekiront. Úgy látszik, a forgatókönyvet rég elfelejtette.",[["Leszerelitek",517]],{foe:["Cowboybábu",8,8]});
n(517,"A bábu megáll, megemeli a kalapját, és csikorogva félreáll. A kalapjában egy elfeledett kulacs lapul.",[["Tovább",518]],{pot:1});
L(518,"A kocsma mögött egy instabil díszletfal billeg.",[523,522]);
n(519,"Az űrhajó belsejében villogó gombok és kartonból készült pilótaülések. Sorter azonnal beül a kapitány helyére. A piros gombon ez áll: semmiképp.",[["Megnyomjátok",520],["Ellenálltok a kísértésnek",521]]);
n(520,"Füstgép sistereg, a hajó rázkódik, és egy lámpa a nyakatokba esik. A felirat igazat mondott.",[["Kimásztok",521]],{hp:-2});
n(521,"A zsilipajtó mögött egy zöld bőrű jelmezes statiszta alszik, aki riadtan felugrik, és azt hiszi, a fizetését akarjátok elvinni.",[["Megnyugtatjátok",523]],{foe:["Riadt földönkívüli",7,7]});
n(522,"A fal rátok borul. Szerencsére papírból van, csak a tartóléce kemény.",[["Kikecmeregtek",523]],{hp:-2});
n(523,"A raktár közepén egy rendezői szék áll, rajta egy megsárgult forgatókönyv. A címlapján a ti neveitek, az utolsó oldala üres.",[["Megírjátok a végét",524],["Nem nyúltok hozzá",525]]);
n(524,"Négyen négyféle befejezést javasoltok, végül az nyer, amelyikben senki nem hal meg, és senki nem ébred fel, hogy csak álom volt. A zöld fény mintha erősebben világítana.",[["A fény felé",526]],{pot:1});
n(525,"Bölcs döntés: ismeretlen forgatókönyvvel még soha senki nem járt jól.",[["A fény felé",526]]);
n(526,"A zöld fény egy szűk ajtót világít meg, mögötte megint a mozi ismerős folyosója.",[["Tovább",221]]);
// A vetítés előtti percek
n(527,"Mielőtt befűznétek a szalagot, észreveszitek, hogy az eleje elszakadt. Ragasztani kell, különben az első perc után az egész a padlón köt ki. A gépház fiókjaiban minden van, csak ragasztószalag nincs.",[["Átkutatjátok a ruhatárat",528],["Megkéritek a büfést",531]]);
n(528,"A ruhatár pultja alatt talált tárgyak halmaza. Esernyők, fél pár kesztyűk, egy műfogsor, és végre egy tekercs ragasztó, rajta egy alvó macska.",[["Óvatosan kihúzzátok",529],["Arrébb teszitek a macskát",530]]);
L(529,"Lassan, centiről centire.",[533,530]);
n(530,"A macska ezt nem hagyja szó nélkül. Felfújja magát, és úgy támad, mint akinek a fél életét elvették.",[["Megszerzitek a ragasztót",533]],{foe:["Ruhatári macska",7,7]});
n(531,"A büfés cserébe azt kéri, mondjátok meg neki, melyik volt valaha a legjobb film. Csapda ez is: ha rosszul feleltek, nincs ragasztó.",[["Egyenként válaszoltok",532],["Azt mondjátok: amit ő szeret",533]]);
n(532,"Negyedórás vita tör ki, a büfés pedig a végén fejfájással a kezetekbe nyomja a ragasztót, csak maradjatok csendben.",[["Vissza a gépházba",533]],{hp:-1});
n(533,"Ragasztó a kézben. Visszafelé a lépcsőházban kialszik a villany.",[["Telefonnal világítotok",534],["Sötétben tapogatóztok",535]]);
n(534,"A fénykörben egy falfirka tűnik elő: Károly itt járt, 1989. Alatta ugyanazzal a kézírással: és holnap is.",[["Tovább",536]]);
n(535,"Valaki lelép egy fokot, a többiek pedig követik, csak nem szándékosan.",[["Feltápászkodtok",536]],{hp:-2});
n(536,"A gépházban a ragasztás a legkényesebb művelet. Valakinek biztos keze kell legyen.",[["Gergő ragaszt",537],["Sorter ragaszt",537],["BlackSheep magyarázza, ti ragasztotok",537]]);
L(537,"A szalag vége a helyére illeszkedik. Vagy mégsem?",[539,538]);
n(538,"Ferdén sikerült, az ujjaitok összeragadtak. Másodszorra, kisebb szőrtelenítés árán, tökéletes.",[["Kész",539]],{hp:-1});
n(539,"A ragasztás tart. Egy pillanatig büszkén nézitek, mintha ti rendeztétek volna az egész filmet.",[["Befűzitek",540]],{pot:1});
n(540,"Minden a helyén. A kar a kezetekben, az éjszaka utolsó akadálya elhárult.",[["Jöhet a gépház",423]]);
}
{ // logikai javítások
const T=(i,t)=>FBN[i].t=t,C=(i,to,label)=>FBN[i].c.forEach(c=>{if(c[1]===to)c[0]=label});
T(160,"Ott álltok végre együtt a mozi előtt. Gergő Szegedről, FreddyD a város túlfeléről, Sorter és BlackSheep Kecskemétről, mindenki a maga kalandjával a háta mögött. A neonfelirat fele nem ég, a kirakatban egyetlen plakát lóg: éjféli titkos vetítés, a cím helyén kérdőjel. A megkönnyebbülés nagy, csakhogy az ajtó még zárva van, és a gyomrotok hangosan jelzi, hogy egész úton alig ettetek.");
C(160,201,"Elütitek az időt a környéken");
T(513,"A mozi toronyórája tizenegyet üt. A piac árusai pakolni kezdenek, és mire hátranéztek, a tér üres, mintha soha ott sem lett volna senki. A mozi ajtaja mögött végre fény gyullad.");
T(214,"Az ajtó kinyílik, egy ősz jegyszedő int, hogy siessetek. Megtörlitek a cipőtöket, rendbe szeditek magatokat, amennyire lehet, és átléptek a küszöbön. Az éjszaka java még csak most kezdődik.");
T(314,"A pult nyikorog, a bajnok keze lecsapódik. A TuneUP duzzogva félreáll. Az ősz jegyszedő, aki az egészet a függöny mögül figyelte, elégedetten bólint, és magához int benneteket.");
T(162,"A jegyszedő, aki beengedett titeket, most közelebb hajol. Halkan elmondja, hogy a titkos teremhez három vetítésen keresztül vezet az út, és eddig még senki nem ért a végére épp ésszel. Választhattok: az egyes teremben romantikus szenvedés fut, a kettesben erdei rém, a vetítőfülke pedig sötét és csendes.");
T(514,"A vágószoba egyik ócska polca elfordul, és mögötte egy óriási díszletraktár tárul elétek. Papírmasé sziklák, egy űrhajó fele, egy teljes vadnyugati kocsma homlokzata. A túlsó végén halvány zöld fény jelzi a továbbvezető utat.");
T(526,"A zöld fény egy szűk ajtót világít meg. Kiléptek rajta, és a vágószoba túlsó végén találjátok magatokat, a díszletek mögöttetek maradtak.");
C(178,180,"Irány a terem");C(179,180,"Irány a terem");
for(const i of [178,179])FBN[i].c.forEach(c=>{if(c[0]==="Bementek"||c[0]==="Irány a terem")c[0]="Irány a terem ajtaja"});
T(406,"A kabátsor mögött ajtó nyílik a személyzeti folyosóra. A falon megsárgult beosztás lóg: éjféli műszak, egyetlen név, ceruzával: Károly. A dátum több mint harminc éves, a ceruzanyom mégis frissnek látszik.");
}
