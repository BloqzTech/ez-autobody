/* EZ-AUTOBODY — vehicles, panels, and the notes you save on this device */

window.EZVehicles = (function () {
  "use strict";

  var KEY = "ezautobody.vehicles.v1";

  var PANELS = [
    { id: "front-bumper", name: "Front Bumper", short: "Front Bumper", about: "The plastic shell on the front of the car." },
    { id: "rear-bumper", name: "Rear Bumper", short: "Rear Bumper", about: "The plastic shell on the back of the car." },
    { id: "hood", name: "Hood", short: "Hood", about: "The metal lid over the engine." },
    { id: "fender", name: "Fender", short: "Fender", about: "The panel around the wheel, up to the hood." },
    { id: "door", name: "Door", short: "Door", about: "The door shell and the outer door skin." },
    { id: "quarter-panel", name: "Quarter Panel", short: "Quarter", about: "The panel over the rear wheel. It is welded on most cars." },
    { id: "trunk-liftgate", name: "Trunk / Liftgate", short: "Trunk", about: "The lid on a trunk, or the big lid on an SUV." },
    { id: "roof", name: "Roof", short: "Roof", about: "The panel over the cab. It is welded on most cars." },
    { id: "rocker", name: "Rocker", short: "Rocker", about: "The panel under the doors, between the wheels." },
    { id: "lights", name: "Lights", short: "Lights", about: "The headlights, tail lights, and small marker lights." }
  ];

  var MAKES = [
    {
      id: "ford",
      name: "Ford",
      models: [
        { id: "f-150", name: "F-150", years: ["2021-2024", "2015-2020", "2009-2014"] },
        { id: "explorer", name: "Explorer", years: ["2020-2024", "2011-2019"] },
        { id: "escape", name: "Escape", years: ["2020-2024", "2013-2019"] },
        { id: "mustang", name: "Mustang", years: ["2015-2024", "2005-2014"] }
      ]
    },
    {
      id: "chevrolet",
      name: "Chevrolet",
      models: [
        { id: "silverado-1500", name: "Silverado 1500", years: ["2019-2024", "2014-2018"] },
        { id: "equinox", name: "Equinox", years: ["2018-2024", "2010-2017"] },
        { id: "malibu", name: "Malibu", years: ["2016-2024", "2008-2015"] },
        { id: "tahoe", name: "Tahoe", years: ["2021-2024", "2015-2020"] }
      ]
    },
    {
      id: "toyota",
      name: "Toyota",
      models: [
        { id: "camry", name: "Camry", years: ["2018-2024", "2012-2017"] },
        { id: "rav4", name: "RAV4", years: ["2019-2024", "2013-2018"] },
        { id: "tacoma", name: "Tacoma", years: ["2016-2024", "2005-2015"] },
        { id: "corolla", name: "Corolla", years: ["2020-2024", "2014-2019"] }
      ]
    },
    {
      id: "honda",
      name: "Honda",
      models: [
        { id: "civic", name: "Civic", years: ["2022-2024", "2016-2021"] },
        { id: "accord", name: "Accord", years: ["2018-2024", "2013-2017"] },
        { id: "cr-v", name: "CR-V", years: ["2017-2024", "2012-2016"] },
        { id: "pilot", name: "Pilot", years: ["2016-2024", "2009-2015"] }
      ]
    },
    {
      id: "nissan",
      name: "Nissan",
      models: [
        { id: "altima", name: "Altima", years: ["2019-2024", "2013-2018"] },
        { id: "rogue", name: "Rogue", years: ["2021-2024", "2014-2020"] },
        { id: "frontier", name: "Frontier", years: ["2022-2024", "2005-2021"] },
        { id: "sentra", name: "Sentra", years: ["2020-2024", "2013-2019"] }
      ]
    },
    {
      id: "dodge-ram",
      name: "Dodge / Ram",
      models: [
        { id: "ram-1500", name: "Ram 1500", years: ["2019-2024", "2009-2018"] },
        { id: "charger", name: "Charger", years: ["2011-2024"] },
        { id: "durango", name: "Durango", years: ["2011-2024"] },
        { id: "grand-caravan", name: "Grand Caravan", years: ["2008-2020"] }
      ]
    }
  ];

  function slug(text) {
    return String(text)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }

  function vehicleId(makeId, modelId, years) {
    return makeId + "--" + modelId + "--" + slug(years);
  }

  function blankPanel() {
    return {
      verified: false,
      clips: [],
      exteriorTools: "",
      interiorTools: "",
      steps: "",
      warnings: "",
      repairReplace: "",
      reassembly: "",
      sourceLabel: "",
      sourceUrl: "",
      tips: "",
      photos: []
    };
  }

  function loadState() {
    var raw = null;
    var state = null;

    try {
      raw = localStorage.getItem(KEY);
    } catch (e) {
      raw = null;
    }

    if (raw) {
      try {
        state = JSON.parse(raw);
      } catch (e) {
        state = null;
      }
    }

    if (!state || typeof state !== "object") state = {};
    if (!Array.isArray(state.custom)) state.custom = [];
    if (!state.records || typeof state.records !== "object") state.records = {};

    return state;
  }

  function saveState(state) {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
      return true;
    } catch (e) {
      return false;
    }
  }

  function vehicles() {
    var list = [];
    var make;
    var model;
    var i;
    var j;
    var k;

    for (i = 0; i < MAKES.length; i++) {
      make = MAKES[i];
      for (j = 0; j < make.models.length; j++) {
        model = make.models[j];
        for (k = 0; k < model.years.length; k++) {
          list.push({
            id: vehicleId(make.id, model.id, model.years[k]),
            makeId: make.id,
            make: make.name,
            model: model.name,
            years: model.years[k],
            custom: false
          });
        }
      }
    }

    var state = loadState();
    for (i = 0; i < state.custom.length; i++) {
      list.push(state.custom[i]);
    }

    return list;
  }

  function findVehicle(id) {
    var list = vehicles();
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) return list[i];
    }
    return null;
  }

  function addVehicle(make, model, years) {
    var makeText = String(make || "").trim();
    var modelText = String(model || "").trim();
    var yearsText = String(years || "").trim();

    if (!makeText || !modelText) return null;
    if (!yearsText) yearsText = "Years not set";

    var id = "custom--" + slug(makeText) + "--" + slug(modelText) + "--" + slug(yearsText);
    var state = loadState();
    var found = null;

    for (var i = 0; i < state.custom.length; i++) {
      if (state.custom[i].id === id) found = state.custom[i];
    }

    if (!found) {
      found = {
        id: id,
        makeId: "custom",
        make: makeText,
        model: modelText,
        years: yearsText,
        custom: true
      };
      state.custom.push(found);
      saveState(state);
    }

    return found;
  }

  function panelById(id) {
    for (var i = 0; i < PANELS.length; i++) {
      if (PANELS[i].id === id) return PANELS[i];
    }
    return null;
  }

  function panelGet(vid, pid) {
    var state = loadState();
    var vehicle = state.records[vid];
    var saved = vehicle && vehicle.panels ? vehicle.panels[pid] : null;
    var out = blankPanel();

    if (saved) {
      for (var key in out) {
        if (Object.prototype.hasOwnProperty.call(out, key) &&
            Object.prototype.hasOwnProperty.call(saved, key)) {
          out[key] = saved[key];
        }
      }
    }

    return out;
  }

  function panelSave(vid, pid, panelData) {
    var state = loadState();
    if (!state.records[vid]) state.records[vid] = { panels: {} };
    if (!state.records[vid].panels) state.records[vid].panels = {};
    state.records[vid].panels[pid] = panelData;
    return saveState(state);
  }

  function update(vid, pid, changes) {
    var panelData = panelGet(vid, pid);
    for (var key in changes) {
      if (Object.prototype.hasOwnProperty.call(changes, key)) {
        panelData[key] = changes[key];
      }
    }
    return panelSave(vid, pid, panelData) ? panelData : null;
  }

  function toggleVerified(vid, pid) {
    var panelData = panelGet(vid, pid);
    return update(vid, pid, { verified: !panelData.verified });
  }

  function addClip(vid, pid, clip) {
    var panelData = panelGet(vid, pid);
    panelData.clips = panelData.clips.concat([{
      name: String(clip.name || "").trim(),
      size: String(clip.size || "").trim(),
      where: String(clip.where || "").trim(),
      photo: ""
    }]);
    return panelSave(vid, pid, panelData);
  }

  function saveClip(vid, pid, index, clip) {
    var panelData = panelGet(vid, pid);
    if (index < 0 || index >= panelData.clips.length) return false;
    panelData.clips = panelData.clips.slice();
    panelData.clips[index] = {
      name: String(clip.name || "").trim(),
      size: String(clip.size || "").trim(),
      where: String(clip.where || "").trim(),
      photo: panelData.clips[index].photo || ""
    };
    return panelSave(vid, pid, panelData);
  }

  function removeClip(vid, pid, index) {
    var panelData = panelGet(vid, pid);
    var keep = [];
    for (var i = 0; i < panelData.clips.length; i++) {
      if (i !== index) keep.push(panelData.clips[i]);
    }
    panelData.clips = keep;
    return panelSave(vid, pid, panelData);
  }

  function setClipPhoto(vid, pid, index, photo) {
    var panelData = panelGet(vid, pid);
    if (index < 0 || index >= panelData.clips.length) return false;
    panelData.clips = panelData.clips.slice();
    panelData.clips[index].photo = photo;
    return panelSave(vid, pid, panelData);
  }

  function addPhoto(vid, pid, photo) {
    var panelData = panelGet(vid, pid);
    panelData.photos = panelData.photos.concat([photo]);
    return panelSave(vid, pid, panelData);
  }

  function removePhoto(vid, pid, index) {
    var panelData = panelGet(vid, pid);
    var keep = [];
    for (var i = 0; i < panelData.photos.length; i++) {
      if (i !== index) keep.push(panelData.photos[i]);
    }
    panelData.photos = keep;
    return panelSave(vid, pid, panelData);
  }

  function verifiedCount(vid) {
    var state = loadState();
    var vehicle = state.records[vid];
    var count = 0;
    if (vehicle && vehicle.panels) {
      for (var pid in vehicle.panels) {
        if (vehicle.panels[pid] && vehicle.panels[pid].verified) count++;
      }
    }
    return count;
  }

  return {
    KEY: KEY,
    PANELS: PANELS,
    MAKES: MAKES,
    slug: slug,
    vehicleId: vehicleId,
    vehicles: vehicles,
    findVehicle: findVehicle,
    addVehicle: addVehicle,
    panelById: panelById,
    panelGet: panelGet,
    update: update,
    toggleVerified: toggleVerified,
    addClip: addClip,
    saveClip: saveClip,
    removeClip: removeClip,
    setClipPhoto: setClipPhoto,
    addPhoto: addPhoto,
    removePhoto: removePhoto,
    verifiedCount: verifiedCount
  };
})();
