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

{id:'auberginen-lamm',t:'Auberginen mit Lammfüllung & Pinienkernen',k:'kochen',min:140,p:4,pe:'Portionen',tags:[],
 z:[[4,'','mittelgroße Aubergine|mittelgroße Auberginen (ca. 1,2 kg)','g'],[6,'EL','Olivenöl','v'],[1.5,'TL','Kreuzkümmel (gemahlen)','w'],[1.5,'EL','Paprikapulver edelsüß','w'],[1,'EL','Zimt (gemahlen)','w'],[2,'','mittelgroße Zwiebel|mittelgroße Zwiebeln (ca. 340 g)','g'],[500,'g','Lammhackfleisch','f'],[50,'g','Pinienkerne','t'],[20,'g','glatte Petersilie','g'],[2,'TL','Tomatenmark','c'],[3,'TL','Zucker','v'],[1.5,'EL','Zitronensaft','g'],[1,'TL','Tamarindenpaste','w'],[4,'','Zimtstange|Zimtstangen','w'],[150,'ml','Wasser','x'],[null,'','Salz, schwarzer Pfeffer','v']],
 s:['Ofen auf 220 °C vorheizen. Auberginen längs halbieren und mit der Schnittfläche nach oben in eine ofenfeste Form legen. Mit 4 EL Öl bestreichen, mit 1 TL Salz und reichlich Pfeffer würzen und 20 Min. goldbraun rösten. Abkühlen lassen.','Kreuzkümmel, Paprika und gemahlenen Zimt mischen. Zwiebeln fein hacken, Petersilie hacken.','Die übrigen 2 EL Öl in einer großen Pfanne erhitzen. Zwiebeln mit der Hälfte der Gewürzmischung ca. 8 Min. bei mittlerer bis starker Hitze braten, dabei oft rühren.','Hackfleisch, Pinienkerne, Petersilie, Tomatenmark, 1 TL Zucker, 1 TL Salz und etwas Pfeffer dazugeben und weitere 8 Min. braten, bis das Fleisch durch ist.','Restliche Gewürzmischung mit 150 ml Wasser, Zitronensaft, Tamarindenpaste, den übrigen 2 TL Zucker, den Zimtstangen und ½ TL Salz verrühren.','Ofen auf 195 °C herunterschalten. Gewürzwasser in die Form gießen, Füllung auf den Auberginen verteilen. Form dicht mit Alufolie verschließen und ca. 1½ Std. schmoren, bis die Auberginen weich sind und die Soße eingedickt ist. Wird es zu trocken, etwas Wasser nachgießen.','Auberginen mit der Soße beträufeln und warm oder lauwarm servieren.'],
 tipp:'Dazu passen frisches Brot oder einfacher Reis. Aus dem Kochbuch, Seite 166.'}
];
