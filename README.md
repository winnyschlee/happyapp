# happyapp

**Version 1** – eine kleine Progressive Web App, die das iPhone in einen freundlichen Kompliment-Spiegel verwandelt.

Nach dem Öffnen zeigt die App die Selfie-Kamera spiegelverkehrt an. Sobald die Kamera läuft, startet ein Drei-Sekunden-Timer. Danach erscheint ein Feuerwerk und kurz darauf eines von 40 Komplimenten direkt über dem Spiegelbild.

## Auf dem iPhone ausprobieren

1. Die GitHub-Pages-Adresse in Safari öffnen.
2. Den Zugriff auf die Kamera erlauben.
3. Optional über **Teilen → Zum Home-Bildschirm** installieren.

Die Kameradaten werden ausschließlich direkt im Browser angezeigt. Es werden keine Fotos aufgenommen, gespeichert oder übertragen. Für den Kamerazugriff ist eine sichere HTTPS-Verbindung erforderlich; GitHub Pages stellt diese bereit.

## Dateien

Die App ist vollständig statisch und benötigt keinen Build-Schritt. `index.html`, `styles.css`, `app.js`, das Web-App-Manifest und der Service Worker können direkt über GitHub Pages ausgeliefert werden.
