// Einstellungen der Website. Hier musst du normalerweise nichts ändern.
import markdownIt from "markdown-it";
const markdown = markdownIt();

export default function (config) {
  config.addPassthroughCopy("inhalt/style.css");
  config.addPassthroughCopy("inhalt/bilder");
  config.addPassthroughCopy("inhalt/einbettung");

  // Alle Einträge, neueste zuerst.
  config.addCollection("eintraege", sortiert);

  // Zeitleiste: Einträge nach Jahr gruppiert.
  config.addCollection("jahre", (api) => gruppiere(sortiert(api), (e) => [new Date(e.data.datum).getFullYear()])
    .sort((a, b) => b.name - a.name));

  // Kategorien: alles, was bei einem Eintrag unter "kategorien:" steht.
  config.addCollection("kategorien", (api) => gruppiere(sortiert(api), (e) => e.data.kategorien ?? [])
    .sort((a, b) => a.name.localeCompare(b.name, "de")));

  config.addFilter("datum", (d) =>
    new Date(d).toLocaleDateString("de-DE", { day: "numeric", month: "long", year: "numeric" }));
  // Lebenslauf: "2024-03" -> "März 2024", Dauer wie bei LinkedIn ("2 J. 3 Mon.").
  config.addFilter("monat", (m) =>
    new Date(`${m}-01`).toLocaleDateString("de-DE", { month: "short", year: "numeric" }));
  config.addFilter("dauer", (von, bis) => {
    const [vj, vm] = String(von).split("-").map(Number);
    const ende = bis ? String(bis).split("-").map(Number) : [new Date().getFullYear(), new Date().getMonth() + 1];
    const monate = (ende[0] - vj) * 12 + (ende[1] - vm) + 1;
    const j = Math.floor(monate / 12), mo = monate % 12;
    return [j && `${j} J.`, mo && `${mo} Mon.`].filter(Boolean).join(" ");
  });
  config.addFilter("markdown", (text) => markdown.render(String(text)));
  config.addFilter("kategorie", (kategorien, name) => kategorien.find((k) => k.name === name)?.eintraege ?? []);

  // Ein YouTube- oder Instagram-Link allein in einer Zeile wird zum eingebetteten Video/Beitrag.
  config.addTransform("einbettung", (html) =>
    html.replace(/<p>(?:<a href="[^"]*">)?(https:\/\/(?:www\.)?(?:youtube\.com|youtu\.be|instagram\.com)\/[^\s<]+?)(?:<\/a>)?<\/p>/g,
      '<div class="einbettung" data-link="$1"></div>'));

  return { markdownTemplateEngine: "njk", dir: { input: "inhalt", output: "_site" } };
}

function sortiert(api) {
  return api.getFilteredByGlob("inhalt/eintraege/*.md")
    .sort((a, b) => new Date(b.data.datum) - new Date(a.data.datum));
}

function gruppiere(eintraege, schluessel) {
  const gruppen = new Map();
  for (const e of eintraege) {
    for (const name of schluessel(e)) {
      if (!gruppen.has(name)) gruppen.set(name, []);
      gruppen.get(name).push(e);
    }
  }
  return [...gruppen].map(([name, eintraege]) => ({ name, eintraege }));
}
