# Lebens-Website

## Inhalte pflegen

**Ohne Code:** Auf https://app.pagescms.org mit GitHub anmelden und das Repository
`herznerfelix` wählen. Dort legst du Einträge mit Formularfeldern und Bild-Upload an.
Nach dem Speichern ist die Änderung nach etwa einer Minute online.

**Direkt in Dateien:** Jeder Eintrag ist eine Datei in `inhalt/eintraege/`, z. B.
`2026-norwegen-urlaub.md`:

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

- **Zeitleiste:** Das Jahr kommt automatisch aus `datum`.
- **Kategorien:** frei wählbar, ein Eintrag kann beliebig viele haben. Jede Kategorie bekommt
  automatisch eine eigene Seite (`/kategorie/reisen/`).
- **YouTube / Instagram:** Link allein in eine eigene Zeile setzen. Er wird datenschutzfreundlich
  eingebettet (erst nach Klick geladen).
- **Bilder** kommen in `inhalt/bilder/`.
- **Karriere:** Lebenslauf und LinkedIn-Link stehen in `inhalt/karriere.md`.
- **Menü:** Die Aufklappmenüs „Jahre“ und „Kategorien“ füllen sich automatisch. Weitere Menüpunkte und den Namen der Seite änderst du in `inhalt/_data/seite.json`.

## Für Technik-Interessierte

Gebaut mit [Eleventy](https://www.11ty.dev/). `npm install`, dann `npm start` für die Vorschau
unter http://localhost:8080, `npm run build` erzeugt die fertige Seite in `_site/`.
