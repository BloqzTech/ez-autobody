/* EZ-AUTOBODY — remembers which boxes you ticked */

(function () {
  "use strict";

  var STORE = "ezautobody.v1.";

  function boxes(key) {
    return document.querySelectorAll('input[data-key="' + key + '"]');
  }

  function save(key, checked) {
    try {
      if (checked) {
        localStorage.setItem(STORE + key, "1");
      } else {
        localStorage.removeItem(STORE + key);
      }
    } catch (e) {
      /* private mode: ticking still works, it just is not saved */
    }
  }

  function restore() {
    var inputs = document.querySelectorAll("input[data-key]");
    for (var i = 0; i < inputs.length; i++) {
      var input = inputs[i];
      var key = input.dataset.key;
      var stored = null;
      try {
        stored = localStorage.getItem(STORE + key);
      } catch (e) {
        stored = null;
      }
      input.checked = stored === "1";
    }
  }

  function updateCounts() {
    var guides = document.querySelectorAll(".guide");
    for (var i = 0; i < guides.length; i++) {
      var guide = guides[i];
      var list = guide.querySelectorAll(".steps input[type=checkbox]");
      var out = guide.querySelector(".js-count");
      var done = 0;
      for (var j = 0; j < list.length; j++) {
        if (list[j].checked) done++;
      }
      if (out && list.length) {
        out.textContent = done + " of " + list.length + " done";
      }
      guide.classList.toggle("is-done", list.length > 0 && done === list.length);
    }

    var card = document.querySelector(".preflight-card");
    if (card) {
      var check = card.querySelectorAll(".checklist input[type=checkbox]");
      var doneCard = 0;
      for (var k = 0; k < check.length; k++) {
        if (check[k].checked) doneCard++;
      }
      var cardOut = card.querySelector(".js-count");
      if (cardOut) {
        cardOut.textContent = doneCard + " of " + check.length + " done";
      }
      card.classList.toggle("is-done", doneCard === check.length);
    }
  }

  document.addEventListener("change", function (event) {
    var input = event.target;
    if (!input.matches || !input.matches("input[data-key]")) return;

    var key = input.dataset.key;
    var checked = input.checked;

    save(key, checked);

    var twins = boxes(key);
    for (var i = 0; i < twins.length; i++) {
      twins[i].checked = checked;
    }

    updateCounts();
  });

  restore();
  updateCounts();
})();


/* EZ-AUTOBODY — hamburger menu */

(function () {
  "use strict";

  var openBtn = document.querySelector("[data-menu-open]");
  var menu = document.getElementById("site-menu");
  var scrim = document.querySelector(".menu-scrim");

  if (!openBtn || !menu || !scrim) return;

  function setOpen(open) {
    var wasOpen = menu.classList.contains("is-open");

    menu.classList.toggle("is-open", open);
    scrim.classList.toggle("is-open", open);
    document.body.classList.toggle("is-menu-open", open);
    openBtn.setAttribute("aria-expanded", open ? "true" : "false");

    if (open && !wasOpen) {
      var first = menu.querySelector("a");
      if (first) first.focus();
    } else if (!open && wasOpen) {
      openBtn.focus();
    }
  }

  openBtn.addEventListener("click", function () {
    setOpen(!menu.classList.contains("is-open"));
  });

  var closers = document.querySelectorAll("[data-menu-close]");
  for (var i = 0; i < closers.length; i++) {
    closers[i].addEventListener("click", function () {
      setOpen(false);
    });
  }

  var links = menu.querySelectorAll("a");
  for (var j = 0; j < links.length; j++) {
    links[j].addEventListener("click", function () {
      setOpen(false);
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" || event.key === "Esc") setOpen(false);
  });
})();
