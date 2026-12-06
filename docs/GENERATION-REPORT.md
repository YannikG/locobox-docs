---
id: generation-report
title: Bericht Doku-Stand
description: Letzter Prüfdurchlauf Nutzerhandbuch-Workflow (Skill user-manual-generator).
unlisted: true
---

<head>
  <meta name="robots" content="noindex, nofollow" />
</head>

# Bericht: Doku-Update

**Datum:** 6. Dezember 2026  
**Quelle:** App `../locobox2` **v2.2.0** (`ae3b8605`, Tag 2026-12-04), Journeys, Specs, `public/i18n/de-CH.json` jeweils am Tag gelesen (`git show v2.2.0:…`)  
**Nicht als Quelle:** Commits nach dem Tag.  
**Build:** nach inhaltlichem Nachzug prüfen mit `npm run build`

## Versionspin

| Was | Wert |
| --- | --- |
| Dokumentierter Release | **v2.2.0** |
| Commit (Tag) | `ae3b8605` |
| Vorheriger Pin | v2.1.0 (`4ea3cfa4`, 2026-10-18) |

## Nachzug 26.10.2026 (Züge + Papierkorb)

- `docs/zuege/zuege.md`, `zuege-komposition.md`, `papierkorb/papierkorb.md` an v2.1.0 angeglichen
- Screenshots nachgezogen: Züge (Liste/Formular/Detail), Papierkorb, Datenqualität (+ Leer), Artikel-/Set-/Decoder-Detail

## Nachzug 06.12.2026 (v2.1.0 bis v2.2.0)

- Onboarding: `generelles-erste-schritte.md`, `generelles-anmelden.md`, `app-installieren.md`, `einstellungen/konto.md` (Willkommensbildschirm, Rechtliches, kein Assistent mehr)
- Artikel: `artikel-bearbeiten.md` (sechs Register, Bemerkung, Ausstattung, Decoder-Schnittstelle, Garantie), `artikel-detailansicht.md`, `artikel-liste.md` (Alle Filter anzeigen), `artikel-massenbearbeitung.md`, `artikel-csv-import.md`, `artikel-duplizieren.md`, `artikel-labels.md`, `artikel-sets.md`
- Weitere: `globale-suche.md`, `generelles-faq.md`, `uebersicht.md`, `premium/*.md`, `einstellungen/nutzung.md`, `decoder/decoder.md`, `drucken/sammlungsverzeichnis.md`
- Die offenen Punkte aus v2.1.0 (Premium monatlich/jährlich, Massenbearbeitung Kategorien, Lager-Autocomplete, eingebettete Tabellen) sind damit erledigt.
- Neue Bilder (24) unter `static/img/handbuch/`, aufgenommen mit einem Wegwerf-Playwright-Spec gegen die lokale Testumgebung (Seed-Daten, 1366×900, de-CH, hell, WebP 1600 px). Der Testphasen-Hinweis ist mit abgefangenen Daten simuliert.
- Nicht aufgenommen (nicht sichtbar für Nutzer): Analyse-Ereignisse, Crawler-Sperre, CI.

Details: `REWRITE-INVENTORY.md`. Arbeitsliste: `docs/TODO.md`.

## Geprüft (dieser Durchlauf)

- Journeys/Specs/`de-CH.json` am Tag `v2.2.0` (Diff `v2.1.0..v2.2.0`, auch gestrichene Texte)
- Kein Live-Klickdurchlauf, keine Commits nach dem Tag

## Vertrauen

**mittel** für Züge und Papierkorb (Text nachgezogen, Screenshots offen). **niedrig bis mittel** für Premium, Massenbearbeitung und Lager-Filter.

## Offenes

Siehe `docs/TODO.md` (v2.1.0-Nachzug, Screenshots). Collection-Charts auf der Übersicht erst dokumentieren, wenn die UI im Release ist.
