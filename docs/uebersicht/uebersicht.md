---
id: uebersicht
title: Übersicht
description: Startseite mit Kennzahlen, neuesten Artikeln, Finanzen und Datenqualität.
---

import LimitsPlanNote from '@site/src/components/LimitsPlanNote';

# Übersicht

Nach dem [Anmelden](../generelles/generelles-anmelden.md) erscheint die **Übersicht**. Die Seite fasst den aktuellen Stand der Sammlung zusammen.

<LimitsPlanNote />

Die Seite umfasst drei Register: **Übersicht**, **Finanzen** und **Datenqualität**. Beim Wechsel zu einem Artikel oder in einen anderen Bereich und anschliessendem Zurückkehren im Browser bleibt das zuletzt gewählte Register aktiv.

## Registerkarte «Übersicht»

![Register «Übersicht» mit den drei Kennzahlenkarten und der Liste «Neueste Artikel»](/img/handbuch/uebersicht/dashboard-uebersicht.webp)

- Drei Kennzahlenkarten: **Artikel im Bestand**, **Bahngesellschaften** und **Länder**.
- Unter **Artikel im Bestand** steht die Monatsaktivität im Format **+N / −N diesen Monat**: plus für neu angelegte Artikel, minus für in den Papierkorb verschobene Artikel. Verkäufe fliessen nicht in den Minuswert ein.
- Darunter befindet sich die Liste **Neueste Artikel** (Tabelle am Desktop, Karten auf dem Smartphone) mit den Namen der zugeordneten **Kategorien**. Ein Klick oder Antippen öffnet den jeweiligen Eintrag.
- Enthält die Sammlung noch keinen Artikel (verkaufte Artikel zählen mit), erscheint über der leeren Liste der Hinweis «Noch keine Modelle in der Sammlung.» mit der Schaltfläche **Erstes Modell erfassen**. Sie öffnet das Erfassungsformular.

![Übersicht einer leeren Sammlung mit dem Hinweis «Noch keine Modelle in der Sammlung.», der Schaltfläche «Erstes Modell erfassen» und der leeren Liste «Neueste Artikel»](/img/handbuch/uebersicht/dashboard-leer.webp)
- Beim Aufrufen lädt die Seite aktuelle Kennzahlen und die neuesten Artikel.

## Registerkarte «Finanzen»

![Register «Finanzen» mit den Karten «Gesamtausgaben», «Durch Verkäufe erhalten» und «Gesamtwert»](/img/handbuch/uebersicht/dashboard-finanzen.webp)

Die zweite Registerkarte **Finanzen** stellt Auswertungen zu Einkauf, Verkauf und Gesamtwert bereit. Beim ersten Laden erscheint kurz der Status **Laden...**.

Im oberen Bereich stehen die Karten **Gesamtausgaben**, **Durch Verkäufe erhalten** und **Gesamtwert**. Detaillierte Diagramme und erweiterte Finanzanalysen setzen ein aktives Premium-Abonnement voraus. Ohne Premium erscheint der Hinweis **Erweiterte Finanzstatistiken**.

## Registerkarte «Datenqualität»

![Register «Datenqualität» mit Problemtypen-Liste und Detailtabelle](/img/handbuch/uebersicht/dashboard-datenqualitaet.webp)

Die dritte Registerkarte **Datenqualität** dient der Prüfung auf Lücken und Unstimmigkeiten im Sammlungsbestand. Auf der linken Seite (auf Mobilgeräten als Auswahlliste) sind die **Problemtypen** mit Mengenangaben aufgeführt. Ein grüner Status signalisiert fehlerfreie Daten, Gelb weist auf offene Fälle hin.

Für alle Konten zugänglich und mit Detailtabelle nutzbar:

- **Doppelte Decoder-Adressen**
- **Verkaufte Artikel noch in einem Zug**
- **Artikel ohne Kategorie**
- **Artikel ohne Hauptbild**
- **Artikel ohne Kaufdatum oder Kaufpreis**

Zwei weitere Typen setzen ein bezahltes Premium-Abonnement oder die laufende Kulanzfrist voraus (die Testphase reicht hierfür nicht aus). Die Trefferanzahl ist dennoch ersichtlich; die Detailtabelle zeigt in diesem Fall die Hinweiskarte **Datenqualität Details**:

- **Decoder ohne Artikel-Verknüpfung**
- **Züge mit unvollständiger LÜP**

Über die Schaltflächen **Details** oder **Bearbeiten** in der Detailtabelle lässt sich ein Eintrag direkt ansteuern. Liegen für den ausgewählten Typ keine Beanstandungen vor, erscheint der Text **Keine Probleme für diesen Typ.**

![Register «Datenqualität» ohne Treffer: «Keine Probleme für diesen Typ.»](/img/handbuch/uebersicht/dashboard-datenqualitaet-leer.webp)

## Hinweise auf der Startseite

- **Erster Aufruf:** Ein neues Konto ohne Artikel und ohne abgeschlossene Einrichtung öffnet statt der Übersicht den Willkommensbildschirm, in dem das erste Modell erfasst wird. Der Ablauf steht unter [Erste Schritte](../generelles/generelles-erste-schritte.md).
- **Ende der Testphase:** Neue Konten starten mit einer Premium-Testphase. Kurz vor dem Ende erscheint oben der Hinweis «Ihre Premium-Testphase endet …» mit dem Enddatum, dem Zusatz «Danach gilt automatisch der Gratisplan. Es wird nichts verrechnet, und Ihre Daten bleiben erhalten.» und einer Liste der Folgen, die das Konto betreffen: Bereiche, in denen im Gratisplan keine neuen Einträge möglich wären («Im Gratisplan können Sie hier keine neuen Einträge erfassen:»), und Funktionen, die nur mit Premium laufen (zum Beispiel erfasste Labels). **Pläne ansehen** öffnet die Premium-Seite, **Ausblenden** schliesst den Hinweis. Auf der Premium-Seite steht derselbe Hinweis ohne Schaltflächen. Mehr dazu unter [Abonnement](../premium/abonnement.md).
- **Premium-Kulanzfrist:** Während einer aktiven Kulanzfrist nach Ablauf eines Abonnements erscheint am oberen Seitenrand der Systemhinweis «Ihre Premium-Kulanzfrist hat begonnen» mit einer Option zur Erneuerung.
- **Artikel aus Link übernehmen:** Bei der Übernahme von Artikeldaten über das Web kann der Bestätigungsdialog **Angaben prüfen** erscheinen. Ein Klick auf **Weiter zum Formular** leitet zur Erfassungsmaske weiter; die dauerhafte Speicherung erfolgt erst dort.

## Weiterführend

- Artikelverwaltung: [Artikel](../artikel/artikel.md)
- Zugkompositionen: [Züge](../zuege/zuege.md)
- Installation auf dem Gerät: [App installieren](../generelles/app-installieren.md)
