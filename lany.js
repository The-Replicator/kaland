// Lányoknak: Három üzenet
{
const N={},Z="Zsófi barátsága",M="női megérzés",V="éles nyelv";
const n=(i,t,c,x={})=>N[i]={t,...x,...(c?{c}:{end:1})};
const L=(i,t,luck)=>N[i]={t,luck};
n(1,"BEVEZETÉS\n\nHuszonegy éves vagy, és Debrecenben jársz egyetemre. A napjaid vizsgákból, automatás kávéból és a kollégiumi szoba nyikorgó székéből állnak. A szerelmi életed nagyjából annyira izgalmas, mint a statisztika előadás.\n\nEz ma este megváltozik. A Vaskapu, a kedvenc magyar rockzenekarod koncertet ad a városban, és a szobatársad, Zsófi, már két jeggyel lobogtatja a levegőt. Még nem sejted, hogy hajnalra három fiú neve lesz a telefonodban, és egyikük sem lesz egyszerű eset.\n\nA döntéseid és a szerencséd határozzák meg, kivel, vagy kivel nem végződik a történet. Lapozz!",[["Készülődni kezdesz",2]]);
n(2,"A szekrényed előtt állsz, a ruhák fele már az ágyon hever. Zsófi türelmetlenül dobol az ajtófélfán, és közli, hogy a villamos tizenkét perc múlva indul. A fekete bőrdzseki vagány, a virágos ruha viszont olyan, amiben mindig szerencséd van.",[["A bőrdzsekit választod",3],["A virágos ruhát veszed fel",4]]);
n(3,"A bőrdzsekiben úgy érzed magad, mint aki bármit elintéz. A villamoson egy idősebb néni is elismerően bólint. Zsófi szerint ma este senki nem mer majd beléd kötni. Téved.",[["Irány a koncert",5]]);
n(4,"A virágos ruha lengedez a huzatban, és a tükörképed rád mosolyog. Zsófi azt mondja, olyan vagy, mint egy indie dal refrénje. A villamos ablakában az esti Debrecen fényei suhannak el.",[["Irány a koncert",5]]);
n(5,"A klub zsúfolt, a levegő meleg és sűrű. Amikor az első gitárakkord megszólal, a tömeg egyszerre lendül meg. A pult felé sodródsz, Zsófit elveszíted, és egy magas, borostás srác vállának csapódsz. A pólóján a zenekar legelső turnéja szerepel.",[["Bocsánatot kérsz, és beszélgetni kezdtek",6],["Beljebb furakodsz a színpad felé",7]]);
n(6,"Bencének hívják. Miskolcról vonatozott le, csak a koncert miatt, és hajnalban indul vissza. Úgy beszél a dalokról, mintha a saját naplójából idézne, de egyetlen sort sem mond ki, csak a szemével. Mielőtt visszanyeli a tömeg, elkéri a neved, hogy megkereshessen.",[["A színpad felé indulsz",7]]);
n(7,"Az első sorok előtt egy kapatos óriás lökdösődik, és éppen feléd tántorog, sörrel a kezében. A biztonságiak messze vannak.",[["Megvéded a helyed",9],["Ügyesen kicselezed",8]]);
L(8,"Egy gyors oldallépés, és a többi a szerencsén múlik.",[10,11]);
n(9,"A fickó szerint a hely az övé, mert ő már 2009-ben is itt állt. Szerinted ez nem érv.",[["Rendet teszel",10]],{foe:["Tolakodó óriás",6,6]});
n(11,"A sör a nyakadban landol. A hajad ragad, a méltóságod csepeg. Zsófi a semmiből kerül elő egy csomag zsebkendővel.",[["Megtörölközöl",10]],{hp:-2});
n(10,"A ráadás alatt valaki melléd lép, és halkan a füledbe énekli a refrént. Marci az, sötét göndör hajjal, féloldalas mosollyal. Beszélgettek három percet, mégis olyan, mintha ismernétek egymást. Aztán azt mondja: „Én ritkán írok. De akkor nagyon.” És eltűnik.",[["Hazafelé indultok",12]]);
n(12,"Éjjel egykor a telefonod rezeg. Ismeretlen név: Dani. „Láttalak a koncerten. Te voltál, aki végig úgy énekelt, mintha egyedül lenne.” Hajdúszoboszló mellett lakik, írja. Nem emlékszel rá egyáltalán.",[["Válaszolsz neki",13],["Előbb megmutatod Zsófinak",14]]);
n(13,"Dani gyorsan és viccesen ír, minden mondatodra van válasza. Hajnali háromig beszélgettek a kedvenc albumokról. Csak egy dolog furcsa: tudja, hogy Zsófival voltál, pedig a nevét nem említetted.",[["Elalszol mosolyogva",15]]);
n(14,"Zsófi a párnája alól pislog a kijelzőre. Egy pillanatra megmerevedik, aztán vállat von: „Biztos valami rajongó. Aludj.” A hangja túl gyors volt. Ezt megjegyzed magadnak.",[["Lefekszel",15]]);
n(15,"Két héttel később a napjaid már üzenetek körül forognak. Bence reggelente vonatfotót küld Miskolcról. Dani esténként hív. Marci hallgat, pontosan úgy, ahogy ígérte. Aztán Bence megkérdezi: nem látogatnád meg hétvégén?",[["Vonatra ülsz Miskolcra",16],["Danival találkozol Szoboszlón",22],["Tanulsz a vizsgára",28]]);
n(16,"A vonat Nyíregyháza felé döcög, te pedig ötödször igazítod meg a hajad a mosdó karcos tükrében. Mi van, ha élőben kínos lesz? Mi van, ha egész hétvégén az időjárásról beszéltek?",[["Megérkezel Miskolcra",17]]);
n(17,"Bence az állomáson vár egy papírzacskó friss pogácsával. Felvisz az Avasra, onnan mutatja meg a várost, és olyan természetesen fogja meg a kezed, mintha évek óta csinálná. Ekkor csörren a telefonja. A kijelzőn: Vivi, szívvel.",[["Rákérdezel",18],["Úgy teszel, mintha nem láttad volna",19]]);
n(18,"Bence nem köntörfalaz: Vivi a volt barátnője, a szívet pedig elfelejtette törölni. Még mindig hívogatja. A szemedbe néz, és azt mondja, téged várt ezen a hétvégén, nem őt.",[["Hiszel neki",20]]);
n(19,"Mosolyogsz, de a pogácsa hirtelen száraz lesz a szádban. Egész délután a telefonját figyeled, ő pedig észreveszi, és nem érti, mi történt.",[["Telik a nap",20]],{hp:-2});
n(20,"Este egy kis kocsmában ültök, amikor betoppan egy vörös hajú lány, és egyenesen az asztalotokhoz jön. „Szóval te vagy az új” – mondja Vivi, és leül, mintha meghívták volna.",[["Éles nyelvvel visszavágsz",21,V],["Megpróbálod higgadtan kezelni",29]]);
n(21,"Egyetlen mondatod olyan pontos, hogy a szomszéd asztalnál megtapsolják. Vivi elvörösödik, fogja a táskáját, és távozik. Bence úgy néz rád, mintha most látna először igazán.",[["Visszamész Debrecenbe",28]]);
n(29,"Vivi hosszasan mesél a közös nyaralásaikról, te pedig a poharadat forgatod. Nem adod fel a helyed, de ez a kör lelkileg kimerítő.",[["Kitartasz",28]],{foe:["Vivi, a volt barátnő",7,7]});
n(22,"A szoboszlói strand előtti padon vársz. Dani késik, aztán befut biciklivel, lihegve. Jóképű, kedves, és valahonnan ismerős a mosolya. Egy családi fotóról talán?",[["Fagyiztok, és faggatod",23],["Csak élvezed a napot",24]]);
n(23,"Apránként elejt egy nevet: az unokatestvérét Zsófinak hívják. A te Zsófidnak. A fagyi lecsöppen a cipődre, miközben összeáll a kép.",[["Hazamész, és számon kéred Zsófit",25]]);
n(24,"Csodás délután: nevettek, sétáltok, a naplementében majdnem megcsókol. Aztán a telefonján felvillan egy üzenet Zsófitól: „Na, bevált a duma?” Elkaptad a sort, mielőtt elfordította.",[["Hazamész, és számon kéred Zsófit",25]]);
n(25,"Zsófi a koleszszobában ül, és már az arcodról tudja. Bevallja: ő adta meg a számod, és ő súgta, mit írjon. Dani sosem látott a koncerten. Zsófi azt mondja, csak azt akarta, hogy végre történjen veled valami.",[["Megbocsátasz neki",26],["Dühösen kiviharzol",27]]);
n(26,"Hosszú, sírós beszélgetés lesz belőle kakaóval. Dani is ír: a terv Zsófié volt, de a hajnali beszélgetések az övéi voltak, mind igaz. Most már te döntesz.",[["Visszamész a vizsgaidőszakba",28]],{item:Z,pot:1});
n(27,"Egész este a Nagyerdőben sétálsz. A dühöd lassan szomorúsággá szelídül, és a lábad is megfázik.",[["Visszakullogsz a koleszba",28]],{hp:-2});
n(28,"Vizsgaidőszak. A könyvtárban a tételeid fölött bóbiskolsz, amikor pontosan egy hónappal a koncert után rezeg a telefon. Marci. „Mondtam, hogy ritkán írok. Holnap este, Nagytemplom, nyolckor.”",[["Előbb átmész a vizsgán",30],["Azonnal igent mondasz",31]]);
L(30,"A professzor kihúzza helyetted a tételt.",[32,31]);
n(32,"Jeles! Az egész folyosó hallja az örömkiáltásod. Felszabadultan, fejedet magasra tartva indulsz a találkára.",[["Nagytemplom, nyolc óra",33]],{pot:1});
n(31,"A gondolataid Marci körül járnak, minden más elmosódik. A találkozó előtt kapkodva öltözöl.",[["Nagytemplom, nyolc óra",33]]);
n(33,"Marci a lépcsőn ül gitártokkal. Elmondja, hogy turnéval utazik, a Vaskapu technikusa, és egy évben egyszer van hosszabban itthon. Nem ígér semmit, csak ezt az estét. Aztán átnyújt egy dalszöveges füzetet, az első lapon a koncert dátuma.",[["Belelapozol",34],["Megkérdezed, mit akar tőled",35]]);
n(34,"A dalok egy lányról szólnak, aki úgy énekel, mintha egyedül lenne. Ugyanez a mondat állt Dani első üzenetében. Valaki valakitől kölcsönzött, és nem tudod, ki kitől.",[["Rákérdezel",35]],{item:M});
n(35,"Marci elkomolyodik: januárban fél évre külföldre megy. Ekkor rezeg a telefonod kétszer egymás után. Bence: „Itt vagyok Debrecenben.” Dani: „Beszélnünk kell, most.”",[["A megérzésedre hallgatsz",36,M],["Mindhármukat egy helyre hívod",37],["Kikapcsolod a telefont",40]]);
n(36,"Valami belül pontosan tudja: a mondat Danitól származik, ő írta meg Zsófinak, Zsófi pedig elejtette Marci előtt a pultnál. A fiúk nem hazudtak, csak egy kis város túl kicsi. Most már a szíved szerint dönthetsz.",[["Bencét választod",41],["Danit választod",42],["Marcit választod",43]]);
n(37,"A Csapó utcai kávézóban három fiú ül egy asztalnál, és senki nem iszik. A csendet vágni lehet. Mindhárman rád néznek.",[["Őszintén elmondod, mit érzel",38],["Viccel próbálod oldani",39]]);
L(38,"Mély levegő, és remélni, hogy jól fogadják.",[36,39]);
n(39,"A mondatod rosszul sül el. Bence feláll, Dani a plafont bámulja, Marci a gitártokot babrálja. A kávéd kihűl.",[["Próbálod menteni",44]],{hp:-3});
n(40,"Csend. Másnap reggel tizenhét nem fogadott hívás helyett mindössze egy üzenet vár, Zsófitól: „Gyere le, hoztam reggelit.”",[["Lemész",45]]);
n(44,"Végül egyedül maradsz a számlával. Az eső elered, mire az utcára lépsz.",[["Hazaindulsz",45]]);
n(41,"Bence a Nagyállomáson mondja ki, hogy hajlandó minden második hétvégén vonatozni, és a másikon te jössz. Három év múlva Miskolcon és Debrecenben is van fogkeféd. HAPPY END: A vonatos szerelem.");
n(42,"Dani bevallja, hogy a hazugság miatt szégyelli magát, ezért mostantól csak igazat mond, akkor is, ha a ruhádról van szó. Nyáron együtt biciklizitek körbe a Hortobágyot. HAPPY END: A kitalált kezdet.");
n(43,"Marci januárban elmegy. Pontosan egy évig nem ír, aztán a Vaskapu új lemezén megszólal egy dal a lányról a Nagytemplom lépcsőjén, és ő ott áll az ajtód előtt. KESERÉDES VÉGE: Évi egyszer, örökre.");
n(45,"Zsófival ültök az ágyon két bögre kakaóval. Három fiú, ezer üzenet, és a végén az van melletted, aki végig ott volt. Jegyet vesztek a következő koncertre. VÉGE: Barátnők mindenekelőtt.");
// bővítés 1
for(const x of Object.values(N)){const map={12:101,28:121,35:141};if(x.c)x.c=x.c.map(([a,b,...r])=>[a,map[b]||b,...r]);if(x.luck)x.luck=x.luck.map(b=>map[b]||b)}
// A koncert utáni éjszaka
n(101,"A koncert véget ért, de a füled még zúg, és a szíved sem hajlandó lelassulni. Zsófi a ruhatárnál talál rád, az arca kipirult, a haja kócos. „Még nem megyünk haza, ugye?” – kérdezi, és a hangjában van valami, amiből tudod, hogy a nemleges választ nem fogadja el. A klub előtt még mindig tömeg hömpölyög, a levegőben sült kolbász és eső szaga keveredik.",[["A hátsó bejárathoz mentek, hátha látjátok a zenekart",102],["Beültök egy éjjel-nappali büfébe",105]]);
n(102,"A hátsó ajtónál vagy húsz rajongó toporog. Egy szigorú tekintetű biztonsági őr közli, hogy ide csak karszalaggal lehet belépni. Zsófi már mosolyog is rá azzal a mosollyal, amellyel egyszer fél évet halasztott egy beadandón.",[["Éles nyelvvel bejuttok",103,V],["Várakoztok, és reméltek",104]]);
n(103,"Egy jól irányzott mondat, és az őr nevetve félreáll. Bent az énekes épp teát iszik mézzel, fáradtan integet, és dedikálja a jegyedet. A sarokban egy göndör hajú fiú tekeri fel a kábeleket. Rád néz, elmosolyodik, aztán gyorsan visszafordul.",[["Kimentek a friss levegőre",108]],{pot:1});
L(104,"Negyedóra a hidegben. Vagy kinyílik az ajtó, vagy csak az eső ered el.",[103,106]);
n(106,"Az eső elered, méghozzá úgy, mintha a Vaskapu legszomorúbb dalát illusztrálná. A sminked megadja magát, a cipőd cuppog. A zenekar a másik kijáraton távozott.",[["Fedél alá menekültök",105]],{hp:-2});
n(105,"A büfé neonfényében minden kicsit zöldes, a lángos viszont forró és tökéletes. Zsófi a műanyag asztalra könyököl, és kertelés nélkül megkérdezi, melyik fiú tetszett. Aztán, mielőtt válaszolnál, ő maga sorolja a lehetőségeket, mintha jegyzetelte volna.",[["Őszintén megnyílsz neki",107],["Elterelöd a témát",108]]);
n(107,"Elmondod, hogy régóta nem érezted magad ennyire élőnek. Zsófi hosszan hallgat, és a szeme megtelik valamivel, ami egyszerre öröm és aggodalom. „Megérdemled” – mondja halkan. Ezt a mondatot később még sokszor felidézed.",[["Elindultok a villamoshoz",108]],{pot:1});
n(108,"Az utolsó villamos épp kigördül a megállóból. A Piac utca kihalt, a lámpák aranyfoltokat festenek a vizes kövekre. Gyalog messze van a koli.",[["Futtok a következő megállóig",109],["Sétáltok, és közben énekeltek",110]]);
L(109,"A vizes sínek csúsznak, a táskád csapkod.",[110,111]);
n(111,"Elhasalsz a járdaszegélyben, a térded felhorzsolódik. Egy arra járó taxis megszán, és feléért elvisz benneteket, miközben végig a saját válását meséli.",[["Hazaértek",112]],{hp:-2});
n(110,"Két lány, üres utca, hamis második szólam. Egy erkélyről valaki rátok kiabál, egy másikról viszont megtapsol. Ezt az éjszakát akkor is megjegyeznéd, ha a telefonod soha többé nem rezdülne meg.",[["Hazaértek",112]]);
n(112,"A szobában ledobod magad az ágyra. A plafonon a szemközti ház fényei vándorolnak. A karodon még ott a belépőpecsét, és nem akarod lemosni.",[["Átnézed a koncerten készült fotókat",113],["Lekapcsolod a villanyt",12]]);
n(113,"A harmadik képen a tömegben egy fiú néz egyenesen a kamerádba. Nem Bence és nem Marci. Nagyítasz, de elmosódott. A mögötte álló lányban viszont a hajcsatról felismered Zsófit: mintha integetne neki.",[["Elteszed a képet magadban",12]],{item:M});
// Hétköznapok és pletykák
n(121,"A szemeszter könyörtelenül halad. Reggel előadás, délután gyakorlat, este a képernyő kék fénye. A csoporttársaid észreveszik, hogy mosolyogsz a telefonodra, és a pletyka gyorsabban terjed, mint az influenza a második emeleten.",[["Bemész az előadásra",122],["Ellógsz a Nagyerdőbe",125]]);
n(122,"A padtársad, Petra, átcsúsztat egy cetlit: „Igaz, hogy három pasid van?” A professzor éppen ekkor kéri, hogy olvasd fel, mit tart ilyen érdekesnek az egész évfolyam.",[["Magabiztosan kivágod magad",123,V],["Zavartan hebegsz",124]]);
n(123,"Közlöd, hogy a cetli a statisztikai mintavételről szól: három elem még nem reprezentatív. A terem nevet, a tanár is. Petra elismerően biccent, és hozzád vág egy csokit.",[["Délután",128]],{pot:1});
n(124,"Olyan vörös leszel, hogy az első sorból is látszik. A tanár felolvassa a cetlit. Ezt az évfolyam nem felejti el, legalább péntekig.",[["Délután",128]],{hp:-2});
n(125,"A Nagyerdő lombjai között aranylik a fény. Leülsz egy padra, és először gondolod végig, mit is akarsz. Nem azt, hogy ki ír, hanem azt, hogy kinek örülsz, amikor ír.",[["Írsz a naplódba",126],["Felhívod anyukádat",127]]);
n(126,"Három oldal lesz belőle, sok áthúzással. A végén egyetlen mondat marad bekeretezve: ne válassz abból, aki csak akkor keres, amikor neki jó. Még nem tudod, kire gondoltál.",[["Visszaindulsz",128]],{pot:1});
n(127,"Anya huszonöt percet beszél a szomszéd macskájáról, aztán egyetlen mondattal átlát rajtad: „Fiú van a dologban.” Azt tanácsolja, egyél rendesen, és ne higgy annak, aki túl tökéleteset mond.",[["Visszaindulsz",128]],{pot:1});
n(128,"Estére ismeretlen profil jelöl be: a képén egy szál vörös rózsa. Az üzenet rövid: „Vigyázz, kivel írogatsz. Nem az, akinek mondja magát.” Nevet nem ír, és azonnal törli is a fiókját.",[["Elmondod Zsófinak",129],["Magad nyomozol",130]]);
n(129,"Zsófi a homlokát ráncolja, és túl gyorsan mondja, hogy biztos csak egy irigy lány. Aztán kimegy telefonálni a folyosóra, és becsukja maga mögött az ajtót. Az ajtó vékony, de a hangja halk.",[["Megpróbálsz nyugodtan aludni",131]]);
n(130,"A törölt profil képét visszakeresed. Ugyanaz a rózsa szerepel egy vörös hajú lány régi fotóján Miskolcról. Lehet véletlen. Lehet, hogy valaki nagyon nem akarja, hogy boldog legyél.",[["Elteszed az információt",131]],{item:M});
n(131,"A kollégiumban farsangi buli van. Zsófi boszorkánynak öltözik, neked pedig egy papírkoronát nyom a fejedre. A zene dübörög, valaki a Vaskapu legszebb balladáját teszi be.",[["Táncolsz",132],["Kiülsz a lépcsőházba",133]]);
L(132,"Forogsz, nevetsz, a korona csúszik.",[134,135]);
n(133,"A lépcső hideg, a csend jólesik. Egy ismeretlen fiú a hetedikről megkínál teával, és annyit mond: aki tényleg fontos, annál nem kell találgatnod. Soha többé nem látod.",[["Felmész a szobába",134]],{pot:1});
n(135,"Egy lendületes fordulatnál a puncsos tál a ruhádon köt ki. Mindenki tapsol, azt hiszik, a műsor része volt.",[["Átöltözöl",134]],{hp:-2});
n(134,"Lefekvés előtt a telefonodra nézel. Három csevegés, három egészen más hang. Holnap vizsga, és a fejedben semmi sincs a tananyagból.",[["Jön a vizsgaidőszak",28]]);
// Marci előtt
n(141,"Nyolc előtt tíz perccel még a Déri tér padján ülsz, és a szökőkutat nézed. A füzet a táskádban szinte éget. Mi van, ha az egész csak egy jól betanult szöveg, amelyet minden városban elmond valakinek?",[["Elindulsz Marci után a sétán",142],["Felhívod Zsófit tanácsért",145]]);
n(142,"Végigsétáltok a Piac utcán. Marci a turnébusz matracairól, elszakadt húrokról és hajnali benzinkutakról mesél, és közben úgy figyel rád, mintha minden szavad számítana.",[["Megkérdezed, hány lánynak adott már füzetet",143],["Megfogod a kezét",144]]);
n(143,"Sokáig hallgat. „Egyszer adtam. Visszaküldte bontatlanul.” Nem néz rád, a cipője orrát rugdossa a kőhöz. Ezt nem lehet betanulni.",[["Tovább sétáltok",144]],{pot:1});
n(144,"A keze érdes a húroktól és meleg. A Kossuth téren a harang éppen ütni kezd, és ő megvárja, míg elhallgat, mielőtt megszólalna.",[["Meghallgatod",146]]);
n(145,"Zsófi a második csörgésre veszi fel. „Hallgass a gyomrodra, ne a dalszövegekre” – mondja. Aztán hozzáteszi, hogy lehet, hogy ő is elkövetett valamit, amit el kell majd mondania.",[["Visszamész Marcihoz",146]]);
n(146,"Marci elmeséli, hogy a januári út fél év, de lehet egy is. Nem kéri, hogy várj rá. Azt kéri, hogy ha addig valaki boldoggá tesz, ne mondj nemet miatta. A torkod elszorul.",[["Csendben maradtok",147],["Azt mondod, hogy ez gyávaság",148,V]]);
n(147,"Sokáig ültök szótlanul egymás mellett. A csend nem kínos. A füzet utolsó oldalán üres sorokat veszel észre, fölöttük a neved.",[["Rezeg a telefonod",35]]);
n(148,"Marci elképed, aztán lassan bólint. „Talán az.” Először látod bizonytalannak, és először látszik, hogy neki is fáj.",[["Rezeg a telefonod",35]],{pot:1});
// bővítés 2: randik
for(const x of Object.values(N)){const map={41:201,42:221,43:241};if(x.c)x.c=x.c.map(([a,b,...r])=>[a,map[b]||b,...r])}
// Bence: a szökőkutas randi
n(201,"Bence hajnali vonattal érkezik, pedig megmondtad neki, hogy tízkor is ráér. A Nagyállomás előtt áll, egyik kezében két kávé, a másikban egy szál mezei virág, amelyet nyilván a sínek mellett tépett. Kicsit hervadt. Neked ez a legszebb virág a világon.",[["Elindultok a Piac utcán",202]]);
n(202,"Gyalog mentek a belváros felé, a villamosok csilingelve húznak el mellettetek. Bence az egész úton a miskolci szomszédjairól mesél, aztán egyszer csak elhallgat. „Igazából nem ezekről akarok beszélni” – mondja, és a füle egészen kipirul.",[["Megvárod, mit mond",203],["Megkönnyíted neki egy viccel",204]]);
n(203,"Sokáig keresi a szavakat. Végül azt mondja, a koncert óta minden héten megnézi a menetrendet, akkor is, ha tudja, hogy nem jöhet. Nem nagy vallomás. Mégis megdobban tőle a szíved.",[["Tovább a belváros felé",205]]);
n(204,"Rákérdezel, hogy a miskolciak mindig ilyen sokat beszélnek-e a szomszédaikról. Felnevet, és a feszültség egy pillanat alatt elszáll. A kezetek véletlenül összeér, és egyikőtök sem húzza el.",[["Tovább a belváros felé",205]]);
n(205,"A Nagytemplom sárga falait megvilágítja a délutáni nap. Bence javasolja, hogy menjetek be egy cukrászdába, te viszont tudsz egy helyet a toronyban, ahonnan az egész várost látni.",[["Cukrászda és somlói",206],["Fel a toronyba",207]]);
n(206,"Egyetlen adag somlóit kértek két kanállal. Az utolsó falatért komoly diplomáciai tárgyalás zajlik, amelyet te nyersz meg, ő pedig látványosan gyászol.",[["Séta a Déri tér felé",208]],{pot:1});
n(207,"A lépcső hosszabb, mint emlékeztél. Fent lihegve támaszkodtok a korlátra, alattatok piros tetők és zöld lombok. Bence nem a várost nézi.",[["Séta a Déri tér felé",208]]);
n(208,"Alkonyodik. A Déri téren a szobrok árnyéka hosszúra nyúlik, és ekkor megszólal Bence telefonja. A kijelzőn megint Vivi neve, ezúttal szív nélkül.",[["Megkéred, hogy vegye fel előtted",209],["Bízol benne, és nem szólsz",210]]);
n(209,"Kihangosítja. Vivi sírós hangon kérdezi, hol van. „Debrecenben, azzal a lánnyal, akiről meséltem” – feleli Bence nyugodtan. Hosszú csend, aztán kattanás. Rád néz: nincs több titok.",[["A szökőkúthoz sétáltok",211]],{pot:1});
n(210,"Nézi a kijelzőt, aztán kikapcsolja az egész telefont, és a táskád zsebébe csúsztatja. „Tartsd magadnál estig” – mondja. Ennél többet nem is mondhatna.",[["A szökőkúthoz sétáltok",211]]);
n(211,"A Kossuth téren a szökőkút vízsugarai színes fényben táncolnak. Leültök a peremére. A permet finoman a karodra hull, a járókelők zaja elhalkul, mintha valaki lejjebb csavarta volna a várost.",[["Közelebb húzódsz hozzá",212],["Lefröcsköled vízzel",213]]);
n(212,"A válladat a válláéhoz simítod. Sokáig nézitek a vizet, és egyikőtök sem meri megtörni a pillanatot.",[["Ránézel",214]]);
n(213,"Visszafröcsköl, te felsikítasz, a vége egy komoly vízicsata. Mire abbahagyjátok, mindketten csuromvizesek vagytok, és úgy nevettek, hogy kapaszkodnotok kell egymásba. Aztán nem engeditek el.",[["Ránézel",214]]);
n(214,"A szökőkút fénye kékről aranyra vált az arcán. Egy vízcsepp ül a szempilláján. „Szabad?” – kérdezi halkan. Bólintasz. A csók lassú, kávé- és somlóízű, a víz csobog mögöttetek, és abban a percben nem érdekel sem a vizsga, sem a távolság, sem senki más a világon.",[["Még sokáig ültök ott",215]]);
n(215,"Már rég besötétedett, mire az utolsó miskolci vonat indul. A peronon még egyszer megcsókol, és az ablakból addig integet, amíg a szerelvény el nem tűnik a váltók között. A telefonja nálad maradt. Tíz perc múlva a kalauz telefonjáról hív.",[["Hazasétálsz mosolyogva",41]]);
// Dani: az őszinte újrakezdés
n(221,"Dani egy héttel később vár a koli előtt, két kölcsönbiciklivel. Nem hoz virágot, nem mond nagy szavakat. „Kezdjük elölről” – javasolja. „Szia, Dani vagyok, és még sosem láttalak koncerten.”",[["Belemész a játékba",222],["Előbb leszúrod egy kicsit",223]]);
n(222,"Bemutatkozol, mintha idegen lennél. Ő végig komoly arccal játssza a szerepét, még a kezedet is megrázza. A nevetés a harmadik kérdésnél tör ki belőletek.",[["Tekertek Szoboszló felé",224]]);
n(223,"Szépen, pontokba szedve elmondod, mi fájt. Nem vág közbe, nem mentegetőzik. A végén csak annyit mond: „Igazad van mind a négy pontban.” Te csak hármat mondtál.",[["Tekertek Szoboszló felé",224]],{pot:1});
n(224,"A kerékpárút napraforgótáblák között kanyarog. Dani előre teker, aztán bevár, megint előre teker. Az ég akkora fölöttetek, amekkorát a városban sosem látsz.",[["Versenyre hívod",225],["Megálltok a napraforgóknál",226]]);
L(225,"Beletaposol a pedálba, a szél fütyül.",[227,228]);
n(227,"Magabiztosan megelőzöd. A győzelem díja egy lángos, az ő zsebéből.",[["Megérkeztek",229]],{pot:1});
n(228,"Egy kátyúban elakad a kereked, és puhán az árokba borulsz. Dani kihúz a fűből, és hajadból szálanként szedi ki a pitypangot.",[["Megérkeztek",229]],{hp:-2});
n(226,"A sárga fejek mind felétek fordulnak, mintha hallgatóznának. Dani elmondja, hogy évek óta senkinek nem mert írni, és a Zsófi-féle terv nélkül sosem merte volna.",[["Megérkeztek",229]]);
n(229,"Az édesanyja a kapuban fogad, kötényben, és már meg is terített. Az asztalnál derül ki, hogy Dani egy hete csak rólad beszél, ő pedig látványosan süllyed a székében.",[["Segítesz mosogatni",230],["Dani gyerekkori fotóit kéred",231]]);
n(230,"Mosogatás közben az anyja halkan megjegyzi, hogy a fia jó gyerek, csak néha túlbonyolítja a dolgokat. Aztán a kezedbe nyom egy doboz pogácsát útravalónak.",[["Este a teraszon",232]],{pot:1});
n(231,"Huszonhét kép egy fogatlan kisfiúról, tehénjelmezben. Dani könyörög, te könyörtelenül lapozol. Ez a fegyver most már örökre a tiéd.",[["Este a teraszon",232]]);
n(232,"A teraszon tücsökszó hallatszik. Dani sokáig babrálja a pulóvere zsinórját, aztán kimondja, hogy szeretné, ha ez igazi lenne, segítség és súgás nélkül.",[["Megfogod a kezét",42]]);
// Marci: az utolsó hét
n(241,"Marci repülőjegye a hűtőmágnes alatt várakozik. Hét nap. Azt kéri, ne beszéljetek a januárról, csak töltsétek együtt, amit lehet.",[["Belemész",242],["Nem tudsz úgy tenni, mintha nem lenne",243]]);
n(242,"Minden napra kitaláltok valami butaságot: hajnali piac, végigutazás egy villamoson oda-vissza, filmnézés felváltva elaludva. A naptárt a falnak fordítod.",[["Jön a próbaterem",244]]);
n(243,"Kimondod, hogy félsz. Nem ígér semmit, amit nem tud betartani. Megígéri viszont, hogy minden hónapban küld egy képeslapot, ami nála felér egy kisebb csodával.",[["Jön a próbaterem",244]],{pot:1});
n(244,"Elvisz a Vaskapu próbatermébe, tojástartók a falon, kábelek a padlón. Az énekes tréfásan rád mutat: „Te vagy a lány a füzetből?” Marci elvörösödik.",[["Megkéred, hogy játsszon neked valamit",245]]);
n(245,"Akusztikus gitárt vesz az ölébe. A dal halk, kicsit döcög, a második versszaknál elakad. Nem a színpadnak készült. Csak neked.",[["Vele dúdolsz",246]]);
n(246,"A hangotok nem tökéletes, mégis illik egymáshoz. Amikor vége, sokáig nem tesz le semmit, csak néz. Az ablakon túl elered az első hó.",[["Az utolsó este",247]]);
n(247,"A repülőtérre nem akarsz kimenni, ezért az állomáson búcsúztok. A gitártokból elővesz egy pengetőt, és a tenyeredbe zárja az ujjaidat köré.",[["Nézed, ahogy elmegy",43]]);
// bővítés 3: csavarok
for(const x of Object.values(N)){const map={35:301,28:331,201:361};if(x.c)x.c=x.c.map(([a,b,...r])=>[a,map[b]||b,...r]);if(x.luck)x.luck=x.luck.map(b=>map[b]||b)}
// A visszaküldött füzet
n(301,"Hazafelé menet Marci megáll egy kivilágított kirakat előtt. „Nem akarok előtted titkolózni” – mondja. „Három éve adtam egyszer egy ilyen füzetet egy lánynak. Bontatlanul küldte vissza, egy szó nélkül. A neve Zsófi volt.” A város zaja egyszerre nagyon messzinek tűnik.",[["Megkérdezed, ugyanarról a Zsófiról van-e szó",302],["Nem akarod tudni",303]]);
n(302,"Előveszi a telefonját, és megmutat egy régi képet. Fesztivál, sár, esőkabát. A kapucni alól a szobatársad nevet a kamerába, ugyanazzal a gödröcskével, amelyet minden reggel látsz a fogmosás közben.",[["Azonnal hazaindulsz",304]]);
n(303,"Megrázod a fejed, és gyorsan másról kezdesz beszélni. A kérdés azonban veled megy, és mire a koliig érsz, már nem tudsz nem gondolni rá.",[["Felmész a szobába",304]],{hp:-1});
n(304,"A szobában sötét van. Zsófi ágya üres, a párnáján egy kinyitott cipősdoboz. Benne koncertjegyek, egy megszáradt virág és egy boríték, amelyen az ő neve áll, Marci kézírásával. A boríték még mindig le van ragasztva.",[["Visszateszed, és megvárod őt",305],["Az ágyára ülsz a dobozzal a kezedben",306]]);
n(305,"Mindent pontosan úgy teszel vissza, ahogy találtad. Aztán az íróasztalnál ülve vársz, és minden lépcsőházi zajra összerezzensz.",[["Megérkezik",307]],{pot:1});
n(306,"Amikor belép, meglátja a dobozt a kezedben, és a kulcscsomó kiesik az ujjai közül. Egy pillanatig dühös. Aztán csak nagyon fáradtnak látszik.",[["Beszélnetek kell",307]]);
n(307,"„Tudtam, hogy ő az” – mondja Zsófi, és leül a földre, a hátát az ágynak vetve. „Amikor a koncerten melletted láttam, majdnem elájultam. Ezért adtam oda Daninak a számodat. Azt akartam, hogy legyen valaki más, mielőtt beleszeretsz.”",[["„Hazudtál nekem”",308],["Csendben leülsz mellé",309]]);
n(308,"A szó keményebben csattan, mint akartad. Zsófi nem védekezik. Bólint, és a térdére hajtja a homlokát. A dühöd percekig tart, aztán nincs mibe kapaszkodnia.",[["Mégis leülsz mellé",309]],{hp:-2});
n(309,"Elmeséli a nyarat: három hét, egy fesztivál, hajnali beszélgetések. Aztán Marci elindult a turnéra, ő pedig annyira félt attól, hogy egyszer nem ír majd, hogy inkább ő nem nyitotta ki soha, amit kapott.",[["Megkérdezed, szereti-e még",310],["Megkéred, hogy bontsa ki most",311]]);
n(310,"Sokáig gondolkodik. „Azt szeretem, aki akkor voltam” – feleli végül. Furcsa válasz, de érzed, hogy igaz. Talán a legigazabb, amit hetek óta hallottál tőle.",[["Előveszitek a borítékot",311]]);
n(311,"A boríték recsegve nyílik fel. Egyetlen lap: egy befejezetlen dal és egy mondat. „Ha nem felelsz, megértem.” Zsófi kétszer elolvassa, aztán elneveti magát, könnyes szemmel. „Ennyi? Ettől féltem három évig?”",[["Te is nevetsz",312]],{pot:1});
n(312,"Hajnalig ültök a földön két bögre kakaóval. Megfogadjátok, hogy fiú miatt nem hazudtok többet egymásnak. A fogadalmat egy zsírkrétával a naptár hátuljára is felírjátok.",[["Reggel írsz Marcinak",313],["Zsófi ír neki",314]]);
n(313,"Megírod, hogy a levél végül célba ért. Percekig látszik, hogy gépel, aztán abbahagyja, aztán újra. Végül ennyi jön: „Köszönöm. Ez most lezárta.”",[["Jön a nap következő meglepetése",35]]);
n(314,"Zsófi három szót küld: „Elolvastam. Minden jó.” Aztán lefordítja a telefont, és a tükörképének mosolyog. Évek óta nem láttad ilyen könnyűnek.",[["Jön a nap következő meglepetése",35]],{item:Z});
// A rózsás profil
n(331,"Vizsgák előtt egy héttel új üzenet érkezik, megint vörös rózsás profilról. „Utolsó figyelmeztetés. Hagyd Marcit.” Ezúttal egy fotó is van mellette: te a Déri téren, hátulról. Valaki követett.",[["Megmutatod Zsófinak",332],["Egyedül jársz utána",333]]);
n(332,"Zsófi elsápad, aztán nagyítani kezd. A kép sarkában, egy kirakat üvegében ott tükröződik a fotós: szemüveg, mustársárga sál. A sálat mindketten láttátok már az egyetemen.",[["Utánajársz a sálnak",334]]);
n(333,"Órákig böngészed a fotót. A háttérben egy könyvtári zacskó lóg a fényképező kezéről, rajta a tanszéki matrica. Valaki a saját évfolyamodról.",[["Elindulsz a tanszékre",334]]);
n(334,"A tanszéki folyosón Petra áll a hirdetőtábla előtt, mustársárga sállal a nyakában. A csendes lány, aki mindig kölcsönadja a jegyzetét, és akinek a tolltartóján egyetlen matrica van: a Vaskapu logója.",[["Egyenesen rákérdezel",335],["Meghívod egy kávéra",336]]);
n(335,"Petra elejti a mappáit. Először tagad, aztán a lapok között te is meglátod a kinyomtatott képet a Déri térről. A folyosón megáll a forgalom.",[["Félrehívod",337]]);
n(336,"Gyanakodva, de elfogadja. A kávéautomata mellett, a műanyag poharát szorongatva várja, hogy mit akarsz. Amikor kimondod, hogy rózsa, a pohár megremeg.",[["Hallgatod",337]]);
n(337,"Két éve ír Marcinak, minden koncert után. Egyszer kapott választ, egyetlen mondatot: „Köszi, hogy eljöttél.” Azóta ezt az egy mondatot olvassa. Amikor látta, hogy rád hogyan néz, valami eltört benne.",[["Megsajnálod",338],["Keményen a szemébe mondod, hogy ez ijesztő",339]]);
n(338,"Azt mondod, érted, milyen várni valakire, aki nem ír. Ettől sírni kezd. A fotókat a szemed láttára törli, egyiket a másik után.",[["Megbeszélitek",340]],{pot:1});
n(339,"Higgadtan, de egyértelműen elmondod, hogy embereket követni és fenyegetni nem szabad, akármennyire fáj is. Petra elvörösödik, és hosszan nem néz rád.",[["Megvárod a válaszát",341]],{foe:["Petra indulata",6,6]});
n(340,"Petra bevallja, hogy szégyelli magát, és hogy a tanszéki pszichológushoz amúgy is be akart jelentkezni. Megkér, hogy kísérd el az ajtóig.",[["Elkíséred",341]]);
n(341,"Estére a rózsás profil végleg eltűnik. Helyette Petra saját nevén ír egyetlen sort: „Bocsánat. Tényleg.” Sokáig nézed, aztán beírsz egy rövid választ.",[["„Rendben van.”",342],["„Még idő kell.”",342]]);
n(342,"Zsófi szerint túl jószívű vagy. Szerinted ő az, aki három fiút kevert meg egyetlen telefonszámmal, úgyhogy maradjon csendben. Párnát kapsz válaszul.",[["Nekiülsz a tételeknek",343]]);
n(343,"Éjjel kettőkor a huszadik tétel felénél jársz, amikor kopognak. Petra az, egy köteg gondosan kidolgozott jegyzettel. Nem akar bejönni, csak a kezedbe nyomja.",[["Megköszönöd",28]],{pot:1});
// Bence titka
n(361,"Bence az utóbbi két hétben furcsán viselkedik. Későn válaszol, a videóhívást elutasítja, és egyszer, mielőtt letette volna, egy női hang azt mondta a háttérben: „Holnap ugyanitt, Debrecenben?” Holnap. Itt. Neked egy szót sem szólt.",[["Felhívod",362],["Elmész az állomásra a reggeli vonathoz",363]]);
n(362,"Kicsöng, aztán foglalt. Fél óra múlva üzenet: „Most nem jó, majd mindent elmondok.” A „mindent” szó a legijesztőbb a magyar nyelvben.",[["Reggel kimész az állomásra",363]],{hp:-2});
n(363,"A miskolci vonatról tényleg ő száll le, vasalt ingben, amilyet még sosem láttál rajta. Gyorsan körülnéz, aztán felszáll az egyes villamosra.",[["Követed",364],["Megszólítod a megállóban",366]]);
L(364,"Felugrasz a hátsó ajtón, és a kapucni mögé bújsz.",[365,366]);
n(365,"Az egyetemnél száll le, és egy üvegfalú kávézóban leül egy elegáns, harmincas nővel szemben. A nő papírokat tesz elé, Bence pedig boldogan megrázza a kezét.",[["Bemész hozzájuk",367],["Hazarohansz",368]]);
n(366,"Meglát, és az arcáról minden szín eltűnik. „Ne most, kérlek. Egy óra, és mindent elmondok.” Azzal otthagy a megállóban, a papírmappáját magához szorítva.",[["Hazamész",368]],{hp:-2});
n(367,"Odalépsz az asztalhoz. A nő udvariasan feláll, bemutatkozik: egy debreceni cég személyzetise. Bence olyan vörös, mint a villamos. A papír az asztalon munkaszerződés.",[["Leülsz",370]]);
n(368,"Otthon a plafont bámulod. Zsófi kérés nélkül melléd fekszik, és nem mond semmit, csak egy zacskó gumicukrot tesz a hasadra.",[["Csörög a kapucsengő",369]],{pot:1});
n(369,"Bence áll a koli előtt, zihálva, kezében a mappa. Szó nélkül kinyitja, és eléd tartja az első oldalt: munkaszerződés, debreceni cím, az ő neve.",[["Elolvasod",370]]);
n(370,"„Nem mertem elmondani, amíg nem biztos” – mondja. „Ha nem vesznek fel, azt hitted volna, csak ígérgetek. Februártól itt dolgozom.” A hangja elcsuklik a mondat végén.",[["„Miattam csináltad?”",371],["Dühös vagy, hogy titkolta",372]]);
n(371,"Gondolkodik, mielőtt felelne. „Részben. De azért is, mert jó munka. Nem akarom, hogy egyszer úgy érezd, tartozol érte.” Ez szebb, mintha igent mondott volna.",[["Megöleled",373]],{pot:1});
n(372,"Elmondod, mit éreztél a női hang után. Végighallgatja, és nem nevet ki. Megígéri, hogy legközelebb a bizonytalant is elmondja.",[["Megbékélsz",373]]);
n(373,"Már csak albérletet kell találni. Az első lakás pinceszagú, a másodikban a főbérlő papagája is bennmarad, a harmadiknak az erkélye épp a Nagytemplom tornyára néz.",[["A harmadikat választjátok",374],["A papagájost",375]]);
n(374,"Drága és kicsi, de a reggeli nap egyenesen a konyhába süt. Bence már a küszöbön azt mondja, hogy ide egy második fogkefetartó is elfér.",[["Ünnepelni mentek",376]]);
n(375,"A papagáj már az első nap megtanulja a nevedet, és Bence hangján kiabálja hajnali hatkor. Nincs az a pénz, amiért ezt elcserélnétek.",[["Ünnepelni mentek",376]],{pot:1});
n(376,"„Megünnepeljük?” – kérdezi, és a szeme olyan fényes, mint az első este a koncerten. Az egész város előttetek van, és most először nem siet egyetlen vonathoz sem.",[["Elindultok a belváros felé",201]]);
// bővítés 4
for(const x of Object.values(N)){const map={15:401,45:421};if(x.c)x.c=x.c.map(([a,b,...r])=>[a,map[b]||b,...r])}
// Névnapi karaoke
n(401,"Péntek este Zsófi névnapját ünnepli a fél emelet egy karaokebárban. A mikrofon ragad, a gép csak húsz évnél régebbi slágereket ismer, és a névnapos már a második számnál rekedt.",[["Te is énekelsz",402],["Inkább a pultnál figyelsz",403]]);
L(402,"Elindul a zene, és mindenki rád néz.",[404,405]);
n(404,"A refrénnél az egész bár veled üvölti. Egy ismeretlen fiú felveszi, és megígéri, hogy sehova nem tölti fel. Fel fogja tölteni.",[["Leülsz Zsófihoz",406]],{pot:1});
n(405,"A hangod a magas résznél cserbenhagy, és a mikrofon élesen begerjed. Zsófi olyan lelkesen tapsol, hogy az már sértő.",[["Leülsz Zsófihoz",406]],{hp:-1});
n(403,"A pultnál egy pohár szörpöt szorongatva nézed a barátaidat. A telefonod háromszor rezzen meg egymás után, és minden alkalommal más név jelenik meg.",[["Visszaülsz Zsófihoz",406]]);
n(406,"Zsófi a válladra hajtja a fejét. „Tudod, néha irigyellek” – mondja a zajban. Mire visszakérdeznél, már a következő számot keresi, mintha semmit sem mondott volna.",[["Játszani kezdtek",407]]);
n(407,"A társaság üveget pörget: akire mutat, annak fel kell olvasnia a legutóbbi üzenetét. Az üveg lassul, lassul, és a nyaka pontosan feléd fordul.",[["Felolvasod",408],["Zálogot adsz helyette",409]]);
n(408,"Egy vonatfotó, aláírás: „Miskolc üdvözli a legszebb debreceni lányt.” A társaság egyszerre sóhajt fel, te pedig a pulóveredbe bújsz.",[["Hazaindultok",410]]);
n(409,"A zálog a fél pár cipőd, és csak egy versért kapod vissza. Négy sort rögtönzöl a menzai főzelékről, és óriási sikered van.",[["Hazaindultok",410]]);
n(410,"Hazafelé Zsófi mezítláb megy a járdán, a cipője a kezében. Egy pillanatra megáll a Vaskapu egyik plakátja előtt, és tovább nézi, mint kellene.",[["Lefekszetek",411]]);
n(411,"Reggel három olvasatlan üzenet vár. A legelső Bencétől, a legutolsó Danitól. Marcitól semmi. Meglep, mennyire azt nézed meg először, ami nincs ott.",[["Indul a következő hét",15]]);
// Egy reggel egyedül
n(421,"Mielőtt Zsófi felébredne, kisurransz a koliból. A város még alszik, csak a pékség ablaka világít, és a villamos üresen zörög el melletted.",[["A Nagyerdőbe mész",422],["A piacra mész",423]]);
n(422,"A tó fölött pára lebeg. Leülsz a padra, és hosszú hetek óta először nem nézed a telefonod. A csend nem üres. Tele van veled.",[["Tovább sétálsz",424]],{pot:1});
n(423,"A kofák pakolnak, paradicsom- és petrezselyemillat száll. Egy néni a kezedbe nyom egy barackot: „Egye meg, aranyom, olyan nyúzott.”",[["Tovább sétálsz",424]],{pot:1});
n(424,"Egy antikvárium kirakatában régi, üres naplót pillantasz meg, vászonkötésben. Az ára pont annyi, amennyi nálad van.",[["Megveszed",425],["Továbbmész",426]]);
n(425,"Az első oldalra ezt írod: az én történetem. Nem Bencéé, nem Danié, nem Marcié. Sokáig nézed a mondatot, és tetszik.",[["Elindulsz haza",426]]);
n(426,"Útközben elhaladsz a klub előtt, ahol minden elkezdődött. Nappal csak egy kopott ajtó. Furcsa, mennyi minden fér ki egy ilyen kicsi ajtón.",[["Benézel a plakátokra",427],["Megállás nélkül mész",428]]);
n(427,"Az új plakáton a Vaskapu tavaszi koncertje. Dátum, helyszín, és egy apró felirat: mindenkinek, aki úgy énekel, mintha egyedül lenne. Elmosolyodsz.",[["Lefotózod",428]]);
n(428,"A koli lépcsőházában Zsófi jön szembe pizsamában, két bögrével. Azt hitte, elszöktél a világ végére. Csak a sarokig jutottál.",[["Reggeliztek",429]]);
n(429,"A konyhában odaégetitek a bundás kenyeret, ablakot nyittok, és a füstjelző így is megszólal. Az egész emelet kijön megnézni.",[["Megeszitek, ahogy van",430]]);
n(430,"Fekete, ropogós és borzalmas. Mindketten hősies arccal rágjátok, aztán egyszerre tör ki belőletek a nevetés.",[["Beszélgettek a jövőről",431]]);
n(431,"„Bárki jön vagy megy” – mondja Zsófi tele szájjal –, „a kövi koncertre együtt megyünk.” Kisujjal pecsételitek meg.",[["Megígéred",45]]);
// bővítés 5: a visszatérő koncert
for(const x of Object.values(N)){const map={41:501,42:521,43:541,45:561};if(x.c)x.c=x.c.map(([a,b,...r])=>[a,map[b]||b,...r])}
// Bence: tavaszi koncert
n(501,"Tavasz van, a hirdetőoszlopokon ott a Vaskapu új plakátja. Bence két jegyet lobogtat, pontosan úgy, ahogy egykor Zsófi. „Ott kezdődött” – mondja. – „Menjünk vissza, most már úgy, hogy tudom a neved.”",[["Igent mondasz",502],["Megkéred, hogy Zsófi is jöhessen",503]]);
n(502,"Csak ti ketten. A klub előtt Bence megigazítja a sáladat, aztán zavartan közli, hogy készült valamivel, de még nem árulja el.",[["Bementek",504]]);
n(503,"Zsófi tiltakozik, hogy ő nem lesz harmadik kerék, miközben már a cipőjét húzza. Bence szó nélkül elővesz egy harmadik jegyet. Előre gondolt rá.",[["Bementek",504]],{pot:1});
n(504,"A pultnál vörös haj villan. Vivi az, egyedül, egy pohár limonádéval. Észrevett benneteket, és látszik rajta, hogy azon gondolkodik, elmeneküljön-e.",[["Odaköszönsz neki",505],["Úgy teszel, mintha nem látnád",506]]);
n(505,"Vivi meglepődik, aztán halkan azt mondja, hogy sajnálja a hívásokat. Nehezen engedte el, de már jobban van. Koccintotok: ő limonádéval, te azzal, ami a kezedben maradt.",[["A színpad felé indultok",507]],{pot:1});
n(506,"Egész este a hátadban érzed a jelenlétét, pedig amikor hátranézel, már sehol sincs. Bosszant, hogy még mindig bosszant.",[["A színpad felé indultok",507]],{hp:-1});
n(507,"A zenekar belekezd abba a balladába. Bence a füledhez hajol: azt mondja, küldött egy üzenetet az énekesnek, hogy olvassa be a neveteket. Hogy eljutott-e hozzá, azt senki nem tudja.",[["Visszafojtott lélegzettel vársz",508]]);
L(508,"Az énekes előhúz a zsebéből egy gyűrött cetlit, és hunyorogni kezd.",[509,510]);
n(509,"„Ez a dal a debreceni lányé és a miskolci vonaté!” A tömeg ujjong, te pedig egyszerre sírsz és nevetsz.",[["Megcsókolod Bencét",41]],{pot:1});
n(510,"„Boldog névnapot, Benedek!” – kiáltja az énekes. Bence arca megnyúlik. A dal attól még ugyanolyan szép, és te elénekled neki az egészet, hamisan, egyenesen a fülébe.",[["Nevetve hazaindultok",41]]);
// Dani: az első igazi koncert
n(521,"Tavasszal a Vaskapu újra Debrecenbe jön. Dani bevallja, hogy még soha életében nem volt rockkoncerten. Füldugót, esőkabátot és két szendvicset hozott.",[["Elkobzod a szendvicseket",522],["Hagyod, hadd készüljön",523]]);
n(522,"A biztonsági őr amúgy is elvette volna. Dani gyászosan néz a kuka felé, aztán megeszi mind a kettőt a bejárat előtt, gyorsított felvételben.",[["Bementek",524]]);
n(523,"A szendvics az esőkabát zsebében lapul, és a második számnál már inkább szendvicskrém. Dani szerint így is finom.",[["Bementek",524]],{pot:1});
n(524,"A tömeg megindul, és Dani arcára kiül a rémület. Egy lelkes, kétméteres rajongó pörögve közeledik felétek.",[["Dani elé állsz",525],["Arrébb rántod Danit",526]]);
n(525,"A fickó szerint a koncert küzdősport. Te úgy döntesz, ma nem vitatkozol vele szavakkal.",[["Helyreáll a rend",527]],{foe:["Pörgő rajongó",6,6]});
L(526,"Megragadod a kabátujját, és oldalra ugrotok.",[527,528]);
n(528,"Megcsúszol egy sörfolton, és mindketten a földön kötöttök ki. Az óriás bocsánatot kér, és egy mozdulattal talpra állít benneteket.",[["Feljebb mentek a karzatra",527]],{hp:-2});
n(527,"A ráadásnál Dani már ugrál, a szöveget nem tudja, de rendíthetetlenül üvölti a saját változatát. Aztán egyszer csak megáll, és téged néz, ahogy énekelsz. „Most először látom” – mondja. – „És tényleg olyan.”",[["Énekelsz tovább, neki",529],["Bevonod a közös éneklésbe",530]]);
n(529,"Becsukod a szemed. Amikor kinyitod, még mindig néz, és nem veszi elő a telefonját. Ezt csak magának akarja megtartani.",[["Hazafelé indultok",42]],{pot:1});
n(530,"A refrént harmadszorra sikerül eltalálnia. Olyan büszke magára, hogy a villamoson is énekli, amíg a vezető meg nem kéri, hogy hagyja abba.",[["Hazafelé indultok",42]]);
// Marci: a búcsúkoncert
n(541,"Az elutazás előtti estén a Vaskapu évzáró koncertet ad. Marci egy technikusi karszalagot csatol a csuklódra. „Ma nem a tömegből nézed” – mondja.",[["Segítesz neki a színpad mögött",542],["Inkább az első sorba állsz",543]]);
n(542,"Kábelt tekersz, vizet hordasz, és rájössz, hogy a varázslat mögött rengeteg ragasztószalag van. Marci menet közben megmutatja, hogyan kell nyolcas alakban feltekerni a kábelt.",[["Kezdődik a koncert",544]],{pot:1});
n(543,"A korlátnak nyomódsz, a basszus a bordáidban dobog. Néha látod Marci göndör fejét a függöny mögött: téged keres.",[["Kezdődik a koncert",544]]);
n(544,"A harmadik szám közepén elnémul az énekes gitárja. Marci a másik oldalon ragadt, a tartalék zsinór pedig pont a te közeledben hever.",[["Megpróbálod bedugni",545],["Integetsz Marcinak",546]]);
L(545,"Sötétben tapogatózol a sok egyforma dugó között.",[547,548]);
n(547,"Jó helyre dugtad. A gitár felharsan, az énekes hátrafordul, és meghajol előtted. Marci úgy néz rád, mintha épp megmentetted volna a világot.",[["Jön a ráadás",549]],{pot:1});
n(548,"Rossz helyre dugtad, és a dobos mikrofonja visít egy hatalmasat. Marci két ugrással ott terem, és megoldja. Csak a füled cseng még sokáig.",[["Jön a ráadás",549]],{hp:-2});
n(546,"Marci azonnal érti a jelet, átvetődik két erősítőn, és tíz másodperc alatt helyreáll a rend.",[["Jön a ráadás",549]]);
n(549,"Ráadásnak az énekes bejelenti, hogy a technikusuk írt egy dalt. Marci sápadtan, gitárral a kezében áll a fénybe. A második versszaknál megint elakad, ugyanott, mint a próbateremben.",[["Bedúdolod neki a folytatást",550],["Biztatóan ránézel",551]]);
n(550,"Először csak ő hallja, aztán az első sor, aztán az egész terem. Marci rád mosolyog, és végigviszi a dalt.",[["Eljön a búcsú",43]],{pot:1});
n(551,"Rád néz, vesz egy levegőt, és magától megtalálja a folytatást. Ezt egyedül kellett befejeznie.",[["Eljön a búcsú",43]]);
// Zsófi: barátnők a színpadon
n(561,"Tavaszra kiderül, hogy a Vaskapu vokálversenyt hirdet: a győztes pár felléphet velük egy dal erejéig. Zsófi már be is nevezett benneteket, természetesen kérdezés nélkül.",[["Belemész, és gyakoroltok",562],["Emlékezteted a fogadalmatokra",563]]);
n(563,"„Azt fogadtuk meg, hogy fiú miatt nem hazudunk” – vágja rá. – „Ez nem fiú, és nem hazudtam. Csak elfelejtettem szólni.” Ezzel nehéz vitatkozni.",[["Sóhajtasz, és gyakoroltok",562]]);
n(562,"Egy hétig zeng a koli zuhanyzója. A szomszéd szoba először dörömböl, aztán süteményt hoz, végül kottát.",[["Eljön a verseny napja",564]],{pot:1});
n(564,"Az öltözőben egy flitteres duó méreget benneteket. „Ti is énekelni fogtok? Milyen bátrak.” Zsófi magabiztossága egy pillanat alatt elpárolog.",[["Visszavágsz",565,V],["Zsófi kezét fogod",566],["A megérzésedre hallgatva más dalt választasz",567,M]]);
n(565,"„Bátrak bizony: mi flitter nélkül is látszunk.” Zsófi felprüszköl, és a félelme azonnal elszáll.",[["Színpadra léptek",568]],{pot:1});
n(566,"A tenyere jéghideg. Addig szorítod, amíg vissza nem szorít. „Ha elrontjuk, együtt rontjuk el” – mondod.",[["Színpadra léptek",568]]);
n(567,"A lassú balladát választjátok, azt, amit hajnalban szoktatok dúdolni. Ezt álmotokból felébredve is tudjátok.",[["Színpadra léptek",569]]);
L(568,"A reflektor vakít, az első hang a torkodban várakozik.",[569,570]);
n(569,"A két hang úgy simul össze, ahogy csak azoké tud, akik évek óta egy szobában alszanak. A végén egy pillanatig néma csend, aztán robban a terem.",[["Meghajoltok",571]],{pot:1});
n(570,"Zsófi elfelejti a szöveget, te pedig olyan magasról indítasz, hogy nincs visszaút. A második refrénnél feladjátok a méltóságot, és csak élvezitek. A közönség veletek nevet.",[["Meghajoltok",572]],{hp:-2});
n(571,"Megnyertétek. A Vaskapu mellett állva énekeltek, Zsófi pedig végig a te kezedet fogja. GYŐZTES VÉGE: Két hang, egy szoba.");
n(572,"Nem ti nyertetek, de az énekes a végén odajön: ennyire jókedvű produkciót rég látott. Kaptok két aláírt pólót és egy életre szóló történetet.",[["Hazaindultok",45]]);
STORIES.l={flee:{29:121},title:"Három üzenet",nodes:N,cat:"lany",art:"stage",hard:1,thief:"",text:"Egy debreceni koncert, három fiú és rengeteg félreértés.",
heroes:{alom:["💖 Az álmodozó","Női megérzés. +2 szerencse",0,0,2,M],vagany:["🔥 A vagány","Éles nyelv. +2 ügyesség",2,0,0,V],talp:["🌿 A kitartó","Zsófi barátsága. +4 lelkierő",0,4,0,Z]},
scene:n=>n>=501?"stage":(n>=5&&n<12)||(n>=101&&n<105)?"stage":(n>=16&&n<28)||(n>=125&&n<128)?"forest":n>=41&&n<46?"cinema":n>=224&&n<233?"forest":"tower"};
BOOKS.l=[STORIES.l.title,N];CAT_OF.l="lany";INFO.l=["stage",1,STORIES.l.text];
if(typeof FACE!=="undefined")Object.assign(FACE,{alom:"💖",vagany:"🔥",talp:"🌿"});
const words=el=>{const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let t;while(t=w.nextNode())if(/leterő|gyógyital/i.test(t.data))t.data=t.data.replace(/Életerő/g,"Lelkierő").replace(/életerő/g,"lelkierő").replace(/gyógyital/gi,"Kakaó")};
const d0=draw,s0=sheet;
draw=()=>{d0();if(S.story==="l"){words($("page"));words($("sheet"))}};
sheet=()=>{s0();if(S.story==="l")words(win)};
const st=document.createElement("style");st.textContent="#page p{white-space:pre-line}";document.head.append(st);
}
menu();
