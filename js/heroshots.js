/* ============================================
   HERO SHOTS — the four project cards in the home hero cycle through the
   screenshots of their own sites (assets/projects/shots).

   - a different first picture on every refresh (the order is shuffled),
     and the card is never empty while it changes: the new picture loads in
     a second layer first and only then takes over
   - one soft crossfade every 30s, so nothing jumps and the card keeps its box
   - each card changes a moment after the one before it
   - prefers-reduced-motion: the picture still changes, without the fade
   - follows the AR/EN switch: the Arabic page uses the Arabic screenshots
============================================ */
(function () {
  var stage = document.querySelector(".home-hero__stage");
  if (!stage) return;
  var cards = [].slice.call(stage.querySelectorAll(".proj[data-shots]"));
  if (!cards.length) return;

  var EVERY = 30000;   /* how long each screenshot stays on screen (ms) */
  var STAGGER = 800;   /* each card changes this much after the one before */

  function arabic() { return document.documentElement.lang === "ar"; }
  function enSrc(name, n) { return "assets/projects/shots/" + name + "-" + n + "-desk-en.jpg"; }
  function srcFor(name, n) {
    return arabic() ? "assets/projects/shots/" + name + "-" + n + "-desk.jpg" : enSrc(name, n);
  }
  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  var items = [];
  cards.forEach(function (card) {
    var stack = card.querySelector(".proj__stack");
    if (!stack) return;
    var imgs = [].slice.call(stack.querySelectorAll(".proj__img"));
    if (imgs.length < 2) return;
    items.push({
      name: card.getAttribute("data-shots"),
      stack: stack,
      imgs: imgs,
      order: shuffle([1, 2, 3]),   /* the three screenshots of this project, in a random order */
      pos: 0,
      front: 0                     /* which layer is visible */
    });
  });
  if (!items.length) return;

  function preload(it) {
    var im = new Image();
    im.src = srcFor(it.name, it.order[(it.pos + 1) % it.order.length]);
  }

  function flip(it) {
    var old = it.imgs[it.front];
    it.front = 1 - it.front;
    it.imgs[it.front].classList.add("is-on");
    old.classList.remove("is-on");
  }

  /* Show the screenshot at it.order[it.pos]. The new picture is loaded in the
     hidden layer first, so the card never goes blank. */
  function show(it, instant) {
    var front = it.imgs[it.front], back = it.imgs[1 - it.front];
    var n = it.order[it.pos];
    var want = srcFor(it.name, n);
    /* keep i18n.js in step: it rewrites src from this value when the language changes */
    front.__enSrc = back.__enSrc = enSrc(it.name, n);

    if (front.getAttribute("src") === want) return;   /* already on screen */

    function take() {
      if (instant) it.stack.classList.add("no-fade");
      flip(it);
      if (instant) setTimeout(function () { it.stack.classList.remove("no-fade"); }, 80);
      preload(it);
    }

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

  function advance(it) {
    it.pos = (it.pos + 1) % it.order.length;
    show(it, false);
  }

  function boot() {
    items.forEach(function (it, i) {
      it.pos = 0;
      it.front = 0;
      it.imgs[0].classList.add("is-on");
      it.imgs[1].classList.remove("is-on");
      show(it, true);   /* random first picture, swapped in without a fade */
      setTimeout(function () { preload(it); }, 1500 + i * 200);
      setTimeout(function () {
        advance(it);
        setInterval(function () { advance(it); }, EVERY);
      }, EVERY + i * STAGGER);
    });

    /* The language button swaps every image on the page; put the right
       screenshot of the current project back afterwards. */
    var lastLang = document.documentElement.lang;
    new MutationObserver(function () {
      var now = document.documentElement.lang;
      if (now === lastLang) return;
      lastLang = now;
      items.forEach(function (it) {
        var n = it.order[it.pos];
        var front = it.imgs[it.front], back = it.imgs[1 - it.front];
        front.__enSrc = back.__enSrc = enSrc(it.name, n);
        var want = srcFor(it.name, n);
        if (front.getAttribute("src") !== want) front.setAttribute("src", want);
        back.classList.remove("is-on");
      });
    }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  }

  /* run after i18n.js has applied the saved language, so its image swap and this one agree */
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
