// Einstellungen der Website. Hier musst du normalerweise nichts ändern.
export default function (config) {
  config.addPassthroughCopy("inhalt/style.css");
  config.addPassthroughCopy("inhalt/bilder");
  config.addPassthroughCopy("inhalt/einbettung");

  // Alle Einträge, neueste zuerst.
  config.addCollection("eintraege", sortiert);

  // Rezepte für "Backen", alphabetisch.
  config.addCollection("rezepte", (api) => api.getFilteredByGlob("inhalt/rezepte/*.md")
    .sort((a, b) => a.data.titel.localeCompare(b.data.titel, "de")));

  // Zeitleiste: Einträge nach Jahr gruppiert.
  config.addCollection("jahre", (api) => gruppiere(sortiert(api), (e) => [new Date(e.data.datum).getFullYear()])
    .sort((a, b) => b.name - a.name));

  // Kategorien: alles, was bei einem Eintrag unter "kategorien:" steht.
  config.addCollection("kategorien", (api) => gruppiere(sortiert(api), (e) => e.data.kategorien ?? [])
    .sort((a, b) => a.name.localeCompare(b.name, "de")));

  config.addFilter("datum", (d) =>
    new Date(d).toLocaleDateString("de-DE", { day: "numeric", month: "long", year: "numeric" }));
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
