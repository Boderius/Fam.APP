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
// img (optional): rundes Foto des Gerichts als 'data:image/jpeg;base64,…' (ca. 300×300 px, quadratisch zugeschnitten)
// Bewusst leer: Rezepte aus Büchern nicht öffentlich auf GitHub. Eigene Rezepte kommen per Import (Rezepte-Eingang) in die App.
window.RZ=[];
