/* EZ-AUTOBODY — browse vehicles by make, model, and years */

(function () {
  "use strict";

  var data = window.EZVehicles;
  var browse = document.getElementById("browse");
  var search = document.getElementById("q");
  var dialog = document.getElementById("add-vehicle");
  var form = document.getElementById("add-vehicle-form");

  if (!data || !browse || !search) return;

  function esc(text) {
    return String(text == null ? "" : text).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  function href(vehicle) {
    return "vehicle.html?v=" + encodeURIComponent(vehicle.id);
  }

  function searchText(vehicle) {
    return (vehicle.make + " " + vehicle.model + " " + vehicle.years).toLowerCase();
  }

  function renderSearch(term) {
    var hits = data.vehicles().filter(function (vehicle) {
      return searchText(vehicle).indexOf(term) > -1;
    });

    if (!hits.length) {
      browse.innerHTML = '<div class="card card-pad"><p class="card-sub">No car matches that search. Try a make like Ford, or tap Add vehicle to add your own.</p></div>';
      return;
    }

    var rows = hits.map(function (vehicle) {
      return '<a class="hit" href="' + href(vehicle) + '">' +
        '<span><strong>' + esc(vehicle.make) + " " + esc(vehicle.model) + '</strong>' +
        '<span>' + esc(vehicle.years) + '</span></span>' +
        '<span class="go">Open</span></a>';
    }).join("");

    browse.innerHTML = '<div class="card">' + rows + '</div>';
  }

  function renderMakes() {
    var html = data.MAKES.map(function (make) {
      var models = make.models.map(function (model) {
        var years = model.years.map(function (years) {
          return '<a class="yr" href="' + href({
            id: data.vehicleId(make.id, model.id, years)
          }) + '">' + esc(years) + '</a>';
        }).join("");

        return '<div class="model-row"><h4>' + esc(model.name) + '</h4>' +
          '<div class="years">' + years + '</div></div>';
      }).join("");

      return '<details class="card make">' +
        '<summary><span class="make-name">' + esc(make.name) + '</span>' +
        '<span class="count">' + make.models.length + ' models</span></summary>' +
        '<div class="make-body">' + models + '</div></details>';
    }).join("");

    var custom = data.vehicles().filter(function (vehicle) {
      return vehicle.custom;
    });

    if (custom.length) {
      html += '<div class="section-head" style="margin-top:26px"><h2>Your cars</h2>' +
        '<span class="count">' + custom.length + '</span></div>' +
        '<div class="card">' + custom.map(function (vehicle) {
          return '<a class="hit" href="' + href(vehicle) + '">' +
            '<span><strong>' + esc(vehicle.make) + " " + esc(vehicle.model) + '</strong>' +
            '<span>' + esc(vehicle.years) + '</span></span>' +
            '<span class="go">Open</span></a>';
        }).join("") + '</div>';
    }

    browse.innerHTML = html;
  }

  function render() {
    var term = String(search.value || "").trim().toLowerCase();
    if (term) {
      renderSearch(term);
    } else {
      renderMakes();
    }
  }

  search.addEventListener("input", render);

  var openBtn = document.getElementById("add-vehicle-open");
  if (openBtn && dialog && dialog.showModal) {
    openBtn.addEventListener("click", function () {
      dialog.showModal();
    });
  }

  var closeBtns = document.querySelectorAll("[data-close-add]");
  for (var i = 0; i < closeBtns.length; i++) {
    closeBtns[i].addEventListener("click", function () {
      if (dialog) dialog.close();
    });
  }

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var fields = form.elements;
      var make = fields.make.value;
      var model = fields.model.value;
      var years = fields.years.value;
      var panel = fields.panel.value;
      var clip = fields.clip.value;
      var tool = fields.tool.value;
      var notes = fields.notes.value;

      var vehicle = data.addVehicle(make, model, years);
      if (!vehicle) return;

      if (panel) {
        var changes = {};
        if (clip.trim()) {
          changes.clips = [{ name: clip.trim(), size: "", where: "", photo: "" }];
        }
        if (tool.trim()) changes.exteriorTools = tool.trim();
        if (notes.trim()) changes.tips = notes.trim();
        if (Object.keys(changes).length) data.update(vehicle.id, panel, changes);
      }

      if (dialog) dialog.close();
      render();

      var target = "vehicle.html?v=" + encodeURIComponent(vehicle.id);
      if (panel) target += "#" + panel;
      window.location.href = target;
    });
  }

  render();
})();
