---
sidebar_position: 3
id: artikel-bearbeiten
title: Artikel bearbeiten
description: Erfassungsmaske und Bearbeitung von Artikeln von Allgemein bis Bilder, Validierung und typische Systemmeldungen.
---

import LimitsPlanNote from '@site/src/components/LimitsPlanNote';

# Artikel bearbeiten

Das Artikelformular dient der Neuerfassung sowie der Pflege bestehender Datensätze. Der Aufruf erfolgt aus der [Artikelliste](artikel-liste.md) oder aus der [Detailansicht](artikel-detailansicht.md) über die Schaltfläche **Bearbeiten**. Die Neuerfassung startet über **Neu** in der Artikelliste (**Sammlung** → **Artikelliste**).

Grundlagen und Verknüpfungen: [Artikel](artikel.md).

<LimitsPlanNote />

## Kopfbereich

- Bei der Neuerfassung lautet die Überschrift **Neu**, bei bestehenden Datensätzen **Bearbeiten**.

## Optionen bei der Neuerfassung

- Schalter **Nach dem Speichern auf diesem Formular bleiben**: Bei aktivem Schalter bleiben nach dem Speichern Artikelangaben und Bilder für die Erfassung eines Folgeartikels vorausgefüllt. Eine erfasste **Bemerkung** bleibt erhalten. Bestehende **Decoder**-Verknüpfungen werden dabei zurückgesetzt. Der Hinweistext lautet: «Nach dem Speichern bleiben dieselben Artikelangaben und Bilder erhalten, um einen weiteren Artikel zu erfassen. Decoder-Verknüpfungen werden jeweils zurückgesetzt.» Bei inaktivem Schalter öffnet sich nach dem Speichern direkt die Detailansicht des neu angelegten Artikels.
- Wurde das Formular über einen externen Import oder aus der Community vorbefüllt, weist eine Hinweismeldung auf die Datenquelle hin, beispielsweise «Quelle: Community. Bitte prüfen Sie die Angaben sorgfältig vor dem Speichern.» oder «Quelle: Externer Import. Bitte prüfen Sie die Angaben sorgfältig vor dem Speichern.».

## Symbolleiste

- **Zurück** und **Abbrechen** verlassen das Formular. Liegen ungespeicherte Eingaben vor, erscheint die Sicherheitsabfrage «Sie haben ungespeicherte Änderungen. Möchten Sie die Seite wirklich verlassen?».
- **Speichern** sichert die Daten, sobald alle Pflichtfelder korrekt befüllt sind. Die Schaltfläche bleibt deaktiviert, solange Validierungsfehler vorliegen. Nach erfolgreicher Sicherung erscheint eine Bestätigungsmeldung.

## Register des Formulars

Das Formular gliedert sich in sechs Register. Auf dem Handy bleibt die Schaltfläche **Speichern** am unteren Bildschirmrand fixiert, ab Tabletbreite steht sie in der Symbolleiste. Das gewählte Register steht in der Adresszeile; nach dem Neuladen öffnet sich dasselbe Register wieder.

![Artikelformular mit den Registern Allgemein, Rollmaterial und Modell, Finanzen und Lager, Bilder, Decoder und Anhänge](/img/handbuch/artikel/artikel-formular.webp)

1. **Allgemein**  
   **Hersteller** und **Artikelnummer** sind Pflichtangaben. Das Feld **Verpackung** und das mehrzeilige Freitextfeld **Bemerkung** (zum Beispiel «LED nachgerüstet») stehen im selben Bereich. Die Bemerkung erscheint in der [Detailansicht](artikel-detailansicht.md), nicht in der Tabelle, in den Filtern oder in Berichten.  
   ![Register «Allgemein» mit dem Feld «Bemerkung»](/img/handbuch/artikel/artikel-formular-bemerkung.webp)

   Über den Bereich **Artikelset** lässt sich der Artikel über **Bestehendes Set verknüpfen** oder **Set erstellen** einem [Artikelset](artikel-sets.md) zuordnen. Bei bestehender Verknüpfung stehen **Set wechseln**, **Set-Verknüpfung lösen** sowie **Finanzen vom Set übernehmen** und **Lager vom Set übernehmen** bereit.  
   Darunter folgt die Karte für **Kategorien** und **Labels**: Zuordnung zu [Kategorien](../kategorien/kategorien.md) über das Mehrfachauswahlfeld (Platzhalter **Kategorien auswählen**). Ohne Zuordnung erscheint «Keine Kategorien verknüpft.». Unter **Labels** lassen sich über **Labels auswählen** farbige [Labels](artikel-labels.md) hinterlegen (maximal fünf pro Artikel; Hinweis «Maximal 5 Labels pro Artikel.»). Labels sind ein Premium-Feature, im Gratisplan zeigt ein Schloss-Symbol die Sperre an. Mit Premium erlaubt **Erstellen** das direkte Anlegen eines neuen Labels im Dialog **Neues Label erstellen**.

2. **Rollmaterial & Modell**  
   Der Bereich **Rollmaterial** umfasst die optionalen Angaben **Eigentümer**, **Typ**, **Betriebsnummer**, **Vollständige Fahrzeugnummer**, **Farbe**, **Land** und **Epoche**.  
   Für die **Vollständige Fahrzeugnummer** stehen drei Betriebsarten zur Auswahl:  
   - **UIC:** Eingabe der ersten elf Ziffern; die zwölfte Prüfziffer berechnet das System automatisch. Hinweistexte: «Geben Sie 11 Ziffern ein. Die Prüfziffer wird automatisch ergänzt.» sowie «Die UIC-Prüfziffer ist ungültig.».  
   - **Manuell:** Freitextfeld für abweichende Nummernsysteme.  
   - **Keine:** Entfernt die vollständige Fahrzeugnummer.

   Der Bereich **Modell Details** enthält **Stromsystem**, **Massstab**, **Mindestradius**, **Kupplung**, **Ausstattung** sowie die Abmessungen (**Länge über Puffer**, **Breite**, **Höhe**, jeweils in **mm**). Die Auswahlliste **Massstab** gruppiert die Massstäbe nach Spur, etwa **H0 und H0-Schmalspur** oder **N und N-Schmalspur**.  
   Im Mehrfachauswahlfeld **Ausstattung** lassen sich vier Merkmale mit Symbol markieren: **Innenbeleuchtung**, **Schlusslicht**, **Rauchgenerator** und **Digitaler Stromabnehmer**. Die Suche im Feld findet auch Teile der Bezeichnung. Ausstattung hält nur fest, dass ein Merkmal vorhanden ist, nicht wie es gesteuert wird.

   ![Register «Rollmaterial & Modell» mit dem Mehrfachauswahlfeld «Ausstattung»](/img/handbuch/artikel/artikel-formular-ausstattung.webp)

3. **Finanzen & Lager**  
   Der Bereich **Finanzen** erfasst **Kaufdatum**, **Kaufpreis**, **Zustand**, **Gekauft bei** und **Verkauft** (**Ja** / **Nein**).  
   Steht **Verkauft** auf **Ja**, werden **Verkaufspreis** und **Verkaufsdatum** zu Pflichtfeldern. Liegt das Verkaufsdatum zeitlich vor dem Kaufdatum, meldet das System «Das Verkaufsdatum darf nicht vor dem Kaufdatum liegen.».  
   Ist ein als verkauft markierter Artikel noch einem Zug zugeordnet, erscheint die Warnung «Dieser Artikel ist noch mit einem Zug verknüpft. Sie können trotzdem speichern und die Verknüpfung später im Zug entfernen.».  
   Negative Beträge sind für Kauf- und Verkaufspreise unzulässig.  
   Im Bereich **Garantie** hält der Schalter **Garantie** fest, ob eine Herstellergarantie besteht. Ist er eingeschaltet, erscheinen **Garantiebeginn**, **Garantiedauer** und **Garantieende**:
   - Ist ein **Kaufdatum** erfasst, übernimmt das System es einmalig als Garantiebeginn. Spätere Änderungen am Kaufdatum ändern den Garantiebeginn nicht mehr.
   - Die **Garantiedauer** bietet die Kürzel **+1 Jahr** bis **+6 Jahre** (vorgewählt: **+2 Jahre**) sowie **Benutzerdefiniert**. Das Garantieende rechnet das System aus Beginn und Dauer.
   - Wer das **Garantieende** von Hand ändert, wechselt damit zur Dauer **Benutzerdefiniert**.
   - Liegt das Garantieende vor dem Garantiebeginn, erscheint «Das Garantieende darf nicht vor dem Garantiebeginn liegen.» und **Speichern** bleibt gesperrt.
   - Beim Ausschalten des Schalters entfernt das System Beginn und Ende.

   ![Register «Finanzen & Lager» mit dem Bereich «Garantie», Dauer «+2 Jahre»](/img/handbuch/artikel/artikel-formular-garantie.webp)

   Der Bereich **Lager** enthält **Lagerort**, **Regal** und **Box**.

4. **Bilder**  
   Auswahl und Upload von **Hauptbild** und **Gespiegeltes Bild**. Eine vorgenommene Auswahl lässt sich über **Auswahl entfernen** zurücksetzen. Neu ausgewählte Bilddateien werden gemäss Systemhinweis erst beim Speichern des Artikels übertragen: «Wählen Sie Bilder aus; sie werden beim Speichern des Artikels hochgeladen.».

5. **Decoder**  
   Verknüpfung mit vorhandenen oder neuen [Decodern](../decoder/decoder.md) über **Decoder verknüpfen** oder **Decoder schnell erstellen**. Neu angelegte Decoder werden beim Speichern des Artikels fest verknüpft.  
   Unterhalb der Decoder-Tabelle hält der Bereich **Decoder-Schnittstelle** fest, ob der Artikel eine Schnittstelle für einen Decoder hat:
   - **Hat Decoder-Schnittstelle:** **Ja** oder **Nein**. Bei **Nein** gilt der Artikel als verdrahtet, die Detailansicht zeigt «ohne Schnittstelle (verdrahtet)».
   - **Decoder-Schnittstelle:** Bei **Ja** lässt sich die Art der Schnittstelle wählen, etwa **NEM 651**, **Next18** oder **21MTC**. Eigene Bezeichnungen sind ebenfalls zulässig; bereits erfasste Bezeichnungen erscheinen als Vorschlag.

   Die Angabe ist unabhängig davon, ob schon ein Decoder verknüpft ist, und gilt für alle Artikel, nicht nur für Lokomotiven.

   ![Register «Decoder» mit «Hat Decoder-Schnittstelle» Ja und der Schnittstelle PluX22](/img/handbuch/artikel/artikel-formular-decoder-schnittstelle.webp)

6. **Anhänge**  
   Verwaltung externer Links mit Angabe von **Dokumenttyp**, **Bezeichnung** und **URL**. Die Schaltfläche **Dokument hinzufügen** öffnet den Erfassungsdialog; bestehende Einträge lassen sich über **Dokumentlink bearbeiten** anpassen. Unterstützte Typen: **Anleitung**, **Garantie**, **Rechnung**, **Eigenes**. Standardhinweis bei leerer Liste: «Noch keine Dokumentlinks erfasst.».

## Validierungs- und Fehlermeldungen

- **Pflichtfelder**: Leere Pflichtangaben werden mit dem Text «Dieses Feld ist erforderlich.» markiert.
- **Formularfehler beim Speichern**: Bei offenen Validierungsfehlern erscheint die Benachrichtigung «Bitte prüfen Sie die markierten Felder vor dem Speichern.». Register mit Fehlern tragen die Markierung «Tab enthält Fehler»; nach einem fehlgeschlagenen Speichern öffnet sich das erste betroffene Register.
- **Dokument-URL**: Ungültige Webadressen quittiert die App mit «Bitte geben Sie eine gültige URL ein, die mit http:// oder https:// beginnt.».
- **Bilder-Upload**: Fehler bei Dateigrösse oder Formatierung erzeugen entsprechende Systemmeldungen, beispielsweise «Das Hochladen des Bildes ist fehlgeschlagen. Bitte erneut versuchen.» oder «Das Bild ist zu detailreich für das Limit von 6 KB. Bitte ein einfacheres oder zugeschnittenes Foto verwenden.».

## Datenimport und Sammelbearbeitung

- Import mehrerer Datensätze aus einer Datei: [Artikel per CSV importieren](artikel-csv-import.md).
- Parallele Anpassung mehrerer Artikel: [Artikel in Masse bearbeiten](artikel-massenbearbeitung.md).
- Übernahme externer Webdaten: [Import aus externer Quelle](artikel-externer-import.md).
