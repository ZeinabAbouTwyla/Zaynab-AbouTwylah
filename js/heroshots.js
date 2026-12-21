/* ============================================
   HERO SHOTS — the four project cards in the home hero rotate through her
   work: every 30s each card shows a different project, with a screenshot
   from that project's own site (assets/projects/shots).

   - a different set of projects on every refresh, and the newest projects
     come up in the first rounds (the deck starts with the newest six)
   - four different projects are always on screen, never the same one twice
   - one soft crossfade every 30s; the new picture loads in a second layer
     first, so a card is never empty and nothing jumps
   - each card changes a moment after the one before it
   - prefers-reduced-motion: the project still changes, without the fade
   - follows the AR/EN switch: Arabic uses the Arabic screenshots where the
     project has them
============================================ */
(function () {
  var stage = document.querySelector(".home-hero__stage");
  if (!stage) return;
  var cards = [].slice.call(stage.querySelectorAll(".proj"));
  if (!cards.length) return;

  var EVERY = 30000;    /* how long each project stays on screen (ms) */
  var STAGGER = 800;    /* each card changes this much after the one before */
  var NEWEST = 6;       /* these come up first, in a random order among themselves */

  /* newest first. Each card shows the project's home page (shot 1 of its
     laptop screenshots in assets/projects/shots). en = the project has an
     English set too (satr, fasli, manhal, khuzana). */
  var P = [
    { key: "rewaq",    name: "Rewaq",              page: "pages/project-rewaq.html", en: false },
    { key: "loqma",    name: "Loqma",              page: "pages/project-loqma.html", en: false },
    { key: "wamd",     name: "Wamd",               page: "pages/project-wamd.html", en: false },
    { key: "wedding",  name: "Wedding Invitation", page: "pages/project-wedding-invitation.html", en: false },
    { key: "tala",     name: "Tala",               page: "pages/project-tala.html", en: false },
    { key: "rooted",   name: "Rooted",             page: "pages/project-rooted.html", en: false },
    { key: "pulp",     name: "PULP",               page: "pages/project-pulp.html", en: false },
    { key: "daw",      name: "Daw",                page: "pages/project-daw.html", en: false },
    { key: "hayn",     name: "Hayn",               page: "pages/project-hayn.html", en: false },
    { key: "masahati", name: "Masahati",           page: "pages/project-masahati.html", en: false },
    { key: "rayhan",   name: "Rayhan",             page: "pages/project-rayhan.html", en: false },
    { key: "khuzana",  name: "Khuzana",            page: "pages/project-khuzana.html", en: true  },
    { key: "fasli",    name: "Fasli",              page: "pages/project-fasli.html", en: true  },
    { key: "manhal",   name: "Manhal",             page: "pages/project-manhal.html", en: true  },
    { key: "mawa",     name: "Mawa",               page: "pages/project-mawa.html", en: false },
    { key: "dawra",    name: "Dawra",              page: "pages/project-dawra.html", en: false },
    { key: "rawafed",  name: "Rawafed School",     page: "pages/project-rawafed-school.html", en: false },
    { key: "madar",    name: "Madar",              page: "pages/project-madar.html", en: false },
    { key: "forna",    name: "Forna",              page: "pages/project-forna.html", en: false },
    { key: "babhalab", name: "Bab Halab",          page: "pages/project-bab-halab.html", en: false },
    { key: "ghosn",    name: "Ghosn",              page: "pages/project-ghosn.html", en: false },
    { key: "nada",     name: "Nada",               page: "pages/project-nada.html", en: false },
    { key: "satr",     name: "Satr",               page: "pages/project-satr.html", en: true  },
    { key: "salma",    name: "Salma Anwar",        page: "pages/project-salma-anwar.html", en: false },
    { key: "laffa",    name: "Laffa",              page: "pages/project-laffa.html", en: false },
    { key: "smilecare",name: "Smile Care",         page: "pages/project-smile-care.html", en: false },
    { key: "eldekka",  name: "El-Dekka Café",      page: "pages/project-el-dekka.html", en: false },
    { key: "fitzone",  name: "FitZone Gym",        page: "pages/project-fitzone.html", en: false },
    { key: "flight",   name: "BlueSky Airways",    page: "pages/project-bluesky.html", en: false },
    { key: "store",    name: "Watch Store",        page: "pages/project-watch-store.html", en: false }
  ];

  function arabic() { return document.documentElement.lang === "ar"; }
  function srcOf(p, english) {
    return "assets/projects/shots/" + p.key + "-1-desk" + (p.en && (english || !arabic()) ? "-en" : "") + ".jpg";
  }
  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  var deck = shuffle(P.slice(0, NEWEST)).concat(shuffle(P.slice(NEWEST)));

  /* the next project to show, skipping the ones already on screen */
  function dealOne(exclude) {
    for (var guard = 0; guard < 200; guard++) {
      if (!deck.length) deck = shuffle(P.filter(function (p) { return !exclude || exclude.indexOf(p) < 0; }));
      var p = deck.shift();
      if (!exclude || exclude.indexOf(p) < 0) return p;
    }
    return P[0];
  }

  var items = [];
  cards.forEach(function (card) {
    var stack = card.querySelector(".proj__stack");
    if (!stack) return;
    var imgs = [].slice.call(stack.querySelectorAll(".proj__img"));
    if (imgs.length < 2) return;
    items.push({ el: card, stack: stack, imgs: imgs, front: 0, p: null });
  });
  if (!items.length) return;

  function flip(it) {
    var old = it.imgs[it.front];
    it.front = 1 - it.front;
    it.imgs[it.front].classList.add("is-on");
    old.classList.remove("is-on");
  }

  /* the link, the little name plate and the alt text follow the project */
  function relabel(it, p) {
    it.el.setAttribute("href", p.page);
    it.el.setAttribute("aria-label", p.name + ": view project details");
    it.el.__a = {};                                   /* let i18n.js read the new English text */
    it.el.querySelector("span").textContent = p.name;
    it.imgs[0].setAttribute("alt", p.name);
    it.imgs[0].__a = {};
    it.p = p;
  }

  /* put a project on a card: the picture loads in the hidden layer first,
     then the card crossfades to it (instantly on the very first set) */
  function setCard(it, p, instant) {
    var want = srcOf(p, false), en = srcOf(p, true);
    var front = it.imgs[it.front], back = it.imgs[1 - it.front];
    /* keep i18n.js in step: it rewrites src from this value on a language change */
    front.__enSrc = back.__enSrc = en;

    function take() {
      if (instant) it.stack.classList.add("no-fade");
      flip(it);
      relabel(it, p);
      if (instant) setTimeout(function () { it.stack.classList.remove("no-fade"); }, 80);
    }

    if (front.getAttribute("src") === want) { relabel(it, p); return; }
    if (back.getAttribute("src") === want && back.complete) { take(); return; }

    var done = false;
    function go() {
      if (done) return;
      done = true;
      back.onload = back.onerror = null;
      take();   /* even if a file were missing, the card keeps a picture */
    }
    back.onload = go;
    back.onerror = go;
    back.setAttribute("src", want);
    if (back.complete) go();
  }

  /* warm up the project that comes next in the deck */
  function preload() {
    var p = deck[0];
    if (!p) return;
    var im = new Image();
    im.src = srcOf(p, false);
  }

  function rotate(it) {
    var onScreen = items.filter(function (o) { return o !== it && o.p; }).map(function (o) { return o.p; });
    setCard(it, dealOne(onScreen), false);
  }

  function boot() {
    items.forEach(function (it, i) {
      it.front = 0;
      it.imgs[0].classList.add("is-on");
      it.imgs[1].classList.remove("is-on");
      setCard(it, dealOne([]), true);
      setTimeout(preload, 1500 + i * 200);
      setTimeout(function () {
        rotate(it);
        setInterval(function () { rotate(it); }, EVERY);
      }, EVERY + i * STAGGER);
    });

    /* The language button swaps every image on the page; put the right
       screenshot of the project on screen back afterwards. */
    var lastLang = document.documentElement.lang;
    new MutationObserver(function () {
      var now = document.documentElement.lang;
      if (now === lastLang) return;
      lastLang = now;
      items.forEach(function (it) {
        if (!it.p) return;
        var front = it.imgs[it.front], back = it.imgs[1 - it.front];
        front.__enSrc = back.__enSrc = srcOf(it.p, true);
        var want = srcOf(it.p, false);
        if (front.getAttribute("src") !== want) front.setAttribute("src", want);
        back.classList.remove("is-on");
      });
    }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  }

  /* run after i18n.js has applied the saved language, so its image swap and this one agree */
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
