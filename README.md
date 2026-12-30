# RF Wasserlayout

Animierter Wasser-Kopfbereich und dunkle Farben für das Joomla-Template **Cassiopeia**. Das Wasser reagiert auf die Maus.

**Funktioniert nur mit Cassiopeia**, dem Standard-Template von Joomla. Kopien und Kind-Templates davon sind nicht getestet, bei anderen Templates hat das Layout keine Wirkung.

Version 1.0.2 · Joomla 6 · [Beispiel ansehen](https://joomla6.werbeagentur-usedom.de/)

- WebGL ohne fremde Bibliotheken, es wird nichts von anderen Servern geladen
- rechnet nur, solange der Kopfbereich zu sehen ist
- stehendes Bild bei der Geräteeinstellung „Bewegung reduzieren“, Farbverlauf ohne WebGL
- holt den Seitentitel in den Kopfbereich, auf der Startseite ist er größer

## Installieren
ZIP aus [`releases`](releases) laden und in Joomla unter **System → Installieren → Erweiterungen** hochladen. Neue Versionen zeigt Joomla danach selbst an.

**Achtung:** Das Paket legt `user.css` und `user.js` im Medienordner von Cassiopeia an. Eigene Dateien mit diesen Namen werden überschrieben, also vorher sichern. Beim Deinstallieren werden beide gelöscht.

## Anpassen
Farben stehen oben in `src/css/user.css`, Akzentfarbe und Geschwindigkeit der Animation oben in `src/js/user.js`. `./build.sh` baut das Paket.

## Support
Für die Eigennutzung entwickelt. Es gibt keinen festen Support, Wünsche sind willkommen, aber ohne Versprechen.

## Lizenz
GPL-2.0 oder später, siehe [LICENSE](LICENSE). © 2026 Ralf Fleischer
