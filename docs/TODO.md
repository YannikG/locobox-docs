---
id: todo
title: Manuelle Nacharbeit (Doku)
description: Offene Punkte für Menschen, keine automatische Generierung.
unlisted: true
---

<head>
  <meta name="robots" content="noindex, nofollow" />
</head>

# Manuelle Nacharbeit

Diese Liste ergänzt die Qualitätssicherung aus dem Nutzerhandbuch-Workflow. Einträge nach Bedarf abhaken oder streichen.

**Abgleichsbasis:** locobox2 **v2.2.0** (`ae3b8605`, Tag 2026-12-04). Nicht den Feature-Branch-Tip verwenden.

- [ ] **UI-Wortlaut:** Schaltflächen- und Menübezeichnungen gegen die laufende App am Tag `v2.2.0` prüfen (der Nachzug vom 06.12. stützt sich auf Specs, Journeys und `de-CH.json` am Tag, nicht auf einen Klickdurchgang).
- [ ] **Neue Features:** Nach Produktreleases kurz prüfen, ob `docs/` und `sidebars.ts` noch zur Bedienung passen.

### Nachzug Release v2.1.0 (Priorität)

- [x] `zuege/zuege.md` + `zuege-komposition.md`: Kartenraster, Zugangaben, Bezeichnung sperren/freigeben, Lean-Filter (Name / LüP / Artikelanzahl).
- [x] `papierkorb/papierkorb.md` + `zuege/zuege.md`: Züge soft-delete, Register **Züge**, Wiederherstellen (alte «endgültig gelöscht»-Aussage entfernt).
- [x] `premium/abonnement.md` (+ `nutzung.md` / `premium.md`): Planwahl **monatlich** / **jährlich**, Intervallwechsel, Kundenportal.
- [x] `artikel/artikel-massenbearbeitung.md`: Kategorien gratis wählbar; Labels Premium; Premium-Hinweis an App-Text anpassen.
- [x] `artikel/artikel-liste.md`: Filter-Autocomplete Lager **Standort**, **Regal**, **Schachtel** (Anzeigespalten oft aus).
- [x] Eingebettete Artikeltabellen: Kategorienamen erwähnen (Zug-Komposition, Neueste Artikel, Decoder verknüpft).

### Nachzug Release v2.2.0

- [x] `generelles/generelles-erste-schritte.md`, `generelles-anmelden.md`, `app-installieren.md`, `einstellungen/konto.md`: Willkommensbildschirm statt Assistent, Registrierung mit zwei Einwilligungen, **Rechtliches**, Menü **App installieren** (Assistenten-Schritt entfällt).
- [x] `artikel/artikel-bearbeiten.md`, `artikel-detailansicht.md`, `artikel-duplizieren.md`, `artikel-csv-import.md`: sechs Register, **Bemerkung**, **Ausstattung**, **Decoder-Schnittstelle**, **Garantie**.
- [x] `artikel/artikel-liste.md`, `artikel-massenbearbeitung.md`, `artikel-labels.md`: **Alle Filter anzeigen**, Ausstattungsfilter, Schloss-Symbol bei Premium-Labels.
- [x] `generelles/globale-suche.md`: Artikelsets. `generelles-faq.md`: Rechtstexte, «Nicht gefunden».
- [x] `uebersicht/uebersicht.md`, `premium/*.md`: Leerzustand, Testphasen-Hinweis, Schloss-Symbol.
- [x] Neu aufgenommen am 06.12. (Seed-Daten, Desktop 1366×900, hell, de-CH): Willkommensbildschirm (3), Nutzungsbedingungen, Rechtliches, Premium (Nutzung, aktiver Plan, Planwahl, Testphasen-Hinweis, Sperrsymbol), Alle Filter, Lager-Filter, Formular (Bemerkung, Ausstattung, Decoder-Schnittstelle, Garantie), Detail-Ausschnitt, Massenbearbeitung Kategorien, Suche mit Artikelsets, leere Übersicht, Drucken-Hub, Bestandsliste-Optionen, Kategorien-Dialog.
- [ ] Offen: Aufnahme des Benutzermenüs mit **App installieren** (der Browser löst die Installationsabfrage in der Testumgebung nicht aus).
- [ ] Entscheid offen: Aufnahmen der Bestandsscreens (Fensterrahmen, produktionsnahe Daten) sind älter als die Neuaufnahmen mit Seed-Daten; bei Bedarf alle Tier-1-Bilder im selben Stil neu aufnehmen.

## Screenshots

Ablage einheitlich unter `static/img/handbuch/<bereich>/`, im Markdown mit `![Beschreibender Alt-Text](/img/handbuch/<bereich>/<name>.webp)` einbinden. Immer eine Leerzeile vor dem Bild. Alt-Text auf Deutsch, beschreibt den Bildschirm (Barrierefreiheit). Konsistent aufnehmen: Sprache de-CH, helles Design, sensible Daten anonymisieren, einheitliche Annotationen (Kästchen/Nummern).

### Tier 1: Kernflüsse (zuerst)

- [x] `uebersicht/uebersicht.md`: Register Übersicht, Finanzen und Datenqualität.
- [ ] `artikel/artikel-liste.md`: Artikelliste mit Toolbar; Filterbereich hervorheben, Tabelle/Karten-Umschalter zeigen.
- [ ] `artikel/artikel-bearbeiten.md`: Bearbeitungsformular; je ein Bild der relevanten Abschnitte (Allgemein, Kategorien, Decoder, Finanzen, Lager, Bilder).
- [ ] `decoder/decoder.md`: Bearbeitungsansicht mit den drei Registern **Übersicht/Funktionsmatrix/Konfiguration**; Fehlersymbol am Register hervorheben.
- [ ] `generelles/globale-suche.md`: Suchdialog offen (Platzhalter im Eingabefeld, gemischte Trefferliste).
- [x] `papierkorb/papierkorb.md`: **fünf** Register (inkl. **Züge**), Screenshot mit Artikelsets.

### Tier 2: Funktionen mit Optionen

- [ ] `drucken/adressliste.md`: Auswahlseite (Tabelle mit Auswahl) + Beispiel-PDF.
- [ ] `drucken/verkaufsliste.md`: die vier Assistenten-Schritte (Schrittleiste sichtbar).
- [ ] `drucken/sammlungsverzeichnis.md`: Optionsseite (Deckblatt-Felder) + Beispiel-Deckblatt-PDF.
- [ ] `drucken/drucken-qr-code.md`: Einstellungen («Inhalt auf dem Etikett», «QR Code Grösse») + QR-Raster-PDF.
- [x] `artikel/artikel-detailansicht.md`: Artikel-Detailansicht (`artikel-detailansicht.webp`).
- [ ] `artikel/artikel-labels.md`: Labels-Seite (Tabelle Label/Artikel) + farbige Chips am Artikel.
- [x] `artikel/artikel-sets.md`: Set-Formular und Set-Detailansicht (`artikelset-detailansicht.webp`).
- [x] `decoder/decoder.md`: Decoder-Detailansicht (`decoder-detailansicht.webp`).
- [ ] `decoder/decoder-liste.md`: Decoder-Liste mit Filterpanel und hervorgehobener mehrfach verwendeter Adresse.
- [ ] `decoder/decoder-adressen.md`: Protokoll, freie Adressvorschläge und Verfügbarkeits- oder Warnhinweis.
- [ ] `decoder/decoder-konfiguration.md`: CV-Tabelle + Dialog zum Erfassen eines Konfigurationseintrags sowie separate Bit-Ansicht.
- [ ] `decoder/decoder-funktionsmatrix.md`: Funktionsmatrix-Tabelle (F0/F1…, Funktionsart, Vorlagen-Auswahl).
- [ ] `decoder/decoder-voreinstellungen.md`: Liste der Voreinstellungen mit Zeilenaktionen.
- [x] `zuege/zuege.md`: Filter + Karten (`zugliste-filter.webp`).
- [x] `zuege/zuege-komposition.md`: Formular und Detailansicht (`zug-formular.webp`, `zug-detailansicht.webp`).
- [ ] `einstellungen/einstellungen.md`: Einstellungs-Seitenleiste (Gruppen Konto/Sprache und Design/Premium/Sammlung/Über).

### Tier 3: Onboarding und Premium

- [ ] `generelles/generelles-anmelden.md`: Anmeldebildschirm (Karte **Anmelden**, Wege E-Mail/Passwort + Google, «Passwort vergessen»).
- [ ] `generelles/generelles-erste-schritte.md`: Karte **Locobox anpassen** + Assistent (Schritte Sprache/Währung/Artikeltabelle/App installieren/Premium).
- [ ] `generelles/app-installieren.md`: Assistent-Schritt **App installieren** (Chromium mit **Jetzt installieren**) und Benutzermenü-Eintrag **App installieren**.
- [x] `drucken/drucken-uebersicht.md`: Hub mit vier Karten und Schaltfläche **Erstellen** (`drucken-hub.webp`).
- [x] `einstellungen/nutzung.md`: Premium-Seite (`premium-nutzung.webp`).
- [x] `kategorien/kategorien.md`: Dialog «Neue Kategorie» (`kategorie-neu-dialog.webp`).
- [ ] `artikel/artikel-csv-import.md`: Assistent-Screens (Datei, Zuordnung mit beiden Registern, Vorschau-Tabelle, Ausführen).
