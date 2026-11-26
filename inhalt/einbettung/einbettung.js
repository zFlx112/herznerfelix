/*
  Einbettung von YouTube und Instagram (DSGVO-freundlich)

  Verwendung im Eintrag – nur den Link einfügen:
    <div class="einbettung" data-link="https://www.youtube.com/watch?v=..."></div>
    <div class="einbettung" data-link="https://www.instagram.com/p/..."></div>

  Beim ersten Besuch erscheint einmal ein Datenschutzhinweis.
  - Akzeptieren: Videos und Beiträge laden ab dann überall sofort (Videos spielen erst auf Klick).
  - Ablehnen: Statt der Inhalte erscheint ein Platzhalter mit „Inhalt laden“.
  Vor der Zustimmung wird nichts von YouTube oder Instagram geladen.

  Zustimmung zurücksetzen: ein Link mit data-einbettung-einstellungen, z. B. im Fußbereich:
    <a href="#" data-einbettung-einstellungen>Datenschutz-Einstellungen</a>
*/
(function () {
  var SPEICHER = "einbettung-zustimmung"; // "ja" oder "nein", nur im Browser des Besuchers

  var DIENSTE = {
    youtube: {
      name: "YouTube",
      datenschutz: "https://policies.google.com/privacy",
      // Erkennt watch?v=, youtu.be/, /shorts/, /embed/ und /live/
      erkennen: function (url) {
        var m = url.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([\w-]{11})/);
        if (!m) return null;
        var start = url.match(/[?&](?:t|start)=(\d+)/);
        return "https://www.youtube-nocookie.com/embed/" + m[1] + (start ? "?start=" + start[1] : "");
      },
      hochformat: function (url) { return /\/shorts\//.test(url); }
    },
    instagram: {
      name: "Instagram",
      datenschutz: "https://privacycenter.instagram.com/policy",
      // Erkennt Beiträge (/p/), Reels (/reel/) und IGTV (/tv/)
      erkennen: function (url) {
        var m = url.match(/instagram\.com\/(?:[\w.]+\/)?(p|reel|tv)\/([\w-]+)/);
        return m ? "https://www.instagram.com/" + m[1] + "/" + m[2] + "/embed/" : null;
      },
      hochformat: function () { return true; }
    }
  };

  function lesen() { try { return localStorage.getItem(SPEICHER); } catch (e) { return null; } }
  function speichern(wert) {
    try { wert ? localStorage.setItem(SPEICHER, wert) : localStorage.removeItem(SPEICHER); } catch (e) {}
  }

  var boxen = [];

  function laden(box) {
    var iframe = document.createElement("iframe");
    iframe.src = box._quelle;
    iframe.title = DIENSTE[box._dienst].name + "-Inhalt";
    iframe.loading = "lazy";
    iframe.allow = "accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.allowFullscreen = true;
    box.innerHTML = "";
    box.classList.remove("wartet");
    box.classList.add("geladen");
    box.appendChild(iframe);
  }

  function platzhalter(box) {
    var d = DIENSTE[box._dienst];
    box.classList.add("wartet");
    box.innerHTML =
      '<div class="einbettung-hinweis">' +
        '<p class="einbettung-titel">' + d.name + '-Inhalt</p>' +
        '<p>Beim Laden werden Daten (z.&nbsp;B. deine IP-Adresse) an ' + d.name + ' übertragen. ' +
        '<a href="' + d.datenschutz + '" target="_blank" rel="noopener">Datenschutzerklärung von ' + d.name + '</a></p>' +
        '<button type="button">Inhalt laden</button>' +
        '<p class="einbettung-direkt"><a href="' + box._link + '" target="_blank" rel="noopener">Direkt auf ' + d.name + ' ansehen</a></p>' +
      '</div>';
    box.querySelector("button").addEventListener("click", function () { laden(box); });
  }

  function banner() {
    var b = document.createElement("div");
    b.className = "einbettung-banner";
    b.setAttribute("role", "dialog");
    b.setAttribute("aria-label", "Datenschutzhinweis");
    b.innerHTML =
      '<p>Diese Website zeigt Videos von YouTube und Beiträge von Instagram. Wenn du zustimmst, werden diese Inhalte geladen ' +
      'und dabei Daten wie deine IP-Adresse an Google bzw. Meta übertragen. ' +
      '<a href="' + DIENSTE.youtube.datenschutz + '" target="_blank" rel="noopener">YouTube</a> · ' +
      '<a href="' + DIENSTE.instagram.datenschutz + '" target="_blank" rel="noopener">Instagram</a></p>' +
      '<div class="einbettung-banner-knoepfe">' +
        '<button type="button" data-wahl="nein">Ablehnen</button>' +
        '<button type="button" data-wahl="ja">Akzeptieren</button>' +
      '</div>';
    b.addEventListener("click", function (e) {
      var wahl = e.target.getAttribute("data-wahl");
      if (!wahl) return;
      speichern(wahl);
      b.remove();
      if (wahl === "ja") boxen.forEach(function (box) { if (box.classList.contains("wartet")) laden(box); });
    });
    document.body.appendChild(b);
  }

  // Inhalte vorbereiten
  document.querySelectorAll(".einbettung[data-link]").forEach(function (box) {
    var link = box.getAttribute("data-link").trim();
    for (var dienst in DIENSTE) {
      var quelle = DIENSTE[dienst].erkennen(link);
      if (!quelle) continue;
      box._dienst = dienst; box._quelle = quelle; box._link = link;
      box.classList.add(dienst);
      if (DIENSTE[dienst].hochformat(link)) box.classList.add("hochformat");
      boxen.push(box);
      if (lesen() === "ja") laden(box); else platzhalter(box);
      return;
    }
    // Unbekannter Link: einfach als normalen Link anzeigen
    box.innerHTML = '<a href="' + link + '" target="_blank" rel="noopener">' + link + "</a>";
  });

  // Hinweis nur beim ersten Besuch (solange noch nichts gewählt wurde)
  if (!lesen()) banner();

  // Link zum Zurücksetzen der Zustimmung
  document.addEventListener("click", function (e) {
    if (!e.target.closest("[data-einbettung-einstellungen]")) return;
    e.preventDefault();
    speichern(null);
    location.reload();
  });
})();
