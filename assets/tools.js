/* EZ-AUTOBODY — required tools page */

(function () {
  "use strict";

  var data = window.EZTools;
  var list = document.getElementById("tools");
  if (!data || !list) return;

  var search = document.getElementById("q");
  var filters = document.getElementById("tool-filters");
  var countEl = document.getElementById("tool-count");

  var STORE = "ezautobody.v1.";
  var filter = "all";

  function esc(text) {
    return String(text == null ? "" : text).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  function has(id) {
    try {
      return localStorage.getItem(STORE + "tool-" + id) === "1";
    } catch (e) {
      return false;
    }
  }

  function updateCount() {
    if (!countEl) return;

    var done = 0;

    for (var i = 0; i < data.TOOLS.length; i++) {
      if (has(data.TOOLS[i].id)) done++;
    }

    countEl.textContent = done + " of " + data.TOOLS.length + " in your box";
  }

  function cardHtml(tool, have) {
    var youtube = "https://www.youtube.com/results?search_query=" + encodeURIComponent(tool.name + " car body repair");
    var reddit = "https://www.reddit.com/r/Autobody/search/?q=" + encodeURIComponent(tool.name) + "&restrict_sr=1&sort=relevance";

    return '<article class="card tool-card' + (have ? " is-have" : "") + '" id="' + tool.id + '">' +
      '<div class="tool-card-head">' +
        '<h3>' + esc(tool.name) + '</h3>' +
        '<span class="tag ' + (tool.need === "must" ? "tag-must" : "tag-nice") + '">' +
          (tool.need === "must" ? "Must have" : "Good to have") + '</span>' +
      '</div>' +

      '<p class="tool-does">' + esc(tool.does) + '</p>' +

      '<dl class="tool-facts">' +
        '<dt>Where you use it</dt><dd>' + esc(tool.where) + '</dd>' +
        '<dt>Shop tip</dt><dd>' + esc(tool.tip) + '</dd>' +
      '</dl>' +

      '<label class="have">' +
        '<input type="checkbox" data-key="tool-' + tool.id + '"' + (have ? " checked" : "") + '>' +
        '<span>I have this</span>' +
      '</label>' +

      '<div class="learn-buttons">' +
        '<a class="btn btn-play" href="' + youtube + '" target="_blank" rel="noopener">' +
          '<span class="btn-dot"></span>Watch on YouTube</a>' +
        '<a class="btn btn-reddit" href="' + reddit + '" target="_blank" rel="noopener">' +
          '<span class="btn-dot"></span>Search r/Autobody</a>' +
      '</div>' +
    '</article>';
  }

  function render() {
    var term = String(search.value || "").trim().toLowerCase();

    var shown = data.TOOLS.filter(function (tool) {
      var okGroup = filter === "all" || tool.group === filter;
      if (!okGroup) return false;
      if (!term) return true;
      var haystack = [tool.name, tool.does, tool.where, tool.tip].join(" ").toLowerCase();
      return haystack.indexOf(term) > -1;
    });

    if (!shown.length) {
      list.innerHTML = '<div class="card card-pad"><p class="card-sub">No tool matches that search. Try a word like socket, trim, tape, or light.</p></div>';
      updateCount();
      return;
    }

    list.innerHTML = shown.map(function (tool) {
      return cardHtml(tool, has(tool.id));
    }).join("");

    updateCount();
  }

  list.addEventListener("change", function (event) {
    if (!event.target.matches || !event.target.matches("input[data-key]")) return;

    var card = event.target.closest(".tool-card");
    if (card) card.classList.toggle("is-have", event.target.checked);

    try {
      if (event.target.checked) {
        localStorage.setItem(STORE + event.target.dataset.key, "1");
      } else {
        localStorage.removeItem(STORE + event.target.dataset.key);
      }
    } catch (e) {
      /* the tick still shows, it just is not saved */
    }

    updateCount();
  });

  if (search) search.addEventListener("input", render);

  if (filters) {
    filters.addEventListener("click", function (event) {
      var button = event.target.closest("[data-filter]");
      if (!button) return;

      filter = button.getAttribute("data-filter");

      var chips = filters.querySelectorAll("[data-filter]");
      for (var i = 0; i < chips.length; i++) {
        chips[i].setAttribute("aria-pressed", chips[i] === button ? "true" : "false");
      }

      render();
    });
  }

  render();
})();
