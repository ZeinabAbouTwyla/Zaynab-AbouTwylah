/* ============================================
   FEATURED WORK — the four cards in "Things I have built" rotate through
   her projects every 20 seconds, with the same care as the hero:

   - a different set of projects on every refresh; the newest project
     (Rewaq) is first on load and carries the "Latest" label
   - the picture loads in a hidden layer first, so a card never goes empty
     and the grid never jumps (the description box has a fixed height)
   - each card changes a moment after the one before it
   - prefers-reduced-motion: the project still changes, without the fade
   - follows the AR/EN switch; the copy is the same copy used on the
     projects page, so the Arabic translations already exist
============================================ */
(function () {
  var grid = document.querySelector(".home-feat__grid");
  if (!grid) return;
  var cards = [].slice.call(grid.querySelectorAll(".feat"));
  if (!cards.length) return;

  var EVERY = 20000;    /* how long each project stays on screen (ms) */
  var STAGGER = 700;    /* each card changes this much after the one before */
  var NEWEST = 6;       /* these come up first */
  var LATEST = "rewaq"; /* the project that carries the "Latest" label */

  /* newest first; en = the project has an English screenshot set too */
  var P = [
    { key: "rewaq", name: "Rewaq", page: "project-rewaq.html", sub: "Café menu page",
      desc: "A digital menu for a small Assiut café: four sections and sixteen items with prices in Egyptian pounds, a short story about the place, and the address and opening hours, in Arabic from right to left.",
      tags: ["HTML", "CSS", "JavaScript"], en: false },
    { key: "loqma", name: "Loqma", page: "project-loqma.html", sub: "Sweets shop with a WhatsApp box builder",
      desc: "Loqma is a bakery site for a sweets shop in Assiut. Six sections hold eighteen items with photos and prices in Egyptian pounds, and a box builder lets a customer pick six or twelve pieces, watch the total change, and send the order on WhatsApp.",
      tags: ["HTML", "CSS", "JavaScript"], en: false },
    { key: "wamd", name: "Wamd", page: "project-wamd.html", sub: "Content agency website",
      desc: "Wamd is the site of a content agency in Cairo: a wall of client brands, a reel of work you can swipe through, the creators it works with, production stills, the services and a contact section, in Arabic and English.",
      tags: ["HTML", "CSS", "JavaScript"], en: false },
    { key: "wedding", name: "Wedding Invitation", page: "project-wedding-invitation.html", sub: "Wedding e-invitation with a countdown",
      desc: "A wedding e-invitation that opens from a sealed card. Inside: the couple's names, a countdown to the day, the details and the dress code, the evening's programme, their story, and an RSVP that sends on WhatsApp.",
      tags: ["HTML", "CSS", "JavaScript"], en: false },
    { key: "tala", name: "Tala", page: "project-tala.html", sub: "Leather bags landing page",
      desc: "Tala is a landing page for a leather-bags brand: a season spotlight, product cards with a details window for the material and the size, a colour choice for each bag, and an order button that opens WhatsApp.",
      tags: ["HTML", "CSS", "JavaScript"], en: false },
    { key: "rooted", name: "Rooted", page: "project-rooted.html", sub: "Salad bowls landing page",
      desc: "rooted. is a salad-bowl landing page: four bowls with prices, a plate carousel you can step through with arrows, thumbnails or a swipe, a bag that adds up the subtotal, and a three-step recipe section.",
      tags: ["HTML", "CSS", "JavaScript"], en: false },
    { key: "pulp", name: "PULP", page: "project-pulp.html", sub: "Juice bar with a 3D cup",
      desc: "PULP is a juice-bar concept built around a 3D cup on the home page. Four flavours with prices, a menu split into juices and fizz, a process section, and an order basket that sends on WhatsApp.",
      tags: ["HTML", "CSS", "JavaScript"], en: false },
    { key: "daw", name: "Daw", page: "project-daw.html", sub: "Photographer visual stories",
      desc: "A cinematic landing page for a photographer. Frames fill the screen, a gallery opens full size on click, and a project form asks what story the visitor wants to tell.",
      tags: ["HTML", "CSS", "JavaScript"], en: false },
    { key: "hayn", name: "Hayn", page: "project-hayn.html", sub: "Furniture and home decor",
      desc: "A quiet landing page for a furniture and decor brand. Large room photography comes first, the details follow, and a consultation form invites visitors to start with one corner of their space.",
      tags: ["HTML", "CSS", "JavaScript"], en: false },
    { key: "masahati", name: "Masahati", page: "project-masahati.html", sub: "Customizable personal page",
      desc: "Masahati is a ready-made personal page that anyone can fill with their own details. It has a card layout with an intro, a links section and contact fields that are changed from one settings file without touching the design.",
      tags: ["HTML", "CSS", "JavaScript"], en: false },
    { key: "rayhan", name: "Rayhan", page: "project-rayhan.html", sub: "Plant-based skincare store",
      desc: "A calm skincare store with a clear promise: plain ingredients, short routines and no exaggerated claims. Shoppers browse the collection, add products to a bag and follow a morning and evening routine.",
      tags: ["HTML", "CSS", "JavaScript"], en: false },
    { key: "khuzana", name: "Khuzana", page: "project-khuzana.html", sub: "Women's fashion online store",
      desc: "Khuzana is a women's fashion store front end in Arabic and English. Clothes, bags and shoes sit in one editorial design language, with a lookbook, product pages and a cart.",
      tags: ["HTML", "CSS", "JavaScript"], en: true },
    { key: "fasli", name: "Fasli", page: "project-fasli.html", sub: "Student learning platform",
      desc: "Fasli is a student platform in Arabic and English. Students pick their grade, sign in and follow video lessons with a summary for each one, in a warm, friendly design made for younger users.",
      tags: ["HTML", "CSS", "JavaScript"], en: true },
    { key: "manhal", name: "Manhal", page: "project-manhal.html", sub: "Online courses platform",
      desc: "Manhal is an Arabic and English courses marketplace for programming, design, marketing, languages and business. Visitors search, browse by category, compare courses, and open a course page that lays out what they will learn.",
      tags: ["HTML", "CSS", "JavaScript"], en: true },
    { key: "mawa", name: "Mawa", page: "project-mawa.html", sub: "Countryside retreat website",
      desc: "A slow, quiet landing page for a countryside retreat. Cabin photography, three simple day moments and a stay planner for dates and guests set the pace.",
      tags: ["HTML", "CSS", "JavaScript"], en: false },
    { key: "dawra", name: "Dawra", page: "project-dawra.html", sub: "Pizza restaurant website",
      desc: "A playful pizza club website with a checkerboard design and a friendly voice. Visitors read the menu, add pizzas and change the quantity in a basket that updates the total live.",
      tags: ["HTML", "CSS", "JavaScript"], en: false },
    { key: "rawafed", name: "Rawafed School", page: "project-rawafed-school.html", sub: "Multi-page school website",
      desc: "A full school website from kindergarten to secondary school, in Arabic and English. Parents move between the school story, the four stages, activities, teachers, news and the admission steps.",
      tags: ["HTML", "CSS", "JavaScript"], en: false },
    { key: "madar", name: "Madar", page: "project-madar.html", sub: "Fitness club website",
      desc: "A high-energy black and lime website for a training club. It splits training into strength, conditioning and mobility, shows a weekly class schedule, and ends with an inquiry form.",
      tags: ["HTML", "CSS", "JavaScript"], en: false },
    { key: "forna", name: "Forna", page: "project-forna.html", sub: "Bakery website",
      desc: "A cheerful bakery website in yellow and red. It shows the day's bakes with a sweet and bread filter, explains the three steps behind each loaf and offers a box request for events.",
      tags: ["HTML", "CSS", "JavaScript"], en: false },
    { key: "babhalab", name: "Bab Halab", page: "project-bab-halab.html", sub: "Syrian restaurant website",
      desc: "A warm website for a Syrian restaurant. Deep green, Arabic calligraphy and arch-inspired shapes set the mood, then a menu you can filter by course leads to the brand story and an inquiry form.",
      tags: ["HTML", "CSS", "JavaScript"], en: false },
    { key: "ghosn", name: "Ghosn", page: "project-ghosn.html", sub: "Flower shop landing page",
      desc: "A soft pink and olive landing page for a flower shop. Visitors browse bouquets by feeling or occasion and send a note about the colors and message they want.",
      tags: ["HTML", "CSS", "JavaScript"], en: false },
    { key: "nada", name: "Nada", page: "project-nada.html", sub: "Skincare brand landing page",
      desc: "A gentle skincare landing page in soft peach and sage. Visitors pick morning or evening and see the order of care steps, then explore the products on the shelf.",
      tags: ["HTML", "CSS", "JavaScript"], en: false },
    { key: "satr", name: "Satr", page: "project-satr.html", sub: "Learn programming line by line",
      desc: "Satr is a programming-courses website in Arabic and English. A learner picks one of five tracks, opens its courses and lessons, and can try code straight away in a built-in playground without installing anything.",
      tags: ["HTML", "CSS", "JavaScript"], en: true },
    { key: "salma", name: "Salma Anwar", page: "project-salma-anwar.html", sub: "Graphic designer portfolio",
      desc: "A bold portfolio site for a graphic and brand designer. A strong orange and black hero leads into a selected-work list, an about section and a contact call to action.",
      tags: ["HTML", "CSS", "JavaScript"], en: false },
    { key: "laffa", name: "Laffa", page: "project-laffa.html", sub: "Streetwear brand landing page",
      desc: "A bold dark landing page for an Egyptian streetwear brand. It opens on the winter collection, then moves through a filterable product grid, a lookbook, customer opinions, discounts and a working cart.",
      tags: ["HTML", "CSS", "JavaScript"], en: false },
    { key: "smilecare", name: "Smile Care", page: "project-smile-care.html", sub: "Dental clinic landing page",
      desc: "A clean, trustworthy landing page for a dental clinic. Patients see the services, the doctors and the common questions in one scroll, with a booking call to action always within reach.",
      tags: ["HTML", "CSS", "JavaScript"], en: false },
    { key: "eldekka", name: "El-Dekka Café", page: "project-el-dekka.html", sub: "Specialty coffee landing page",
      desc: "A warm landing page for a specialty coffee shop. It tells the roasting story, shows an interactive menu, collects customer opinions and ends with a table booking form.",
      tags: ["HTML", "CSS", "JavaScript"], en: false },
    { key: "fitzone", name: "FitZone Gym", page: "project-fitzone.html", sub: "Gym landing page",
      desc: "A modern gym landing page with a light and dark mode switch. It presents classes, three membership plans, trainers, a gallery and a fitness calculator, with smooth transitions between sections.",
      tags: ["HTML", "CSS", "JavaScript"], en: false },
    { key: "flight", name: "BlueSky Airways", page: "project-bluesky.html", sub: "Flight booking website",
      desc: "BlueSky Airways is a flight booking website built with Bootstrap and TypeScript. The home page puts a quick flight search, a weather widget, a calendar and the latest offers up front, and a step-by-step booking page follows.",
      tags: ["Bootstrap", "TypeScript", "HTML/CSS"], en: false },
    { key: "store", name: "Watch Store", page: "project-watch-store.html", sub: "Watch store with a shopping cart",
      desc: "A watch store front end: a promo slider, three offer cards with discount badges, eight products with prices and sale prices, and a cart that keeps the item count while you browse.",
      tags: ["HTML", "CSS", "JavaScript"], en: false }
  ];

  function arabic() { return document.documentElement.lang === "ar"; }
  function srcOf(p, english) {
    return "assets/projects/shots/" + p.key + "-1-desk" + (p.en && (english || !arabic()) ? "-en" : "") + ".jpg";
  }
  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  var newest = shuffle(P.slice(0, NEWEST));
  /* her latest project opens the section, the rest of the newest follow */
  var first = [P[0]].concat(newest.filter(function (p) { return p !== P[0]; }));
  var deck = first.concat(shuffle(P.slice(NEWEST)));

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
    var imgs = [].slice.call(card.querySelectorAll(".feat__img-el"));
    if (imgs.length < 2) return;
    items.push({
      el: card,
      imgs: imgs,
      badge: card.querySelector(".feat__latest"),
      front: 0,
      p: null
    });
  });
  if (!items.length) return;

  function flip(it) {
    var old = it.imgs[it.front];
    it.front = 1 - it.front;
    it.imgs[it.front].classList.add("is-on");
    old.classList.remove("is-on");
  }

  /* title, subtitle, description, tags, link and the Latest label follow the project */
  function relabel(it, p) {
    it.el.setAttribute("href", "pages/" + p.page);
    it.el.querySelector(".feat__body h3").textContent = p.name;
    it.el.querySelector(".feat__sub").textContent = p.sub;
    it.el.querySelector(".feat__desc").textContent = p.desc;
    var box = it.el.querySelector(".xcard__tags");
    while (box.firstChild) box.removeChild(box.firstChild);
    p.tags.forEach(function (t) {
      var s = document.createElement("span");
      s.className = "tag";
      s.textContent = t;
      box.appendChild(s);
    });
    it.imgs[0].setAttribute("alt", p.name);
    it.imgs[0].__a = {};                      /* let i18n.js read the new English text */
    if (it.badge) it.badge.hidden = p.key !== LATEST;
    it.p = p;
  }

  function setCard(it, p, instant) {
    var want = srcOf(p, false), en = srcOf(p, true);
    var front = it.imgs[it.front], back = it.imgs[1 - it.front];
    /* keep i18n.js in step: it rewrites src from this value on a language change */
    front.__enSrc = back.__enSrc = en;

    function take() {
      if (instant) it.el.classList.add("no-fade");
      flip(it);
      relabel(it, p);
      if (instant) setTimeout(function () { it.el.classList.remove("no-fade"); }, 80);
    }

    if (front.getAttribute("src") === want) { relabel(it, p); return; }
    if (back.getAttribute("src") === want && back.complete) { take(); return; }

    var done = false;
    function go() {
      if (done) return;
      done = true;
      back.onload = back.onerror = null;
      take();
    }
    back.onload = go;
    back.onerror = go;
    back.setAttribute("src", want);
    if (back.complete) go();
  }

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

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
