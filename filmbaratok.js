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
Object.defineProperty(FBN,1,{enumerable:true,get:()=>FBSTART[S.hero]||FBSTART.gergo});
const FBH={freddy:["🎬 FreddyD (Budapest)","Kocka-radar. +1 ügyesség, +2 életerő",1,2,0,"Kocka-radar"],
sheep:["🐑 BlackSheep (Kecskemét)","Szóvicc-arzenál. +2 szerencse",0,0,2,"szóvicc-arzenál"],
sorter:["🏀 Sorter (Kecskemét)","Space Jam-mez. +4 életerő",0,4,0,"Space Jam-mez"],
gergo:["🦸 Gergő (Szeged)","Marvel-lexikon. +2 ügyesség",2,0,0,"Marvel-lexikon"]};
const KAROLY=["🗝️ Károly","A titkos karakter. +2 ügyesség, +2 szerencse",2,2,2,"Marvel-lexikon"];
