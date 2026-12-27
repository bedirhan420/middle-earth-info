{
/*DATA*/
const RACE={X:["Eru","#f4f1e6"],V:["Vala","#b59cff"],M:["Maia","#7fb2ff"],E:["Elf","#4fc9a6"],P:["Yarı-Elf","#e4be55"],A:["İnsan","#e88d62"],D:["Cüce","#b98e62"]};
const HOUSES={val:"Valar ve Maiar",van:"Vanyar",fin:"Finwë Hanedanı (Noldor)",tel:"Elwë, Olwë ve Elmo (Sindar/Teleri)",sil:"Silvan ve Sindar krallar",ped:"Peredhil (Yarı-Elfler)",beo:"Bëor Hanedanı",had:"Hador Hanedanı",hal:"Haleth Hanedanı",num:"Númenor Kralları",and:"Andúnië Lordları ve Elendil",arn:"Arnor, Arthedain ve Dúnedain",gon:"Gondor Kralları",ste:"Gondor Kâhyaları ve Dol Amroth",roh:"Rohan (Eorl Soyu)",dur:"Durin Soyu (Cüceler)",dwo:"Diğer Cüceler"};
const VIEWS=[
 ["ilk","Birinci Çağ: Elfler, Maiar ve Edain",["van","fin","tel","ped","beo","had","hal"],["melian","elros"]],
 ["kral","Elros'tan Aragorn'a: Númenor, Arnor, Gondor",["num","and","arn","gon"],["elrond","arwen","earendil","elwing"]],
 ["gro","Gondor Kâhyaları, Dol Amroth ve Rohan",["ste","roh"],[]],
 ["all","Tüm soylar (çok büyük)",null,[]],
 ...Object.entries(HOUSES).map(([k,v])=>[k,v,[k],[]])
];
// id|ad|diğer adlar|ırk|hane|doğum|ölüm|not
const PEOPLE=`eru|Eru Ilúvatar|Tek, Her Şeyin Babası|X|val|||Ainur'u düşüncesinden yarattı; Elfler ve İnsanlar onun Çocukları'dır.
manwe|Manwë|Súlimo|V|val|||Valar'ın kralı, Arda'nın Yüce Kralı; rüzgârların efendisi. Taniquetil'deki Ilmarin'de oturur.
varda|Varda|Elentári, Elbereth, Tintallë|V|val|||Yıldızların Kraliçesi; Elflerin en çok yakardığı Vala.
melkor|Melkor|Morgoth Bauglir, Kara Düşman|V|val||BÇ ~587 (Boşluğa atıldı)|Ainur'un en güçlüsüydü; uyumsuzluğu Arda'daki kötülüğün kaynağı oldu. Fëanor ona Morgoth adını verdi.
ulmo|Ulmo|Suların Efendisi|V|val|||Denizlerin ve tüm suların Vala'sı; sürgündeki Noldor'u hiç unutmadı.
aule|Aulë|Demirci|V|val|||Maddenin ve zanaatın Vala'sı; Cücelerin yapıcısı.
yavanna|Yavanna|Kementári|V|val|||Büyüyen her şeyin Vala'sı; İki Ağaç'ı o yarattı.
mandos|Námo|Mandos|V|val|||Ölülerin Evleri'nin efendisi ve Yargıç.
vaire|Vairë|Dokumacı|V|val|||Dünyanın tarihini dokur.
irmo|Irmo|Lórien|V|val|||Düşlerin ve rüyaların efendisi.
este|Estë|Şifacı|V|val|||Yorgunluğu ve yaraları iyileştirir.
nienna|Nienna||V|val|||Yasın ve merhametin Vala'sı; Námo ve Irmo'nun kız kardeşi.
orome|Oromë|Aldaron, Béma|V|val|||Avcı; Elfleri Cuiviénen'de ilk bulan Vala.
vana|Vána|Ebediyen Genç|V|val|||Yavanna'nın küçük kız kardeşi.
tulkas|Tulkas|Astaldo|V|val|||Arda'ya en son gelen savaşçı Vala; Melkor'u zincire vurdu.
nessa|Nessa||V|val|||Oromë'nin kız kardeşi.
eonwe|Eönwë||M|val|||Manwë'nin sancaktarı; Gazap Savaşı'nda Valar ordusunu yönetti.
ilmare|Ilmarë||M|val|||Varda'nın nedimesi.
osse|Ossë||M|val|||Ulmo'nun vasalı; dalgaların efendisi.
uinen|Uinen||M|val|||Denizlerin Hanımı.
melian|Melian||M|val||BÇ ~502 (Orta Dünya'dan ayrıldı)|Vána ve Estë'nin bahçelerinde hizmet etti. Elwë'nin eşi olarak Doriath'ı Melian'ın Kuşağı ile korudu; Elf ve İnsan soylarına Ainur kanını kattı.
olorin|Olórin|Gandalf, Mithrandir, Tharkûn, Incánus|M|val|ÜÇ ~1000'de Orta Dünya'ya geldi|ÜÇ 3021'de Batı'ya döndü|Maiar'ın en bilgesi; Lórien'de yaşadı, Nienna'dan merhamet öğrendi. ÜÇ 3019'da Balrog'la dövüşüp öldü ve Ak Gandalf olarak geri gönderildi.
curumo|Curumo|Saruman, Curunír|M|val|ÜÇ ~1000'de geldi|ÜÇ 3019 (3 Kasım, Shire)|Aulë'nin halkından; İstarilerin başı. Isengard'a yerleşip hain oldu; Gríma onu öldürdü.
aiwendil|Aiwendil|Radagast|M|val|ÜÇ ~1000'de geldi||Yavanna'nın Maia'sı; kuşların ve hayvanların dostu.
alatar|Alatar|Mavi Büyücü (geç adı Morinehtar)|M|val|||Oromë'nin seçtiği İstar; doğuya gitti.
pallando|Pallando|Mavi Büyücü (geç adı Rómestámo)|M|val|||Alatar'ın yoldaşı; doğuya gitti.
mairon|Mairon|Sauron, Gorthaur, Annatar, Büyücü (Necromancer)|M|val||ÜÇ 3019 (25 Mart, Yüzük'le)|Önce Aulë'nin halkındandı; Melkor'un baş hizmetkârı oldu. Tek Yüzük'ü dövdü.
arien|Arien||M|val|||Güneş'in gemisini taşıyan ateş ruhu.
tilion|Tilion||M|val|||Ay'ın dümencisi; Oromë'nin avcısıydı.
gothmog|Gothmog|Balrogların Lordu|M|val||BÇ 510 (Gondolin)|Fëanor ve Fingon'un ölümüne yol açtı; Ecthelion'la birlikte öldü.
durinsbane|Durin'in Belası|Moria Balrog'u|M|val||ÜÇ 3019 (25 Ocak, Zirakzigil)|ÜÇ 1980'de uyanıp Durin VI'yı öldürdü; Gandalf onu yendi.
ingwe|Ingwë|Ingwë Ingweron|E|van|Cuiviénen||Vanyar'ın kralı ve tüm Elflerin Yüce Kralı.
indis|Indis|Güzel Indis|E|van|||Vanya; Finwë'nin ikinci eşi, Ingwë'nin yakın akrabası.
amarie|Amarië||E|van|||Finrod'un sevgilisi; Aman'da kaldı.
elenwe|Elenwë||E|van||AY ~1499 (Helcaraxë)|Turgon'un Vanya eşi; buzları geçerken öldü.
finwe|Finwë|Noldóran|E|fin|Cuiviénen|AY 1495 (Formenos)|Noldor'un ilk kralı; Morgoth onu Formenos'ta öldürdü.
miriel|Míriel|Serindë, Þerindë|E|fin||AY ~1170 (ruhu Mandos'a gitti)|Eşsiz nakışçı; Fëanor'u doğurunca tükendi.
feanor|Fëanor|Curufinwë|E|fin|AY 1169 (Tirion)|AY 1497 (Dagor-nuin-Giliath sonrası)|Noldor'un en büyük ustası: Silmariller ve Tengwar onundur. Yemin'in sahibi.
nerdanel|Nerdanel|Bilge|E|fin|||Mahtan'ın kızı, heykeltıraş; Fëanor'dan ayrılıp Aman'da kaldı.
mahtan|Mahtan||E|fin|||Aulë'nin öğrencisi demirci.
maedhros|Maedhros|Uzun Boylu, Nelyafinwë, Maitimo|E|fin||BÇ ~587|Thangorodrim'den kurtarıldı, Himring'i tuttu. Silmaril elini yakınca kendini ateşli bir yarığa attı.
maglor|Maglor|Kanafinwë, Makalaurë|E|fin||Kıyılarda dolaştığı söylenir|Büyük ozan; Elrond ve Elros'u büyüttü. Silmaril'i denize attı.
celegorm|Celegorm|Ak, Tyelkormo|E|fin||BÇ 506 (Doriath)|Huan'ın efendisi; Dior'la dövüşte öldü.
caranthir|Caranthir|Kara, Morifinwë|E|fin||BÇ 506 (Doriath)|Thargelion'un efendisi.
curufin|Curufin|Usta, Curufinwë|E|fin||BÇ 506 (Doriath)|Fëanor'a en çok benzeyen oğul.
amrod|Amrod|Pityafinwë, Ambarussa|E|fin||BÇ 538 (Sirion Limanları)|İkiz.
amras|Amras|Telufinwë, Ambarussa|E|fin||BÇ 538 (Sirion Limanları)|İkiz.
celebrimbor|Celebrimbor|Gümüş Yumruk, Tyelperinquar|E|fin||İÇ 1697 (Eregion)|Eregion'un efendisi; Güç Yüzükleri'ni ve Üç Yüzük'ü dövdü.
findis|Findis||E|fin|||Finwë ile Indis'in kızı (Orta Dünya Tarihi XII).
lalwen|Írimë|Lalwen|E|fin|||Finwë ile Indis'in kızı; Fingolfin'le sürgüne çıktı (Orta Dünya Tarihi XII).
fingolfin|Fingolfin|Nolofinwë|E|fin|AY 1190|BÇ 456 (Angband kapısı)|Orta Dünya'da Noldor'un Yüce Kralı; teke tek dövüşte Morgoth'a yedi yara açtı.
anaire|Anairë||E|fin|||Fingolfin'in eşi; Aman'da kaldı.
fingon|Fingon|Yiğit, Findekáno|E|fin||BÇ 472 (Nirnaeth)|Maedhros'u kurtardı; Yüce Kral (456–472). Gothmog'un elinde öldü.
turgon|Turgon|Bilge, Turukáno|E|fin||BÇ 510 (Gondolin)|Gondolin'in kralı; Yüce Kral (472–510).
aredhel|Aredhel|Ak Leydi, Írissë|E|fin||BÇ ~400 (Gondolin)|Eöl'ün oğluna attığı zehirli mızrağı karşılayıp öldü.
argon|Argon|Arakáno|E|fin||AY 1500 (Lammoth)|Fingolfin'in en küçük oğlu; varıştaki ilk savaşta öldü (geç yazılar).
eol|Eöl|Kara Elf|E|tel||BÇ ~400 (Caragdûr'dan atıldı)|Nan Elmoth'un demircisi; Thingol'ün akrabası. Anglachel ve Anguirel'i dövdü.
maeglin|Maeglin|Lómion|E|fin|BÇ ~320 (Nan Elmoth)|BÇ 510 (Gondolin)|Gondolin'i Morgoth'a ele verdi; Tuor onu surlardan attı.
idril|Idril|Celebrindal (Gümüş Ayak)|E|fin|AY (Aman)|BÇ ~525'te Batı'ya|Turgon'un tek çocuğu; gizli kaçış yolunu hazırlattı.
gilgalad|Gil-galad|Ereinion, Artanáro|E|fin||İÇ 3441 (Orodruin)|Noldor'un son Yüce Kralı. Silmarillion'a göre Fingon'un, geç yazılara göre Orodreth'in oğlu.
finarfin|Finarfin|Arafinwë|E|fin|AY 1230|Aman'da yaşıyor|Alqualondë'den sonra geri döndü; Aman'daki Noldor'un kralı. Gazap Savaşı'nda Noldor ordusuna önderlik etti.
earwen|Eärwen||E|tel|||Olwë'nin kızı, Alqualondë'nin kuğu-kızı.
finrod|Finrod|Felagund, Ingoldo|E|fin||BÇ 465 (Tol-in-Gaurhoth)|Nargothrond'un kralı, İnsanların Dostu. Beren'i korumak için kurtla boğuşarak öldü.
orodreth|Orodreth|Artaresto|E|fin||BÇ 495 (Tumhalad)|Nargothrond'un son kralı.
angrod|Angrod|Angarato|E|fin||BÇ 455 (Bragollach)|
aegnor|Aegnor|Aikanáro|E|fin||BÇ 455 (Bragollach)|Ölümlü Andreth'i sevdi.
galadriel|Galadriel|Artanis, Nerwen, Altáriel|E|fin|AY 1362 (Tirion)|ÜÇ 3021'de Batı'ya|Sürgüne katılan son Noldor önderi; Nenya'nın taşıyıcısı, Lórien Hanımı.
finduilas|Finduilas|Faelivrin|E|fin||BÇ 496 (Teiglin geçitleri)|Gwindor'un nişanlısı; Túrin'i sevdi.
elwe|Elwë|Thingol, Singollo (Gri Pelerin)|E|tel|Cuiviénen|BÇ ~502 (Menegroth)|Teleri'nin önderi, Doriath'ın kralı. Nauglamír yüzünden Nogrod cücelerince öldürüldü.
olwe|Olwë||E|tel|Cuiviénen||Alqualondë'nin kralı.
elmo|Elmo||E|tel|Cuiviénen||Elwë ve Olwë'nin küçük kardeşi (Bitmemiş Öyküler).
galadhon|Galadhon||E|tel|||Elmo'nun oğlu.
celeborn|Celeborn|Bilge|E|tel||DÇ başında Imladris'te|Thingol'ün akrabası; Galadriel'in eşi, Lórien'in Lordu.
galathil|Galathil||E|tel|||Celeborn'un kardeşi.
nimloth|Nimloth||E|tel||BÇ 506 (Menegroth)|Dior'un eşi.
luthien|Lúthien|Tinúviel|E|tel|AY (Neldoreth)|BÇ ~503 (Tol Galen)|Dünya Çocukları'nın en güzeli; ölümlülüğü seçti.
cirdan|Círdan|Gemi-yapıcı, Nowë|E|tel|Cuiviénen|Son gemiyle Batı'ya|Falas'ın ve Mithlond'un efendisi; Narya'yı Gandalf'a verdi.
oropher|Oropher||E|sil||İÇ 3434 (Dagorlad)|Sinda; Yeşil Orman'ın kralı.
thranduil|Thranduil|Elflerin Kralı|E|sil|||Kuyutorman'ın kralı.
legolas|Legolas|Yeşilyaprak|E|sil||DÇ 120'de Batı'ya|Yüzük Kardeşliği'nin Elf üyesi.
amdir|Amdír|Malgalad|E|sil||İÇ 3434 (Ölü Bataklıklar)|Lórien'in kralı.
amroth|Amroth||E|sil||ÜÇ 1981 (Belfalas Körfezi)|Lórien'in kralı; Nimrodel'i beklerken gemiden denize atladı.
nimrodel|Nimrodel||E|sil||ÜÇ 1981 (kayboldu)|Silvan Elf; Amroth'un sevgilisi.
dior|Dior|Eluchíl (Thingol'ün Varisi), Aranel|P|ped|BÇ 470 (Tol Galen)|BÇ 506 (Menegroth)|Elf, İnsan ve Maia soylarını birleştirdi; Silmaril'i taktı.
elured|Eluréd||P|ped||BÇ 506 (ormanda kayboldu)|
elurin|Elurín||P|ped||BÇ 506 (ormanda kayboldu)|
elwing|Elwing|Ak|P|ped|BÇ ~503|Batı'da|Silmaril'le denize atıldı; Ulmo onu ak kuşa çevirdi. Elf soyunu seçti.
earendil|Eärendil|Denizci, Ardamírë|P|ped|BÇ 503 (Gondolin)|Gökte, Silmaril'le (Akşam Yıldızı)|Vingilot'la Valinor'a ulaştı; Ancalagon'u öldürdü.
elrond|Elrond|Peredhel|P|ped|BÇ 532|ÜÇ 3021'de Batı'ya|Elf soyunu seçti; Imladris'in efendisi, Vilya'nın taşıyıcısı.
elros|Elros|Tar-Minyatur|P|num|BÇ 532|İÇ 442|İnsan soyunu seçti; Númenor'un ilk kralı (İÇ 32–442).
celebrian|Celebrían||E|tel||ÜÇ 2510'da Batı'ya|ÜÇ 2509'da Kızıl Boynuz Geçidi'nde orklarca yaralandı.
elladan|Elladan||P|ped|ÜÇ 130||Elrohir'in ikizi; Dúnedain'le birlikte savaştı.
elrohir|Elrohir||P|ped|ÜÇ 130||Elladan'ın ikizi.
arwen|Arwen|Undómiel (Akşam Yıldızı)|P|ped|ÜÇ 241|DÇ 121 (Cerin Amroth)|Ölümlü yaşamı seçti; Aragorn'un eşi.
eldarion|Eldarion||A|arn|||Birleşik Krallığın varisi; DÇ 120'de kral oldu.
beor|Bëor|Yaşlı (Balan)|A|beo|~BÇ 262|BÇ 355|İlk Edain önderi; Finrod'un hizmetine girdi.
baran|Baran||A|beo|||
boron|Boron||A|beo|||
boromirb|Boromir|Bëor soyundan|A|beo|||Ladros'un lordu.
andreth|Andreth|Saelind (Bilge-kalp)|A|beo|||Athrabeth'te Finrod'la ölüm üzerine konuşan bilge kadın (Orta Dünya Tarihi X).
bregor|Bregor||A|beo|||
bregolas|Bregolas||A|beo||BÇ 455 (Bragollach)|
barahir|Barahir||A|beo||BÇ 460 (Dorthonion)|Bragollach'ta Finrod'u kurtardı ve Barahir Yüzüğü'nü aldı.
emeldir|Emeldir|Erkek Yürekli|A|beo|||Bëor kadınlarını ve çocuklarını Brethil'e götürdü.
baragund|Baragund||A|beo||BÇ 460|
belegund|Belegund||A|beo||BÇ 460|
beren|Beren|Erchamion (Tek Elli), Camlost (Boş Elli)|A|beo|BÇ 432|BÇ ~503 (ilk ölüm BÇ 466)|Silmaril'i Morgoth'un tacından kesti; Mandos'tan geri dönen tek Ölümlü.
morwen|Morwen|Eledhwen (Elf-parlaklığı)|A|beo|BÇ 443|BÇ 500 (Túrin'in mezarında)|
rian|Rían||A|beo|BÇ 450|BÇ 473 (Haudh-en-Ndengin)|
marach|Marach||A|had|||Üçüncü Edain halkının önderi; Hador onun soyundandır.
hador|Hador|Lórindol (Altın Baş)|A|had||BÇ 455 (Eithel Sirion)|Dor-lómin'in lordu; Fingolfin'in vasalı.
galdor|Galdor|Uzun Boylu|A|had||BÇ 462 (Eithel Sirion)|
gundor|Gundor||A|had||BÇ 455|
gloredhel|Glóredhel||A|had|||Hador'un kızı.
hurin|Húrin|Thalion (Yılmaz)|A|had|BÇ 441|BÇ ~502|Nirnaeth'te Turgon'un çekilişini korudu; 28 yıl Morgoth'un esiri kaldı.
huor|Huor||A|had|BÇ 444|BÇ 472 (Nirnaeth)|
turin|Túrin|Turambar, Neithan, Mormegil, Agarwaen|A|had|BÇ 464|BÇ 499 (Cabed-en-Aras)|Glaurung'u öldürdü.
lalaith|Urwen|Lalaith (Gülüş)|A|had|BÇ 466|BÇ 469 (veba)|
nienor|Niënor|Níniel|A|had|BÇ 473|BÇ 499 (Cabed-en-Aras)|
tuor|Tuor|Eladar|A|had|BÇ ~473|BÇ ~525'te Batı'ya|Ulmo'nun elçisi; Eldar'a katıldığı söylenen tek Ölümlü.
haldad|Haldad||A|hal||BÇ 375|Haladin'in önderi.
haleth|Haleth|Avcı|A|hal||BÇ ~420|Halkını Brethil'e yerleştiren kadın önder.
haldar|Haldar||A|hal||BÇ 375|Haleth'in ikizi.
haldan|Haldan||A|hal|||
halmir|Halmir||A|hal|||Brethil'in lordu.
haldir|Haldir|Brethil'li|A|hal||BÇ 472 (Nirnaeth)|
hareth|Hareth||A|hal|||Galdor'un eşi; Húrin ve Huor'un annesi.
handir|Handir||A|hal||BÇ 495|
brandir|Brandir|Topal|A|hal||BÇ 499 (Túrin öldürdü)|
silmarien|Silmariën||A|num|İÇ 521||Tar-Elendil'in kızı; o çağın yasası tahtı ona vermedi. Andúnië Lordları ve Elendil onun soyundandır.
elatan|Elatan||A|and|||Silmariën'in eşi.
valandila|Valandil|Andúnië'nin 1. Lordu|A|and|||
numendil|Númendil|17. Lord|A|and|||
amandil|Amandil|18. ve son Lord|A|and||İÇ ~3316 (Batı'ya yelken açtı)|Sadıklar'ın önderi; Valar'a yalvarmak için batıya gitti.
inzilbeth|Inzilbêth||A|and|||Andúnië soyundan (Lindórië'nin kızı); Ar-Gimilzôr'un eşi.
elendil|Elendil|Uzun Boylu, Voronda|A|and|İÇ 3119|İÇ 3441 (Orodruin)|Arnor ve Gondor'un Yüce Kralı.
isildur|Isildur||A|and|İÇ 3209|ÜÇ 2 (Gladden Ovası)|Tek Yüzük'ü Sauron'un elinden kesti.
anarion|Anárion||A|and|İÇ 3219|İÇ 3440 (Barad-dûr kuşatması)|
elendur|Elendur||A|and|İÇ 3299|ÜÇ 2 (Gladden Ovası)|
aratan|Aratan||A|and||ÜÇ 2 (Gladden Ovası)|
ciryon|Ciryon||A|and||ÜÇ 2 (Gladden Ovası)|
valandiln|Valandil||A|arn|İÇ 3430 (Imladris)|ÜÇ 249|Arnor'un kralı (ÜÇ 10'dan).
vardamir|Vardamir|Nólimon|A|num|İÇ 61|İÇ 471|Asayı hemen oğluna verdi (442–443).
tamandil|Tar-Amandil||A|num|İÇ 192|İÇ 603|Hüküm: İÇ 443–590.
telendil|Tar-Elendil|Parmaitë|A|num|İÇ 350|İÇ 751|Hüküm: İÇ 590–740.
tmeneldur|Tar-Meneldur|Elentirmo|A|num|İÇ 543|İÇ 942|Hüküm: İÇ 740–883. Gökbilimci.
aldarion|Tar-Aldarion|Denizci|A|num|İÇ 700|İÇ 1098|Hüküm: İÇ 883–1075. Maceracılar Loncası'nı kurdu.
erendis|Erendis|Batı-Hanımı|A|num||İÇ 985|Aldarion'un eşi.
ancalime|Tar-Ancalimë||A|num|İÇ 873|İÇ 1285|Hüküm: İÇ 1075–1280; ilk hükümdar kraliçe.
hallacar|Hallacar||A|num|||Ancalimë'nin eşi; Vardamir soyundan.
tanarion|Tar-Anárion||A|num|İÇ 1003|İÇ 1404|Hüküm: İÇ 1280–1394.
surion|Tar-Súrion||A|num|İÇ 1174|İÇ 1574|Hüküm: İÇ 1394–1556.
telperien|Tar-Telperiën||A|num|İÇ 1320|İÇ 1731|Hüküm: İÇ 1556–1731; evlenmedi.
isilmo|Isilmo||A|num|||Tar-Súrion'un oğlu.
minastir|Tar-Minastir||A|num|İÇ 1474|İÇ 1873|Hüküm: İÇ 1731–1869; Gil-galad'a donanma yolladı.
ciryatan|Tar-Ciryatan||A|num|İÇ 1634|İÇ 2035|Hüküm: İÇ 1869–2029.
atanamir|Tar-Atanamir|Büyük, İsteksiz|A|num|İÇ 1800|İÇ 2251|Hüküm: İÇ 2029–2221; ölüme direnen ilk kral.
ancalimon|Tar-Ancalimon||A|num|İÇ 1986|İÇ 2386|Hüküm: İÇ 2221–2386; Kralın Adamları ile Sadıklar ayrılığı başladı.
telemmaite|Tar-Telemmaitë||A|num|İÇ 2136|İÇ 2526|Hüküm: İÇ 2386–2526.
vanimelde|Tar-Vanimeldë||A|num|İÇ 2277|İÇ 2637|Hüküm: İÇ 2526–2637.
herucalmo|Herucalmo|Tar-Anducal|A|num||İÇ 2657|Eşi ölünce tahtı gasp etti (2637–2657).
alcarin|Tar-Alcarin||A|num|İÇ 2406|İÇ 2737|Hüküm: İÇ 2657–2737.
calmacil|Tar-Calmacil||A|num|İÇ 2516|İÇ 2825|Hüküm: İÇ 2737–2825.
ardamin|Tar-Ardamin||A|num|İÇ 2618|İÇ 2899|Hüküm: İÇ 2825–2899 (yalnız Bitmemiş Öyküler listesinde).
adunakhor|Ar-Adûnakhôr|Tar-Herunúmen|A|num|İÇ 2709|İÇ 2962|Hüküm: İÇ 2899–2962; Adûnaic adla hükmeden ilk kral.
zimrathon|Ar-Zimrathôn|Tar-Hostamir|A|num|İÇ 2798|İÇ 3033|Hüküm: İÇ 2962–3033.
sakalthor|Ar-Sakalthôr|Tar-Falassion|A|num|İÇ 2876|İÇ 3102|Hüküm: İÇ 3033–3102.
gimilzor|Ar-Gimilzôr|Tar-Telemnar|A|num|İÇ 2960|İÇ 3177|Hüküm: İÇ 3102–3177; Sadıklara zulmetti.
tarpalantir|Tar-Palantir|Ar-Inziladûn|A|num|İÇ 3035|İÇ 3255|Hüküm: İÇ 3177–3255; eski yollara döndü.
gimilkhad|Gimilkhâd||A|num|İÇ 3044|İÇ 3243|Kralın Adamları'nın önderi.
zimraphel|Tar-Míriel|Ar-Zimraphel|A|num|İÇ 3117|İÇ 3319 (Batış)|Meşru kraliçe; Ar-Pharazôn onunla zorla evlendi.
pharazon|Ar-Pharazôn|Altın, Tar-Calion|A|num|İÇ 3118|İÇ 3319 (Aman'da toprak altında)|Hüküm: İÇ 3255–3319; Sauron'u esir aldı, sonra Valinor'a saldırdı.
eldacara|Eldacar (Arnor)||A|arn||ÜÇ 339|
arantar|Arantar||A|arn||ÜÇ 435|
tarcil|Tarcil||A|arn||ÜÇ 515|
tarondora|Tarondor (Arnor)||A|arn||ÜÇ 602|
valandur|Valandur||A|arn||ÜÇ 652|Öldürüldü.
elendura|Elendur (Arnor)||A|arn||ÜÇ 777|
earendura|Eärendur||A|arn||ÜÇ 861|Ölümüyle Arnor üç krallığa bölündü.
amlaith|Amlaith|Fornost'lu|A|arn||ÜÇ 946|Arthedain'in ilk kralı.
belega|Beleg (Arthedain)||A|arn||ÜÇ 1029|
mallor|Mallor||A|arn||ÜÇ 1110|
celepharn|Celepharn||A|arn||ÜÇ 1191|
celebrindor|Celebrindor||A|arn||ÜÇ 1272|
malvegil|Malvegil||A|arn||ÜÇ 1349|Angmar onun zamanında belirdi.
argeleb1|Argeleb I||A|arn||ÜÇ 1356|Adına Ar- önekini ilk alan; Rhudaur'la savaşta öldü.
arveleg1|Arveleg I||A|arn||ÜÇ 1409|Angmar saldırısında öldü.
araphor|Araphor||A|arn||ÜÇ 1589|
argeleb2|Argeleb II||A|arn||ÜÇ 1670|Hobbitlere Baranduin ötesini verdi (1601).
arvegil|Arvegil||A|arn||ÜÇ 1743|
arveleg2|Arveleg II||A|arn||ÜÇ 1813|
araval|Araval||A|arn||ÜÇ 1891|
araphant|Araphant||A|arn||ÜÇ 1964|
arvedui|Arvedui|Son Kral|A|arn||ÜÇ 1975 (Forochel Körfezi)|Arthedain'in son kralı; Gondor tahtını da talep etti.
aranarth|Aranarth||A|arn||ÜÇ 2106|Dúnedain'in ilk Reisi.
arahael|Arahael||A|arn||ÜÇ 2177|
aranuir|Aranuir||A|arn||ÜÇ 2247|
aravir|Aravir||A|arn||ÜÇ 2319|
aragorn1|Aragorn I||A|arn||ÜÇ 2327|Kurtlar tarafından öldürüldü.
araglas|Araglas||A|arn||ÜÇ 2455|
arahad1|Arahad I||A|arn||ÜÇ 2523|
aragost|Aragost||A|arn||ÜÇ 2588|
aravorn|Aravorn||A|arn||ÜÇ 2654|
arahad2|Arahad II||A|arn||ÜÇ 2719|
arassuil|Arassuil||A|arn||ÜÇ 2784|
arathorn1|Arathorn I||A|arn||ÜÇ 2848|
argonui|Argonui||A|arn||ÜÇ 2912|
arador|Arador||A|arn||ÜÇ 2930 (troller)|
arathorn2|Arathorn II||A|arn|ÜÇ 2873|ÜÇ 2933 (ork oku)|
gilraen|Gilraen|Güzel|A|arn|ÜÇ 2907|ÜÇ 3007|Aragorn'un annesi.
dirhael|Dírhael||A|arn|||Aranarth soyundan.
ivorwen|Ivorwen||A|arn|||Gilraen'in annesi.
aragorn2|Aragorn II|Elessar, Estel, Yolgezer, Thorongil, Envinyatar|A|arn|ÜÇ 2931 (1 Mart)|DÇ 120 (1 Mart)|Birleşik Krallığın ilk kralı (ÜÇ 3019–DÇ 120).
meneldil|Meneldil||A|gon|İÇ 3318|ÜÇ 158|Gondor'un ilk bağımsız kralı.
cemendur|Cemendur||A|gon||ÜÇ 238|
earendilg|Eärendil (Gondor)||A|gon||ÜÇ 324|
anardil|Anardil||A|gon||ÜÇ 411|
ostoher|Ostoher||A|gon||ÜÇ 492|Minas Anor'u yeniden kurdu (420).
romendacil1|Rómendacil I|Tarostar|A|gon||ÜÇ 541|Doğulularla savaşta öldü.
turambar|Turambar||A|gon||ÜÇ 667|
atanatar1|Atanatar I||A|gon||ÜÇ 748|
siriondil|Siriondil||A|gon||ÜÇ 830|
falastur|Tarannon Falastur||A|gon||ÜÇ 913|İlk Gemi-kral; çocuksuz öldü.
beruthiel|Berúthiel||A|gon|||Falastur'un eşi; kedileriyle anılır.
tarciryan|Tarciryan||A|gon|||Falastur'un kardeşi.
earnil1|Eärnil I||A|gon||ÜÇ 936|Umbar'ı aldı (933); denizde kayboldu.
ciryandil|Ciryandil||A|gon||ÜÇ 1015|Umbar kuşatmasında öldü.
hyarmendacil1|Hyarmendacil I|Ciryaher|A|gon||ÜÇ 1149|Harad'ı yendi (1050); Gondor zirvede.
atanatar2|Atanatar II|Alcarin|A|gon||ÜÇ 1226|
narmacil1|Narmacil I||A|gon||ÜÇ 1294|Çocuksuz.
calmacilg|Calmacil||A|gon||ÜÇ 1304|
calimehtarb|Calimehtar (prens)||A|gon|||Calmacil'in küçük kardeşi.
romendacil2|Rómendacil II|Minalcar|A|gon||ÜÇ 1366|Naip (1240), sonra kral (1304); Kuzeylilerle ittifak kurdu.
vidugavia|Vidugavia|Rhovanion Kralı|A|gon|||Kuzeyli kral.
vidumavi|Vidumavi||A|gon|||Kuzeyli; Valacar'ın eşi.
valacar|Valacar||A|gon||ÜÇ 1432|
eldacarg|Eldacar|Vinitharya|A|gon||ÜÇ 1490|Akraba Kavgası'nda tahttan indirildi (1437–1447).
castamir|Castamir|Gaspçı|A|gon||ÜÇ 1447|1437–1447 gaspçı; Eldacar onu öldürdü.
ornendil|Ornendil||A|gon||ÜÇ 1437|Castamir öldürttü.
aldamir|Aldamir||A|gon||ÜÇ 1540|Harad ve Korsanlarla savaşta öldü.
hyarmendacil2|Hyarmendacil II|Vinyarion|A|gon||ÜÇ 1621|
minardil|Minardil||A|gon||ÜÇ 1634|Korsanlar Pelargir'de öldürdü.
telemnar|Telemnar||A|gon||ÜÇ 1636 (Büyük Veba)|
minastan|Minastan||A|gon|||
tarondorg|Tarondor||A|gon||ÜÇ 1798|En uzun hüküm (162 yıl); sarayı Minas Anor'a taşıdı.
telumehtar|Telumehtar|Umbardacil|A|gon||ÜÇ 1850|Umbar'ı geri aldı (1810).
narmacil2|Narmacil II||A|gon||ÜÇ 1856|Arabalılarla savaşta öldü.
arciryas|Arciryas||A|gon|||Narmacil II'nin kardeşi.
calimehtar|Calimehtar||A|gon||ÜÇ 1936|Dagorlad'da Arabalıları yendi (1899).
ondoher|Ondoher||A|gon||ÜÇ 1944|
artamir|Artamir||A|gon||ÜÇ 1944|
faramiro|Faramir (prens)||A|gon||ÜÇ 1944|
firiel|Fíriel||A|gon|ÜÇ 1896||Arvedui'nin eşi.
calimmacil|Calimmacil||A|gon|||
siriondilb|Siriondil (prens)||A|gon|||
earnil2|Eärnil II||A|gon||ÜÇ 2043|Güney Ithilien'de zafer kazandı (1944).
earnur|Eärnur|Son Kral|A|gon||ÜÇ 2050 (Minas Morgul'da kayboldu)|Fornost'ta Cadı-kral'ı yendi (1975).
ecthelion2|Ecthelion II||A|ste||ÜÇ 2984|Hükümdar Kâhya.
denethor2|Denethor II||A|ste|ÜÇ 2930|ÜÇ 3019 (15 Mart)|Son Hükümdar Kâhya.
finduilasd|Finduilas|Dol Amroth'lu|A|ste|ÜÇ 2950|ÜÇ 2988|
adrahil|Adrahil||A|ste|||Dol Amroth Prensi.
imrahil|Imrahil||A|ste|ÜÇ 2955|DÇ 34|Dol Amroth Prensi.
boromirs|Boromir||A|ste|ÜÇ 2978|ÜÇ 3019 (26 Şubat, Amon Hen)|Yüzük Kardeşliği üyesi.
faramir|Faramir||A|ste|ÜÇ 2983|DÇ 82|Son Kâhya, sonra Ithilien Prensi.
elboron|Elboron||A|ste|||Ithilien Prensi.
elphir|Elphir||A|ste|||
erchirion|Erchirion||A|ste|||
amrothos|Amrothos||A|ste|||
lothiriel|Lothíriel||A|ste|||Éomer'in eşi.
leod|Léod||A|roh|ÜÇ 2459|ÜÇ 2501|Éothéod'un lordu.
eorl|Eorl|Genç|A|roh|ÜÇ 2485|ÜÇ 2545|Celebrant'ta Gondor'u kurtardı; Rohan'ın ilk kralı.
brego|Brego||A|roh|ÜÇ 2512|ÜÇ 2570|Meduseld'i yaptırdı.
baldor|Baldor||A|roh|ÜÇ 2515|ÜÇ 2570|Ölüler Yolu'na girip kayboldu.
aldor|Aldor|Yaşlı|A|roh|ÜÇ 2544|ÜÇ 2645|
frea|Fréa||A|roh|ÜÇ 2570|ÜÇ 2659|
freawine|Fréawine||A|roh|ÜÇ 2594|ÜÇ 2680|
goldwine|Goldwine||A|roh|ÜÇ 2619|ÜÇ 2699|
deor|Déor||A|roh|ÜÇ 2644|ÜÇ 2718|
gram|Gram||A|roh|ÜÇ 2668|ÜÇ 2741|
helm|Helm|Çekiç-el|A|roh|ÜÇ 2691|ÜÇ 2759|Uzun Kış'ta Helm Dibi'ne sığındı.
helmhaleth|Haleth (Helm'in oğlu)||A|roh||ÜÇ 2758|
hama|Háma (Helm'in oğlu)||A|roh||ÜÇ 2759|
hild|Hild||A|roh|||Helm'in kız kardeşi.
frealaf|Fréaláf|Hildeson|A|roh|ÜÇ 2726|ÜÇ 2798|İkinci Soy'u başlattı.
brytta|Brytta|Léofa|A|roh|ÜÇ 2752|ÜÇ 2842|
walda|Walda||A|roh|ÜÇ 2780|ÜÇ 2851|Orklarca öldürüldü.
folca|Folca|Avcı|A|roh|ÜÇ 2804|ÜÇ 2864|
folcwine|Folcwine||A|roh|ÜÇ 2830|ÜÇ 2903|
folcred|Folcred||A|roh||ÜÇ 2885 (Ithilien)|
fastred|Fastred||A|roh||ÜÇ 2885 (Ithilien)|
fengel|Fengel||A|roh|ÜÇ 2870|ÜÇ 2953|
thengel|Thengel||A|roh|ÜÇ 2905|ÜÇ 2980|
morwenl|Morwen|Lossarnach'lı|A|roh|||Thengel'in Gondorlu eşi.
theoden|Théoden|Ednew (Yenilenmiş)|A|roh|ÜÇ 2948|ÜÇ 3019 (15 Mart, Pelennor)|
elfhild|Elfhild||A|roh||ÜÇ 2978|Théodred'i doğururken öldü.
theodred|Théodred||A|roh|ÜÇ 2978|ÜÇ 3019 (Isen Geçitleri)|
theodwyn|Théodwyn||A|roh|ÜÇ 2963|ÜÇ 3002|
eomund|Éomund||A|roh||ÜÇ 3002|Doğu Mark'ın Mareşali.
eomer|Éomer|Éadig|A|roh|ÜÇ 2991|DÇ 63|Üçüncü Soy'un ilk kralı.
eowyn|Éowyn|Kalkan-kız|A|roh|ÜÇ 2995||Cadı-kral'ı öldürdü.
elfwine|Elfwine|Güzel|A|roh|||
durin1|Durin I|Ölümsüz|D|dur|Gundabad'da uyandı||Yedi Ata'nın en büyüğü; Khazad-dûm'u kurdu.
durin6|Durin VI||D|dur|ÜÇ 1731|ÜÇ 1980|Balrog tarafından öldürüldü.
nain1|Náin I||D|dur|ÜÇ 1832|ÜÇ 1981|
thrain1|Thráin I||D|dur|ÜÇ 1934|ÜÇ 2190|Erebor'u kurdu (1999); Arkenstone'u buldu.
thorin1|Thorin I||D|dur|ÜÇ 2035|ÜÇ 2289|Gri Dağlar'a göçtü (2210).
gloind|Glóin||D|dur|ÜÇ 2136|ÜÇ 2385|
oind|Óin||D|dur|ÜÇ 2238|ÜÇ 2488|
nain2|Náin II||D|dur|ÜÇ 2338|ÜÇ 2585|
dain1|Dáin I||D|dur|ÜÇ 2440|ÜÇ 2589 (ejder)|
borin|Borin||D|dur|ÜÇ 2450|ÜÇ 2711|
thror|Thrór||D|dur|ÜÇ 2542|ÜÇ 2790 (Moria, Azog)|Erebor'a döndü (2590); Smaug onu kovdu (2770).
fror|Frór||D|dur|ÜÇ 2552|ÜÇ 2589 (ejder)|
gror|Grór||D|dur|ÜÇ 2563|ÜÇ 2805|Demir Tepeler'in lordu.
farin|Farin||D|dur|ÜÇ 2560|ÜÇ 2803|
thrain2|Thráin II||D|dur|ÜÇ 2644|ÜÇ 2850 (Dol Guldur)|Yedi Yüzük'ün sonuncusunu taşıdı.
thorin2|Thorin II|Meşekalkan|D|dur|ÜÇ 2746|ÜÇ 2941 (Beş Ordu Savaşı)|
frerin|Frerin||D|dur|ÜÇ 2751|ÜÇ 2799 (Azanulbizar)|
dis|Dís||D|dur|ÜÇ 2760||Tarihte adı geçen tek cüce kadın.
fili|Fíli||D|dur|ÜÇ 2859|ÜÇ 2941|
kili|Kíli||D|dur|ÜÇ 2864|ÜÇ 2941|
naini|Náin (Demir Tepeler)||D|dur|ÜÇ 2665|ÜÇ 2799 (Azanulbizar)|Azog tarafından öldürüldü.
dain2|Dáin II|Demirayak|D|dur|ÜÇ 2767|ÜÇ 3019 (Dale Savaşı)|Azog'u öldürdü (2799); Dağ Altı Kralı (2941).
thorin3|Thorin III|Taşmiğfer|D|dur|ÜÇ 2866||
durin7|Durin VII|Son|D|dur|DÇ||Durin soyunun son kralı; halkını Moria'ya geri götürdü.
fundin|Fundin||D|dur|ÜÇ 2662|ÜÇ 2799|
groin|Gróin||D|dur|ÜÇ 2671|ÜÇ 2923|
balin|Balin||D|dur|ÜÇ 2763|ÜÇ 2994 (Moria)|Moria'yı geri almaya çalıştı.
dwalin|Dwalin||D|dur|ÜÇ 2772|DÇ 91|
oin|Óin||D|dur|ÜÇ 2774|ÜÇ 2994 (Moria)|
gloin|Glóin||D|dur|ÜÇ 2783|DÇ 15|
gimli|Gimli|Elf-dostu|D|dur|ÜÇ 2879|DÇ 120'de Legolas'la Batı'ya|Yüzük Kardeşliği'nin Cüce üyesi.
mim|Mîm|Bodur-cüce|D|dwo||BÇ ~500 (Húrin öldürdü)|Amon Rûdh'un sahibi; Túrin'i ele verdi.
khim|Khîm||D|dwo||BÇ ~486|Andróg'un okuyla öldü.
ibun|Ibun||D|dwo|||Mîm'in oğlu.
azaghal|Azaghâl|Belegost Lordu|D|dwo||BÇ 472 (Nirnaeth)|Ölmeden önce Glaurung'u yaraladı.
telchar|Telchar|Nogrod'lu|D|dwo|||Narsil ve Angrist'i dövdü.`;
// "ebeveyn1+ebeveyn2>çocuk,çocuk"  (~ = aradaki kuşaklar atlanmış)
const UNIONS=`manwe+varda>|aule+yavanna>|mandos+vaire>|irmo+este>|orome+vana>|tulkas+nessa>|osse+uinen>|elwe+melian>luthien|finwe+miriel>feanor|finwe+indis>fingolfin,finarfin,findis,lalwen|mahtan>nerdanel|feanor+nerdanel>maedhros,maglor,celegorm,caranthir,curufin,amrod,amras|curufin>celebrimbor|fingolfin+anaire>fingon,turgon,aredhel,argon|fingon>gilgalad|turgon+elenwe>idril|eol+aredhel>maeglin|finarfin+earwen>finrod,orodreth,angrod,aegnor,galadriel|orodreth>finduilas|olwe>earwen|elmo>galadhon|galadhon>celeborn,galathil|galathil>nimloth|celeborn+galadriel>celebrian|beren+luthien>dior|dior+nimloth>elured,elurin,elwing|tuor+idril>earendil|earendil+elwing>elrond,elros|elrond+celebrian>elladan,elrohir,arwen|aragorn2+arwen>eldarion|oropher>thranduil|thranduil>legolas|amdir>amroth|beor>baran|baran>boron|boron>boromirb|boromirb>bregor,andreth|bregor>bregolas,barahir|bregolas>baragund,belegund|barahir+emeldir>beren|baragund>morwen|belegund>rian|marach~>hador|hador>galdor,gundor,gloredhel|galdor+hareth>hurin,huor|hurin+morwen>turin,lalaith,nienor|huor+rian>tuor|haldad>haleth,haldar|haldar>haldan|haldan>halmir|halmir>haldir,hareth|haldir+gloredhel>handir|handir>brandir|elros>vardamir|vardamir>tamandil|tamandil>telendil|telendil>tmeneldur,silmarien|tmeneldur>aldarion|aldarion+erendis>ancalime|ancalime+hallacar>tanarion|tanarion>surion|surion>telperien,isilmo|isilmo>minastir|minastir>ciryatan|ciryatan>atanamir|atanamir>ancalimon|ancalimon>telemmaite|telemmaite>vanimelde|vanimelde+herucalmo>alcarin|alcarin>calmacil|calmacil>ardamin|ardamin>adunakhor|adunakhor>zimrathon|zimrathon>sakalthor|sakalthor>gimilzor|gimilzor+inzilbeth>tarpalantir,gimilkhad|tarpalantir>zimraphel|gimilkhad>pharazon|pharazon+zimraphel>|silmarien+elatan>valandila|valandila~>numendil|valandila~>inzilbeth|numendil>amandil|amandil>elendil|elendil>isildur,anarion|isildur>elendur,aratan,ciryon,valandiln|anarion>meneldil|valandiln>eldacara|eldacara>arantar|arantar>tarcil|tarcil>tarondora|tarondora>valandur|valandur>elendura|elendura>earendura|earendura>amlaith|amlaith>belega|belega>mallor|mallor>celepharn|celepharn>celebrindor|celebrindor>malvegil|malvegil>argeleb1|argeleb1>arveleg1|arveleg1>araphor|araphor>argeleb2|argeleb2>arvegil|arvegil>arveleg2|arveleg2>araval|araval>araphant|araphant>arvedui|arvedui+firiel>aranarth|aranarth>arahael|arahael>aranuir|aranuir>aravir|aravir>aragorn1|aragorn1>araglas|araglas>arahad1|arahad1>aragost|aragost>aravorn|aravorn>arahad2|arahad2>arassuil|arassuil>arathorn1|arathorn1>argonui|argonui>arador|arador>arathorn2|aranarth~>dirhael|dirhael+ivorwen>gilraen|arathorn2+gilraen>aragorn2|meneldil>cemendur|cemendur>earendilg|earendilg>anardil|anardil>ostoher|ostoher>romendacil1|romendacil1>turambar|turambar>atanatar1|atanatar1>siriondil|siriondil>falastur,tarciryan|falastur+beruthiel>|tarciryan>earnil1|earnil1>ciryandil|ciryandil>hyarmendacil1|hyarmendacil1>atanatar2|atanatar2>narmacil1,calmacilg,calimehtarb|calmacilg>romendacil2|calimehtarb~>castamir|romendacil2>valacar|vidugavia>vidumavi|valacar+vidumavi>eldacarg|eldacarg>ornendil,aldamir|aldamir>hyarmendacil2|hyarmendacil2>minardil|minardil>telemnar,minastan|minastan>tarondorg|tarondorg>telumehtar|telumehtar>narmacil2,arciryas|narmacil2>calimehtar|calimehtar>ondoher|ondoher>artamir,faramiro,firiel|arciryas>calimmacil|calimmacil>siriondilb|siriondilb>earnil2|earnil2>earnur|ecthelion2>denethor2|adrahil>finduilasd,imrahil|denethor2+finduilasd>boromirs,faramir|faramir+eowyn>elboron|imrahil>elphir,erchirion,amrothos,lothiriel|leod>eorl|eorl>brego|brego>aldor,baldor|aldor>frea|frea>freawine|freawine>goldwine|goldwine>deor|deor>gram|gram>helm,hild|helm>helmhaleth,hama|hild>frealaf|frealaf>brytta|brytta>walda|walda>folca|folca>folcwine|folcwine>folcred,fastred,fengel|fengel>thengel|thengel+morwenl>theoden,theodwyn|theoden+elfhild>theodred|eomund+theodwyn>eomer,eowyn|eomer+lothiriel>elfwine|durin1~>durin6|durin6>nain1|nain1>thrain1|thrain1>thorin1|thorin1>gloind|gloind>oind|oind>nain2|nain2>dain1,borin|dain1>thror,fror,gror|thror>thrain2|thrain2>thorin2,frerin,dis|dis>fili,kili|gror>naini|naini>dain2|dain2>thorin3|thorin3~>durin7|borin>farin|farin>fundin,groin|fundin>balin,dwalin|groin>oin,gloin|gloin>gimli|mim>khim,ibun`;
const KIN=`eru-manwe:Ainur onun düşüncesinden doğdu|melkor-manwe:Ilúvatar'ın düşüncesinde kardeş|yavanna-vana:kız kardeş|orome-nessa:kardeş|mandos-irmo:kardeş (Fëanturi)|irmo-nienna:kardeş|elwe-olwe:kardeş|olwe-elmo:kardeş|elwe-cirdan:akraba|elwe-eol:akraba|ingwe-indis:akraba|amroth-nimrodel:sevgili|orodreth-gilgalad:geç yazılarda babası|finrod-amarie:sevgili|aegnor-andreth:aşk (Athrabeth)|mairon-melkor:baş hizmetkârı|gothmog-melkor:hizmetkârı|durinsbane-melkor:hizmetkârı|ulmo-osse:vasalı|manwe-eonwe:sancaktarı|varda-ilmare:nedimesi|aule-curumo:halkından|aule-mairon:önce halkındandı|yavanna-aiwendil:halkından|orome-alatar:seçtiği|manwe-olorin:Manwë ve Varda'nın Maia'sı|este-melian:bahçelerinde hizmet etti|aule-durin1:yapıcısı|vardamir-hallacar:soyundan`;

// [çağ, yıl ("~" yaklaşık), başlık, açıklama, yer, tür (c kozmik, w savaş, b doğum/ölüm, f diğer), kişiler, özel etiket]
const EVENTS=[
["ON",0.3,"Ainulindalë","Ilúvatar Ainur'a bir tema verir; Melkor kendi düşüncelerini katıp uyumu bozar. Ilúvatar müziği Eä olarak varlığa getirir.",null,"c",["eru","manwe","melkor"]],
["ON",1,"Valar Arda'ya iner","Valar dünyayı biçimlendirmeye girişir; Melkor her yaptıklarını bozar.","a:middle","c",["manwe","melkor"]],
["ON",1.6,"Tulkas gelir","Tulkas'ın gelişiyle Melkor Arda'dan kaçar; Valar ilk baharı yaşar.","a:middle","c",["tulkas","melkor"]],
["ON",2.2,"İki Lamba ve Almaren","Aulë kuzeye Illuin'i, güneye Ormal'ı diker; Valar ortadaki Almaren adasında oturur.","a:almaren","c",["aule"]],
["ON",2.6,"Utumno kazılır","Melkor gizlice döner ve kuzeyin derinliklerinde Utumno kalesini kurar.","a:utumno","c",["melkor"]],
["ON",3.1,"Lambaların yıkılışı","Melkor lambaları devirir; alevler ve seller dünyayı bozar, Almaren yok olur.","a:almaren","w",["melkor"]],
["ON",3.7,"Valinor kurulur","Valar batıdaki Aman'a çekilip Pelóri dağlarını yükseltir; Valmar şehri kurulur.","a:valmar","f",["manwe"]],
["ON",4.4,"İki Ağaç","Yavanna Ezellohar tepesinde Telperion ile Laurelin'i şarkıyla büyütür; Ağaçlar Yılları başlar (AY 1).","a:valmar","c",["yavanna","nienna"]],
["ON",5,"Cücelerin yapılışı","Aulë Yedi Ata'yı yapar; Ilúvatar onları kabul eder, ama Elflerden sonra uyanmak üzere uyutur. Durin Gundabad'da uyanacaktır.",null,"c",["aule","durin1"]],
["AY","~1000","Varda yıldızları yakar","Elflerin uyanışı yaklaşırken Varda yeni yıldızlar ve Valacirca takımyıldızını yerleştirir.","a:taniquetil","c",["varda"]],
["AY",1050,"Elflerin uyanışı","Quendi, Cuiviénen gölünün kıyısında yıldızların altında uyanır.","a:cuivienen","c",["ingwe","finwe","elwe"]],
["AY",1085,"Oromë Elfleri bulur","Av sırasında Oromë Quendi'ye rastlar ve Valar'a haber verir.","a:cuivienen","f",["orome"]],
["AY",1090,"Güçlerin Savaşı","Valar Elfler için Melkor'a savaş açar ve Utumno'yu kuşatır.","a:utumno","w",["tulkas","melkor","orome"]],
["AY",1099,"Melkor zincire vurulur","Tulkas Melkor'u yener; Angainor zinciriyle Mandos'a götürülür ve üç çağ hapsedilir.","a:utumno","w",["tulkas","melkor","mandos"]],
["AY",1102,"Üç elçi Valinor'da","Ingwë, Finwë ve Elwë Valinor'un ışığını görüp halklarına döner.","a:valmar","f",["ingwe","finwe","elwe"]],
["AY",1105,"Büyük Yolculuk başlar","Vanyar, Noldor ve Teleri batıya yürür; çağrıyı reddedenler Avari olur.","a:cuivienen","f",["ingwe","finwe","elwe","olwe"]],
["AY","~1130","Elwë Nan Elmoth'ta","Elwë Melian'ın şarkısına kapılıp kaybolur; onu bekleyen Teleri Beleriand'da kalır ve Sindar olur.","b:nanelmoth","b",["elwe","melian"]],
["AY",1132,"Vanyar ve Noldor Aman'da","Ulmo onları bir ada üzerinde denizden geçirir.","a:tirion","f",["ingwe","finwe","ulmo"]],
["AY","~1150","Teleri Tol Eressëa'da","Olwë'nin halkı adada yerleşir; Ossë onlara denizcilik öğretir.","a:eressea","f",["olwe","osse","cirdan"]],
["AY",1169,"Fëanor doğar","Tirion'da doğar; Míriel tükenir ve ruhu Mandos'a gider. Finwë sonra Indis'le evlenir.","a:tirion","b",["feanor","miriel","finwe"]],
["AY","~1250","Cüceler Beleriand'da","Nogrod ve Belegost cüceleri Sindar'la tanışır; Menegroth'un oyulmasına yardım ederler.","b:belegost","f",["elwe"]],
["AY","~1350","Alqualondë","Olwë'nin Teleri'si Eldamar kıyısına göçüp Kuğu Limanı'nı kurar.","a:alqualonde","f",["olwe"]],
["AY",1362,"Galadriel doğar","Finarfin ile Eärwen'in kızı Tirion'da doğar.","a:tirion","b",["galadriel"]],
["AY",1400,"Melkor salıverilir","Pişmanlık gösterip serbest kalır; Noldor arasında gizlice yalan yayar.","a:valmar","c",["melkor"]],
["AY","~1450","Silmariller","Fëanor İki Ağaç'ın ışığını üç mücevherde saklar; Varda onları kutsar.","a:tirion","f",["feanor"]],
["AY","~1490","Fëanor Formenos'a sürülür","Fingolfin'e kılıç çektiği için sürülür; Finwë de onunla gider.","a:formenos","f",["feanor","finwe","fingolfin"]],
["AY",1495,"Ağaçların Kararması","Melkor ile Ungoliant İki Ağaç'ı öldürür; Formenos'ta Finwë'yi öldürüp Silmarilleri çalarlar.","a:valmar","w",["melkor","finwe"]],
["AY",1495.4,"Fëanor'un Yemini","Fëanor ve yedi oğlu Silmarilleri alan herkese karşı savaşma yemini eder; Noldor'un çoğu sürgüne çıkar.","a:tirion","f",["feanor","maedhros","fingolfin","finarfin"]],
["AY",1495.8,"Alqualondë Kardeş Kırımı","Noldor gemileri almak için Teleri'yi öldürür. Ardından Mandos'un Kehaneti gelir; Finarfin geri döner.","a:alqualonde","w",["feanor","olwe","finarfin","mandos"]],
["AY",1497,"Losgar'da gemiler yakılır","Fëanor gemileri yakar ve Fingolfin'in halkını Araman'da bırakır.","b:losgar","w",["feanor","maedhros"]],
["AY",1497.3,"Dagor-nuin-Giliath","Yıldızlar Altındaki Savaş: Noldor orkları yener, ama Fëanor Balrogların elinde ölümcül yaralanır.","b:mithrim","w",["feanor","gothmog"]],
["AY",1497.6,"Maedhros esir","Thangorodrim'in uçurumuna bileğinden asılır.","b:angband","w",["maedhros"]],
["AY",1499,"Helcaraxë geçişi","Fingolfin, Turgon ve Galadriel kuzeyin buzlarını yürüyerek geçer; Elenwë ölür.","a:helcaraxe","b",["fingolfin","turgon","galadriel","elenwe"]],
["AY",1500,"Ay doğar","İlk Ay doğuşuyla Fingolfin Mithrim'e ulaşır.","b:mithrim","c",["fingolfin","tilion"]],
["BC",1,"İlk Güneş, İnsanların uyanışı","Arien'in taşıdığı Güneş doğar; İnsanlar doğuda Hildórien'de uyanır.","a:hildorien","c",["arien"]],
["BC","~5","Maedhros kurtarılır","Fingon, Thorondor'un yardımıyla Maedhros'u kurtarır; Maedhros krallığı Fingolfin'e bırakır.","b:angband","f",["fingon","maedhros","fingolfin"]],
["BC",20,"Mereth Aderthad","Birleşme Şöleni: Noldor ile Sindar Ivrin pınarlarında buluşur.","b:ivrin","f",["fingolfin"]],
["BC",52,"Gondolin ve Nargothrond bulunur","Ulmo'nun rehberliğiyle Turgon gizli vadiyi bulur; Finrod Narog kıyısındaki mağaraları oydurmaya başlar.","b:gondolin","f",["turgon","finrod","ulmo"]],
["BC",60,"Dagor Aglareb","Şanlı Savaş: Noldor Morgoth'u püskürtür; yaklaşık 400 yıl süren Angband Kuşatması başlar.","b:ardgalen","w",["fingolfin","maedhros"]],
["BC",102,"Nargothrond tamamlanır","Finrod “Felagund” (mağara oyucu) adını alır.","b:nargothrond","f",["finrod"]],
["BC",116,"Gondolin tamamlanır","Turgon halkıyla gizli şehre yerleşir.","b:gondolin","f",["turgon"]],
["BC",260,"Glaurung ortaya çıkar","Genç ejder Ard-galen'e iner; Fingon onu okçularıyla geri püskürtür.","b:ardgalen","w",["fingon"]],
["BC",310,"Finrod İnsanlarla karşılaşır","Ossiriand'da Bëor'un halkını bulur; Edain Beleriand'a girer.","b:ossiriand","f",["finrod","beor"]],
["BC","~316","Aredhel Gondolin'den ayrılır","Nan Elmoth'ta kaybolur ve Eöl'ün eşi olur.","b:nanelmoth","b",["aredhel","eol"]],
["BC",355,"Bëor ölür","Yaşlılıktan ölen ilk Edain önderi; Elfler İnsanların ölümlülüğüne şaşar.","b:estolad","b",["beor"]],
["BC",375,"Haladin'e saldırı","Orklar Haleth'in halkına saldırır; Haldad ve Haldar ölür, Haleth direnir, Caranthir yardıma gelir.","b:thargelion","w",["haldad","haldar","haleth","caranthir"]],
["BC","~400","Maeglin Gondolin'de","Aredhel oğluyla döner. Eöl onları izler; Aredhel zehirli mızrakla ölür, Eöl uçurumdan atılır.","b:gondolin","b",["aredhel","eol","maeglin","turgon"]],
["BC",455,"Dagor Bragollach","Ani Alev Savaşı: ejder ateşi Ard-galen'i Anfauglith'e çevirir, kuşatma kırılır. Angrod, Aegnor ve Hador ölür; Barahir Finrod'u kurtarır.","b:ardgalen","w",["angrod","aegnor","barahir","finrod","hador","bregolas"]],
["BC",456,"Fingolfin'in düellosu","Fingolfin Angband kapısında Morgoth'la teke tek dövüşür, ona yedi yara açar ve düşer. Thorondor bedenini kurtarır.","b:angband","w",["fingolfin","melkor"]],
["BC",457,"Tol-in-Gaurhoth","Sauron, Tol Sirion'daki Minas Tirith'i alır; ada Kurtadamlar Adası olur.","b:tolsirion","w",["mairon","orodreth"]],
["BC",460,"Barahir'in çetesi yok edilir","Gorlim'in ihaneti; yalnızca Beren kurtulur.","b:dorthonion","w",["barahir","beren","baragund","belegund"]],
["BC",465,"Beren ve Lúthien","Beren Doriath'ta Lúthien'i bulur ve Silmaril görevine çıkar. Finrod Sauron'un zindanında ölür; Lúthien ve Huan adayı kurtarır.","b:tolsirion","b",["beren","luthien","finrod","mairon","elwe"]],
["BC",466,"Silmaril Morgoth'un tacından","Beren ve Lúthien Angband'a girip bir Silmaril keser; Carcharoth Beren'in elini koparır.","b:angband","f",["beren","luthien","melkor"]],
["BC",466.5,"Kurt Avı","Carcharoth Doriath'ta öldürülür; Beren ve Huan ölür. Lúthien de ölür ve Mandos'u şarkısıyla etkiler.","b:menegroth","b",["beren","luthien","elwe","mandos"]],
["BC","~468","Maedhros Birliği","Elf, İnsan ve Cüce ittifakı kurulur.","b:himring","f",["maedhros","fingon"]],
["BC",470,"Dior doğar","Geri dönen Beren ve Lúthien Tol Galen'de yaşar.","b:tolgalen","b",["dior","beren","luthien"]],
["BC",472,"Nirnaeth Arnoediad","Sayısız Gözyaşları Savaşı: Doğulular ihanet eder; Fingon Gothmog'un elinde düşer. Húrin ve Huor Turgon'un çekilişini korur; Huor ölür, Húrin esir alınır.","b:ndengin","w",["fingon","hurin","huor","turgon","maedhros","azaghal","haldir","gothmog"]],
["BC",473,"Falas düşer","Brithombar ve Eglarest yıkılır; Círdan, Gil-galad'la Balar adasına çekilir. Tuor ve Niënor doğar.","b:brithombar","w",["cirdan","gilgalad","tuor","nienor"]],
["BC",489,"Beleg'in ölümü","Mîm'in ihanetiyle Túrin esir düşer; Beleg onu kurtarır ama Túrin karanlıkta onu düşman sanıp öldürür.","b:dorthonion","b",["turin","mim"]],
["BC",495,"Nargothrond'un düşüşü","Tumhalad Savaşı'nda Orodreth ölür; Glaurung Nargothrond'u yağmalar ve Túrin'i büyüler.","b:nargothrond","w",["orodreth","turin","finduilas"]],
["BC",496,"Tuor Gondolin'de","Ulmo Vinyamar'da Tuor'a görünür; Tuor Voronwë ile Gondolin'e ulaşır. Finduilas Teiglin geçitlerinde öldürülür.","b:gondolin","f",["tuor","ulmo","turgon","idril","finduilas"]],
["BC",499,"Glaurung'un ölümü","Túrin ejderi Cabed-en-Aras'ta öldürür; gerçeği öğrenen Niënor uçurumdan atlar, Túrin kendi kılıcına atılır.","b:cabed","w",["turin","nienor","brandir"]],
["BC",500,"Húrin salıverilir","Morwen, Túrin'in mezarında ölür. Húrin Nargothrond'da Mîm'i öldürüp Nauglamír'i Thingol'e götürür.","b:brethil","b",["hurin","morwen","mim"]],
["BC","~502","Thingol'ün ölümü","Nogrod cüceleri Silmaril'li Nauglamír yüzünden Thingol'ü öldürür; Melian ayrılır, Menegroth yağmalanır.","b:menegroth","w",["elwe","melian"]],
["BC",503,"Sarn Athrad; Eärendil doğar","Beren ve Yeşil Elfler cüceleri geçitte yener, Nauglamír'i geri alır. Gondolin'de Eärendil doğar. Beren ve Lúthien'in ikinci ve son ölümü bu sıralardadır.","b:sarnathrad","w",["beren","dior","earendil","luthien"]],
["BC",506,"İkinci Kardeş Kırımı","Fëanor'un oğulları Doriath'a saldırır; Dior, Nimloth, Celegorm, Curufin ve Caranthir ölür. Elwing Silmaril'le kaçar.","b:menegroth","w",["dior","nimloth","celegorm","curufin","caranthir","elwing","elured","elurin"]],
["BC",510,"Gondolin'in düşüşü","Maeglin'in ihaneti; Turgon, Ecthelion ve Glorfindel ölür. Tuor ve Idril kaçış yolundan halkı kurtarır.","b:gondolin","w",["turgon","maeglin","tuor","idril","earendil","gothmog"]],
["BC","~511","Sirion Limanları","Gondolin ve Doriath'ın kaçakları Sirion ağzında birleşir.","b:sirionmouth","f",["tuor","idril","elwing"]],
["BC","~525","Tuor ve Idril Batı'ya","Tuor yaşlanınca Eärrámë gemisiyle Idril'le batıya açılır.","b:sirionmouth","f",["tuor","idril"]],
["BC",532,"Elrond ve Elros doğar","Eärendil ile Elwing'in ikiz oğulları.","b:sirionmouth","b",["elrond","elros","earendil","elwing"]],
["BC",538,"Üçüncü Kardeş Kırımı","Fëanor'un oğulları limanlara saldırır; Amrod ve Amras ölür. Elwing Silmaril'le denize atılır; Maglor ikizleri yanına alır.","b:sirionmouth","w",["amrod","amras","maedhros","maglor","elwing","elrond","elros"]],
["BC","~542","Eärendil Valinor'da","Vingilot ile, alnında Silmaril, İki Soy adına Valar'dan yardım diler.","a:tirion","f",["earendil","elwing","manwe"]],
["BC","~545","Gazap Savaşı başlar","Eönwë'nin önderliğinde Valar ordusu Beleriand'a çıkar.","a:beleriand","w",["eonwe","finarfin"]],
["BC","~587","Morgoth'un yenilgisi","Eärendil Ancalagon'u düşürür, Thangorodrim kırılır; Morgoth Boşluğa atılır. Maedhros Silmaril'le ateşe, Maglor denize atar. Beleriand'ın büyük kısmı batar.","b:angband","w",["melkor","earendil","maedhros","maglor","eonwe"]],
["BC","~590","Birinci Çağ'ın sonu","Eldar'ın çoğu Batı'ya döner; Gil-galad, Círdan, Celeborn ve Galadriel Orta Dünya'da kalır.","a:beleriand","f",["gilgalad","cirdan","galadriel"]],
["IC",1,"Lindon ve Gri Limanlar","Gil-galad Lindon'da hüküm sürer; Círdan Mithlond'u kurar.","m:mithlond","f",["gilgalad","cirdan"]],
["IC",32,"Edain Númenor'a varır","Valar'ın armağanı olan adaya yerleşirler; Elros ilk kral olur.","a:armenelos","f",["elros"]],
["IC","~40","Cüceler Khazad-dûm'a","Ered Luin cücelerinin çoğu Moria'ya göçer.","m:moriaW","f",[]],
["IC",442,"Elros ölür","500 yaşında ölür; asa Vardamir'e geçer.","a:armenelos","b",["elros","vardamir"]],
["IC","~500","Sauron yeniden kıpırdanır","Orta Dünya'da yeniden etkinleşir.","m:barad","f",["mairon"]],
["IC",600,"Númenor gemileri Orta Dünya'da","İlk Númenor gemileri Lindon kıyısına gelir.","m:mithlond","f",["vardamir"]],
["IC",750,"Eregion kurulur","Noldor, Moria'nın yanında Ost-in-Edhil'i kurar; cücelerle dostluk.","m:ostinedhil","f",["celebrimbor","galadriel","celeborn"]],
["IC","~1000","Barad-dûr başlar","Sauron Mordor'a yerleşip Kara Kule'yi yaptırmaya başlar.","m:barad","f",["mairon"]],
["IC",1075,"İlk hükümdar kraliçe","Tar-Ancalimë Númenor tahtına çıkar.","a:armenelos","f",["ancalime","aldarion"]],
["IC","~1200","Annatar","Sauron güzel bir kılıkta Eregion'a gelir; Gil-galad ve Elrond ona güvenmez.","m:ostinedhil","f",["mairon","celebrimbor","gilgalad"]],
["IC","~1500","Güç Yüzükleri","Eregion ustaları Sauron'un öğrettikleriyle yüzükleri dövmeye başlar.","m:ostinedhil","f",["celebrimbor","mairon"]],
["IC","~1590","Üç Yüzük","Celebrimbor Narya, Nenya ve Vilya'yı tek başına yapar.","m:ostinedhil","f",["celebrimbor"]],
["IC","~1600","Tek Yüzük","Sauron Hüküm Dağı'nda Tek Yüzük'ü döver; Barad-dûr tamamlanır. Elfler onu fark edip yüzüklerini çıkarır.","m:orodruin","c",["mairon","celebrimbor"]],
["IC",1693,"Elfler ile Sauron Savaşı","Sauron yüzükleri ister; Üç Yüzük saklanır.","m:ostinedhil","w",["mairon","celebrimbor","gilgalad"]],
["IC",1697,"Eregion yıkılır; Imladris kurulur","Celebrimbor işkenceyle ölür, Moria'nın kapıları kapanır. Elrond kaçakları toplayıp Imladris'i kurar.","m:rivendell","w",["celebrimbor","elrond","mairon"]],
["IC",1700,"Númenor donanması","Tar-Minastir Lindon'a büyük bir donanma yollar; Sauron Gwathló'da yenilir.","m:tharbad","w",["minastir","gilgalad"]],
["IC",1701,"Sauron Eriador'dan atılır","Batı'da uzun bir barış dönemi başlar.","m:rivendell","f",["mairon"]],
["IC",2251,"Atanamir; Nazgûl görünür","Atanamir tahta çıkar ve ölüme isyan büyür. Dokuz Yüzük'ün köleleri Nazgûl ilk kez görülür.","a:armenelos","f",["atanamir"]],
["IC",2280,"Umbar kalesi","Umbar büyük bir Númenor kalesine çevrilir.","m:umbar","f",[]],
["IC",2350,"Pelargir","Sadıkların limanı Pelargir kurulur.","m:pelargir","f",[]],
["IC",2899,"Ar-Adûnakhôr","Tahta Adûnaic bir adla çıkan ilk kral; Elf dili yasaklanmaya başlar.","a:armenelos","f",["adunakhor"]],
["IC",3175,"Tar-Palantir'in pişmanlığı","Kral eski yollara döner; Númenor'da iç savaş çıkar.","a:armenelos","f",["tarpalantir"]],
["IC",3255,"Ar-Pharazôn tahtı alır","Tar-Míriel'le zorla evlenip asayı ele geçirir.","a:armenelos","f",["pharazon","zimraphel"]],
["IC",3261,"Ar-Pharazôn Umbar'da","Sauron'a meydan okumak için büyük bir orduyla karaya çıkar.","m:umbar","w",["pharazon","mairon"]],
["IC",3262,"Sauron Númenor'a götürülür","Esir olarak gelir, kısa sürede kralın danışmanı olur; Melkor'a tapınak kurulur. Beyaz Ağaç Nimloth kesilir, Isildur meyvesini kurtarır.","a:armenelos","f",["mairon","pharazon","isildur"]],
["IC",3310,"Büyük Donanma","Ar-Pharazôn ölümsüzlüğü zorla almak için donanma kurdurur.","a:armenelos","w",["pharazon"]],
["IC",3319,"Númenor'un Batışı","Ar-Pharazôn Aman'a ayak basar; Ilúvatar dünyayı değiştirir, Númenor batar ve Aman dünyanın çemberinden alınır. Elendil ve oğulları dokuz gemiyle kaçar.","a:numenor","c",["pharazon","zimraphel","elendil","isildur","anarion","eru","mairon"]],
["IC",3320,"Sürgün krallıkları","Elendil Arnor'u (Annúminas), oğulları Gondor'u (Osgiliath) kurar; palantíri paylaştırılır. Sauron Mordor'a döner.","m:annuminas","f",["elendil","isildur","anarion"]],
["IC",3429,"Sauron Gondor'a saldırır","Minas Ithil düşer, Beyaz Ağaç yakılır; Isildur fidanla kaçar, Anárion Osgiliath'ı savunur.","m:minasithil","w",["mairon","isildur","anarion"]],
["IC",3430,"Son İttifak","Gil-galad ve Elendil Elf ve İnsan ittifakını kurar; ordular Imladris'te toplanır.","m:rivendell","f",["gilgalad","elendil","elrond"]],
["IC",3434,"Dagorlad Savaşı","İttifak kazanır; Oropher ve Amdír ölür. Barad-dûr yedi yıl kuşatılır.","m:dagorlad","w",["gilgalad","elendil","oropher","amdir","thranduil"]],
["IC",3440,"Anárion ölür","Kuşatmada Barad-dûr'dan atılan bir taşla ölür.","m:barad","b",["anarion"]],
["IC",3441,"Sauron devrilir","Gil-galad ve Elendil Orodruin yamacında Sauron'la dövüşüp ölür; Isildur Yüzük'ü onun elinden keser. İkinci Çağ biter.","m:orodruin","w",["gilgalad","elendil","isildur","mairon","elrond","cirdan"]],
["UC",2,"Gladden Ovası faciası","Isildur Minas Anor'a ağaç fidanını diker; kuzeye giderken orklar pusu kurar. Isildur ve üç büyük oğlu ölür, Yüzük Anduin'de kaybolur.","m:gladden","w",["isildur","elendur","aratan","ciryon"]],
["UC",3,"Narsil'in parçaları Imladris'te","Ohtar kılıcın parçalarını Elrond'a getirir.","m:rivendell","f",["valandiln"]],
["UC",109,"Elrond evlenir","Elrond, Celebrían ile evlenir.","m:rivendell","b",["elrond","celebrian"]],
["UC",130,"Elladan ve Elrohir doğar","","m:rivendell","b",["elladan","elrohir"]],
["UC",241,"Arwen doğar","","m:rivendell","b",["arwen"]],
["UC",420,"Minas Anor yeniden kurulur","Kral Ostoher şehri onarır.","m:minastirith","f",["ostoher"]],
["UC",490,"Doğulular saldırır","Doğuluların ilk istilası.","m:dagorlad","w",["romendacil1"]],
["UC",861,"Arnor bölünür","Eärendur ölünce oğulları krallığı Arthedain, Cardolan ve Rhudaur olarak bölüşür.","m:fornost","f",["earendura","amlaith"]],
["UC",933,"Umbar alınır","Eärnil I Umbar'ı Gondor'a katar.","m:umbar","w",["earnil1"]],
["UC","~1000","İstari gelir","Beş büyücü Grey Havens'a (Gri Limanlar) gelir; Círdan Narya'yı Gandalf'a verir.","m:mithlond","f",["olorin","curumo","aiwendil","alatar","pallando","cirdan"]],
["UC",1050,"Gondor zirvede","Hyarmendacil I Harad'ı yener. Yeşil Orman'a gölge düşer ve Kuyutorman adını alır; Hobbitler Eriador'a girer.","m:umbar","f",["hyarmendacil1"]],
["UC","~1100","Dol Guldur","Bilgeler Dol Guldur'da kötü bir güç fark eder; onu bir Nazgûl sanırlar.","m:dolguldur","f",["mairon","olorin"]],
["UC","~1300","Angmar","Cadı-kral Angmar'da belirir.","m:carndum","f",[]],
["UC",1409,"Angmar istilası","Arveleg I ölür, Amon Sûl kulesi yıkılır; palantír Fornost'a kurtarılır.","m:weathertop","w",["arveleg1"]],
["UC",1432,"Akraba Kavgası","Valacar ölünce yarı-Kuzeyli Eldacar'a karşı iç savaş başlar.","m:osgiliath","w",["valacar","eldacarg"]],
["UC",1437,"Osgiliath yanar","Palantír kaybolur; Eldacar Rhovanion'a kaçar, oğlu Ornendil öldürülür.","m:osgiliath","w",["eldacarg","castamir","ornendil"]],
["UC",1447,"Eldacar döner","Erui Geçitleri'nde Castamir'i öldürür.","m:erui","w",["eldacarg","castamir"]],
["UC",1448,"Asiler Umbar'ı alır","Castamir'in oğulları Umbar Korsanları olur.","m:umbar","w",[]],
["UC",1601,"Shire kurulur","Hobbitler Baranduin ötesine yerleşir; Shire takviminin 1. yılı.","m:shire","f",["argeleb2"]],
["UC",1636,"Büyük Veba","Gondor kırılır; Telemnar ve çocukları ölür, Beyaz Ağaç kurur.","m:minastirith","b",["telemnar"]],
["UC",1640,"Saray Minas Anor'a taşınır","Tarondor fidan diker.","m:minastirith","f",["tarondorg"]],
["UC",1810,"Umbar geri alınır","Telumehtar Umbardacil korsanları yener.","m:umbar","w",["telumehtar"]],
["UC",1856,"Arabalılar","Gondor doğu topraklarını yitirir; Narmacil II ölür.","m:dagorlad","w",["narmacil2"]],
["UC",1899,"Dagorlad zaferi","Calimehtar Arabalıları yener.","m:dagorlad","w",["calimehtar"]],
["UC",1940,"Arvedui ve Fíriel","Gondor ve Arnor yeniden yakınlaşır; Arvedui Ondoher'in kızıyla evlenir.","m:fornost","b",["arvedui","firiel"]],
["UC",1944,"Ondoher düşer","Ondoher ve oğulları ölür; Eärnil Güney Ithilien'de zafer kazanır ve kral olur. Arvedui'nin talebi reddedilir.","m:morannon","w",["ondoher","artamir","faramiro","earnil2","arvedui"]],
["UC",1974,"Kuzey Krallığı'nın sonu","Cadı-kral Arthedain'i ezer ve Fornost'u alır.","m:fornost","w",["arvedui"]],
["UC",1975,"Fornost Savaşı","Arvedui Forochel'de boğulur. Eärnur ve Círdan Cadı-kral'ı yener; Glorfindel onun bir erkek eliyle düşmeyeceğini söyler.","m:fornost","w",["arvedui","earnur","cirdan"]],
["UC",1976,"Dúnedain Reisleri","Aranarth Reis unvanını alır; kalıtlar Elrond'a emanet edilir.","m:rivendell","f",["aranarth","elrond"]],
["UC",1980,"Durin'in Belası","Moria'da Balrog uyanır ve Durin VI'yı öldürür. Cadı-kral Mordor'a gider.","m:moriaE","w",["durin6","durinsbane"]],
["UC",1981,"Cüceler Moria'dan kaçar","Náin I ölür. Amroth ile Nimrodel kaybolur.","m:lorien","b",["nain1","amroth","nimrodel"]],
["UC",1999,"Erebor kurulur","Thráin I Yalnız Dağ'da Dağ Altı Krallığı'nı kurar.","m:erebor","f",["thrain1"]],
["UC",2002,"Minas Ithil düşer","Nazgûl şehri alır; şehir Minas Morgul olur.","m:minasithil","w",[]],
["UC",2050,"Eärnur kaybolur","Cadı-kral'ın meydan okumasına uyup Minas Morgul'a gider ve dönmez. Mardil ilk Hükümdar Kâhya olur.","m:minasithil","b",["earnur"]],
["UC",2063,"Gandalf Dol Guldur'da","Sauron doğuya kaçar; Tetikte Barış başlar.","m:dolguldur","f",["olorin","mairon"]],
["UC",2210,"Gri Dağlar","Thorin I halkını Erebor'dan kuzeye götürür.","m:greymts","f",["thorin1"]],
["UC",2460,"Sauron döner","Tetikte Barış biter; Sauron yeniden Dol Guldur'dadır.","m:dolguldur","f",["mairon"]],
["UC",2463,"Ak Divan; Yüzük bulunur","Ak Divan toplanır. Bu sıralarda Déagol Yüzük'ü bulur, Sméagol onu öldürür.","m:gladden","f",["galadriel","curumo","olorin","elrond","cirdan"]],
["UC",2475,"Osgiliath harap","Saldırılar yenilenir; Osgiliath'ın taş köprüsü kırılır.","m:osgiliath","w",[]],
["UC",2509,"Celebrían'a saldırı","Kızıl Boynuz Geçidi'nde orklar onu yakalar, zehirli yara alır.","m:redhorn","w",["celebrian","elladan","elrohir"]],
["UC",2510,"Celebrant Savaşı; Rohan","Celebrían Batı'ya gider. Eorl Gondor'u kurtarır; Calenardhon Rohirrim'e verilir.","m:celebrant","w",["eorl","celebrian"]],
["UC",2545,"Eorl ölür","Wold'da savaşta düşer.","m:edoras","b",["eorl"]],
["UC",2569,"Meduseld","Brego Altın Salon'u tamamlar.","m:edoras","f",["brego"]],
["UC",2570,"Baldor kaybolur","Yasak Kapı'dan Ölüler Yolu'na girer. Kuzeyde ejderler yeniden belirir.","m:dunharrow","b",["baldor"]],
["UC",2589,"Dáin I ejderle ölür","Gri Dağlar'da, oğlu Frór'la birlikte.","m:greymts","b",["dain1","fror"]],
["UC",2590,"Thrór Erebor'a döner","Grór Demir Tepeler'e gider.","m:erebor","f",["thror","gror"]],
["UC",2758,"Uzun Kış","Rohan saldırıya uğrar; Wulf Edoras'ı alır, Helm Helm Dibi'ne sığınır.","m:helmsdeep","w",["helm","helmhaleth"]],
["UC",2759,"Helm ölür; Saruman Isengard'da","Fréaláf Wulf'u kovar. Saruman Orthanc'ın anahtarlarını alır.","m:isengard","b",["helm","hama","frealaf","curumo"]],
["UC",2770,"Smaug","Ejder Erebor'u ve Dale'i yakıp yıkar; Thrór, Thráin ve Thorin kaçar.","m:erebor","w",["thror","thrain2","thorin2"]],
["UC",2790,"Thrór'un ölümü","Moria'da Azog onu öldürür; Cüceler intikam savaşına hazırlanır.","m:moriaE","w",["thror"]],
["UC",2799,"Azanulbizar Savaşı","Cüce ve Ork Savaşı'nın sonu; Náin, Frerin ve Fundin ölür, Dáin Azog'u öldürür. Thorin'e Meşekalkan adı verilir.","m:moriaE","w",["naini","dain2","frerin","fundin","thrain2","thorin2"]],
["UC",2850,"Gandalf Dol Guldur'da","Efendinin Sauron olduğunu öğrenir; ölmekte olan Thráin'den harita ve anahtarı alır.","m:dolguldur","f",["olorin","thrain2"]],
["UC",2885,"Ithilien'de Rohirrim","Haradrim saldırır; Folcwine'in ikiz oğulları Gondor için savaşırken ölür.","m:henneth","w",["folcred","fastred"]],
["UC",2890,"Bilbo doğar","","m:shire","b",[]],
["UC",2911,"Ağır Kış","Baranduin donar; ak kurtlar Eriador'a iner.","m:shire","f",[]],
["UC",2912,"Tharbad terk edilir","Büyük seller Tharbad'ı harap eder.","m:tharbad","f",[]],
["UC",2931,"Aragorn doğar","1 Mart'ta, Arathorn ile Gilraen'in oğlu.","m:rivendell","b",["aragorn2","arathorn2","gilraen"]],
["UC",2933,"Arathorn ölür","Gilraen Aragorn'u Imladris'e götürür; Elrond onu “Estel” adıyla büyütür.","m:rivendell","b",["arathorn2","gilraen","aragorn2","elrond"]],
["UC",2941,"Bilbo Yüzük'ü bulur; Beş Ordu","Thorin ve Gandalf'ın seferi. Ak Divan Dol Guldur'a saldırır. Bard Smaug'u öldürür; Beş Ordu Savaşı'nda Thorin, Fíli ve Kíli düşer, Dáin Dağ Altı Kralı olur.","m:erebor","w",["thorin2","fili","kili","dain2","olorin","balin","dwalin","gloin","oin","thranduil"]],
["UC",2951,"Aragorn kimliğini öğrenir","Elrond ona soyunu açıklar ve Narsil'in parçalarını verir; Aragorn Arwen'i ilk kez görür. Sauron açıkça ortaya çıkar.","m:rivendell","f",["aragorn2","elrond","arwen","mairon"]],
["UC",2953,"Son Ak Divan","Saruman Isengard'a çekilip orayı tahkim eder.","m:isengard","f",["curumo","olorin","galadriel"]],
["UC",2980,"Cerin Amroth'ta söz","Aragorn ve Arwen evlenmeye söz verir. Théoden Rohan kralı olur.","m:cerin","b",["aragorn2","arwen","theoden"]],
["UC",2984,"Denethor II Kâhya","Ecthelion II ölür.","m:minastirith","f",["ecthelion2","denethor2"]],
["UC",2989,"Balin Moria'ya","Balin Erebor'dan ayrılır ve Moria'da bir koloni kurar.","m:moriaE","f",["balin","oin"]],
["UC",2994,"Balin ölür","Moria kolonisi yok edilir.","m:moriaE","w",["balin","oin"]],
["UC",3001,"Bilbo'nun veda şöleni","Bilbo Yüzük'ü Frodo'ya bırakır; Gandalf şüphelenir.","m:shire","f",["olorin"]],
["UC",3017,"Gollum yakalanır","Aragorn onu Ölü Bataklıklar'da yakalayıp Thranduil'e götürür. Gandalf Minas Tirith'te Isildur'un yazısını okur.","m:deadmarsh","f",["aragorn2","olorin","thranduil"]],
["UC",3018.28,"Gandalf Hobbiton'da","Frodo'ya Yüzük'ün ne olduğunu anlatır.","m:shire","f",["olorin"],"ÜÇ 3018, Nisan"],
["UC",3018.47,"Osgiliath'a saldırı","Sauron Osgiliath'a saldırır; Boromir ve Faramir doğu yakayı savunur.","m:osgiliath","w",["boromirs","faramir","mairon"],"ÜÇ 3018, 20 Haziran"],
["UC",3018.52,"Gandalf Orthanc'ta tutsak","Saruman ihanetini açığa vurur.","m:isengard","f",["olorin","curumo"],"ÜÇ 3018, 10 Temmuz"],
["UC",3018.72,"Gandalf kaçar","Gwaihir onu Orthanc'ın tepesinden kurtarır.","m:isengard","f",["olorin","curumo"],"ÜÇ 3018, 18 Eylül"],
["UC",3018.73,"Frodo yola çıkar","Çıkın Çıkmazı'ndan ayrılır.","m:shire","f",[],"ÜÇ 3018, 23 Eylül"],
["UC",3018.75,"Bree","Frodo Sıçrayan Midilli'de Yolgezer'le tanışır.","m:bree","f",["aragorn2"],"ÜÇ 3018, 29 Eylül"],
["UC",3018.77,"Rüzgâr Tepesi","Frodo Cadı-kral'ın Morgul bıçağıyla yaralanır.","m:weathertop","w",["aragorn2"],"ÜÇ 3018, 6 Ekim"],
["UC",3018.80,"Bruinen Geçidi","Elrond'un nehri Kara Süvarileri sürükler.","m:ford","w",["elrond","olorin"],"ÜÇ 3018, 20 Ekim"],
["UC",3018.82,"Elrond Divanı","Yüzük'ün yok edilmesine karar verilir; Yüzük Kardeşliği seçilir.","m:rivendell","f",["elrond","olorin","aragorn2","boromirs","legolas","gimli","gloin"],"ÜÇ 3018, 25 Ekim"],
["UC",3018.98,"Kardeşlik yola çıkar","Dokuz Yürüyücü Imladris'ten ayrılır.","m:rivendell","f",["olorin","aragorn2","boromirs","legolas","gimli"],"ÜÇ 3018, 25 Aralık"],
["UC",3019.04,"Khazad-dûm Köprüsü","Gandalf Balrog'la birlikte düşer.","m:moriaE","w",["olorin","durinsbane"],"ÜÇ 3019, 15 Ocak"],
["UC",3019.05,"Lothlórien","Kardeşlik Galadriel ve Celeborn'un konuğu olur.","m:lorien","f",["galadriel","celeborn"],"ÜÇ 3019, 17 Ocak"],
["UC",3019.07,"Zirakzigil","Gandalf dağın doruğunda Balrog'u yener ve ölür.","m:moriaE","w",["olorin","durinsbane"],"ÜÇ 3019, 25 Ocak"],
["UC",3019.16,"Kardeşlik dağılır","Boromir Amon Hen'de ölür; Frodo ve Sam ayrılır, Merry ve Pippin kaçırılır.","m:amonhen","w",["boromirs","aragorn2"],"ÜÇ 3019, 26 Şubat"],
["UC",3019.17,"Ak Gandalf","Aragorn, Legolas ve Gimli Fangorn'da Gandalf'la karşılaşır.","m:fangorn","f",["olorin","aragorn2","legolas","gimli"],"ÜÇ 3019, 1 Mart"],
["UC",3019.18,"Helm Dibi Savaşı; Isengard","Hornburg savunulur; Entler Isengard'ı yıkar.","m:helmsdeep","w",["theoden","eomer","aragorn2","curumo"],"ÜÇ 3019, 3–4 Mart"],
["UC",3019.185,"Isengard'da görüşme","Gandalf Saruman'ın asasını kırar; Pippin palantír'e bakar.","m:isengard","f",["olorin","curumo","theoden"],"ÜÇ 3019, 5 Mart"],
["UC",3019.19,"Ölüler Yolu","Aragorn Dunharrow'dan Ölüler Yolu'na girer.","m:dunharrow","f",["aragorn2","elladan","elrohir"],"ÜÇ 3019, 8 Mart"],
["UC",3019.195,"Şafaksız Gün","Mordor'dan yayılan karanlık.","m:minastirith","w",["denethor2"],"ÜÇ 3019, 10 Mart"],
["UC",3019.2,"Pelennor Çayırları","Cadı-kral Éowyn ve Merry'nin elinde düşer; Théoden ölür, Denethor kendini yakar. Aragorn Korsan gemileriyle gelir.","m:minastirith","w",["theoden","eowyn","eomer","denethor2","aragorn2","faramir","imrahil","olorin"],"ÜÇ 3019, 15 Mart"],
["UC",3019.206,"Dale Savaşı","Kuzeyde Dáin ve Kral Brand düşer; Erebor kuşatılır.","m:erebor","w",["dain2"],"ÜÇ 3019, 17 Mart"],
["UC",3019.227,"Yüzük yok edilir","Hüküm Dağı'nda Yüzük ateşe düşer; Barad-dûr yıkılır, Sauron gider. Kara Kapı önündeki ordu kurtulur.","m:orodruin","c",["mairon","aragorn2","olorin"],"ÜÇ 3019, 25 Mart"],
["UC",3019.33,"Aragorn taç giyer","Kral Elessar Minas Tirith'e girer.","m:minastirith","f",["aragorn2","faramir","olorin"],"ÜÇ 3019, 1 Mayıs"],
["UC",3019.47,"Aragorn ve Arwen evlenir","Yaz ortasında, Minas Tirith'te.","m:minastirith","b",["aragorn2","arwen","elrond"],"ÜÇ 3019, Yaz ortası"],
["UC",3019.84,"Bywater Savaşı","Hobbitler Shire'ı kurtarır; Saruman ölür.","m:shire","w",["curumo"],"ÜÇ 3019, 3 Kasım"],
["UC",3021.74,"Gri Limanlar","Frodo, Bilbo, Gandalf, Elrond ve Galadriel Batı'ya yelken açar. Üçüncü Çağ biter.","m:mithlond","f",["olorin","elrond","galadriel","cirdan"],"ÜÇ 3021, 29 Eylül"],
["DC",61,"Sam Batı'ya gider","Rose'un ölümünden sonra Gri Limanlar'dan ayrılır (Shire 1482).","m:mithlond","f",[]],
["DC",63,"Éomer ölür","Merry ve Pippin Rohan'a ve Gondor'a gider.","m:edoras","b",["eomer"]],
["DC",120,"Aragorn ölür","Elessar 210 yaşında ölür; Eldarion kral olur. Legolas ve Gimli Batı'ya yelken açar.","m:minastirith","b",["aragorn2","eldarion","legolas","gimli"]],
["DC",121,"Arwen ölür","Lórien'de, Cerin Amroth tepesinde ölür.","m:cerin","b",["arwen"]]
];
const LOC={
"a:valmar":[110,300,"Valmar"],"a:taniquetil":[165,245,"Taniquetil"],"a:tirion":[205,318,"Tirion"],"a:alqualonde":[215,378,"Alqualondë"],"a:formenos":[115,185,"Formenos"],"a:helcaraxe":[400,45,"Helcaraxë"],"a:eressea":[277,336,"Tol Eressëa"],"a:armenelos":[452,408,"Armenelos"],"a:numenor":[470,430,"Númenor"],"a:cuivienen":[885,200,"Cuiviénen"],"a:hildorien":[945,385,"Hildórien"],"a:utumno":[800,48,"Utumno"],"a:almaren":[760,330,"Almaren"],"a:beleriand":[640,230,"Beleriand"],"a:middle":[790,430,"Orta Dünya"],
"b:angband":[520,72,"Angband / Thangorodrim"],"b:ardgalen":[480,118,"Ard-galen / Anfauglith"],"b:ndengin":[430,140,"Haudh-en-Ndengin"],"b:mithrim":[268,152,"Mithrim"],"b:losgar":[92,158,"Losgar"],"b:tolsirion":[393,243,"Tol Sirion"],"b:gondolin":[365,315,"Gondolin"],"b:dorthonion":[520,205,"Dorthonion"],"b:himring":[690,245,"Himring"],"b:thargelion":[870,290,"Thargelion"],"b:ivrin":[240,332,"Eithel Ivrin"],"b:nargothrond":[255,465,"Nargothrond"],"b:brethil":[368,420,"Brethil"],"b:cabed":[358,378,"Cabed-en-Aras",1],"b:menegroth":[585,425,"Menegroth"],"b:nanelmoth":[688,425,"Nan Elmoth"],"b:ossiriand":[870,525,"Ossiriand"],"b:tolgalen":[905,465,"Tol Galen"],"b:sarnathrad":[852,405,"Sarn Athrad"],"b:belegost":[952,235,"Belegost"],"b:brithombar":[108,420,"Brithombar"],"b:sirionmouth":[430,640,"Sirion Ağzı"],"b:estolad":[655,505,"Estolad"],
"m:mithlond":[128,256,"Gri Limanlar"],"m:shire":[228,285,"Shire"],"m:bree":[330,288,"Bree"],"m:weathertop":[400,282,"Rüzgâr Tepesi"],"m:fornost":[322,195,"Fornost"],"m:annuminas":[275,185,"Annúminas"],"m:carndum":[470,105,"Carn Dûm"],"m:rivendell":[470,260,"Imladris"],"m:ford":[452,268,"Bruinen Geçidi",1],"m:tharbad":[365,430,"Tharbad"],"m:ostinedhil":[455,360,"Ost-in-Edhil"],"m:redhorn":[515,352,"Kızıl Boynuz"],"m:moriaW":[500,372,"Moria Batı Kapısı",1],"m:moriaE":[530,378,"Moria / Azanulbizar"],"m:lorien":[580,397,"Caras Galadhon"],"m:cerin":[570,388,"Cerin Amroth",1],"m:gladden":[583,300,"Gladden Ovası"],"m:dolguldur":[655,355,"Dol Guldur"],"m:erebor":[760,150,"Erebor"],"m:greymts":[690,88,"Gri Dağlar"],"m:celebrant":[602,440,"Celebrant Ovası"],"m:fangorn":[515,470,"Fangorn"],"m:isengard":[478,505,"Isengard"],"m:helmsdeep":[497,538,"Helm Dibi",1],"m:edoras":[545,553,"Edoras"],"m:dunharrow":[577,575,"Dunharrow"],"m:amonhen":[684,512,"Amon Hen"],"m:deadmarsh":[706,548,"Ölü Bataklıklar"],"m:dagorlad":[722,560,"Dagorlad"],"m:morannon":[718,584,"Morannon"],"m:minastirith":[648,640,"Minas Tirith",1],"m:osgiliath":[673,640,"Osgiliath"],"m:minasithil":[698,646,"Minas Morgul"],"m:henneth":[690,610,"Henneth Annûn"],"m:orodruin":[790,650,"Hüküm Dağı"],"m:barad":[840,602,"Barad-dûr"],"m:erui":[650,690,"Erui Geçitleri"],"m:pelargir":[682,705,"Pelargir"],"m:umbar":[660,788,"Umbar (güneyde)"]
};
/*END*/

const $=s=>document.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

// ---- parse people ----
const P={};
for(const line of PEOPLE.split("\n")){const [id,n,aka,r,h,b,d,note]=line.split("|");P[id]={id,n,aka,r,h,b,d,note}}
const U=UNIONS.split("|").map((s,i)=>{const [l,r]=s.split(">");const gap=l.includes("~");return{id:"u"+i,p:l.replace("~","").split("+").filter(Boolean),c:(r||"").split(",").filter(Boolean),gap}});
const K=KIN.split("|").map(s=>{const [ab,l]=s.split(":");const [a,b]=ab.split("-");return{a,b,l}});
const E=EVENTS.map((e,i)=>{let y=e[1],ap=false;if(typeof y=="string"){ap=y.startsWith("~");y=parseFloat(y.replace("~",""))}return{i,age:e[0],y,ap,t:e[2],d:e[3],loc:e[4],c:e[5],p:e[6]||[],lab:e[7]}});
const AGEN={ON:"Ön Zamanlar",AY:"AY",AK:"AY",BC:"BÇ",IC:"İÇ",UC:"ÜÇ",DC:"DÇ"};
const elab=e=>e.lab||(e.age=="ON"?"Ön Zamanlar":AGEN[e.age]+" "+(e.ap?"~":"")+Math.floor(e.y));
const parentsU=id=>U.filter(u=>u.c.includes(id));
const parents=id=>parentsU(id).flatMap(u=>u.p);
const spouses=id=>U.filter(u=>u.p.includes(id)&&u.p.length>1).flatMap(u=>u.p.filter(x=>x!=id));
const children=id=>U.filter(u=>u.p.includes(id)).flatMap(u=>u.c);
const evOf=id=>E.filter(e=>e.p.includes(id));
const short=s=>(s||"").replace(/\s*\(.*?\)/g,"").replace(/'te Batı'ya|'de Batı'ya|'da Batı'ya/,"→Batı").trim();

// ---- tabs ----
const ROUTE={agac:"soy-agaci",harita:"harita",listeler:"hukumdarlar"};
function startTree(){const r=svg.getBoundingClientRect();if(!r.width||!T.lay)return;const n=T.lay.g.node("luthien");T.done=true;if(n&&T.view=="ilk"){T.k=.7;T.x=r.width/2-n.x*T.k;T.y=r.height/2-n.y*T.k;apply()}else fitTree()}
function showTab(name){document.querySelectorAll("#arda .tab").forEach(t=>t.classList.toggle("on",t.id==name));if(name=="harita")tlInit();if(name=="agac"&&!T.done)startTree()}
function tab(name){if(window.ME_SHOW_ARDA)window.ME_SHOW_ARDA(ROUTE[name]);showTab(name);if(location.hash!="#/"+ROUTE[name])history.pushState(null,"","#/"+ROUTE[name])}
// ---- legend & controls ----
$("#legend").innerHTML=Object.entries(RACE).map(([k,[n,c]])=>`<span><i style="background:${c}"></i>${n}</span>`).join("")+`<span><i style="background:var(--gold);border-radius:50%;width:8px;height:8px"></i>Evlilik / birliktelik</span><span><i class="ln"></i>Akrabalık, hizmet ya da alternatif soy</span><span>Kesik gri çizgi: aradaki kuşaklar atlanmış</span>`;
$("#view").innerHTML=VIEWS.map(v=>`<option value="${v[0]}">${esc(v[1])}</option>`).join("");
$("#names").innerHTML=Object.values(P).map(p=>`<option value="${esc(p.n)}">${esc(p.aka||HOUSES[p.h])}</option>`).join("");

// ---- tree ----
const NW=160,NH=50,svg=$("#tree"),G=$("#tg");
const T={k:1,x:0,y:0,view:null,lay:null,sel:null,done:false};
const cache={};
function buildLayout(key){
  if(cache[key])return cache[key];
  const v=VIEWS.find(x=>x[0]==key);const mem=new Set();
  for(const id in P) if(!v[2]||v[2].includes(P[id].h)) mem.add(id);
  (v[3]||[]).forEach(i=>mem.add(i));
  const S=new Set(mem);
  if(v[2]) for(const u of U){ if(u.c.some(c=>mem.has(c))) u.p.forEach(x=>S.add(x)); if(u.p.some(p=>mem.has(p))){u.p.forEach(x=>S.add(x));u.c.forEach(x=>S.add(x))} }
  const g=new dagre.graphlib.Graph();g.setGraph({rankdir:"TB",nodesep:18,ranksep:46,edgesep:8,marginx:50,marginy:50});g.setDefaultEdgeLabel(()=>({}));
  S.forEach(id=>g.setNode(id,{width:NW,height:NH}));
  const us=[];
  for(const u of U){const ps=u.p.filter(x=>S.has(x)),cs=u.c.filter(x=>S.has(x));if(!ps.length)continue;if(!cs.length&&ps.length<2)continue;g.setNode(u.id,{width:8,height:8});ps.forEach(p=>g.setEdge(p,u.id,{minlen:1}));cs.forEach(c=>g.setEdge(u.id,c,{minlen:u.gap?2:1}));us.push(u)}
  dagre.layout(g);
  const L={S,mem,g,us,w:g.graph().width,h:g.graph().height};cache[key]=L;return L;
}
const pathOf=pts=>{let d=`M${pts[0].x},${pts[0].y}`;if(pts.length<3)return d+pts.slice(1).map(p=>`L${p.x},${p.y}`).join("");for(let i=1;i<pts.length-1;i++){const m={x:(pts[i].x+pts[i+1].x)/2,y:(pts[i].y+pts[i+1].y)/2};d+=`Q${pts[i].x},${pts[i].y} ${m.x},${m.y}`}const l=pts[pts.length-1];return d+`L${l.x},${l.y}`};
function renderTree(key){
  const L=buildLayout(key);T.view=key;T.lay=L;const g=L.g;let h="";
  for(const e of g.edges()){const ed=g.edge(e);const u=U.find(x=>x.id==e.v||x.id==e.w);const gap=u&&u.gap&&u.id==e.v;h+=`<path class="ed${gap?" gap":""}" data-a="${e.v}" data-b="${e.w}" d="${pathOf(ed.points)}"/>`}
  for(const k of K){if(!L.S.has(k.a)||!L.S.has(k.b))continue;const a=g.node(k.a),b=g.node(k.b);const mx=(a.x+b.x)/2,my=Math.min(a.y,b.y)-40-Math.abs(a.x-b.x)*.08;h+=`<path class="kin" d="M${a.x},${a.y-NH/2}Q${mx},${my} ${b.x},${b.y-NH/2}"><title>${esc(P[k.a].n)} – ${esc(P[k.b].n)}: ${esc(k.l)}</title></path>`}
  for(const u of L.us){const n=g.node(u.id);h+=`<circle class="un" cx="${n.x}" cy="${n.y}" r="4"/>`}
  L.S.forEach(id=>{const p=P[id],n=g.node(id);const col=RACE[p.r][1];const nm=p.n.length>20?p.n.slice(0,19)+"…":p.n;
    const b=short(p.b),d=short(p.d);let dt=b&&d?`${b} – ${d}`:d?`ö. ${d}`:b?`d. ${b}`:(p.aka||RACE[p.r][0]);if(dt.length>28)dt=dt.slice(0,27)+"…";
    h+=`<g class="nd${L.mem.has(id)?"":" ctx"}" data-id="${id}" transform="translate(${n.x-NW/2},${n.y-NH/2})"><title>${esc(p.n)}${p.aka?" — "+esc(p.aka):""}</title><rect class="b" width="${NW}" height="${NH}" rx="8"/><rect width="6" height="${NH}" rx="3" fill="${col}"/><text class="nm" x="14" y="21">${esc(nm)}</text><text class="dt" x="14" y="38">${esc(dt)}</text></g>`});
  G.innerHTML=h;svg.classList.remove("dim");T.sel=null;
}
function apply(anim){G.classList.toggle("anim",!!anim);G.style.transform=`translate(${T.x}px,${T.y}px) scale(${T.k})`;if(anim)setTimeout(()=>G.classList.remove("anim"),600)}
function fitTree(){if(!T.lay)return;const r=svg.getBoundingClientRect();if(!r.width)return;T.done=true;const k=Math.max(.06,Math.min(r.width/T.lay.w,r.height/T.lay.h,1));T.k=k;T.x=(r.width-T.lay.w*k)/2;T.y=Math.max(10,(r.height-T.lay.h*k)/2);apply(true)}
function zoomAt(cx,cy,f){const r=svg.getBoundingClientRect();const x=cx-r.left,y=cy-r.top;const k=Math.max(.05,Math.min(2.5,T.k*f));T.x=x-(x-T.x)*(k/T.k);T.y=y-(y-T.y)*(k/T.k);T.k=k;apply()}
svg.addEventListener("wheel",e=>{e.preventDefault();zoomAt(e.clientX,e.clientY,Math.exp(-e.deltaY*.0015))},{passive:false});
const ptr=new Map();let st=null,pinch=null,moved=false;
svg.addEventListener("pointerdown",e=>{svg.setPointerCapture(e.pointerId);ptr.set(e.pointerId,{x:e.clientX,y:e.clientY});moved=false;pinch=null;st={x:T.x,y:T.y,cx:e.clientX,cy:e.clientY}});
svg.addEventListener("pointermove",e=>{if(!ptr.has(e.pointerId))return;ptr.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(ptr.size==1&&st){const dx=e.clientX-st.cx,dy=e.clientY-st.cy;if(Math.abs(dx)+Math.abs(dy)>4)moved=true;T.x=st.x+dx;T.y=st.y+dy;apply()}
  else if(ptr.size==2){const [a,b]=[...ptr.values()];const d=Math.hypot(a.x-b.x,a.y-b.y),mx=(a.x+b.x)/2,my=(a.y+b.y)/2;moved=true;if(!pinch)pinch={d,k:T.k};zoomAt(mx,my,(pinch.k*d/pinch.d)/T.k)}});
const up=e=>{if(!ptr.has(e.pointerId))return;ptr.delete(e.pointerId);pinch=null;
  if(ptr.size==1){const [a]=[...ptr.values()];st={x:T.x,y:T.y,cx:a.x,cy:a.y};return}
  st=null;if(!moved&&e.type=="pointerup"){const el=document.elementFromPoint(e.clientX,e.clientY);const nd=el&&el.closest(".nd");if(nd)select(nd.dataset.id,false);else clearSel()}};
svg.addEventListener("pointerup",up);svg.addEventListener("pointercancel",up);
$("#fit").onclick=fitTree;$("#zin").onclick=()=>{const r=svg.getBoundingClientRect();zoomAt(r.left+r.width/2,r.top+r.height/2,1.3)};$("#zout").onclick=()=>{const r=svg.getBoundingClientRect();zoomAt(r.left+r.width/2,r.top+r.height/2,1/1.3)};
$("#view").onchange=e=>{renderTree(e.target.value);fitTree();showIntro()};

function lineage(id){const s=new Set([id]);const up=x=>parents(x).forEach(p=>{if(!s.has(p)){s.add(p);up(p)}});const dn=x=>children(x).forEach(c=>{if(!s.has(c)){s.add(c);dn(c)}});up(id);dn(id);spouses(id).forEach(x=>s.add(x));return s}
function clearSel(){svg.classList.remove("dim");G.querySelectorAll(".hl,.sel").forEach(n=>n.classList.remove("hl","sel"));T.sel=null}
function select(id,center){
  if(!T.lay.S.has(id)){const v=VIEWS.find(v=>v[0]==P[id].h);$("#view").value=v[0];renderTree(v[0])}
  clearSel();T.sel=id;const s=lineage(id);svg.classList.add("dim");
  G.querySelectorAll(".nd").forEach(n=>{if(s.has(n.dataset.id))n.classList.add("hl");if(n.dataset.id==id)n.classList.add("sel")});
  G.querySelectorAll(".ed").forEach(p=>{const a=p.dataset.a,b=p.dataset.b;const ua=U.find(u=>u.id==a),ub=U.find(u=>u.id==b);
    if(ub&&s.has(a)&&(ub.c.some(c=>s.has(c))||ub.p.includes(id)))p.classList.add("hl");
    if(ua&&s.has(b)&&ua.p.some(x=>s.has(x)))p.classList.add("hl")});
  if(center){const n=T.lay.g.node(id),r=svg.getBoundingClientRect();T.k=Math.max(T.k,.85);T.x=r.width/2-n.x*T.k;T.y=r.height/2-n.y*T.k;apply(true)}
  info(id);
}
const chip=id=>{const p=P[id];return p?`<button class="chip" data-p="${id}"><i style="background:${RACE[p.r][1]}"></i>${esc(p.n)}</button>`:""};
function info(id){const p=P[id];const par=parents(id),sp=spouses(id),ch=children(id),ev=evOf(id);
  const kin=K.filter(k=>k.a==id||k.b==id);const pu=parentsU(id).find(u=>u.gap);
  $("#info").innerHTML=`<h2>${esc(p.n)}</h2>${p.aka?`<p class="aka">${esc(p.aka)}</p>`:""}
  <dl><dt>Irk</dt><dd>${RACE[p.r][0]}</dd><dt>Hanedan</dt><dd>${esc(HOUSES[p.h])}</dd>${p.b?`<dt>Doğum</dt><dd>${esc(p.b)}</dd>`:""}${p.d?`<dt>Ölüm / ayrılış</dt><dd>${esc(p.d)}</dd>`:""}</dl>
  ${p.note?`<p>${esc(p.note)}</p>`:""}
  ${(window.ARDA2ME||{})[id]?`<p><a class="enc" href="#/characters/${(window.ARDA2ME||{})[id]}">Ansiklopedi maddesini aç →</a></p>`:""}
  ${par.length?`<h3>${pu?"Atası (aradaki kuşaklar atlanmış)":"Ebeveynler"}</h3>${par.map(chip).join("")}`:""}
  ${sp.length?`<h3>Eş</h3>${sp.map(chip).join("")}`:""}
  ${ch.length?`<h3>Çocuklar</h3>${ch.map(chip).join("")}`:""}
  ${kin.length?`<h3>Diğer bağlar</h3>${kin.map(k=>chip(k.a==id?k.b:k.a)+`<span class="hint">${esc(k.l)}</span><br>`).join("")}`:""}
  ${ev.length?`<h3>Zaman çizgisinde</h3><div class="evl">${ev.map(e=>`<button data-e="${e.i}"><b>${esc(elab(e))}</b>${esc(e.t)}</button>`).join("")}</div>`:""}`;
}
$("#info").addEventListener("click",e=>{const c=e.target.closest("[data-p]");if(c){select(c.dataset.p,true);return}const ev=e.target.closest("[data-e]");if(ev){tab("harita");pickEvent(+ev.dataset.e,true)}});
function showIntro(){$("#info").innerHTML=`<h2>${esc(VIEWS.find(v=>v[0]==T.view)[1])}</h2><p class="hint">${T.lay.mem.size} kişi bu soyda; soluk kutular bağlantıyı göstermek için eklenen başka hanedanlardan eşler, ebeveynler ve çocuklardır.</p><p class="hint">Sürükleyerek gezin, tekerlek ya da iki parmakla yakınlaştırın. Bir kişiye dokunduğunuzda ataları ve torunları altınla vurgulanır.</p><h3>Başlamak için</h3>${["luthien","elrond","aragorn2","turin","galadriel","thorin2","eowyn","pharazon"].map(chip).join("")}`}
$("#q").addEventListener("change",e=>{const v=e.target.value.trim().toLowerCase();if(!v)return;const p=Object.values(P).find(p=>p.n.toLowerCase()==v)||Object.values(P).find(p=>p.n.toLowerCase().includes(v)||(p.aka||"").toLowerCase().includes(v));if(p)select(p.id,true)});

// ---- maps ----
const MAPS={
 arda:{n:"Arda",vb:[1000,600],
  land:[[[0,40],[225,40],[248,95],[238,165],[214,232],[236,300],[226,362],[242,425],[215,500],[232,600],[0,600]],[[262,322],[292,326],[296,345],[270,352],[256,338]],[[452,350],[468,392],[510,386],[478,416],[500,458],[456,434],[424,462],[436,420],[404,396],[442,394]],[[600,0],[1000,0],[1000,600],[650,600],[670,520],[625,470],[655,405],[612,335],[642,262],[600,200],[632,140],[598,80]]],
  water:[[[840,172],[930,160],[962,200],[912,236],[852,226]]],ice:[[[225,0],[640,0],[640,60],[580,50],[500,70],[420,58],[340,72],[260,56],[225,40]]],
  mtn:[[[190,60],[202,140],[182,230],[198,320],[186,420],[202,520]],[[690,160],[682,300]],[[960,110],[948,300]]],riv:[],wood:[],
  lab:[[95,110,"AMAN",1],[100,360,"Valinor",2],[430,250,"Belegaer — Büyük Deniz",2],[810,300,"ORTA DÜNYA",1],[900,232,"Helcar Denizi",2],[640,280,"BÇ'de batan topraklar",2],[300,30,"Buz Çatlağı",2]]},
 bel:{n:"Beleriand (Birinci Çağ)",vb:[1000,750],
  land:[[[0,0],[1000,0],[1000,750],[560,750],[520,705],[470,660],[430,652],[392,668],[340,645],[288,615],[230,590],[170,568],[120,545],[92,480],[104,400],[82,330],[112,270],[96,225],[58,196],[128,162],[58,150],[84,110],[40,90],[50,40],[0,30]],[[300,690],[350,682],[366,705],[320,724],[296,708]]],
  water:[[[248,140],[285,136],[290,160],[255,166]]],ice:[],
  mtn:[[[60,25],[300,30],[480,40],[600,35],[800,30],[1000,30]],[[505,78],[520,52],[535,78]],[[170,120],[260,188],[330,202],[350,214]],[[350,214],[300,290],[250,330],[200,352]],[[100,128],[150,198],[122,240]],[[462,275],[540,282],[620,270]],[[300,520],[420,526],[540,532],[680,520]],[[960,120],[945,250],[960,380],[940,520],[955,650]],[[333,305],[345,280],[372,276],[395,292],[398,322],[380,345],[350,344]]],
  riv:[[[345,185],[392,240],[405,330],[410,420],[422,520],[428,600],[430,650]],[[280,300],[320,350],[360,376],[408,412]],[[240,330],[248,400],[255,470],[300,530],[380,560],[424,562]],[[560,300],[575,380],[560,450],[500,472],[413,476]],[[650,280],[640,380],[600,470],[560,470]],[[700,262],[690,400],[640,470],[600,476]],[[820,180],[860,300],[850,420],[820,560],[790,700],[770,750]],[[940,400],[850,410]]],
  wood:[[580,400,82,70],[365,418,40,26],[520,198,92,42],[686,422,30,24],[720,585,120,34]],
  lab:[[230,128,"HITHLUM",0],[150,232,"Nevrast",2],[595,375,"DORIATH",0],[520,170,"Dorthonion",2],[480,100,"Anfauglith",2],[880,560,"Ossiriand",2],[120,480,"Falas",2],[110,640,"Belegaer",1],[960,700,"Ered Luin",2],[210,370,"Ered Wethrin",2],[330,560,"Batı Beleriand",2],[720,620,"Taur-im-Duinath",2],[380,80,"Ered Engrin",2],[325,700,"Balar",2]]},
 me:{n:"Orta Dünya (İkinci ve Üçüncü Çağ)",vb:[1000,800],
  land:[[[150,0],[1000,0],[1000,800],[640,800],[600,770],[560,745],[520,742],[470,700],[420,660],[385,600],[335,555],[300,490],[262,438],[205,370],[152,322],[118,278],[150,262],[110,250],[70,240],[85,190],[58,130],[100,70],[130,30]]],
  water:[[[290,20],[360,15],[380,60],[320,75],[285,50]],[[900,430],[960,420],[975,470],[920,490]],[[860,700],[910,695],[915,720],[865,725]],[[255,165],[285,160],[290,184],[262,190]]],ice:[],
  mtn:[[[110,60],[130,140],[120,220]],[[565,55],[545,150],[520,230],[512,300],[505,380],[480,500]],[[470,535],[520,560],[570,580],[620,610],[650,632]],[[715,580],[705,640],[712,700],[730,770]],[[715,578],[800,570],[900,575]],[[600,80],[700,86],[790,96]],[[860,130],[910,136]],[[745,160],[760,132],[775,160]],[[398,240],[405,300]]],
  riv:[[[615,90],[595,180],[578,260],[585,330],[602,400],[640,460],[685,505],[690,540],[672,600],[672,650],[680,700],[660,760],[630,795]],[[320,140],[300,230],[298,300],[330,380],[360,440]],[[520,330],[440,390],[365,430],[300,470]],[[485,240],[455,266],[415,300],[395,360],[380,410]],[[478,512],[440,560],[400,600]],[[520,480],[600,500],[650,520],[686,522]],[[765,168],[772,200],[800,300],[908,440]],[[700,176],[760,192]]],
  wood:[[690,260,70,120],[580,395,22,18],[515,470,36,22],[275,292,18,12]],
  lab:[[300,380,"ERIADOR",0],[78,220,"LINDON",0],[800,320,"RHOVANION",0],[565,520,"ROHAN",0],[590,690,"GONDOR",0],[840,670,"MORDOR",0],[690,245,"Kuyutorman",2],[940,455,"Rhûn",2],[470,90,"Angmar",2],[540,200,"Hithaeglir",2],[530,600,"Ered Nimrais",2],[230,520,"Belegaer",1],[330,58,"Forochel",2]]}
};
const ridge=pts=>{let d="";for(let i=0;i<pts.length-1;i++){const [x1,y1]=pts[i],[x2,y2]=pts[i+1];const L=Math.hypot(x2-x1,y2-y1),n=Math.max(1,Math.round(L/13));for(let j=0;j<n;j++){const t=(j+.5)/n,x=x1+(x2-x1)*t,y=y1+(y2-y1)*t;d+=`M${(x-5).toFixed(1)},${(y+3).toFixed(1)}L${x.toFixed(1)},${(y-5).toFixed(1)}L${(x+5).toFixed(1)},${(y+3).toFixed(1)}`}}return d};
const poly=a=>"M"+a.map(p=>p.join(",")).join("L")+"Z";
const line=a=>"M"+a.map(p=>p.join(",")).join("L");
const locsUsed=[...new Set(E.map(e=>e.loc).filter(Boolean))];
let curMap="bel";
function drawMap(k){curMap=k;const m=MAPS[k];const mapEl=$("#map");mapEl.setAttribute("viewBox",`0 0 ${m.vb[0]} ${m.vb[1]}`);
  let h=m.land.map(a=>`<path class="land" d="${poly(a)}"/>`).join("")+m.water.map(a=>`<path class="water" d="${poly(a)}"/>`).join("")+m.ice.map(a=>`<path class="ice" d="${poly(a)}"/>`).join("")+m.wood.map(([x,y,rx,ry])=>`<ellipse class="wood" cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"/>`).join("")+m.riv.map(a=>`<path class="riv" d="${line(a)}"/>`).join("")+m.mtn.map(a=>`<path class="mtn" d="${ridge(a)}"/>`).join("");
  if(k=="arda")h+=`<path d="M600,90L680,140L660,330L640,420" fill="none" stroke="var(--mut)" stroke-dasharray="4 5" opacity=".6"/>`;
  h+=m.lab.map(([x,y,t,s])=>`<text class="rl${s==1?" big":s==2?" it":""}" x="${x}" y="${y}">${esc(t)}</text>`).join("");
  const pre={arda:"a:",bel:"b:",me:"m:"}[k];
  h+=locsUsed.filter(l=>l.startsWith(pre)).map(l=>{const [x,y,n]=LOC[l];const anchor=(LOC[l][3]||x>m.vb[0]-140)?"end":"start",dx=anchor=="end"?-10:10;return `<g class="mk" data-l="${l}"><circle class="r" cx="${x}" cy="${y}" r="0"/><circle class="d" cx="${x}" cy="${y}" r="4"/><text x="${x+dx}" y="${y+4}" text-anchor="${anchor}">${esc(n)}</text></g>`}).join("");
  mapEl.innerHTML=h;
  document.querySelectorAll("#mapsel button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.m==k));
  markMap();
}
$("#mapsel").innerHTML=Object.entries(MAPS).map(([k,m])=>`<button data-m="${k}" aria-pressed="false">${esc(m.n)}</button>`).join("");
$("#mapsel").onclick=e=>{const b=e.target.closest("button");if(!b)return;$("#auto").checked=false;drawMap(b.dataset.m)};
$("#map").addEventListener("click",e=>{const g=e.target.closest(".mk");if(!g)return;const l=g.dataset.l;const evs=E.filter(x=>x.loc==l);
  document.querySelectorAll(".mk.sel").forEach(x=>x.classList.remove("sel"));g.classList.add("sel");
  $("#card").innerHTML=`<p class="loc">Yer</p><h3>${esc(LOC[l][2])}</h3><div class="evl">${evs.map(e=>`<button data-e="${e.i}"><b>${esc(elab(e))}</b>${esc(e.t)}</button>`).join("")}</div>`});

// ---- timeline ----
const SEG=[
 {k:"ON",n:"Ön Zamanlar",f:0,t:5.5,w:560,col:"#9d8ee0"},
 {k:"AY",n:"Ağaçlar Yılları",f:990,t:1490,w:1300,col:"#d6bd5e"},
 {k:"AK",n:"Ağaçların Kararması (AY 1490–1500)",f:1490,t:1501,w:1100,col:"#c9a948"},
 {k:"BC",n:"Birinci Çağ",f:0,t:592,w:2600,col:"#5fc7a8"},
 {k:"IC",n:"İkinci Çağ",f:0,t:3442,w:2500,col:"#7fb2ff"},
 {k:"UC",n:"Üçüncü Çağ",f:0,t:3018,w:3800,col:"#e8a36f"},
 {k:"YS",n:"Yüzük Savaşı (ÜÇ 3018–3021)",f:3018,t:3022,w:4400,col:"#ef7d6e"},
 {k:"DC",n:"Dördüncü Çağ",f:0,t:125,w:560,col:"#c3d2e8"}];
let Z=1,tlReady=false,selE=null;
const segOf=e=>e.age=="UC"&&e.y>=3018?"YS":e.age=="AY"&&e.y>=1490?"AK":e.age;
const off=()=>{let o=0;return SEG.map(s=>{const r=o;o+=s.w*Z;return r})};
function xOf(e){const k=segOf(e),i=SEG.findIndex(s=>s.k==k),s=SEG[i];return off()[i]+(e.y-s.f)/(s.t-s.f)*s.w*Z+12}
function yearAt(px){const o=off();for(let i=SEG.length-1;i>=0;i--){if(px>=o[i]){const s=SEG[i];const y=s.f+(px-o[i]-12)/(s.w*Z)*(s.t-s.f);return{s,y:Math.max(s.f,Math.min(s.t,y))}}}return{s:SEG[0],y:0}}
const tl=$("#tl"),tr=$("#track");
function tlBuild(){const o=off(),W=o[o.length-1]+SEG[SEG.length-1].w*Z+40;tr.style.width=W+"px";let h="";
  SEG.forEach((s,i)=>{h+=`<div class="band" style="left:${o[i]}px;width:${s.w*Z}px;background:${s.col}">${esc(s.n)}</div>`;
    let step=null,lab=y=>y;
    if(s.k=="AY")step=Z>=1.6?25:50,lab=y=>"AY "+y;else if(s.k=="AK")step=Z>=1.6?1:2,lab=y=>"AY "+y;else if(s.k=="BC")step=Z>=1.6?25:50,lab=y=>"BÇ "+y;else if(s.k=="IC")step=Z>=1.6?100:250,lab=y=>"İÇ "+y;else if(s.k=="UC")step=Z>=1.6?100:250,lab=y=>"ÜÇ "+y;else if(s.k=="DC")step=20,lab=y=>"DÇ "+y;else if(s.k=="YS")step=1,lab=y=>"ÜÇ "+y;
    if(step){const st=Math.ceil(s.f/step)*step;for(let y=st;y<=s.t;y+=step){if(s.k=="AY"&&y<1000)continue;if(y==0)continue;const x=o[i]+(y-s.f)/(s.t-s.f)*s.w*Z+12;h+=`<div class="tick" style="left:${x}px">${lab(y)}</div>`}}
    if(s.k=="YS"){const M=["Oca","Şub","Mar","Nis","May","Haz","Tem","Ağu","Eyl","Eki","Kas","Ara"];for(let y=3018;y<3022;y++)for(let m=3;m<12;m+=3){const x=o[i]+(y+m/12-s.f)/(s.t-s.f)*s.w*Z+12;h+=`<div class="tick" style="left:${x}px;opacity:.6">${M[m]}</div>`}}
  });
  const evs=E.map(e=>({e,x:xOf(e)})).sort((a,b)=>a.x-b.x);const lanes=new Array(10).fill(-1e9);
  for(const v of evs){const w=Math.min(210,v.e.t.length*7+30);let li=lanes.findIndex(end=>end<v.x-6);if(li<0){li=lanes.indexOf(Math.min(...lanes))}lanes[li]=v.x+w;
    h+=`<button class="ev c-${v.e.c}${selE===v.e.i?" sel":""}" data-e="${v.e.i}" style="left:${v.x-6}px;top:${50+li*30}px" title="${esc(elab(v.e)+" — "+v.e.t)}"><i></i><span>${esc(v.e.t)}</span></button>`}
  tr.innerHTML=h;
  $("#jumps").innerHTML=SEG.map((s,i)=>`<button data-x="${o[i]}">${esc(s.n.replace(/ \(.*/,""))}</button>`).join("");
}
function tlInit(){if(tlReady){onScroll();return}tlReady=true;tlBuild();drawMap("bel");const i=SEG.findIndex(s=>s.k=="BC");tl.scrollLeft=off()[i];onScroll()}
let raf=0;function onScroll(){if(raf)return;raf=requestAnimationFrame(()=>{raf=0;const c=tl.scrollLeft+tl.clientWidth/2;const {s,y}=yearAt(c);
  let txt;if(s.k=="ON")txt="Ön Zamanlar";else if(s.k=="YS"){const yy=Math.floor(y),m=["Ocak","Şubat","Mart","Nisan","Mayıs","Haziran","Temmuz","Ağustos","Eylül","Ekim","Kasım","Aralık"][Math.min(11,Math.floor((y-yy)*12))];txt=`ÜÇ ${yy}, ${m}`}else txt=`${AGEN[s.k]} ${Math.round(y)}`;
  $("#now").innerHTML=`${esc(txt)}<small>${esc(s.n)}</small>`;
  const L=tl.scrollLeft,R=L+tl.clientWidth;vis=E.filter(e=>{const x=xOf(e);return x>=L&&x<=R});
  if($("#auto").checked){const cnt={arda:0,bel:0,me:0};vis.forEach(e=>{if(e.loc)cnt[{a:"arda",b:"bel",m:"me"}[e.loc[0]]]++});const best=Object.keys(cnt).reduce((a,b)=>cnt[b]>cnt[a]?b:a,curMap);if(cnt[best]>cnt[curMap]&&best!=curMap){drawMap(best);return}}
  markMap()})}
let vis=[];
function markMap(){const c={};vis.forEach(e=>{if(e.loc)c[e.loc]=(c[e.loc]||0)+1});
  document.querySelectorAll("#map .mk").forEach(g=>{const n=c[g.dataset.l]||0;g.classList.toggle("on",n>0);g.querySelector(".d").setAttribute("r",n?5+Math.min(n,5)*1.4:3.5);
    g.classList.toggle("sel",selE!=null&&E[selE].loc==g.dataset.l)})}
tl.addEventListener("scroll",onScroll,{passive:true});
let dr=null;
tl.addEventListener("pointerdown",e=>{if(e.pointerType!="mouse"||e.button!=0)return;dr={x:e.clientX,s:tl.scrollLeft,m:false};tl.classList.add("drag")});
addEventListener("pointermove",e=>{if(!dr)return;const dx=e.clientX-dr.x;if(Math.abs(dx)>4)dr.m=true;tl.scrollLeft=dr.s-dx});
addEventListener("pointerup",()=>{if(!dr)return;tl.classList.remove("drag");const m=dr.m;setTimeout(()=>{dr=null},0);if(m)tl.dataset.block="1",setTimeout(()=>delete tl.dataset.block,0)});
tl.addEventListener("click",e=>{if(tl.dataset.block||(dr&&dr.m))return;const b=e.target.closest(".ev");if(b)pickEvent(+b.dataset.e,false)});
tl.addEventListener("keydown",e=>{if(e.key=="ArrowRight")tl.scrollLeft+=200;if(e.key=="ArrowLeft")tl.scrollLeft-=200});tl.tabIndex=0;
$("#jumps").onclick=e=>{const b=e.target.closest("button");if(b)tl.scrollTo({left:+b.dataset.x,behavior:"smooth"})};
function rezoom(f){const c=tl.scrollLeft+tl.clientWidth/2,{s,y}=yearAt(c);Z=Math.max(.4,Math.min(4,Z*f));tlBuild();const i=SEG.indexOf(s);tl.scrollLeft=off()[i]+(y-s.f)/(s.t-s.f)*s.w*Z+12-tl.clientWidth/2;onScroll()}
$("#tzin").onclick=()=>rezoom(1.5);$("#tzout").onclick=()=>rezoom(1/1.5);
function pickEvent(i,scroll){const e=E[i];selE=i;
  document.querySelectorAll(".ev.sel").forEach(x=>x.classList.remove("sel"));const b=tr.querySelector(`.ev[data-e="${i}"]`);if(b)b.classList.add("sel");
  if(scroll){tl.scrollLeft=xOf(e)-tl.clientWidth/2}
  if(e.loc){const m={a:"arda",b:"bel",m:"me"}[e.loc[0]];if(m!=curMap)drawMap(m)}
  $("#card").innerHTML=`<span class="dl">${esc(elab(e))}</span><h3>${esc(e.t)}</h3>${e.d?`<p>${esc(e.d)}</p>`:""}${e.loc?`<p class="loc">Yer: ${esc(LOC[e.loc][2])}</p>`:`<p class="loc">Belirli bir yeri yok</p>`}${e.p.length?`<p>${e.p.map(chip).join("")}</p>`:""}`;
  markMap();
}
$("#card").addEventListener("click",e=>{const c=e.target.closest("[data-p]");if(c){tab("agac");select(c.dataset.p,true);return}const ev=e.target.closest("[data-e]");if(ev)pickEvent(+ev.dataset.e,true)});
addEventListener("resize",()=>{if(tlReady)onScroll()});

// ---- lists ----
const NUMR=[["elros","İÇ 32–442"],["vardamir","442–443"],["tamandil","443–590"],["telendil","590–740"],["tmeneldur","740–883"],["aldarion","883–1075"],["ancalime","1075–1280"],["tanarion","1280–1394"],["surion","1394–1556"],["telperien","1556–1731"],["minastir","1731–1869"],["ciryatan","1869–2029"],["atanamir","2029–2221"],["ancalimon","2221–2386"],["telemmaite","2386–2526"],["vanimelde","2526–2637"],["herucalmo","2637–2657"],["alcarin","2657–2737"],["calmacil","2737–2825"],["ardamin","2825–2899"],["adunakhor","2899–2962"],["zimrathon","2962–3033"],["sakalthor","3033–3102"],["gimilzor","3102–3177"],["tarpalantir","3177–3255"],["pharazon","3255–3319"]];
const ARNR="elendil isildur valandiln eldacara arantar tarcil tarondora valandur elendura earendura amlaith belega mallor celepharn celebrindor malvegil argeleb1 arveleg1 araphor argeleb2 arvegil arveleg2 araval araphant arvedui aranarth arahael aranuir aravir aragorn1 araglas arahad1 aragost aravorn arahad2 arassuil arathorn1 argonui arador arathorn2 aragorn2".split(" ");
const GONR="elendil anarion meneldil cemendur earendilg anardil ostoher romendacil1 turambar atanatar1 siriondil falastur earnil1 ciryandil hyarmendacil1 atanatar2 narmacil1 calmacilg romendacil2 valacar eldacarg castamir aldamir hyarmendacil2 minardil telemnar tarondorg telumehtar narmacil2 calimehtar ondoher earnil2 earnur".split(" ");
const ROHR="eorl brego aldor frea freawine goldwine deor gram helm frealaf brytta walda folca folcwine fengel thengel theoden eomer".split(" ");
const DURR="durin1 durin6 nain1 thrain1 thorin1 gloind oind nain2 dain1 thror thrain2 thorin2 dain2 thorin3 durin7".split(" ");
const STEW=[["Mardil Voronwë",2080],["Eradan",2116],["Herion",2148],["Belegorn",2204],["Húrin I",2244],["Túrin I",2278],["Hador",2395],["Barahir",2412],["Dior",2435],["Denethor I",2477],["Boromir",2489],["Cirion",2567],["Hallas",2605],["Húrin II",2628],["Belecthor I",2655],["Orodreth",2685],["Ecthelion I",2698],["Egalmoth",2743],["Beren",2763],["Beregond",2811],["Belecthor II",2872],["Thorondir",2882],["Túrin II",2914],["Turgon",2953],["Ecthelion II",2984],["Denethor II",3019]];
const pbtn=id=>`<button data-p="${id}">${esc(P[id].n)}</button>`;
const tbl=(title,head,rows)=>`<section><h2>${esc(title)}</h2><div class="scroll"><table><thead><tr><th>#</th>${head.map(h=>`<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map((r,i)=>`<tr><td>${i+1}</td>${r.map(c=>`<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div></section>`;
$("#lists").innerHTML=
 tbl("Númenor Kralları ve Kraliçeleri",["Hükümdar","Hüküm (İÇ)","Yaşam"],NUMR.map(([id,r])=>[pbtn(id),r,esc(short(P[id].b)+" – "+short(P[id].d))]))+
 tbl("Arnor, Arthedain ve Dúnedain Reisleri",["Ad","Ölüm","Not"],ARNR.map(id=>[pbtn(id),esc(short(P[id].d)),esc(id=="amlaith"?"Arthedain başlar":id=="aranarth"?"Reisler başlar":id=="aragorn2"?"Birleşik Krallık":"")]))+
 tbl("Gondor Kralları",["Ad","Ölüm","Not"],GONR.map(id=>[pbtn(id),esc(short(P[id].d)),esc(id=="castamir"?"Gaspçı (1437–1447)":id=="earnur"?"Son kral; Kâhyalar dönemi başlar":"")]))+
 `<section><h2>Gondor'un Hükümdar Kâhyaları</h2><div class="scroll"><table><thead><tr><th>#</th><th>Kâhya</th><th>Ölüm (ÜÇ)</th></tr></thead><tbody>${STEW.map((s,i)=>`<tr><td>${i+1}</td><td>${s[0]=="Ecthelion II"?pbtn("ecthelion2"):s[0]=="Denethor II"?pbtn("denethor2"):esc(s[0])}</td><td>${s[1]}</td></tr>`).join("")}<tr><td>27</td><td>${pbtn("faramir")}</td><td>Kral'a teslim etti (3019)</td></tr></tbody></table></div></section>`+
 tbl("Rohan Kralları",["Kral","Yaşam (ÜÇ)","Soy"],ROHR.map(id=>[pbtn(id),esc(short(P[id].b)+" – "+short(P[id].d)),id=="frealaf"?"İkinci Soy":id=="eomer"?"Üçüncü Soy":id=="eorl"?"Birinci Soy":""]))+
 tbl("Durin Soyu",["Kral","Yaşam","Not"],DURR.map(id=>[pbtn(id),esc((short(P[id].b)||"")+(P[id].d?" – "+short(P[id].d):"")),esc(P[id].note||"")]));
$("#lists").addEventListener("click",e=>{const b=e.target.closest("[data-p]");if(b){tab("agac");select(b.dataset.p,true)}});

// ---- start ----
if(typeof dagre=="undefined"){$("#info").innerHTML="<p>Ağaç kitaplığı yüklenemedi; sayfayı yenileyin.</p>"}
else{renderTree("ilk");showIntro()}
window.ARDA={show:showTab,select:id=>{if(P[id])select(id,true)},has:id=>!!P[id]};
}