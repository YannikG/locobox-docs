---
sidebar_position: 1
id: generelles-erste-schritte
title: Erste Schritte
description: Einstieg in Locobox und grundlegende Orientierung.
---

# Erste Schritte

Locobox lässt sich ohne Konto ausprobieren: Das erste Modell wird erfasst, bevor die Registrierung erfolgt. Erst zum Speichern braucht es ein Konto.

1. Die Web-App [app.locobox.ch](https://app.locobox.ch) aufrufen. Ohne Sitzung öffnet sich der Willkommensbildschirm.
2. Über **Erstes Modell erfassen** die Angaben zum ersten Modell eingeben ([Willkommensbildschirm](#willkommensbildschirm-erstes-modell-erfassen)).
3. Mit **Kostenlos registrieren** das Konto anlegen. Dabei sind die Nutzungsbedingungen und die Datenschutzerklärung zu bestätigen ([Rechtliches](#nutzungsbedingungen-und-datenschutz)).
4. Nach der Registrierung speichert Locobox das Modell, die Währung lässt sich wählen, **Fertig** schliesst die Einrichtung ab, und die [Übersicht](../uebersicht/uebersicht.md) öffnet sich.

Wer bereits ein Konto hat, wählt auf dem Willkommensbildschirm **Anmelden** (Optionen und Passwortverwaltung: [Anmelden und abmelden](./generelles-anmelden.md)).

Über die Übersicht und die Hauptnavigation (**Sammlung**, **Züge**, **Drucken**) stehen alle Verwaltungsfunktionen unmittelbar bereit.

## Willkommensbildschirm: Erstes Modell erfassen

Der Willkommensbildschirm führt in einer Schrittleiste durch die Einrichtung. Die Schritte tragen nur eine Nummer; ihre Namen (**Start**, **Modell**, **Rollmaterial und Modell**, **Registrieren**, **Einrichten**) liest ein Screenreader vor. Ein Umschalter wechselt die Sprache.

![Willkommensbildschirm mit Titel «Willkommen bei Locobox», der Schaltfläche «Erstes Modell erfassen» und dem Link «Anmelden»](/img/handbuch/generelles/willkommen-start.webp)

1. **Start:** Titel «Willkommen bei Locobox», dazu die Schaltfläche **Erstes Modell erfassen** und die Zeile «Bereits ein Konto?» mit dem Link **Anmelden**.
2. **Modell:** **Hersteller** und **Artikelnummer** sind Pflichtangaben. Fehlt eine, erscheint eine Fehlermeldung am Feld und der Cursor springt zum ersten fehlenden Feld. **Weiter** öffnet den nächsten Schritt.

   ![Schritt «Erstes Modell» mit den Feldern Hersteller und Artikelnummer](/img/handbuch/generelles/willkommen-modell.webp)

3. **Rollmaterial und Modell:** Alle Angaben sind optional. Unter **Rollmaterial** stehen **Eigentümer**, **Typ**, **Betriebsnummer**, **Land** und **Epoche**, unter **Modell Details** **Massstab**, **Mindestradius** und **Länge über Puffer**. **Zurück** führt mit erhaltenen Eingaben zum vorigen Schritt, **Weiter** zum Abschluss.
4. **Registrieren:** Das Modell erscheint als Karte. Zum Speichern braucht es ein Konto («Zum Speichern brauchen Sie ein Konto.»). **Modell ändern** geht zurück zu den Angaben, **Kostenlos registrieren** öffnet die Registrierung, sobald beide Kontrollkästchen zur Nutzungsbedingung und zur Datenschutzerklärung angehakt sind.

   ![Schritt «Modell erfasst» mit Modellkarte, zwei Kontrollkästchen und der Schaltfläche «Kostenlos registrieren»](/img/handbuch/generelles/willkommen-registrieren.webp)

5. **Einrichten:** Nach der Registrierung kehrt Locobox zu diesem Schritt zurück («Locobox einrichten»). Die Meldung «Das Modell wird gespeichert.» wechselt zu «Modell gespeichert.». Unter **Währung** lässt sich die Anzeigewährung festlegen. **Fertig** schliesst die Einrichtung ab, **Überspringen** lässt die voreingestellte Währung (CHF) bestehen. Schlägt das Speichern fehl, bleibt das Modell erhalten und **Überspringen** weiterhin wählbar.

Bis zur Anmeldung gelangt nichts an die Locobox-Server. Das Modell bleibt auf dem eigenen Gerät und verfällt sieben Tage nach der letzten Eingabe. Die Bestätigung der Registrierung per E-Mail kann in einem neuen Browser-Tab öffnen; der Willkommensbildschirm fährt dort im Schritt **Einrichten** weiter.

### Mit bestehendem Konto

Wer nach dem Erfassen eines Modells auf **Bereits ein Konto? Anmelden** wählt und ein Konto mit bereits erfassten Artikeln hat, wird nach der Anmeldung gefragt: «Modell übernehmen?» («Vor der Anmeldung haben Sie dieses Modell erfasst.»). **Übernehmen** fügt das Modell der Sammlung hinzu, **Verwerfen** löscht es.

### Bereits angemeldet

Ein neues Konto ohne Artikel gelangt von der Übersicht aus direkt zum Willkommensbildschirm und beginnt beim Schritt **Modell**. Die Schrittleiste hat dann drei Schritte (**Modell**, **Rollmaterial und Modell**, **Einrichten**). Das Modell wird nach den Details gespeichert. Konten mit Artikeln werden nie dorthin umgeleitet. Die Einrichtung lässt sich jederzeit unter **Einstellungen** → **Persönliche Daten** erneut starten ([Konto → Ersteinrichtung](../einstellungen/konto.md#ersteinrichtung)).

Ein Locobox-Importlink ([Import aus externer Quelle](../artikel/artikel-externer-import.md)) funktioniert auch ohne Konto: Die Angaben füllen das erste Modell vor, und der Ablauf geht beim Schritt **Modell** weiter.

## Nutzungsbedingungen und Datenschutz

Zum Registrieren sind zwei getrennte Kontrollkästchen anzuhaken, beide beim Start abgewählt:

- «Ich akzeptiere die Nutzungsbedingungen.»
- «Ich habe die Datenschutzerklärung zur Kenntnis genommen.»

Die Verweise öffnen die jeweilige Fassung in einem neuen Browser-Tab (in der gewählten Sprache). Locobox speichert, welche Fassung wann akzeptiert wurde. Ändert sich ein Text, fragt Locobox bei der nächsten Anmeldung erneut:

![Seite «Nutzungsbedingungen und Datenschutz» mit den Kontrollkästchen und den Schaltflächen «Akzeptieren» und «Abmelden»](/img/handbuch/generelles/nutzungsbedingungen-akzeptieren.webp)

- Die Seite «Nutzungsbedingungen und Datenschutz» listet nur die geänderten Texte («Bestätigen Sie die aktuelle Fassung, um Locobox weiter zu nutzen.»).
- **Akzeptieren** wird aktiv, sobald alle aufgeführten Kontrollkästchen angehakt sind, und führt zur zuvor geöffneten Seite.
- **Abmelden** beendet die Sitzung. Wer ein bezahltes Abonnement hat und die neuen Texte ablehnt, kann zuvor über **Abo verwalten** im Kundenportal kündigen.
- Welche Fassung gilt, steht unter **Einstellungen** → **Persönliche Daten** im Abschnitt **Rechtliches** ([Konto](../einstellungen/konto.md#rechtliches)).

## Schreibweisen in diesem Handbuch

Zur einheitlichen Orientierung gelten in diesem Handbuch folgende Konventionen:

- **Fett** kennzeichnet Schaltflächen, Felder oder Beschriftungen der Benutzeroberfläche, beispielsweise **Speichern**.
- «Text in Anführungszeichen» gibt den exakten Wortlaut von Systemmeldungen der App wieder.
- Ein Pfeil markiert Menüpfade mit aufeinanderfolgenden Auswahlschritten, beispielsweise **Sammlung** → **Artikel**.
