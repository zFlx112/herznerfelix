---
layout: basis.njk
titel: Karriere
linkedin: https://www.linkedin.com/in/herznerfelix
---
<article class="eintrag">

# Karriere

<p><a class="knopf" href="{{ linkedin }}">Mein Profil auf LinkedIn</a></p>

## Lebenslauf

| Zeitraum | Station |
|---|---|
| seit 2024 | **Beispiel GmbH**, Projektleiter |
| 2021 – 2024 | **Muster AG**, Berater |
| 2016 – 2021 | **Universität Musterstadt**, Studium |

</article>

## Stationen aus der Zeitleiste

<div class="karten">
{% for e in collections.kategorien | kategorie("Karriere") %}{% include "karte.njk" %}{% endfor %}
</div>
