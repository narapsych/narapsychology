(function () {
  Array.prototype.forEach.call(document.querySelectorAll(".art__photo"), function (img) {
    var art = img.parentNode;
    var done = false;
    var reveal = function () { if (done) return; done = true; art.classList.remove("art--wait"); };
    var show = function () { art.classList.add("has-photo"); art.removeAttribute("aria-hidden"); img.hidden = false; reveal(); };
    if (img.complete && img.naturalWidth) show(); else { img.addEventListener("load", show); img.addEventListener("error", reveal); setTimeout(reveal, 2000); }
  });
})();
(function () {
  var menu = document.getElementById("menu");
  var menuBtn = document.getElementById("menu-btn");
  var closeBtn = document.getElementById("menu-close");
  if (!menu || !menuBtn || !closeBtn) return;
  var inertEls = Array.prototype.slice.call(document.querySelectorAll(".skip,.site-header,main,.site-footer"));
  function setInert(on) { inertEls.forEach(function (e) { if (on) e.setAttribute("inert", ""); else e.removeAttribute("inert"); }); }
  function openMenu() {
    setInert(true);
    menu.hidden = false;
    menuBtn.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    var first = menu.querySelector("a");
    if (first) first.focus();
  }
  function closeMenu() {
    if (menu.hidden) return;
    setInert(false);
    menu.hidden = true;
    menuBtn.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }
  menuBtn.addEventListener("click", openMenu);
  closeBtn.addEventListener("click", function () { closeMenu(); menuBtn.focus(); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !menu.hidden) { closeMenu(); menuBtn.focus(); }
    if (e.key === "Tab" && !menu.hidden) {
      var f = menu.querySelectorAll("a,button");
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  menu.addEventListener("click", function (e) {
    if (e.target.closest && e.target.closest("a")) closeMenu();
  });
})();
