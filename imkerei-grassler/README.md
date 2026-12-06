# Imkerei Grassler — Branding & Website · Fassung 03

## Starten

- **Grassler-Logo.html** öffnen: Präsentation des Honigglas-G mit Wortmarke und Farbvarianten.
- **Grassler-Markenhandbuch.html** öffnen: Zeichen, Farben, Schriften, Sprachstil und Anwendungsbeispiele.
- **website/index.html** öffnen oder den Ordner `website` mit einem beliebigen lokalen statischen Server bereitstellen: acht echte HTML-Routen mit gemeinsamen CSS-, JS-, Schrift- und Bilddateien.

## Hinweis zu diesem Repository

Das Repository enthält nur Textdateien. Die beiden Symbolfotos liegen deshalb als SVG mit eingebettetem WebP vor (`website/assets/*-foto.svg`), die Young Serif ist direkt in `site.css` eingebettet. Transparente PNG-Logos, die Schriftdateien (TTF) für die Bauskripte und die eigenständige Website-Vorschau `Grassler-Website.html` liegen im Gesamtpaket Fassung 03 auf der Notion-Seite „07 — Branding & Website“.

## Status

Gestaltung und Frontend sind ausgearbeitet. Nicht veröffentlicht, nicht für den Livebetrieb freigegeben. Keine Zugangsdaten eingebaut. Betriebliche Kontaktdaten seit Fassung 09 auf Thiemos Wunsch eingetragen. Kein Onlineshop, kein Zahlungsverkehr, kein E-Mail-Versand.

### Anfragefunktion

Größenauswahl wird ins Formular übernommen. Das Formular prüft Pflichtfelder und Rückkontakt, erstellt einen Text im Browser und bietet Kopieren bzw. Textdownload. Es verschickt nichts und speichert keine Angaben in Cookies oder Local Storage. Für den Livebetrieb muss ein tatsächlicher Zustellweg eingerichtet und Ende-zu-Ende getestet werden.

## Inhalt

- `website/`: statische Website, 5 Inhaltsseiten + Impressumsentwurf, Datenschutzentwurf, Freigabestand.
- `marke/`: Honigglas-G, horizontales, kurzes und kompaktes Logo als SVG-Pfade, Versionen für helle, dunkle und goldene Flächen, einfarbig und negativ, transparente PNGs, Favicon, Vorderetikett als Gestaltungsmuster, Farbwerte, Schriftdateien mit Lizenz.
- `dokumentation/`: Designphilosophie, Textüberarbeitung, Bildnachweise, QA und Freigabecheckliste.
- `src/`: optionale Bauskripte.

## Vor Veröffentlichung

1. Thiemos Namen, Betriebsangaben, Sortiment und Liefermöglichkeiten bestätigen.
2. Adresse, Telefon, E-Mail, Domain, Produktpreise und Verfügbarkeit übermitteln.
3. Impressum und Datenschutzhinweise fertigstellen und prüfen.
4. Kontaktversand einrichten und real testen.
5. Eigene Bilder einsetzen oder Stock-Symbolbilder freigeben.
6. Alle Angaben in `website/release-config.json` bestätigen und `python dokumentation/freigabepruefung.py` ausführen.
7. Erst nach ausdrücklicher Freigabe veröffentlichen; dann `noindex,nofollow` und `robots.txt` bewusst anpassen.
8. Teilen-Vorschau umstellen: In allen `website/*.html` und `../imkerei/index.html` steht bei `og:url` und `og:image` noch die GitHub-Pages-Adresse. Auf `https://imkerei-grassler.at/` ersetzen.

## Teilen

Kurzer Link zum Weitergeben: `https://elija-7580.github.io/Website-projects/imkerei/` (Groß-W beachten). Jede Seite hat Open-Graph-Angaben, beim Teilen in WhatsApp, Signal, Facebook usw. erscheinen Titel, Beschreibung und das Bild `website/assets/teilen.png` (1200 × 630).

## Fassung 04 (Lebendigkeit)

Hellere Grundfläche mit warmem Lichtverlauf, Bienenwachs nur noch in getönten Abschnitten mit leichtem Wabenmuster. Fliegende Bienen in Hero und Seitenköpfen, wiegende Blüten am Hero-Bild, Honigtropfen an der Goldlinie, Einblenden beim Scrollen, Hover-Bewegungen. Auf der Startseite klettert ein eigener Bär im Markenstil (flach, nur Waldhonig, Bienenwachs und Gold, Honigglas wie im Logo) über den Gastronomie-Streifen, schaut zum Glas, rührt, schleckt die Tatze ab und kneift genüsslich die Augen zu; ein Tropfen fällt zurück ins Glas. Im Dark Mode kehren sich Fell und Akzent um („Nur zum Kosten …“). Alles reines CSS/SVG ohne Bibliotheken; bei „Bewegung reduzieren“ stehen Bienen, Tropfen und Bär still.

## Fassung 05 (neue Inhalte, mit Platzhaltern)

Neue Seiten **Standorte** (illustrierte Karte des Kamptals mit Stand Wolfshof und dem kommenden Stand bei Schönberg am Kamp, Einkaufsmöglichkeiten) und **Bienenstock-Partnerschaft** (Ablauf, drei Paketvorschläge). Honigseite um vier verfeinerte Sorten, Fotoplätze und Versand per Post erweitert; Anfrageformular mit Lieferart. Startseite mit Landschaftsband (Wiese, Wald, Bienenstöcke, Parallax beim Scrollen), Hügelkanten an getönten Abschnitten, Bienen, die beim Drüberfahren über Produktlinks ausfliegen, Honigtropfen auf Produktkarten. Fehlende Angaben sind auf der Website sichtbar als Platzhalter markiert und in `dokumentation/Offene-Punkte.md` gesammelt; Fotohinweise in `dokumentation/Fotoanleitung.md`.

## Fassung 06 (Feinschliff nach Rückmeldung)

Die Website ist jetzt immer hell, ein Dark Mode ist bewusst abgeschaltet. Bienen fliegen frei per Script, schauen in Flugrichtung (nie mehr kopfüber), umkreisen neugierig Maus oder Finger und weichen schnellen Bewegungen aus. Der Bär schaut dem Zeiger nach, hüpft beim Antippen und sagt jedes Mal etwas anderes. Die Blumen sind vom Hero-Bild in die Landschaft gewandert. Die beiden Symbolfotos sind durch animierte Illustrationen im Markenstil ersetzt (Honigglas mit Löffel und Honigbrot, Wabe mit Tropfen), bis Thiemos eigene Fotos da sind; die Fotodateien bleiben ungenutzt im Ordner.

## Fassung 07

Weniger Bienen (Startseite 3 statt 8), weiches Umdrehen, fliegen über allen Elementen. Illustrationen ohne eckigen Rahmen, frei auf der Seite. Wabe neu: organische Form, Honig tropft nur aus vollen Zellen, Tropfen wachsen und fallen. Neue Seite `fuer-thiemo.html`: Checkliste mit allen offenen Angaben und Fotoanleitung mit zehn Motiven zum Abhaken oder Ausdrucken.

## Fassung 08

Wabe ohne Tropfen: Unter Maus oder Finger füllen sich die Zellen sanft mit Honig. Gastronomie-Seite als Angebot für Betriebe ausgebaut (Vorteile, Sortiment mit Gebinden, Einsatzideen, Herkunft auf der Speisekarte mit Beispiel, Ablauf, häufige Fragen); offene Konditionen als Platzhalter und in der Checkliste für Thiemo.

## Gestaltung & Technik

Drei Markenfarben nach dem Prinzip eine ausgefallene, zwei fade: Honiggold #EFA51A, Bienenwachs #F6ECCB und Waldhonig #3A2410. Honiggold wird nur als Fläche verwendet, nie als Schrift auf hellem Grund. Wortmarke und Überschriften in Young Serif, Logozeile in Bricolage Grotesque (beide SIL Open Font License, aus dem Skill-Repository anthropics/skills). Die Website bindet Young Serif lokal als WOFF ein, ohne CDN; Fließtext in der Systemschrift. Keine Tracker, Cookies oder externen Bibliotheken. Helles und dunkles Farbschema, reduzierte Bewegung, sichtbare Tastaturfokusse und Mobilmenü.

Gestaltet nach den Skills `canvas-design` (Designphilosophie „Goldene Geduld“, Verfeinern statt Hinzufügen) und `frontend-design` (Farb- und Schrift-Tokens, Prüfung gegen generische Muster, Sichtkontrolle). Keine Marken- oder Schutzfähigkeitsrecherche vorgenommen. Das Vorderetikett ist keine lebensmittelrechtlich vollständige Druckdatei.

## Quellen und Erhaltung

Fassung 03 ersetzt Ultramarin, Haferpapier und Graphit durch die Honigpalette und zeichnet das Honigglas-G mit Tropfen neu. Texte bleiben aus Fassung 02. Frühere Fassungen bleiben in Notion erhalten.

## Fassung 09 (echte Angaben von Thiemo)

Thiemos Angaben eingetragen: Betreiber Thiemo und Christoph Grassler, Adresse Walkersdorf am Kamp, E-Mail, zwei Nummern mit WhatsApp, Wunschdomain imkerei-grassler.at. Sortiment neu: Blüten-, Akazien- und Waldhonig je 250 g/500 g/1 kg um 5/8/15 €, Honigwaben (klein 250 g, groß bis 2,5 kg), Honig mit Wabenstücken, sechs Mischhonige (250 g, 8 €, ab Anfang Jänner) mit zwei neuen Icons (Mohn, Haselnuss), Ausblick Oxymel und Propolis; Cremehonig entfernt. Preise stehen direkt an der Größenauswahl. Karte mit drei Bienenständen (Bienenstock-Markierung) und zwei Abholstellen rund um die Uhr (Glas-Markierung). Partnerschaft mit echten Paketen, Preisen und Bedingungen. Gastronomie mit Großgebinden, Staffelpreisen und Herkunftssatz „100 % regionaler Honig aus dem Kamptal“. Versandkosten auf der Honigseite. Das Anfrageformular öffnet den fertigen Text jetzt per Klick in E-Mail oder WhatsApp; die Website selbst verschickt weiterhin nichts. Impressum mit Betreiberangaben (noch zu prüfen). Offene Punkte: `dokumentation/Offene-Punkte.md` und `website/fuer-thiemo.html`.

## Fassung 10 (Selbstbedienung Wolfshof)

Neue Seite `wolfshof.html`: Kundinnen und Kunden zählen an der Hütte per Handy zusammen, was sie mitnehmen, und zahlen über einen Mollie-Zahllink mit offenem Betrag (Link fehlt noch, Feld `data-zahllink`). `wolfshof-schild.html` ist ein A5-Schild mit QR-Code auf diese Seite. Thiemos Kartengerät ist ebenfalls von Mollie.

## Fassung 11 (Server, Mollie, Verwaltung)

Neuer Ordner `server/`: Cloudflare Worker mit D1. Er liefert die Website aus, legt Mollie-Zahlungen mit Preisen aus der Datenbank an (Hütte und Versand), wertet den Webhook aus, zieht das Lager ab und schickt Beträge ans Mollie-Kartengerät. Verwaltung unter `/verwaltung` mit Passkey-Login. Neue Seiten: `bestellen.html` (Versand), `danke.html` (Zahlungsstatus); `wolfshof.html` nutzt den Server, ohne Server fällt sie auf den Mollie-Zahllink zurück. Einrichtung: `server/README.md`.

## Fassung 12 (Elija richtet ein, Thiemo hat fast nichts zu tun)

`npm run einrichten` im Ordner `server` erledigt Cloudflare, Datenbank, Mollie-Schlüssel, Einrichtungscode, Hochladen und QR-Schild in einem Durchgang. In der Verwaltung lädt man weitere Personen per Link ein (7 Tage, einmalig), Thiemo tippt nur noch auf „Zugang anlegen“. Neu: Bestellbestätigung und Nachricht an die Imkerei per E-Mail (Resend oder Cloudflare Email Service), Funktion „Vertrag widerrufen“ nach § 13a FAGG mit Eingangsbestätigung, Entwürfe für AGB, Widerrufsbelehrung und Datenschutz, Bestellknopf „Zahlungspflichtig bestellen“ mit AGB-Häkchen, automatisches Hochladen per GitHub Actions. `fuer-thiemo.html` zeigt nur noch, was Thiemo selbst tun muss.

## Fassung 13 (Partnerschaft online, Anleitungen)

Bienenstock-Partnerschaften „Kennenlernen“ (119,99 €) und „Ganzes Volk“ (349,99 €) lassen sich auf `partnerschaft.html#abschliessen` online abschließen und mit Mollie bezahlen (`kanal: partner`, Migration `0004_partnerschaft.sql`): Lieferrhythmus halb- oder vierteljährlich, Name für die Tafel, optional als Geschenk mit Widmung. Nach der Zahlung gibt es den Gutschein auf `gutschein.html` (drucken oder als PDF speichern), Bestätigung per E-Mail, und die Verwaltung zeigt Rhythmus, Tafel, Laufzeit und den Gutschein. Ohne Server fällt die Seite wie bisher auf „Anfragen“ zurück. AGB-Häkchen auf Bestell- und Partnerschaftsseite richtig umbrochen. Neu: `dokumentation/Anleitung-Elija.md` (Einrichtung bis Live-Schaltung) und `dokumentation/Anleitung-Thiemo.md` (Mollie-Zugang, Kartengerät, Verwaltung im Alltag).
