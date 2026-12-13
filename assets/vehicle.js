/* EZ-AUTOBODY — one vehicle, one tab per panel */

(function () {
  "use strict";

  var data = window.EZVehicles;
  var root = document.getElementById("vehicle-root");
  if (!data || !root) return;

  var flashEl = document.getElementById("flash");
  var fileInput = document.getElementById("panel-file");
  var clipDialog = document.getElementById("clip-dialog");
  var clipForm = document.getElementById("clip-form");
  var clipTitle = document.getElementById("clip-title");

  var params = new URLSearchParams(window.location.search);
  var vehicle = data.findVehicle(params.get("v") || "");
  var panelId = (window.location.hash || "").replace("#", "");
  if (!data.panelById(panelId)) panelId = data.PANELS[0].id;

  var clipIndex = -1;
  var photoClip = -1;
  var flashTimer = 0;

  var TITLES = {
    exteriorTools: "Tools to use: outside",
    interiorTools: "Tools to use: inside",
    steps: "Removal steps, one per line",
    warnings: "Special warnings",
    repairReplace: "Repair or replace?",
    reassembly: "Reassembly notes",
    tips: "My shop tips",
    source: "Source link"
  };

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

  if (!vehicle) {
    root.innerHTML = '<div class="card card-pad">' +
      '<h2>Vehicle not found</h2>' +
      '<p class="card-sub">That link points at a car we do not have. Pick one from the list, or add your own.</p>' +
      '<p style="margin-top:14px"><a class="btn btn-primary" href="vehicles.html">Browse vehicles</a></p>' +
      '</div>';
    return;
  }

  function badge(verified) {
    return verified
      ? '<span class="badge badge-verified">Verified</span>'
      : '<span class="badge badge-draft">Unverified</span>';
  }

  function stepsList(value) {
    var lines = String(value).split(/\r?\n/).map(function (line) {
      return line.trim();
    }).filter(function (line) {
      return line.length > 0;
    });

    return '<ol class="plain-steps">' + lines.map(function (line) {
      return '<li>' + esc(line) + '</li>';
    }).join("") + '</ol>';
  }

  function emptyButton(key) {
    return '<button class="empty" type="button" data-edit="' + key + '">Not added yet. Tap to add.</button>';
  }

  function fieldWrap(key, title, hint, body) {
    return '<div class="field">' +
      '<div class="field-head">' +
        '<span class="field-title">' + esc(title) + '</span>' +
        '<button class="edit-btn" type="button" data-edit="' + key + '">Edit</button>' +
      '</div>' +
      '<div class="field-body" data-body="' + key + '">' +
        '<p class="field-hint">' + esc(hint) + '</p>' + body +
      '</div>' +
    '</div>';
  }

  function textField(key, title, hint, rec, asList) {
    var value = String(rec[key] || "").trim();
    var body = value
      ? (asList ? stepsList(value) : '<p class="field-text">' + esc(value) + '</p>')
      : emptyButton(key);

    return fieldWrap(key, title, hint, body);
  }

  function sourceField(rec) {
    var label = String(rec.sourceLabel || "").trim();
    var url = String(rec.sourceUrl || "").trim();
    var body;

    if (label || url) {
      body = '<p class="field-text">' + (label ? esc(label) : "Source") + '</p>' +
        (/^https?:\/\//i.test(url)
          ? '<p style="margin-top:6px"><a class="btn btn-sm" href="' + esc(url) + '" target="_blank" rel="noopener">Open the source</a></p>'
          : (url ? '<p class="field-text" style="margin-top:6px">' + esc(url) + '</p>' : ''));
    } else {
      body = emptyButton("source");
    }

    return fieldWrap("source", "Source link", "OEM procedure, I-CAR, or another page you trust.", body);
  }

  function clipsBlock(rec) {
    var rows = rec.clips.map(function (clip, index) {
      var thumb = clip.photo
        ? '<img src="' + clip.photo + '" alt="Clip photo">'
        : '<span>Add photo</span>';

      return '<div class="clip">' +
        '<button class="clip-photo" type="button" data-clip-photo="' + index + '" aria-label="Add a photo of this clip">' + thumb + '</button>' +
        '<div class="clip-body">' +
          '<dl>' +
            '<dt>Name</dt><dd>' + (clip.name ? esc(clip.name) : "Not added yet") + '</dd>' +
            '<dt>Size</dt><dd>' + (clip.size ? esc(clip.size) : "Not added yet") + '</dd>' +
            '<dt>Where used</dt><dd>' + (clip.where ? esc(clip.where) : "Not added yet") + '</dd>' +
          '</dl>' +
          '<div class="clip-actions">' +
            '<button class="edit-btn" type="button" data-clip-edit="' + index + '">Edit</button>' +
            '<button class="edit-btn" type="button" data-clip-remove="' + index + '">Remove</button>' +
          '</div>' +
        '</div>' +
      '</div>';
    }).join("");

    return '<div class="field">' +
      '<div class="field-head">' +
        '<span class="field-title">Clips and fasteners</span>' +
        '<button class="edit-btn" type="button" data-clip-add="1">Add</button>' +
      '</div>' +
      '<div class="field-body">' +
        '<p class="field-hint">A clip is a small plastic or metal part that holds a panel to the car.</p>' +
        (rec.clips.length
          ? '<div class="clips">' + rows + '</div>'
          : '<button class="empty" type="button" data-clip-add="1">Not added yet. Tap to add.</button>') +
      '</div>' +
    '</div>';
  }

  function photosBlock(rec) {
    var thumbs = rec.photos.map(function (photo, index) {
      return '<div class="photo">' +
        '<img src="' + photo + '" alt="Job photo ' + (index + 1) + '">' +
        '<button type="button" data-photo-remove="' + index + '" aria-label="Remove photo">&#215;</button>' +
      '</div>';
    }).join("");

    return '<div class="field">' +
      '<div class="field-head">' +
        '<span class="field-title">Photos of this panel</span>' +
        '<button class="edit-btn" type="button" data-photo-add="1">Add photo</button>' +
      '</div>' +
      '<div class="field-body">' +
        '<p class="field-hint">Snap the clips, hidden screws, and damage while the panel is off.</p>' +
        (rec.photos.length
          ? '<div class="photos">' + thumbs + '</div>'
          : '<button class="empty" type="button" data-photo-add="1">Not added yet. Tap to add.</button>') +
      '</div>' +
    '</div>';
  }

  function linksBlock(panel) {
    var topic = vehicle.years + " " + vehicle.make + " " + vehicle.model + " " + panel.name + " removal";
    var youtube = "https://www.youtube.com/results?search_query=" + encodeURIComponent(topic);
    var reddit = "https://www.reddit.com/r/Autobody/search/?q=" + encodeURIComponent(topic) + "&restrict_sr=1&sort=relevance";
    var oem = "https://www.google.com/search?q=" + encodeURIComponent(vehicle.make + " " + vehicle.model + " OEM body repair procedure " + panel.name);

    return '<div class="field">' +
      '<div class="field-head"><span class="field-title">Watch and read</span></div>' +
      '<div class="field-body">' +
        '<div class="link-row">' +
          '<a class="btn btn-play" href="' + youtube + '" target="_blank" rel="noopener"><span class="btn-dot"></span>YouTube search</a>' +
          '<a class="btn btn-reddit" href="' + reddit + '" target="_blank" rel="noopener"><span class="btn-dot"></span>r/Autobody search</a>' +
          '<a class="btn" href="' + oem + '" target="_blank" rel="noopener">OEM repair info</a>' +
        '</div>' +
        '<p class="field-hint">Each button opens a search. Pick a result that matches your exact car.</p>' +
      '</div>' +
    '</div>';
  }

  function panelHtml() {
    var panel = data.panelById(panelId);
    var rec = data.panelGet(vehicle.id, panelId);

    return '<section class="card card-pad panel-card">' +
      '<div class="verify">' +
        '<div>' +
          '<h2>' + esc(panel.name) + '</h2>' +
          '<p class="card-sub">' + esc(panel.about) + '</p>' +
        '</div>' +
        '<div class="verify-side">' +
          badge(rec.verified) +
          '<button class="edit-btn" type="button" data-verify="1">' +
            (rec.verified ? "Mark unverified" : "Mark verified") +
          '</button>' +
        '</div>' +
      '</div>' +

      '<div class="panel-fields">' +
        clipsBlock(rec) +
        textField("exteriorTools", "Tools to use: outside", "Tools that work from the outside of the car.", rec, false) +
        textField("interiorTools", "Tools to use: inside", "Tools that work behind trim, inside the door, or in the trunk.", rec, false) +
        textField("steps", "Removal steps for this car", "One step per line. It shows as a numbered list.", rec, true) +
        textField("warnings", "Special warnings", "Sensors, radar, cameras, airbags, aluminum, or high-strength steel.", rec, false) +
        textField("repairReplace", "Repair or replace?", "When to fix the part, and when to get a new one.", rec, false) +
        textField("reassembly", "Reassembly notes", "Torque specs if you have them, and the gap checks.", rec, false) +
        sourceField(rec) +
        textField("tips", "My shop tips", "What worked, what fought back, and what you would do again.", rec, false) +
        photosBlock(rec) +
        linksBlock(panel) +
      '</div>' +
    '</section>';
  }

  function renderSlot() {
    var slot = document.getElementById("panel-slot");
    if (slot) slot.innerHTML = panelHtml();
  }

  function render() {
    var tabs = data.PANELS.map(function (panel) {
      var current = panel.id === panelId;
      return '<a class="ptab" href="#' + panel.id + '" data-tab="' + panel.id + '"' +
        (current ? ' aria-current="true"' : "") + '>' + esc(panel.short) + '</a>';
    }).join("");

    root.innerHTML =
      '<div class="page-intro">' +
        '<p class="crumb"><a href="vehicles.html">Vehicles</a> / ' + esc(vehicle.make) + '</p>' +
        '<h1>' + esc(vehicle.years) + ' ' + esc(vehicle.make) + ' ' + esc(vehicle.model) + '</h1>' +
        '<p class="dek">Ten panels. Tap a tab to see your notes for that panel. Every field starts blank until you add it.</p>' +
      '</div>' +
      '<div class="banner"><strong>Heads up.</strong> Always check the OEM repair procedure for this exact car before starting.</div>' +
      '<nav class="ptabs" aria-label="Panels">' + tabs + '</nav>' +
      '<div id="panel-slot"></div>';

    renderSlot();
  }

  function actions(key) {
    return '<div class="field-actions">' +
      '<button class="btn btn-save btn-sm" type="button" data-save="' + key + '">Save</button>' +
      '<button class="btn btn-ghost btn-sm" type="button" data-cancel="1">Cancel</button>' +
    '</div>';
  }

  function startEdit(key) {
    var body = root.querySelector('[data-body="' + key + '"]');
    if (!body) return;

    var rec = data.panelGet(vehicle.id, panelId);

    if (key === "source") {
      body.innerHTML =
        '<label class="edit-label">Where it came from' +
          '<input class="field-input" id="edit-source-label" value="' + esc(rec.sourceLabel) + '" placeholder="OEM procedure, I-CAR, or other">' +
        '</label>' +
        '<label class="edit-label">Web address' +
          '<input class="field-input" id="edit-source-url" value="' + esc(rec.sourceUrl) + '" placeholder="https://">' +
        '</label>' +
        actions(key);
    } else {
      body.innerHTML =
        '<label class="edit-label">' + esc(TITLES[key] || "Your note") +
          '<textarea class="field-input" rows="6" id="edit-input">' + esc(rec[key]) + '</textarea>' +
        '</label>' +
        actions(key);
    }

    var input = body.querySelector("textarea, input");
    if (input) input.focus();
  }

  function saveEdit(key) {
    var body = root.querySelector('[data-body="' + key + '"]');
    if (!body) return;

    var patch = {};

    if (key === "source") {
      patch.sourceLabel = body.querySelector("#edit-source-label").value.trim();
      patch.sourceUrl = body.querySelector("#edit-source-url").value.trim();
    } else {
      patch[key] = body.querySelector("textarea").value.trim();
    }

    if (!data.update(vehicle.id, panelId, patch)) {
      flash("No room left on this device to save that.");
      return;
    }

    renderSlot();
    flash("Saved.");
  }

  root.addEventListener("click", function (event) {
    var target = event.target;
    var node;

    node = target.closest("[data-edit]");
    if (node) {
      startEdit(node.getAttribute("data-edit"));
      return;
    }

    node = target.closest("[data-save]");
    if (node) {
      saveEdit(node.getAttribute("data-save"));
      return;
    }

    if (target.closest("[data-cancel]")) {
      renderSlot();
      return;
    }

    if (target.closest("[data-verify]")) {
      data.toggleVerified(vehicle.id, panelId);
      renderSlot();
      return;
    }

    if (target.closest("[data-clip-add]")) {
      openClip(-1);
      return;
    }

    node = target.closest("[data-clip-edit]");
    if (node) {
      openClip(parseInt(node.getAttribute("data-clip-edit"), 10));
      return;
    }

    node = target.closest("[data-clip-remove]");
    if (node) {
      data.removeClip(vehicle.id, panelId, parseInt(node.getAttribute("data-clip-remove"), 10));
      renderSlot();
      return;
    }

    if (target.closest("[data-photo-add]")) {
      photoClip = -1;
      pickPhoto();
      return;
    }

    node = target.closest("[data-clip-photo]");
    if (node) {
      photoClip = parseInt(node.getAttribute("data-clip-photo"), 10);
      pickPhoto();
      return;
    }

    node = target.closest("[data-photo-remove]");
    if (node) {
      data.removePhoto(vehicle.id, panelId, parseInt(node.getAttribute("data-photo-remove"), 10));
      renderSlot();
    }
  });

  function pickPhoto() {
    if (fileInput) fileInput.click();
  }

  function shrink(file, done) {
    var reader = new FileReader();

    reader.onload = function () {
      var img = new Image();

      img.onload = function () {
        var max = 1100;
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

  if (fileInput) {
    fileInput.addEventListener("change", function () {
      var file = fileInput.files && fileInput.files[0];
      fileInput.value = "";
      if (!file) return;

      shrink(file, function (url) {
        var ok;

        if (photoClip >= 0) {
          ok = data.setClipPhoto(vehicle.id, panelId, photoClip, url);
        } else {
          ok = data.addPhoto(vehicle.id, panelId, url);
        }

        photoClip = -1;

        if (!ok) {
          flash("No room left on this device for that photo. Try a smaller one.");
          return;
        }

        renderSlot();
        flash("Photo added.");
      });
    });
  }

  function openClip(index) {
    if (!clipDialog || !clipForm) return;

    clipIndex = typeof index === "number" ? index : -1;

    var rec = data.panelGet(vehicle.id, panelId);
    var clip = clipIndex >= 0 && rec.clips[clipIndex]
      ? rec.clips[clipIndex]
      : { name: "", size: "", where: "" };

    clipForm.elements.name.value = clip.name || "";
    clipForm.elements.size.value = clip.size || "";
    clipForm.elements.where.value = clip.where || "";

    if (clipTitle) {
      clipTitle.textContent = clipIndex >= 0 ? "Edit clip or fastener" : "Add clip or fastener";
    }

    clipDialog.showModal();
  }

  if (clipForm) {
    clipForm.addEventListener("submit", function (event) {
      event.preventDefault();

      var values = {
        name: clipForm.elements.name.value,
        size: clipForm.elements.size.value,
        where: clipForm.elements.where.value
      };

      var ok = clipIndex >= 0
        ? data.saveClip(vehicle.id, panelId, clipIndex, values)
        : data.addClip(vehicle.id, panelId, values);

      if (!ok) {
        flash("No room left on this device to save that.");
        return;
      }

      clipDialog.close();
      renderSlot();
    });
  }

  var clipCancel = document.querySelector("[data-clip-cancel]");
  if (clipCancel && clipDialog) {
    clipCancel.addEventListener("click", function () {
      clipDialog.close();
    });
  }

  window.addEventListener("hashchange", function () {
    var next = (window.location.hash || "").replace("#", "");
    if (!data.panelById(next)) return;

    panelId = next;

    var tabs = root.querySelectorAll("[data-tab]");
    for (var i = 0; i < tabs.length; i++) {
      if (tabs[i].getAttribute("data-tab") === panelId) {
        tabs[i].setAttribute("aria-current", "true");
      } else {
        tabs[i].removeAttribute("aria-current");
      }
    }

    renderSlot();
  });

  render();
})();
