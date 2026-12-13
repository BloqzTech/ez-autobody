/* EZ-AUTOBODY — clips and fasteners page */

(function () {
  "use strict";

  var data = window.EZClips;
  var list = document.getElementById("clips");
  if (!data || !list) return;

  var search = document.getElementById("q");
  var chips = document.getElementById("chooser-chips");
  var result = document.getElementById("chooser-result");
  var fileInput = document.getElementById("clip-photo-file");
  var flashEl = document.getElementById("flash");

  var PHOTO_KEY = "ezautobody.clipPhotos.v1";
  var photoTarget = "";
  var flashTimer = 0;

  function esc(text) {
    return String(text == null ? "" : text).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  function flash(message) {
    if (!flashEl) return;
    flashEl.textContent = message;
    window.clearTimeout(flashTimer);
    flashTimer = window.setTimeout(function () {
      flashEl.textContent = "";
    }, 3500);
  }

  function loadPhotos() {
    var raw = null;
    try {
      raw = localStorage.getItem(PHOTO_KEY);
    } catch (e) {
      raw = null;
    }
    if (!raw) return {};
    try {
      var map = JSON.parse(raw);
      return map && typeof map === "object" ? map : {};
    } catch (e) {
      return {};
    }
  }

  function savePhotos(map) {
    try {
      localStorage.setItem(PHOTO_KEY, JSON.stringify(map));
      return true;
    } catch (e) {
      return false;
    }
  }

  function setPhoto(id, url) {
    var map = loadPhotos();
    map[id] = url;
    return savePhotos(map);
  }

  function clearPhoto(id) {
    var map = loadPhotos();
    delete map[id];
    return savePhotos(map);
  }

  function shrink(file, done) {
    var reader = new FileReader();

    reader.onload = function () {
      var img = new Image();

      img.onload = function () {
        var max = 900;
        var longest = Math.max(img.width, img.height);
        var scale = longest > max ? max / longest : 1;
        var canvas = document.createElement("canvas");

        canvas.width = Math.max(1, Math.round(img.width * scale));
        canvas.height = Math.max(1, Math.round(img.height * scale));
        canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);

        done(canvas.toDataURL("image/jpeg", 0.72));
      };

      img.onerror = function () {
        flash("That photo could not be read. Try another one.");
      };

      img.src = reader.result;
    };

    reader.onerror = function () {
      flash("That photo could not be read. Try another one.");
    };

    reader.readAsDataURL(file);
  }

  function photoHtml(clip, photos) {
    var url = photos[clip.id];

    if (url) {
      return '<div class="photo-slot">' +
        '<img src="' + url + '" alt="Photo of a ' + esc(clip.name) + '">' +
        '<button type="button" data-photo-remove="' + clip.id + '" aria-label="Remove photo">&#215;</button>' +
      '</div>';
    }

    return '<button class="photo-slot" type="button" data-photo-add="' + clip.id + '">' +
      'Add a photo<span>Tap to take one on the job</span>' +
    '</button>';
  }

  function stepsHtml(clip) {
    return '<ol class="plain-steps plain-steps-tight">' + clip.steps.map(function (step) {
      return '<li>' + esc(step) + '</li>';
    }).join("") + '</ol>';
  }

  function cardHtml(clip, photos) {
    var topic = clip.name + " clip removal";
    var youtube = "https://www.youtube.com/results?search_query=" + encodeURIComponent(topic);
    var reddit = "https://www.reddit.com/r/Autobody/search/?q=" + encodeURIComponent(clip.name + " clip") + "&restrict_sr=1&sort=relevance";

    return '<article class="card clip-card" id="' + clip.id + '">' +
      '<div class="clip-card-head">' +
        '<h2>' + esc(clip.name) + '<span class="alias">' + esc(clip.alias) + '</span></h2>' +
        '<span class="tag ' + (clip.reuseKind === "reuse" ? "tag-reuse" : "tag-replace") + '">' +
          esc(clip.reuseLabel) + '</span>' +
      '</div>' +

      '<div class="clip-card-body">' +
        '<div class="clip-media">' + photoHtml(clip, photos) + '</div>' +
        '<dl class="clip-facts">' +
          '<dt>What it looks like</dt><dd>' + esc(clip.looks) + '</dd>' +
          '<dt>Where it is used</dt><dd>' + esc(clip.used) + '</dd>' +
          '<dt>Best tool</dt><dd>' + esc(clip.tool) + '</dd>' +
        '</dl>' +
      '</div>' +

      '<div>' +
        '<h3 class="block-title">Step by step</h3>' + stepsHtml(clip) +
      '</div>' +

      '<div class="watch-out">' +
        '<h3>Watch Out</h3>' +
        '<p>' + esc(clip.watch) + '</p>' +
      '</div>' +

      '<p class="reuse-line"><strong>Reuse or replace?</strong> ' + esc(clip.reuse) + '</p>' +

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
    var photos = loadPhotos();

    var shown = data.CLIPS.filter(function (clip) {
      if (!term) return true;
      var haystack = [clip.name, clip.alias, clip.looks, clip.used, clip.tool, clip.short].join(" ").toLowerCase();
      return haystack.indexOf(term) > -1;
    });

    if (!shown.length) {
      list.innerHTML = '<div class="card card-pad"><p class="card-sub">No clip matches that search. Try a word like pin, tree, screw, nut, or tape.</p></div>';
      return;
    }

    list.innerHTML = shown.map(function (clip) {
      return cardHtml(clip, photos);
    }).join("");
  }

  function choose(id) {
    var clip = data.find(id);
    if (!clip || !chips || !result) return;

    var buttons = chips.querySelectorAll("[data-choose]");
    for (var i = 0; i < buttons.length; i++) {
      var isThis = buttons[i].getAttribute("data-choose") === id;
      buttons[i].setAttribute("aria-pressed", isThis ? "true" : "false");
    }

    result.innerHTML = '<strong>Best tool for a ' + esc(clip.name) + '</strong>' +
      '<p>' + esc(clip.tool) + '</p>' +
      '<a href="#' + clip.id + '">See the card</a>';
  }

  if (chips) {
    chips.innerHTML = data.CLIPS.map(function (clip) {
      return '<button class="chip" type="button" data-choose="' + clip.id + '" aria-pressed="false">' +
        esc(clip.short) + '</button>';
    }).join("");

    chips.addEventListener("click", function (event) {
      var button = event.target.closest("[data-choose]");
      if (button) choose(button.getAttribute("data-choose"));
    });
  }

  if (search) {
    search.addEventListener("input", render);
  }

  list.addEventListener("click", function (event) {
    var add = event.target.closest("[data-photo-add]");
    if (add) {
      photoTarget = add.getAttribute("data-photo-add");
      if (fileInput) fileInput.click();
      return;
    }

    var remove = event.target.closest("[data-photo-remove]");
    if (remove) {
      clearPhoto(remove.getAttribute("data-photo-remove"));
      render();
    }
  });

  if (fileInput) {
    fileInput.addEventListener("change", function () {
      var file = fileInput.files && fileInput.files[0];
      fileInput.value = "";
      if (!file) return;

      shrink(file, function (url) {
        if (!setPhoto(photoTarget, url)) {
          flash("No room left on this device for that photo. Try a smaller one.");
          return;
        }
        render();
        flash("Photo added.");
      });
    });
  }

  render();
})();
