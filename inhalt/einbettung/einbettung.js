/*
  Einbettung von YouTube und Instagram mit Zwei-Klick-Lösung (DSGVO)

  Verwendung im Eintrag – nur den Link einfügen:
    <div class="einbettung" data-link="https://www.youtube.com/watch?v=..."></div>
    <div class="einbettung" data-link="https://www.instagram.com/p/..."></div>

  Instagram: Vor dem Klick wird nichts geladen (Zwei-Klick-Lösung).
  YouTube: Video erscheint sofort, spielt aber erst auf Klick ab (siehe sofortLaden).
*/
(function () {
  var DIENSTE = {
    youtube: {
      name: "YouTube",
      // true = Video erscheint sofort (ohne Zwei-Klick), spielt aber erst auf Klick ab
      sofortLaden: true,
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

  function merken(dienst) {
    try { localStorage.setItem("einbettung-erlaubt-" + dienst, "ja"); } catch (e) {}
  }
  function gemerkt(dienst) {
    try { return localStorage.getItem("einbettung-erlaubt-" + dienst) === "ja"; } catch (e) { return false; }
  }

  function laden(box, schluessel, quelle, hochformat) {
    var iframe = document.createElement("iframe");
    iframe.src = quelle;
    iframe.title = DIENSTE[schluessel].name + "-Inhalt";
    iframe.loading = "lazy";
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.allowFullscreen = true;
    box.innerHTML = "";
    box.className = "einbettung geladen " + schluessel + (hochformat ? " hochformat" : "");
    box.appendChild(iframe);
  }

  function hinweis(box, schluessel, quelle, link, hochformat) {
    var d = DIENSTE[schluessel];
    box.className = "einbettung wartet " + schluessel + (hochformat ? " hochformat" : "");
    box.innerHTML =
      '<div class="einbettung-hinweis">' +
        '<p class="einbettung-titel">' + d.name + '-Inhalt</p>' +
        '<p>Beim Laden werden Daten (z.&nbsp;B. deine IP-Adresse) an ' + d.name + ' übertragen. ' +
        '<a href="' + d.datenschutz + '" target="_blank" rel="noopener">Datenschutzerklärung von ' + d.name + '</a></p>' +
        '<button type="button">Inhalt laden</button>' +
        '<label><input type="checkbox"> ' + d.name + '-Inhalte immer laden</label>' +
        '<p class="einbettung-direkt"><a href="' + link + '" target="_blank" rel="noopener">Direkt auf ' + d.name + ' ansehen</a></p>' +
      '</div>';
    box.querySelector("button").addEventListener("click", function () {
      if (box.querySelector("input").checked) {
        merken(schluessel);
        // Alle wartenden Inhalte desselben Dienstes auf der Seite laden
        document.querySelectorAll(".einbettung.wartet." + schluessel).forEach(function (andere) {
          andere._laden();
        });
      } else {
        box._laden();
      }
    });
  }

  document.querySelectorAll(".einbettung[data-link]").forEach(function (box) {
    var link = box.getAttribute("data-link").trim();
    for (var schluessel in DIENSTE) {
      var quelle = DIENSTE[schluessel].erkennen(link);
      if (!quelle) continue;
      var hoch = DIENSTE[schluessel].hochformat(link);
      box._laden = function () { laden(box, schluessel, quelle, hoch); };
      if (DIENSTE[schluessel].sofortLaden || gemerkt(schluessel)) box._laden();
      else hinweis(box, schluessel, quelle, link, hoch);
      return;
    }
    // Unbekannter Link: einfach als normalen Link anzeigen
    box.innerHTML = '<a href="' + link + '" target="_blank" rel="noopener">' + link + "</a>";
  });
})();
