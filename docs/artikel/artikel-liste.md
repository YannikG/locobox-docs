---
sidebar_position: 1
id: artikel-liste
title: Artikel finden und filtern
description: Artikelliste auf Desktop und Mobilgeräten, Filter, Sortierung, Paginierung, Zeilenaktionen und Ansichtseinstellungen.
---

import LimitsPlanNote from '@site/src/components/LimitsPlanNote';

# Artikel finden und filtern

Unter **Sammlung** → **Artikelliste** befindet sich die Übersicht aller erfassten Sammlungsbestände. Die Seitenüberschrift lautet **Artikel**.

Kurzüberblick zum Bereich: [Artikel](artikel.md). Zum Erfassen oder Ändern einzelner Datensätze: [Artikel bearbeiten](artikel-bearbeiten.md) und [Artikeldetails ansehen](artikel-detailansicht.md).

<LimitsPlanNote />

## Symbolleiste

![Artikelliste mit Toolbar und aufgeklapptem Filterbereich](/img/handbuch/artikel/artikelliste.webp)

- **Zurück** führt zur vorherigen Stelle im Browserverlauf zurück.
- **Ansichtseinstellungen** öffnet einen Dialog mit den Bereichen **Verfügbar** und **Ausgewählt** zur Auswahl, Suche und Reihenfolgenanpassung von Spalten. Die Speicherung erfolgt über **Speichern**, das Zurücksetzen über **Auf Standard zurücksetzen**, der Abbruch über **Abbrechen**. Der Dialoghinweis lautet wörtlich: «Wählen Sie die sichtbaren Spalten und legen Sie deren Reihenfolge fest.»
- **Neu** öffnet das Formular zur Erfassung eines neuen Artikels (siehe [Artikel bearbeiten](artikel-bearbeiten.md)).

CSV-Import und Massenbearbeitung liegen nicht in dieser Symbolleiste, sondern im Hauptmenü **Sammlung** (siehe [Artikel per CSV importieren](artikel-csv-import.md) und [Artikel in Masse bearbeiten](artikel-massenbearbeitung.md)).

## Darstellung: Desktop und Mobilgeräte

- **Desktop:** Die Anzeige erfolgt als **Tabelle**. Bei vielen Spalten lässt sich die Tabelle horizontal scrollen.
- **Mobilgeräte:** Die Artikel erscheinen als Kartenansicht. Ein Antippen einer Karte öffnet die Detailansicht des Artikels.
- Ergibt eine Filterkombination keine Treffer, blendet die Oberfläche den Text **Keine Artikel entsprechen den aktuellen Filtern.** ein.

## Filter

Über den aufklappbaren Bereich **Filter** lassen sich Kriterien definieren, die den sichtbaren und filterbaren Spalten entsprechen (Textsuche, Auswahllisten, Ja/Nein-Werte, Kategorien):

- **Kategorien auswählen** inklusive der Option **Ohne Kategorie** für Artikel ohne Kategoriezuordnung.
- **Adresse** (**Mit Adresse** / **Ohne Adresse**), sofern die Spalte **Adressen** eingeblendet ist.
- **Zug-Zuordnung** (**Alle** / **Nur ohne Zug-Zuordnung** / **Nur mit Zug-Zuordnung**). Im Gratisplan ist das Feld gesperrt und trägt ein Schloss-Symbol (siehe [Gratisplan und Limits](../premium/gratis-und-limits.md#gesperrte-funktionen)).
- **Lagerort**, **Regal** und **Box**, sofern die jeweilige Spalte in den **Ansichtseinstellungen** eingeblendet ist (standardmässig ausgeblendet). Die Felder schlagen beim Tippen vorhandene Werte vor, zum Beispiel «Club» oder «Heim». Nach der Auswahl zeigt die Liste nur Artikel mit genau diesem Wert.

  ![Filterbereich mit den Feldern Lagerort und Regal; beim Tippen in Regal erscheinen Vorschläge](/img/handbuch/artikel/artikelliste-lager-filter.webp)

- **Ausstattung** (Mehrfachauswahl mit Symbol), sofern die Spalte **Ausstattung** eingeblendet ist. Bei mehreren gewählten Merkmalen listet das System nur Artikel, die alle Merkmale haben.
- Preisfilter (**Kaufpreis vorhanden**), sofern die Preisspalte filterbar ist.
- **Nach Labels filtern** (Premium): Bei mehreren gewählten [Labels](artikel-labels.md) listet das System ausschliesslich Artikel auf, die alle gewählten Labels aufweisen (UND-Verknüpfung). Ohne Premium bleibt die Labelleiste als Vorschau sichtbar, ein Schloss-Symbol markiert die Sperre, und ein Klick öffnet den Hinweis auf Premium.

**Zurücksetzen** leert die Filtermaske, **Anwenden** lädt die Trefferliste neu. Angewendete Kriterien erscheinen unterhalb des Filterbereichs als Chips; ein Klick auf das Kreuz eines Chips entfernt nur dieses Kriterium. Beim Länderfilter zeigt der Chip die Landesflagge.

### Alle Filter anzeigen

Der Filterbereich zeigt nur die häufigsten Felder. Die Schaltfläche **Alle Filter anzeigen** öffnet den Dialog **Alle Filter** mit sämtlichen filterbaren Feldern, auch solchen, deren Spalte ausgeblendet ist, zum Beispiel Erstellungsdatum, **Set-Artikelnummer** oder **Ausstattung**.

![Dialog «Alle Filter» mit Suchfeld «Filterfeld suchen»](/img/handbuch/artikel/artikelliste-alle-filter.webp)

- Das Suchfeld **Filterfeld suchen** blendet nur Felder ein, deren Bezeichnung zum Suchbegriff passt. Ohne Treffer erscheint «Keine Filterfelder gefunden.».
- Der Dialog startet mit den aktuellen Werten des Filterbereichs, auch wenn diese noch nicht angewendet sind.
- **Anwenden** übernimmt die Eingaben in die Liste und blendet die Kriterien als Chips ein. **Abbrechen** schliesst den Dialog, ohne die Liste zu ändern.
- Bei Datumsfeldern gilt der gewählte Kalendertag.

## Sortierung

- In der Tabelle genügt ein Klick auf die Spaltenüberschrift; ein Richtungssymbol zeigt die Sortierung an.
- In der Kartenansicht stehen unter **Sortierung** das Auswahlfeld **Sortieren nach** sowie **Aufsteigend** und **Absteigend** bereit.
- Die Sortierung nach **Set-Artikelnummer** berücksichtigt das aktuell verknüpfte Set. Artikel ohne Set stehen bei aufsteigender Sortierung am Ende.
- Die Spalte **Ausstattung** lässt sich nicht sortieren.

## Tabellenspalten und Zeilenaktionen

Die sichtbaren Spalten richten sich nach den gewählten **Ansichtseinstellungen**. Typische Spalten sind **Hersteller**, **Artikelnummer**, **Bild**, **Kategorien**, **Labels**, **Adressen**, Finanz- und Lagerdaten sowie **Erstellt am** am Zeilenende. Die Spalte **Ausstattung** zeigt pro Merkmal ein Symbol und ist standardmässig ausgeblendet; **Bemerkung** und **Garantie** gibt es als Tabellenspalte nicht.

In der letzten Spalte **Aktionen** stehen pro Zeile bereit:

- **Ansehen** zur [Detailansicht](artikel-detailansicht.md).
- **Bearbeiten** zum [Erfassungsformular](artikel-bearbeiten.md).

Bei leerer Datenbasis erscheint die Meldung **Keine Einträge gefunden**.

## Rückkehr aus der Detailansicht

Beim Verlassen der Detailansicht und der Rückkehr zur Artikelliste bleiben Filtereinstellungen, Sortierung sowie die vorherige Scrollposition erhalten. Dies ermöglicht die fortlaufende Prüfung mehrerer Datensätze ohne erneute Filtereingabe.

## Paginierung

Am unteren Rand der Liste lässt sich die Anzahl der Datensätze pro Seite festlegen sowie zwischen den Seiten navigieren. Bei Bedarf werden weitere Daten dynamisch nachgeladen.
