# Felix' Website

Persönliche Website, auf der ich mein Leben Jahr für Jahr dokumentiere.

- **Live:** https://herznerfelix.de
- **Code:** dieses Repository (`zFlx112/herznerfelix`)
- **Hosting:** GitHub Pages, kostenlos. Jede Änderung im Repository wird automatisch gebaut (GitHub Actions, Reiter „Actions“) und ist nach etwa einer Minute online. Dafür muss das Repository öffentlich sein.

## Inhalte pflegen (ohne Code)

1. https://app.pagescms.org öffnen und mit GitHub anmelden.
2. Das Repository `herznerfelix` wählen.
3. Links gibt es zwei Bereiche:
   - **Einträge:** alle Erlebnisse der Zeitleiste. „Add an entry“ legt einen neuen an.
   - **Name und Menü:** Name der Website, Untertitel, Links zu LinkedIn, YouTube und Instagram (als Symbole oben rechts) und zusätzliche Menüpunkte.
4. Speichern, etwa eine Minute warten, fertig.

## Aufbau der Website

- **Zeitleiste** (Startseite): alle Einträge, nach Jahren gruppiert. Das Jahr kommt automatisch aus dem Datum.
- **Menü „Jahre“:** jedes Jahr hat eine eigene Seite, z. B. `/2026/`.
- **Menü „Kategorien“:** jede Kategorie hat eine eigene Seite, z. B. `/kategorie/highlights/`.
- **Symbole oben rechts:** LinkedIn, YouTube, Instagram. Ein Symbol erscheint nur, wenn der Link in „Name und Menü“ eingetragen ist.

Beide Menüs füllen sich von selbst. Ein Eintrag für 2027 oder mit einer neuen Kategorie erscheint automatisch.

## So ist ein Eintrag aufgebaut

| Feld | Bedeutung | Pflicht |
|---|---|---|
| Titel | z. B. „Norwegen-Urlaub“ | ja |
| Datum | bestimmt das Jahr in der Zeitleiste | ja |
| Ort | wird neben dem Datum angezeigt | nein |
| Kurzbeschreibung | ein Satz für die Kachel in der Übersicht | nein |
| Kategorien | beliebig viele, frei wählbar (z. B. Reisen, Highlights) | nein |
| Titelbild | erscheint auf der Kachel und oben im Eintrag | nein |
| Text | der eigentliche Bericht | nein |

Als Datei liegt jeder Eintrag in `inhalt/eintraege/`, z. B. `2026-norwegen-urlaub.md`:

```
---
titel: Norwegen-Urlaub
datum: 2026-07-12
ort: Lofoten, Norwegen
kurz: Zwei Wochen mit Zelt, Fjorden und Mitternachtssonne.
kategorien: [Reisen, Highlights]
titelbild: /bilder/norwegen.jpg
---
Hier steht der Text.

https://www.youtube.com/watch?v=...
```

Bilder liegen in `inhalt/bilder/`. Die aktuellen Einträge sind noch Beispiele und können gelöscht werden.

## YouTube und Instagram

- Link allein in eine eigene Zeile im Text setzen, mehr braucht es nicht. Erkannt werden YouTube (watch?v=, youtu.be, Shorts, Live, Startzeit mit ?t=90) und Instagram (Beiträge, Reels).
- Beim ersten Besuch erscheint einmal ein Datenschutzhinweis. Akzeptieren: Videos und Beiträge laden ab dann sofort, Videos spielen erst auf Klick. Ablehnen: Platzhalter mit „Inhalt laden“.
- Vor der Zustimmung wird nichts von YouTube oder Instagram geladen. YouTube läuft über youtube-nocookie.com.
- Über „Datenschutz-Einstellungen“ im Fußbereich können Besucher ihre Wahl ändern.
- Instagram funktioniert nur mit öffentlichen Beiträgen.
- Offen: In eine Datenschutzerklärung der Seite gehört ein Absatz zu YouTube und Instagram. Das ersetzt keine Rechtsberatung.
- Technik: `inhalt/einbettung/einbettung.js` und `einbettung.css`, ohne Zusatzbibliotheken.

## Eigene Domain

Die Domain **herznerfelix.de** ist bei Hetzner gekauft, die Seite liegt auf GitHub Pages.
DNS-Einträge bei Hetzner:

- A `@` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` (vier einzelne Einträge)
- CNAME `www` → `zflx112.github.io.` (Punkt am Ende ist wichtig)

Die übrigen Einträge (MX, SRV, TXT) gehören zum Hetzner-Mail und bleiben unverändert.
In GitHub unter Settings → Pages ist `herznerfelix.de` als Custom domain eingetragen und „Enforce HTTPS“ aktiv.
Das Zertifikat stellt GitHub automatisch aus und verlängert es selbst.

## Bei Google gefunden werden

- `sitemap.xml` und `robots.txt` werden automatisch erzeugt.
- Die Beschreibung für die Google-Trefferliste steht in Pages CMS unter „Name und Menü“.
- Schneller indexiert über die [Google Search Console](https://search.google.com/search-console): Domain `herznerfelix.de` per TXT-Eintrag bei Hetzner bestätigen, dann `sitemap.xml` einreichen.

## Offene Punkte

- Beispieleinträge durch echte ersetzen.
- Datenschutzerklärung und Impressum ergänzen.

## Für Technik-Interessierte

Gebaut mit [Eleventy](https://www.11ty.dev/), einem einfachen Website-Baukasten.

| Datei / Ordner | Inhalt |
|---|---|
| `inhalt/eintraege/` | alle Einträge als Markdown |
| `inhalt/_data/seite.json` | Name, Untertitel, Menüpunkte |
| `inhalt/_includes/` | Seitenvorlagen (Grundgerüst, Eintrag, Kachel) |
| `inhalt/style.css` | Gestaltung, mit hellem und dunklem Modus |
| `eleventy.config.js` | Zeitleiste, Kategorien, automatische Einbettung von Links |
| `.pages.yml` | Felder der Pflege-Oberfläche Pages CMS |
| `.github/workflows/website.yml` | baut und veröffentlicht die Seite auf GitHub Pages |

Lokal starten: `npm install`, dann `npm start` (Vorschau unter http://localhost:8080). `npm run build` erzeugt die fertige Seite in `_site/`.
