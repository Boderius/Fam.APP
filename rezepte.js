/* Rezepte der Haushalt-App.
   Neue Rezepte: in den iCloud-Ordner „Rezepte-Eingang“ legen, Claude baut sie hier ein.
   Aufbau je Rezept:
     id    eindeutiger Name (klein, ohne Leerzeichen)
     t     Titel
     k     kochen | backen | brot
     min   Gesamtzeit in Minuten (mit Ruhezeiten)
     p     Menge, für die die Zutaten gelten;  pe = Einheit dazu (Portionen, Stück, Brot …)
     tags  kind (kinderfreundlich), schnell, veg (vegetarisch), vorrat (aus dem Vorrat)
     z     Zutaten: [Menge, Einheit, Name, Abteilung] – Name „Ei|Eier“ = Einzahl|Mehrzahl,
           ein reiner Text ist eine Zwischenüberschrift
           Abteilungen: g Obst & Gemüse, k Kühlregal, f Fleisch & Fisch, tk Tiefkühl,
           t Mehl/Nudeln/Vorrat, c Konserven & Gläser, w Gewürze & Soßen, d Drogerie,
           v meist im Haus, x nicht einkaufen (Wasser, Anstellgut)
     s     Schritte: Text, oder [Text, Minuten] – Minuten ergeben den Backplan
     tipp  optional
*/
window.RZ=[
{id:'bolognese',t:'Spaghetti Bolognese',k:'kochen',min:50,p:4,pe:'Portionen',tags:['kind'],
 z:[[400,'g','Hackfleisch (Rind)','f'],[1,'','Zwiebel|Zwiebeln','g'],[1,'','Möhre|Möhren','g'],[1,'','Stange Staudensellerie|Stangen Staudensellerie','g'],[1,'','Knoblauchzehe|Knoblauchzehen','g'],[500,'g','passierte Tomaten','c'],[2,'EL','Tomatenmark','c'],[1,'TL','Oregano','w'],[400,'g','Spaghetti','t'],[50,'g','Parmesan','k'],[2,'EL','Olivenöl','v'],[null,'','Salz, Pfeffer','v']],
 s:['Zwiebel, Möhre, Sellerie und Knoblauch sehr fein würfeln – so fällt das Gemüse kaum auf.','Öl in einem großen Topf erhitzen, das Hackfleisch krümelig und braun anbraten. Gemüse dazugeben und 5 Min. mitbraten.','Tomatenmark kurz mitrösten, dann passierte Tomaten und Oregano dazu. Mit Salz und Pfeffer würzen.','Zugedeckt bei kleiner Hitze 30 Min. köcheln lassen, ab und zu umrühren.','Spaghetti in Salzwasser nach Packung kochen und mit Soße und Parmesan servieren.'],
 tipp:'Doppelte Menge kochen und die Hälfte portionsweise einfrieren.'},

{id:'gemuesenudeln',t:'Nudeln mit Tomaten-Gemüse-Soße',k:'kochen',min:25,p:4,pe:'Portionen',tags:['kind','schnell','veg'],
 z:[[400,'g','Nudeln','t'],[1,'','Zucchini|Zucchini','g'],[1,'','rote Paprika|rote Paprika','g'],[1,'','Zwiebel|Zwiebeln','g'],[1,'','Knoblauchzehe|Knoblauchzehen','g'],[1,'Dose','stückige Tomaten (400 g)','c'],[2,'EL','Frischkäse','k'],[1,'TL','Basilikum (getrocknet)','w'],[2,'EL','Olivenöl','v'],[null,'','Salz, Pfeffer','v']],
 s:['Nudeln in Salzwasser nach Packung kochen.','Zwiebel, Knoblauch, Zucchini und Paprika klein würfeln und in Öl 5 Min. anbraten.','Tomaten und Basilikum dazu, 10 Min. köcheln lassen.','Frischkäse unterrühren, mit Salz und Pfeffer abschmecken und mit den Nudeln mischen.'],
 tipp:'Für Gemüsemuffel die Soße vor dem Frischkäse fein pürieren.'},

{id:'pfannkuchen',t:'Pfannkuchen',k:'kochen',min:20,p:8,pe:'Stück',tags:['kind','schnell','veg','vorrat'],
 z:[[250,'g','Mehl','t'],[500,'ml','Milch','k'],[3,'','Ei|Eier','k'],[1,'Prise','Salz','v'],[2,'EL','Butter oder Öl zum Braten','v']],
 s:['Mehl, Milch, Eier und Salz glatt verrühren und 10 Min. quellen lassen.','Wenig Fett in einer Pfanne erhitzen, eine Kelle Teig hineingeben und durch Schwenken dünn verteilen.','Von jeder Seite 1–2 Min. goldbraun backen.','Süß mit Apfelmus oder Zimt-Zucker, herzhaft mit Käse und Schinken.'],
 tipp:'Kinder können die Eier aufschlagen und den Teig rühren.'},

{id:'kartoffelsuppe',t:'Kartoffel-Möhren-Suppe',k:'kochen',min:35,p:4,pe:'Portionen',tags:['kind','veg','vorrat'],
 z:[[600,'g','Kartoffeln (mehlig kochend)','g'],[400,'g','Möhren','g'],[1,'','Zwiebel|Zwiebeln','g'],[1,'EL','Butter','k'],[1,'EL','Gemüsebrühe (Pulver)','w'],[1,'l','Wasser','x'],[100,'ml','Sahne','k'],[null,'','Salz, Pfeffer, Muskat','v'],[4,'','Wiener Würstchen (nach Wunsch)|Wiener Würstchen (nach Wunsch)','f']],
 s:['Kartoffeln, Möhren und Zwiebel schälen und würfeln.','Zwiebel in Butter glasig dünsten, Kartoffeln und Möhren kurz mitdünsten.','Wasser und Brühpulver dazu, zugedeckt 20 Min. weich kochen.','Fein pürieren, Sahne einrühren, mit Salz, Pfeffer und Muskat abschmecken.','Nach Wunsch Würstchen in Scheiben darin erwärmen.']},

{id:'haehnchenreis',t:'Hähnchen-Reis-Pfanne',k:'kochen',min:30,p:4,pe:'Portionen',tags:['schnell'],
 z:[[250,'g','Reis','t'],[400,'g','Hähnchenbrust','f'],[1,'','Paprika|Paprika','g'],[300,'g','Brokkoli','g'],[150,'g','Erbsen','tk'],[1,'','Knoblauchzehe|Knoblauchzehen','g'],[3,'EL','Sojasoße','w'],[2,'EL','Öl','v']],
 s:['Reis nach Packung kochen.','Hähnchen in Streifen, Paprika in Würfel schneiden, Brokkoli in kleine Röschen teilen.','Hähnchen in Öl rundum anbraten, Gemüse und Knoblauch dazu und 5–7 Min. mitbraten.','Erbsen und Reis untermischen, mit Sojasoße abschmecken.']},

{id:'ofengemuese',t:'Ofengemüse mit Feta',k:'kochen',min:50,p:4,pe:'Portionen',tags:['veg'],
 z:[[800,'g','Kartoffeln (festkochend)','g'],[2,'','Paprika|Paprika','g'],[1,'','Zucchini|Zucchini','g'],[2,'','rote Zwiebel|rote Zwiebeln','g'],[200,'g','Feta','k'],[1,'TL','Kräuter der Provence','w'],[4,'EL','Olivenöl','v'],[null,'','Salz, Pfeffer','v'],'Dip',[250,'g','Naturjoghurt','k'],[1,'','Knoblauchzehe|Knoblauchzehen','g']],
 s:['Ofen auf 200 °C (Umluft 180 °C) vorheizen.','Kartoffeln waschen und in Spalten schneiden, mit Öl, Kräutern, Salz und Pfeffer auf einem Blech mischen und 20 Min. backen.','Paprika, Zucchini und Zwiebeln grob schneiden, dazugeben und weitere 15 Min. backen.','Feta darüberbröseln und 10 Min. fertig backen.','Joghurt mit gepresstem Knoblauch und etwas Salz verrühren.']},

{id:'dal',t:'Rotes Linsen-Dal mit Reis',k:'kochen',min:35,p:4,pe:'Portionen',tags:['kind','veg','vorrat'],
 z:[[250,'g','rote Linsen','t'],[1,'Dose','Kokosmilch (400 ml)','c'],[1,'Dose','stückige Tomaten (400 g)','c'],[1,'','Zwiebel|Zwiebeln','g'],[2,'','Knoblauchzehe|Knoblauchzehen','g'],[1,'','Stück Ingwer (daumengroß)|Stück Ingwer (daumengroß)','g'],[2,'TL','Currypulver (mild)','w'],[1,'TL','Kurkuma','w'],[500,'ml','Wasser','x'],[250,'g','Reis','t'],[1,'EL','Öl','v'],[null,'','Salz','v']],
 s:['Reis nach Packung kochen.','Zwiebel, Knoblauch und Ingwer fein hacken und in Öl andünsten. Curry und Kurkuma kurz mitrösten.','Linsen, Tomaten, Kokosmilch und Wasser dazu, 15–20 Min. köcheln, bis die Linsen weich zerfallen.','Mit Salz abschmecken und mit dem Reis servieren.'],
 tipp:'Mild gewürzt essen es auch Kinder gern – Schärfe kann jeder am Tisch selbst nachgeben.'},

{id:'kaesespaetzle',t:'Käsespätzle',k:'kochen',min:45,p:4,pe:'Portionen',tags:['kind','veg'],
 z:[[400,'g','Mehl (Type 405 oder Spätzlemehl)','t'],[4,'','Ei|Eier','k'],[150,'ml','Wasser mit Kohlensäure','x'],[1,'TL','Salz','v'],[200,'g','Bergkäse oder Emmentaler (gerieben)','k'],[3,'','Zwiebel|Zwiebeln','g'],[2,'EL','Butter','k'],[1,'Bund','Schnittlauch','g']],
 s:['Mehl, Eier, Salz und Wasser mit einem Kochlöffel kräftig schlagen, bis der Teig zäh ist und Blasen wirft. 10 Min. ruhen lassen.','Zwiebeln in Ringe schneiden und in der Butter bei mittlerer Hitze langsam goldbraun braten.','Ofen auf 180 °C vorheizen. Teig portionsweise ins kochende Salzwasser schaben oder pressen, aufschwimmende Spätzle mit der Schaumkelle herausheben.','Spätzle und Käse abwechselnd in eine Auflaufform schichten und 10 Min. in den Ofen, bis der Käse geschmolzen ist.','Mit den Zwiebeln und Schnittlauch bestreuen.'],
 tipp:'Dazu passt grüner Salat.'},

{id:'kartoffelpuffer',t:'Kartoffelpuffer mit Apfelmus',k:'kochen',min:40,p:4,pe:'Portionen',tags:['kind','veg'],
 z:[[1000,'g','Kartoffeln (festkochend)','g'],[1,'','Zwiebel|Zwiebeln','g'],[2,'','Ei|Eier','k'],[3,'EL','Mehl','t'],[1,'Glas','Apfelmus','c'],[6,'EL','Öl zum Braten','v'],[null,'','Salz','v']],
 s:['Kartoffeln schälen und mit der Zwiebel fein reiben. In einem Sieb kräftig ausdrücken.','Mit Eiern, Mehl und 1 TL Salz verrühren.','Öl in einer Pfanne erhitzen, je 1 EL Teig flach drücken und von beiden Seiten knusprig braten.','Auf Küchenpapier abtropfen lassen und mit Apfelmus servieren.']},

{id:'bananenbrot',t:'Bananenbrot',k:'backen',min:70,p:1,pe:'Kastenform',tags:['kind','veg'],
 z:[[3,'','reife Banane|reife Bananen','g'],[2,'','Ei|Eier','k'],[80,'g','Butter (weich)','k'],[80,'g','Zucker','v'],[200,'g','Mehl','t'],[1,'Pck','Backpulver','t'],[1,'Prise','Salz','v'],[1,'TL','Zimt','w'],[50,'g','Walnüsse oder Schokotropfen (nach Wunsch)','t']],
 s:['Ofen auf 175 °C (Umluft 160 °C) vorheizen, Kastenform fetten.','Bananen mit der Gabel zerdrücken.','Butter und Zucker cremig rühren, Eier einzeln unterrühren, dann die Bananen.','Mehl, Backpulver, Salz und Zimt mischen und kurz unterheben, nach Wunsch Nüsse oder Schokolade.','In die Form füllen und 55–60 Min. backen. Stäbchenprobe machen.'],
 tipp:'Je brauner die Bananen, desto süßer das Brot. Bananen zerdrücken ist ein guter Job für Kinder.'},

{id:'waffeln',t:'Waffeln',k:'backen',min:30,p:8,pe:'Stück',tags:['kind','schnell','veg'],
 z:[[125,'g','Butter (weich)','k'],[75,'g','Zucker','v'],[1,'Pck','Vanillezucker','t'],[3,'','Ei|Eier','k'],[250,'g','Mehl','t'],[1,'TL','Backpulver','t'],[250,'ml','Milch','k'],[1,'Prise','Salz','v']],
 s:['Butter, Zucker und Vanillezucker schaumig rühren, Eier nacheinander unterrühren.','Mehl, Backpulver und Salz mischen und abwechselnd mit der Milch unterrühren.','Waffeleisen fetten und heiß werden lassen. Pro Waffel etwa 2 EL Teig goldbraun backen.']},

{id:'apfelkuchen',t:'Versunkener Apfelkuchen',k:'backen',min:75,p:12,pe:'Stück',tags:['kind','veg'],
 z:[[4,'','säuerlicher Apfel|säuerliche Äpfel','g'],[0.5,'','Zitrone|Zitronen','g'],[150,'g','Butter (weich)','k'],[150,'g','Zucker','v'],[1,'Pck','Vanillezucker','t'],[3,'','Ei|Eier','k'],[250,'g','Mehl','t'],[2,'TL','Backpulver','t'],[50,'ml','Milch','k'],[null,'','Puderzucker zum Bestäuben','t']],
 s:['Ofen auf 180 °C (Umluft 160 °C) vorheizen, Springform (26 cm) fetten.','Äpfel schälen, vierteln, entkernen, die Rücken längs einritzen und mit Zitronensaft beträufeln.','Butter, Zucker und Vanillezucker cremig rühren, Eier einzeln unterrühren.','Mehl und Backpulver mischen, mit der Milch unterrühren und den Teig in die Form streichen.','Apfelviertel mit der gewölbten Seite nach oben in den Teig drücken und 45–50 Min. backen.','Abkühlen lassen und mit Puderzucker bestäuben.']},

{id:'haferkekse',t:'Haferflocken-Kekse',k:'backen',min:30,p:20,pe:'Stück',tags:['kind','schnell','veg','vorrat'],
 z:[[150,'g','zarte Haferflocken','t'],[100,'g','Mehl','t'],[100,'g','Butter (weich)','k'],[80,'g','brauner Zucker','t'],[1,'','Ei|Eier','k'],[0.5,'TL','Backpulver','t'],[1,'Prise','Salz','v'],[50,'g','Rosinen oder Schokotropfen','t']],
 s:['Ofen auf 180 °C (Umluft 160 °C) vorheizen, Blech mit Backpapier belegen.','Butter, Zucker und Ei verrühren. Haferflocken, Mehl, Backpulver und Salz untermischen, dann Rosinen oder Schokolade.','Mit zwei Teelöffeln Häufchen aufs Blech setzen und etwas flach drücken.','12–14 Min. backen, bis die Ränder goldbraun sind. Auf dem Blech abkühlen lassen – sie werden beim Abkühlen fest.']},

{id:'hefezopf',t:'Hefezopf',k:'backen',min:165,p:1,pe:'Zopf',tags:['kind','veg'],
 z:[[500,'g','Mehl (Type 550)','t'],[250,'ml','Milch','k'],[0.5,'Würfel','frische Hefe','k'],[70,'g','Zucker','v'],[80,'g','Butter (weich)','k'],[1,'','Ei|Eier','k'],[0.5,'TL','Salz','v'],'Zum Bestreichen',[1,'','Eigelb|Eigelb','x'],[2,'EL','Hagelzucker','t']],
 s:[['Teig: Milch lauwarm erwärmen, Hefe und Zucker darin auflösen. Mit Mehl, Butter, Ei und Salz 8–10 Min. zu einem glatten, weichen Teig kneten.',15],['Gehen lassen: abgedeckt an einem warmen Ort, bis sich der Teig verdoppelt hat.',60],['Flechten: in drei Stränge teilen, zu einem Zopf flechten und aufs Blech legen.',15],['Nochmal gehen lassen: Ofen auf 180 °C (Umluft 160 °C) vorheizen. Zopf mit Eigelb bestreichen und mit Hagelzucker bestreuen.',30],['Backen: 30–35 Min. goldbraun.',35],['Abkühlen lassen.',10]],
 tipp:'Kinder können beim Flechten helfen – dann eher zwei kleine Zöpfe machen.'},

{id:'anstellgut',t:'Sauerteig-Anstellgut ansetzen',k:'brot',min:7200,p:1,pe:'Glas',tags:['vorrat'],
 z:[[300,'g','Roggenvollkornmehl','t'],[300,'g','Wasser (lauwarm)','x']],
 s:[['Tag 1: 50 g Roggenvollkornmehl und 50 g lauwarmes Wasser (ca. 35 °C) in einem sauberen Glas verrühren. Locker abdecken und warm stellen, ideal 24–28 °C (z. B. Backofen mit eingeschaltetem Licht).',1440],['Tag 2: 50 g Mehl und 50 g Wasser dazurühren. Erste Bläschen sind normal, der Geruch kann noch seltsam sein.',1440],['Tag 3: Wieder 50 g Mehl und 50 g Wasser dazurühren.',1440],['Tag 4: Nur 50 g behalten, den Rest wegwerfen. Mit 50 g Mehl und 50 g Wasser füttern.',1440],['Tag 5: Riecht es angenehm säuerlich und hat sich in 6–12 Std. etwa verdoppelt, ist es fertig. Sonst Tag 4 wiederholen.',1440],'Aufbewahren im Kühlschrank. Einmal pro Woche füttern: 20 g Anstellgut + 50 g Mehl + 50 g Wasser, 2–3 Std. warm stehen lassen, dann wieder kalt stellen. In der App unter „Brot“ auf „Gefüttert“ tippen.'],
 tipp:'Graue Flüssigkeit oben drauf heißt nur: Hunger. Abgießen und füttern. Rosa oder pelziger Schimmel: wegwerfen und neu ansetzen.'},

{id:'roggenmisch',t:'Roggenmischbrot mit Sauerteig',k:'brot',min:1165,p:1,pe:'Brot (ca. 1,1 kg)',tags:[],
 z:['Sauerteig (am Vorabend)',[200,'g','Roggenmehl Type 1150','t'],[200,'g','Wasser (warm, ca. 35 °C)','x'],[20,'g','Anstellgut','x'],'Hauptteig',[300,'g','Weizenmehl Type 1050','t'],[150,'g','Roggenmehl Type 1150','t'],[250,'g','Wasser (lauwarm)','x'],[14,'g','Salz','v'],[3,'g','frische Hefe (nach Wunsch, für mehr Sicherheit)','k']],
 s:[['Sauerteig: Roggenmehl, warmes Wasser und Anstellgut verrühren. Abgedeckt bei Raumtemperatur reifen lassen. Vorher 20 g für das nächste Mal zurück ins Glas.',840],['Hauptteig: Sauerteig mit allen übrigen Zutaten 8–10 Min. langsam kneten. Der Teig bleibt etwas klebrig – bei Roggen ist das richtig.',10],['Teigruhe: abgedeckt ruhen lassen.',45],['Formen: mit nassen Händen rund formen und mit dem Schluss nach unten in einen bemehlten Gärkorb legen. Ofen mit Blech auf 250 °C vorheizen.',10],['Stückgare: gehen lassen, bis die Oberfläche feine Risse zeigt.',75],['Backen: aufs heiße Blech stürzen, eine Tasse Wasser auf den Ofenboden gießen (Dampf). 10 Min. bei 250 °C, dann auf 210 °C herunterschalten und 45 Min. weiterbacken.',55],['Auskühlen: mindestens 2 Std. warten, bevor du anschneidest.',120]],
 tipp:'Klopft es hohl, wenn du von unten gegen das Brot klopfst, ist es durch.'},

{id:'landbrot',t:'Weizen-Landbrot über Nacht',k:'brot',min:985,p:1,pe:'Brot (ca. 850 g)',tags:['vorrat'],
 z:[[450,'g','Weizenmehl Type 550','t'],[50,'g','Roggenmehl Type 1150','t'],[350,'g','Wasser (kalt)','x'],[2,'g','frische Hefe','k'],[11,'g','Salz','v'],[50,'g','Anstellgut (nach Wunsch, für mehr Aroma)','x']],
 s:[['Mischen: alle Zutaten 5 Min. verrühren und kneten, bis kein trockenes Mehl mehr zu sehen ist.',10],['Dehnen und falten: dreimal im Abstand von 30 Min. den Teig in der Schüssel von allen Seiten hochziehen und übereinanderlegen.',90],['Kalte Gare: abgedeckt in den Kühlschrank.',720],['Formen: auf bemehlter Fläche straff rund formen und in den Gärkorb legen. Ofen mit gusseisernem Topf auf 250 °C vorheizen.',45],['Backen: im Topf mit Deckel 25 Min., ohne Deckel bei 230 °C weitere 20–25 Min.',50],['Auskühlen lassen.',70]],
 tipp:'Ohne Gusstopf: auf dem Blech backen und eine Tasse Wasser auf den Ofenboden gießen.'},

{id:'dinkelbroetchen',t:'Dinkelbrötchen über Nacht',k:'brot',min:650,p:8,pe:'Stück',tags:['kind','vorrat'],
 z:[[500,'g','Dinkelmehl Type 630','t'],[330,'ml','Wasser (kalt)','x'],[3,'g','frische Hefe','k'],[10,'g','Salz','v'],[1,'TL','Honig','t'],[2,'EL','Sesam oder Körner','t']],
 s:[['Abends: alle Zutaten 5 Min. zu einem weichen Teig verkneten.',10],['Über Nacht: abgedeckt im Kühlschrank gehen lassen.',600],['Morgens: Ofen auf 230 °C vorheizen. Teig auf eine bemehlte Fläche kippen, nicht mehr kneten, 8 Stücke abstechen und nach Wunsch in Körnern wälzen.',20],['Backen: mit einer Tasse Wasser auf dem Ofenboden (Dampf) ca. 20 Min. goldbraun backen.',20]],
 tipp:'Die Brötchen in Körnern wälzen machen Kinder gern.'},

{id:'joghurtfladen',t:'Schnelles Joghurt-Fladenbrot',k:'brot',min:25,p:6,pe:'Fladen',tags:['kind','schnell','veg','vorrat'],
 z:[[300,'g','Mehl','t'],[300,'g','Naturjoghurt','k'],[2,'TL','Backpulver','t'],[1,'TL','Salz','v'],[1,'EL','Öl','v']],
 s:['Mehl, Backpulver und Salz mischen, Joghurt dazu und zu einem weichen Teig kneten.','In 6 Stücke teilen und auf bemehlter Fläche dünn ausrollen.','Eine Pfanne ohne Fett heiß werden lassen und jeden Fladen von beiden Seiten 1–2 Min. backen, bis er Blasen wirft.','Nach Wunsch mit etwas Öl und Kräutern bestreichen.'],
 tipp:'Passt zu Dal, Suppe oder einfach mit Kräuterquark.'}
];
