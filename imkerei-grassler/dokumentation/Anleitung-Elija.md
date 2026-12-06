<!-- SPDX-License-Identifier: LicenseRef-AllRightsReserved -->
<!-- SPDX-FileCopyrightText: 2026 Elija Samuel Friedrich-Ulrich -->
# Anleitung für Elija: Website der Imkerei Grassler live bringen

Stand: Fassung 13 (Dezember 2026). Du übernimmst die ganze Technik, Thiemo und Christoph haben zusammen etwa 10 Minuten zu tun (ihre Anleitung: `Anleitung-Thiemo.md`).

Rechne für alles zusammen mit einem Abend (ca. 2 Stunden), plus Wartezeit auf Domain und Mollie-Prüfung.

---

## Was fertig ist

| Teil | Wo | Was es macht |
|---|---|---|
| Website | `website/` | Alle Seiten, Preise, Standorte, Partnerschaft, Gastronomie, Rechtstexte als Entwurf |
| Hütte Wolfshof | `/wolfshof` + QR-Schild | Kundschaft tippt am Handy an, was sie mitnimmt, und zahlt über Mollie (Betrag ist schon eingetragen) |
| Online-Shop | `/bestellen` | Versand in ganz Österreich, Mindestbestellwert 10 €, 4,60 € Versand bis 49,99 €, ab 50 € gratis |
| Partnerschaft | `/partnerschaft#abschliessen` | **Neu in Fassung 13:** Kennenlernen (119,99 €) und Ganzes Volk (349,99 €) online abschließen, mit Lieferrhythmus, Name für die Tafel und Gutschein zum Ausdrucken bzw. als PDF |
| Verwaltung | `/verwaltung` | Login mit Passkey; Bestellungen, Umsatz, Preise, Lager, Kartengerät, Zugänge |
| Kartengerät | Verwaltung → Kartengerät | Betrag eintippen, er erscheint auf Thiemos Mollie-Gerät |
| E-Mails | automatisch | Bestätigung an die Kundschaft, Nachricht an honig.grassler@gmail.com, Eingangsbestätigung bei Widerruf |
| Widerruf | `/widerruf` | Funktion „Vertrag widerrufen“ nach § 13a FAGG |

Getestet ist alles lokal mit einer Mollie-Attrappe. Gegen das echte Mollie läuft es erst, wenn du die Schritte unten machst.

---

## Schritt 0: Vorher von Thiemo holen (eine WhatsApp)

Schick ihm den Link zu seiner Anleitung (oder `…/fuer-thiemo.html`). Du brauchst von ihm:

1. **Mollie-Zugang:** Er fügt dich in Mollie als Teammitglied mit Rolle **„Developer“** hinzu (Einstellungen → Team). Dann siehst du die Schlüssel selbst, er muss nichts verschicken.
2. **Welches Kartengerät:** Foto von der Rückseite des Geräts oder die Info „Tap-App am Handy“. Siehe Schritt 6.
3. **Okay für die Domain** `imkerei-grassler.at` (auf die Imkerei registriert, nicht auf dich).
4. Die offenen Fragen aus `Offene-Punkte.md` (Cremehonig, Schönberg, Bargeld in der Hütte, Lieferzeit …).

---

## Schritt 1: Code übernehmen

Die Änderungen von Fassung 13 liegen als Pull Request auf GitHub. Durchschauen und mergen. Danach lokal:

```sh
git pull
cd imkerei-grassler/server
npm install
```

Du brauchst Node.js 20 oder neuer (`node -v`).

---

## Schritt 2: Mollie vorbereiten (im Browser)

1. Im Mollie-Dashboard oben links **Thiemos Organisation** wählen.
2. **Zahlungsmethoden aktivieren** (Einstellungen → Website-Profile → Zahlungsmethoden): mindestens Kreditkarte, Apple Pay, Google Pay, EPS. Für das Kartengerät zusätzlich **„Point of Sale“**.
   Tipp: Sobald „Point of Sale“ im Testmodus aktiv ist, legt Mollie automatisch ein **virtuelles Testgerät** an. Damit kannst du das Kartengerät komplett testen, ohne dass Thiemo danebensteht.
3. Prüfen, dass das Konto **verifiziert** ist (Mollie zeigt sonst oben einen Hinweis). Ohne Prüfung gehen nur Testzahlungen.
4. Unter **Entwickler → API-Schlüssel** den **Test-Schlüssel** (`test_…`) kopieren. Nie per Mail oder Chat verschicken.

---

## Schritt 3: Server einrichten (ein Befehl)

Cloudflare-Konto anlegen, falls noch nicht da (Gratis-Tarif reicht). Dann:

```sh
npm run einrichten
```

Das Skript fragt der Reihe nach:

| Frage | Was du eingibst |
|---|---|
| Cloudflare-Anmeldung | Browser geht auf, bestätigen |
| Mollie-Schlüssel | den `test_…`-Schlüssel aus Schritt 2 |
| Resend-Schlüssel | erst einmal leer lassen (Schritt 7) |
| Domain | erst einmal leer lassen (Schritt 8) |

Am Ende zeigt es:
- die Adresse, z. B. `https://imkerei-grassler.<dein-name>.workers.dev`
- einen Link `…/verwaltung#code=…`
- deine Cloudflare-Account-ID (für Schritt 9 aufheben)

Danach committen, was das Skript geändert hat:

```sh
git add wrangler.jsonc ../website/wolfshof-schild.html
git commit -m "Server eingerichtet"
git push
```

---

## Schritt 4: Dein Passkey und die Einladungen

1. Den Link `…/verwaltung#code=…` **am eigenen Handy** öffnen → „Zugang anlegen“ → Face ID oder Fingerabdruck.
2. In der Verwaltung → **Zugang → Jemanden einladen**: einen Link für **Thiemo**, einen für **Christoph**. Jeder Link gilt 7 Tage und nur einmal. Direkt per WhatsApp schicken.

Wichtig: Passkeys gelten nur für die Adresse, auf der sie angelegt wurden. Wenn die eigene Domain bald kommt, warte mit den Einladungen bis nach Schritt 8, sonst müssen beide es zweimal machen.

---

## Schritt 5: Testkäufe (alles im Testmodus, kein echtes Geld)

Oben in der Verwaltung steht „Testmodus“, solange der `test_…`-Schlüssel aktiv ist.

| Test | So geht’s | Erwartung |
|---|---|---|
| Hütte | `…/wolfshof` am Handy, zwei Gläser antippen, bezahlen, auf der Mollie-Testseite „Paid“ wählen | Danke-Seite „ist bezahlt“, Bestellung in der Verwaltung, Lager weniger |
| Versand | `…/bestellen`, für 12 € bestellen | 4,60 € Versand dazugerechnet; ab 50 € gratis |
| Partnerschaft | `…/partnerschaft#abschliessen`, „Ganzes Volk“, Häkchen „Geschenk“ | Danke-Seite mit Link „Gutschein öffnen“, Gutschein druckbar bzw. als PDF speicherbar; in der Verwaltung mit Rhythmus, Tafel-Name und „läuft bis“ |
| Abbruch | eine Zahlung auf der Mollie-Seite abbrechen | Danke-Seite „Nicht bezahlt“ mit „Nochmal versuchen“ |
| Kartengerät | Verwaltung → Kartengerät → Testgerät wählen → 5,00 → senden → „Testzahlung in Mollie bestätigen“ | Status springt auf bezahlt |
| Widerruf | `…/widerruf`, Bestellnummer aus einem Test eintragen | Erscheint oben in der Verwaltung |

Testbestellungen kannst du danach in der Verwaltung auf „Erledigt“ setzen.

---

## Schritt 6: Thiemos echtes Kartengerät verbinden

Welches Gerät er hat, bestimmt, wie es läuft:

**a) Eigenes Mollie-Terminal** (z. B. Mollie Tap Terminal, PAX A35, PAX A920 Pro)
1. Gerät einschalten, Startbildschirm dreimal schnell antippen → Interneteinstellungen → WLAN oder Mobilnetz. Warten bis „Ready to use“ steht. (Das kann auch Thiemo machen.)
2. Im Mollie-Dashboard unter **Point of Sale → Geräte** prüfen, dass es dort mit Status „aktiv“ steht.
3. Erst wenn der **Live-Schlüssel** gesetzt ist (Schritt 10), erscheint das echte Gerät in der Verwaltung unter „Kartengerät“. Im Testmodus siehst du nur das virtuelle Testgerät.
4. Einmal 1 € live ans Gerät schicken und mit eigener Karte zahlen, danach in Mollie erstatten.

**b) Tap-App am Handy** (kein eigenes Gerät)
Dann gibt es nichts zu verbinden: Thiemo tippt den Betrag direkt in der Mollie-App ein. Die Zahlung landet trotzdem im selben Mollie-Konto. Die Seite „Kartengerät“ in der Verwaltung zeigt dann „kein Gerät gefunden“; das ist in Ordnung.

**Wenn ein Gerät in Mollie steht, aber nicht in der Verwaltung:** Prüfen, ob es demselben Website-Profil zugeordnet ist wie der API-Schlüssel. Sonst bei Mollie den Support fragen, ob das Gerät für API-Zahlungen („pointofsale“) freigeschaltet ist.

---

## Schritt 7: E-Mails einschalten

Ohne diesen Schritt läuft alles, nur gehen keine Mails raus (die Verwaltung zeigt dann einen Hinweis).

**Empfohlen: Resend (gratis bis 3.000 Mails im Monat)**
1. Konto auf resend.com anlegen, Domain `imkerei-grassler.at` hinzufügen.
2. Die angezeigten DNS-Einträge bei Cloudflare eintragen (bei Resend „Verify“).
3. API-Schlüssel (`re_…`) erstellen, dann `npm run einrichten` nochmal starten und ihn bei der Frage eingeben. Alles andere wird übersprungen.

Das setzt die eigene Domain voraus (Schritt 8). Bis dahin kann es ohne E-Mails laufen.

---

## Schritt 8: Eigene Domain imkerei-grassler.at

1. Domain auf die Imkerei registrieren (z. B. direkt bei Cloudflare unter „Domain registrieren“, `.at` dort prüfen; sonst bei einem österreichischen Anbieter und die Nameserver auf Cloudflare stellen).
2. `npm run einrichten` → bei „Domain“ `imkerei-grassler.at` eingeben. Das trägt die Adresse ein und setzt den QR-Code am Schild neu.
3. Passkeys hängen an der Adresse: `npm run zugang:zuruecksetzen`, eigenen Passkey neu anlegen, Thiemo und Christoph neu einladen.
4. `wrangler.jsonc` und `wolfshof-schild.html` committen.
5. **Schild drucken:** `…/wolfshof-schild.html` öffnen, drucken (A5), laminieren. QR-Code vorher mit dem Handy testen.

---

## Schritt 9 (optional): automatisch hochladen bei jedem Push

```sh
gh secret set CLOUDFLARE_ACCOUNT_ID   # aus Schritt 3
gh secret set CLOUDFLARE_API_TOKEN    # Cloudflare → Profil → API-Token → Vorlage „Edit Cloudflare Workers“ + „D1: Edit“
```

Danach geht jede Änderung auf `main` automatisch online. Ohne die Secrets: `npm run deploy` nach jeder Änderung.

---

## Schritt 10: Live schalten

Erst wenn alles davon erledigt ist:

- [ ] Thiemo hat die Seite angeschaut und Okay gegeben
- [ ] AGB, Widerrufsbelehrung, Datenschutz und Impressum geprüft (z. B. WKO-Gründerservice)
- [ ] Steuerfragen mit seiner Steuerberatung geklärt (Registrierkasse/Belege, Kleinunternehmer)
- [ ] Etiketten der Mischhonige und „Bio“-Frage geklärt
- [ ] E-Mails gehen raus (Testbestellung angekommen)

Dann:
1. Mollie → API-Schlüssel → **Live-Schlüssel** (`live_…`) kopieren, `npm run einrichten`, einfügen.
2. Eine echte Bestellung über 1 € (z. B. in der Verwaltung den Preis kurz ändern) mit eigener Karte, danach in Mollie erstatten.
3. In `website/` den Entwurfs-Balken entfernen, `noindex,nofollow` und `robots.txt` anpassen (siehe README „Vor Veröffentlichung“), `release-config.json` ausfüllen, `python dokumentation/freigabepruefung.py` muss grün sein. Außerdem bei `og:url` und `og:image` die GitHub-Pages-Adresse durch die echte Domain ersetzen (README „Vor Veröffentlichung“, Punkt 8).
4. Hochladen (`npm run deploy` oder Push).

---

## Wenn etwas nicht geht

| Problem | Lösung |
|---|---|
| Bezahlen-Knopf zeigt „Die Bezahlung konnte gerade nicht gestartet werden“ | Mollie-Schlüssel falsch oder Konto nicht verifiziert. `npx wrangler tail` zeigt die genaue Meldung |
| Bestellung bleibt auf „Offen“ | In der Verwaltung „Status prüfen“. Mollie ruft den Webhook nur über eine öffentliche Adresse auf, nicht über localhost |
| Thiemo kommt nicht mehr in die Verwaltung | Neuen Einladungslink erstellen. Notfall: `npm run zugang:zuruecksetzen` |
| Keine E-Mails | Verwaltung zeigt Hinweis. Resend-Domain bestätigt? Schlüssel gesetzt? |
| Preis ändern | Verwaltung → Sortiment, wirkt sofort |
| Mischhonige ab Jänner | Verwaltung → Sortiment → bei den sechs Sorten „Aktiv“ anhaken |

Lokal entwickeln und alle technischen Details: `server/README.md`.
