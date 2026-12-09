/* =========================================================
   ALEX TRANSFERS · i18n.js  ·  Español ⇄ English
   ---------------------------------------------------------
   Cómo funciona (para quien edite esto después):
   · El HTML está escrito en ESPAÑOL: ese es el idioma base y no se toca.
   · Cada elemento traducible lleva en el HTML:
       data-i18n="clave"                       → traduce su contenido
       data-i18n-attrs="atributo=clave;..."    → traduce atributos (alt, aria-label, data-wa, data-cap...)
   · Abajo, EN = { clave: "texto en inglés" }.
   · Al cargar se guarda el texto español original de cada elemento; cambiar de idioma es
     poner EN[clave] o devolver ese original. Si a una clave le falta traducción, se queda en español.
   · Para cambiar un texto en inglés: edite su línea en EN. Para uno nuevo: ponga data-i18n="mi.clave"
     en el HTML y agregue "mi.clave" aquí.
   · script.js usa window.ATi18n.t(clave, textoEnEspañol) para sus mensajes (formulario, WhatsApp).
   · Idioma inicial: ?lang=en o ?lang=es en la dirección → lo guardado por el visitante → español.
   ========================================================= */
(function () {
  'use strict';

  var STORE = 'at-lang';

  var EN = {
    /* nav */
    "nav.route": "Route",
    "nav.fleet": "Fleet",
    "nav.services": "Services",
    "nav.coverage": "Coverage",
    "nav.book": "Book",
    "nav.home": "Home",
    "nav.the-route": "The route",
    "nav.the-fleet": "The fleet",

    /* cta */
    "cta.book": "Book my transfer",

    /* cursor */
    "cursor.view": "VIEW",

    /* hero */
    "hero.eyebrow": "LUXURY PRIVATE TRANSPORTATION · LOS CABOS",
    "hero.h1": "Your <em>Los Cabos</em> luxury transfer starts here.",
    "hero.sub": "From the airport to your hotel, from your hotel to the best table or your next adventure. Private driver, a spotless fleet and 24/7 service. You only decide where.",
    "hero.fleet": "Meet the fleet",
    "hero.live": "<i class=\"dot\" aria-hidden=\"true\"></i>24/7 service · Replies on WhatsApp",
    "hero.marquee": "SJD AIRPORT ✦ HOTELS ✦ RESTAURANTS ✦ ACTIVITIES ✦ SAN JOSÉ DEL CABO ✦ TOURIST CORRIDOR ✦ CABO SAN LUCAS ✦ 24/7 ✦&nbsp;",

    /* mf */
    "mf.eyebrow": "01 — MANIFESTO",
    "mf.text": "A transfer shouldn't be something you sort out after you land. It should be the first thing already <em>taken care of</em>.",
    "mf.d1.t": "PRIVATE",
    "mf.d1.s": "Just you and your party",
    "mf.d2.t": "24 HOURS",
    "mf.d2.s": "Every day, at any hour",
    "mf.d3.s": "Airport, hotels and more",

    /* ruta */
    "ruta.eyebrow": "02 — THE ROUTE",
    "ruta.h2": "From the airport exit to your reserved table, <em>you simply enjoy the ride.</em>",
    "ruta.st1.cap": "STATION 01 · SJD",
    "ruta.st1.h": "You land. Your driver is already waiting.",
    "ruta.st1.p": "With a sign bearing your name at the terminal exit. Straight to your vehicle, no taxi lines.",
    "ruta.st2.cap": "STATION 02 · HOTEL",
    "ruta.st2.h": "Straight to your hotel's door.",
    "ruta.st2.p": "Arrive relaxed, right on the time you chose.",
    "ruta.st3.cap": "STATION 03 · TABLE",
    "ruta.st3.h": "To the table you reserved.",
    "ruta.st3.p": "You toast, we drive.",
    "ruta.st4.cap": "STATION 04 · ADVENTURE",
    "ruta.st4.h": "And on to the next adventure.",
    "ruta.st4.p": "Excursions, beaches, experiences: tell us where and the route is yours.",
    "ruta.cta": "Plan my route on WhatsApp",

    /* flota */
    "flota.word": "FLEET",
    "flota.eyebrow": "03 — THE FLEET",
    "flota.h2": "Choose how you'd like to <em>arrive.</em>",
    "flota.lead": "White or black: SUV, van, Sprinter or limousine. The right vehicle for your group and the moment.",
    "flota.c1.h": "Black Chevrolet Suburban",
    "flota.c1.p": "Understated presence and room to spare. For those who arrive in style.",
    "flota.c1.tag": "SUV · LUXURY",
    "flota.c2.p": "The ideal van for families and groups traveling together.",
    "flota.c2.tag": "VAN · GROUPS",
    "flota.c3.p": "For large groups and events, without splitting anyone up.",
    "flota.c3.tag": "SPRINTER · EVENTS",
    "flota.c4.h": "Ford Expedition Limousine",
    "flota.c4.p": "For celebrations and arrivals worth remembering.",
    "flota.c4.tag": "LIMOUSINE · CELEBRATIONS",

    /* cta */
    "cta.vehicle": "Book this vehicle",

    /* flota */
    "flota.end.h": "Not sure which to choose?",
    "flota.end.p": "Tell us how many are traveling and we'll recommend the right one.",
    "flota.end.cta": "Help me choose",

    /* noche */
    "noche.eyebrow": "04 — AFTER SUNSET",
    "noche.h2": "When night falls in Los Cabos, <em>we're still available.</em>",
    "noche.lead": "Available 24/7: late dinners, early-morning arrivals, flights that leave before sunrise.",
    "noche.cta": "Book a night transfer",

    /* svc */
    "svc.eyebrow": "05 — SERVICES",
    "svc.h2": "Four ways to get around <em>in total calm.</em>",
    "svc.1.t": "Airport ⇄ Hotel",
    "svc.1.p": "Your arrival and departure, coordinated door to door. Share your flight with us and you're all set.",
    "svc.2.t": "Hotel → Restaurants",
    "svc.2.p": "Dinners, brunch, tables with a view. Go in style and come back relaxed.",
    "svc.3.t": "Hotel → Activities",
    "svc.3.p": "Excursions, beaches and adventures: wherever the plan takes you.",
    "svc.4.t": "Tailor-made tourist transportation",
    "svc.4.p": "Explore Los Cabos at your own pace: you choose the stops, we handle the road.",
    "svc.cta": "Request a quote",

    /* exp */
    "exp.eyebrow": "06 — THE EXPERIENCE",
    "exp.h2": "The details that make <em>everything flow.</em>",
    "exp.a.h": "One driver, one vehicle, just for you.",
    "exp.a.p": "Private service: no other passengers, no one else's schedule.",
    "exp.b.h": "24/7 service.",
    "exp.b.p": "At 3 am or 3 pm, we're here.",
    "exp.c.h": "We greet you with a sign bearing your name.",
    "exp.d.online": "online",
    "exp.d.m1": "Hi, I need a transfer from the airport to my hotel",
    "exp.d.t1": "Happy to help! How many people, and what day do you arrive?",
    "exp.d.m2": "4 people, on Saturday",
    "exp.d.note": "Sample conversation",
    "exp.d.h": "Booking is just a message.",
    "exp.d.cta": "Message Alex",
    "exp.e.h": "A vehicle for every plan.",

    /* gal */
    "gal.eyebrow": "07 — ON THE ROAD",
    "gal.h2": "Real destinations. Real <em>arrivals.</em>",
    "gal.1.cap": "LOS CABOS INTERNATIONAL AIRPORT",
    "gal.2.cap": "BLACK SUBURBAN",
    "gal.3.cap": "BAJA WATERFALLS",
    "gal.vid.cap": "A DAY ON THE ROAD",
    "gal.6.cap": "NIGHT IN LOS CABOS",
    "gal.7.cap": "RESORT IN LOS CABOS",
    "gal.8.cap": "BEACH HOTEL",
    "gal.10.cap": "WHITE SUBURBAN",

    /* cob */
    "cob.eyebrow": "08 — WHERE WE GO",
    "cob.h2": "From San José del Cabo to Cabo San Lucas: <em>the whole destination, one call away.</em>",
    "cob.n.air": "SJD · INTERNATIONAL AIRPORT",
    "cob.n.cor": "TOURIST CORRIDOR",
    "cob.cap": "ILLUSTRATIVE MAP",
    "cob.l1": "<span>01</span>Los Cabos International Airport",
    "cob.l3": "<span>03</span>Tourist corridor",
    "cob.lead": "Airport, hotels, restaurants and activities throughout Los Cabos. Another destination? Just ask.",
    "cob.cta": "Is my hotel on the route? Ask here",

    /* faq */
    "faq.eyebrow": "09 — FREQUENTLY ASKED QUESTIONS",
    "faq.h2": "Everything you'd want to know <em>before booking.</em>",
    "faq.q1": "Are you available at any hour?",
    "faq.a1": "Yes. Alex Transfers operates 24/7: early-morning arrivals, late dinners and departures before dawn.",
    "faq.q2": "How do I book my transfer?",
    "faq.a2": "Fill in the boarding pass on this page or message us on WhatsApp. We'll reply to confirm the details.",
    "faq.q3": "How much does it cost?",
    "faq.a3": "It depends on the route, the vehicle and the number of passengers. Ask for a quote on WhatsApp and we'll send it to you.",
    "faq.q4": "Which vehicle is right for me?",
    "faq.a4": "Tell us how many are traveling and how much luggage you have, and we'll recommend a Suburban, Hiace, Sprinter or limousine.",
    "faq.q5": "Which areas do you cover?",
    "faq.a5": "Los Cabos: from the airport to hotels, restaurants and activities. A different destination? Just ask.",
    "faq.q6": "What if my flight changes?",
    "faq.a6": "Share your flight number when you book and we'll take it into account.",
    "faq.cta": "More questions? Click here and message us",

    /* res */
    "res.eyebrow": "10 — BOOKING",
    "res.h2": "I'm ready: <em>let's book your transfer.</em>",
    "res.lead": "Fill in what you know. We'll fine-tune the rest on WhatsApp.",
    "res.s1": "<span>01</span>Tell us your plan",
    "res.s2": "<span>02</span>Confirm on WhatsApp",
    "res.s3": "<span>03</span>Your driver awaits",
    "res.head": "SJD → YOUR HOTEL",

    /* form */
    "form.name": "Full name *",
    "form.type": "Transfer type *",
    "form.choose": "Choose an option",
    "form.o1": "Airport → Hotel",
    "form.o2": "Hotel → Airport",
    "form.o3": "Hotel → Restaurant",
    "form.o4": "Hotel → Activity",
    "form.o5": "Other",
    "form.date": "Date",
    "form.time": "Time",
    "form.pax": "Passengers",
    "form.veh": "Vehicle",
    "form.unknown": "I don't know yet",
    "form.limo": "Limousine",
    "form.hotel": "Hotel or destination",
    "form.flight": "Flight (optional)",
    "form.notes": "Notes",
    "form.send": "Send my request on WhatsApp",

    /* stub */
    "stub.ok": "Your WhatsApp will open with the message ready",

    /* foot */
    "foot.cta": "I'm ready for my transfer",
    "foot.faq": "FAQ",
    "foot.nav": "Navigate",
    "foot.contact": "Contact",
    "foot.24": "24/7 service",
    "foot.legal": "© 2026 Alex Transfers. All rights reserved.",

    /* wa */
    "wa.pill": "Let's chat?",

    /* loader */
    "loader.label": "Loading Alex Transfers",

    /* nav */
    "nav.home-label": "Alex Transfers, back to home",
    "nav.label": "Main",

    /* menu */
    "menu.label": "Mobile menu",
    "menu.open": "Open menu",

    /* img */
    "img.hero": "White Chevrolet Suburban by Alex Transfers under a deep blue sky in Los Cabos",
    "img.ruta1": "Alex Transfers limousine waiting outside Los Cabos International Airport",
    "img.ruta2": "Alex Transfers van with the logo on the door in front of a marble lobby",
    "img.ruta3": "Alex Transfers van at dusk with blue lights",
    "img.ruta4": "Alex Transfers van at the check-in for an adventure in Los Cabos",
    "img.suv-negra": "Black Chevrolet Suburban by Alex Transfers",
    "img.hiace": "White Toyota Hiace by Alex Transfers, ready to welcome a group",
    "img.sprinter-grupos": "Alex Transfers Mercedes-Benz Sprinter for large groups",
    "img.limo": "Alex Transfers Ford Expedition limousine",
    "img.noche": "White Chevrolet Suburban by Alex Transfers at night with warm lights in Los Cabos",
    "img.svc1": "Alex Transfers limousine outside Los Cabos airport",
    "img.svc2": "Alex Transfers van at dusk on the way to dinner",
    "img.svc3": "Alex Transfers van arriving at an adventure activity",
    "img.svc4": "Alex Transfers Toyota Hiace for tailor-made sightseeing tours",
    "img.exp-a": "Alex Transfers van with the logo on the door in front of a hotel",

    /* exp */
    "exp.clock.label": "Analog clock showing the current time in Los Cabos",
    "exp.phone.label": "Sample WhatsApp conversation",

    /* img */
    "img.gal1": "Alex Transfers limousine outside Los Cabos International Airport",

    /* cap */
    "cap.gal1": "Los Cabos International Airport",
    "cap.gal2": "Black Suburban",

    /* img */
    "img.gal3": "Alex Transfers van at dusk at a Baja destination",

    /* cap */
    "cap.gal3": "Baja waterfalls",

    /* img */
    "img.gal5": "Alex Transfers van at the Wild Canyon check-in",
    "img.gal6": "White Alex Transfers Suburban at night in Los Cabos",

    /* cap */
    "cap.gal6": "Night in Los Cabos",

    /* img */
    "img.gal7": "Alex Transfers Toyota Hiace in front of a resort in Los Cabos",

    /* cap */
    "cap.gal7": "Resort in Los Cabos",

    /* img */
    "img.gal8": "Alex Transfers van in front of a beach hotel",

    /* cap */
    "cap.gal8": "Beach hotel",

    /* img */
    "img.gal9": "Alex Transfers Mercedes-Benz Sprinter",
    "img.gal10": "White Chevrolet Suburban by Alex Transfers",

    /* cap */
    "cap.gal10": "White Suburban",

    /* gal */
    "gal.vid.label": "A day on the road with Alex Transfers",

    /* stub */
    "stub.label": "Preview of your boarding pass",

    /* foot */
    "foot.label": "Footer",
    "foot.top": "Back to top",

    /* wa */
    "wa.float.label": "Chat on WhatsApp",

    /* lb */
    "lb.label": "Expanded gallery",
    "lb.close": "Close",
    "lb.prev": "Previous photo",
    "lb.next": "Next photo",

    /* wa */
    "wa.book-transfer": "Hello Alex Transfers, I'd like to book my transfer in Los Cabos.",
    "wa.route": "Hello Alex Transfers, I'd like to plan my route in Los Cabos: airport, hotel and activities.",
    "wa.veh1": "Hello Alex Transfers, I'd like this vehicle: black Chevrolet Suburban.",
    "wa.veh2": "Hello Alex Transfers, I'd like this vehicle: Toyota Hiace.",
    "wa.veh3": "Hello Alex Transfers, I'd like this vehicle: Mercedes-Benz Sprinter.",
    "wa.veh4": "Hello Alex Transfers, I'd like this vehicle: Ford Expedition limousine.",
    "wa.choose": "Hello Alex Transfers, please help me choose a vehicle. There are ___ of us traveling.",
    "wa.night": "Hello Alex Transfers, I'd like a night transfer in Los Cabos.",
    "wa.svc1": "Hello Alex Transfers, I'd like a quote for an Airport ⇄ Hotel transfer.",
    "wa.svc2": "Hello Alex Transfers, I'd like a quote for a Hotel → Restaurant transfer.",
    "wa.svc3": "Hello Alex Transfers, I'd like a quote for a Hotel → Activities transfer.",
    "wa.svc4": "Hello Alex Transfers, I'd like a quote for tailor-made tourist transportation in Los Cabos.",
    "wa.book": "Hello Alex Transfers, I'd like to book a transfer.",
    "wa.hotel": "Hello Alex Transfers, can you take me to my hotel? My hotel is: ",
    "wa.faq": "Hello Alex Transfers, I have a question about the transfers.",
    "wa.ready": "Hello Alex Transfers, I'm ready for my transfer in Los Cabos.",
    "wa.info": "Hello Alex Transfers, I'd like information about a transfer.",

    /* menu */
    "menu.close": "Close menu",

    /* form */
    "form.yourname": "YOUR NAME",
    "form.tbd": "To be decided",
    "form.err.name": "Please enter your name to build your pass.",
    "form.err.type": "Choose the transfer type.",
    "form.err.summary": "Two details are missing to send your request.",
    "form.opened": "Your WhatsApp will open with the message ready. ",
    "form.fallback": "If WhatsApp didn't open, tap here.",

    /* wa */
    "wa.l.name": "Name",
    "wa.l.service": "Service",
    "wa.l.date": "Date",
    "wa.l.time": "Time",
    "wa.l.pax": "Passengers",
    "wa.l.hotel": "Hotel or destination",
    "wa.l.veh": "Vehicle",
    "wa.l.flight": "Flight",
    "wa.l.notes": "Notes",

    /* meta */
    "meta.title": "Alex Transfers | Luxury private transportation in Los Cabos",
    "meta.desc": "Luxury private transfers in Los Cabos: airport, hotels, restaurants and activities. Suburban, Hiace, Sprinter and limousine. Available 24/7.",
  };

  var nodes = [];      /* { el, key, es }        contenido (innerHTML) */
  var attrNodes = [];  /* { el, attr, key, es }  atributos            */
  var lang = 'es';     /* el DOM arranca en español */

  var metaDesc = document.querySelector('meta[name="description"]');
  var ES_META = { title: document.title, desc: metaDesc ? metaDesc.getAttribute('content') : '', html: document.documentElement.lang };

  /* Guardar el original en español ANTES de que script.js toque nada (este archivo carga primero). */
  Array.prototype.forEach.call(document.querySelectorAll('[data-i18n]'), function (el) {
    nodes.push({ el: el, key: el.getAttribute('data-i18n'), es: el.innerHTML });
  });
  Array.prototype.forEach.call(document.querySelectorAll('[data-i18n-attrs]'), function (el) {
    el.getAttribute('data-i18n-attrs').split(';').forEach(function (pair) {
      var i = pair.indexOf('=');
      if (i < 1) return;
      var attr = pair.slice(0, i).trim();
      attrNodes.push({ el: el, attr: attr, key: pair.slice(i + 1).trim(), es: el.getAttribute(attr) });
    });
  });

  function t(key, es) {
    return lang === 'en' && EN[key] !== undefined ? EN[key] : es;
  }

  function syncButtons() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-lang]'), function (b) {
      var on = b.getAttribute('data-lang') === lang;
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.classList.toggle('on', on);
    });
  }

  function set(next, opts) {
    opts = opts || {};
    if (next !== 'es' && next !== 'en') return;
    if (next === lang) { syncButtons(); return; }
    lang = next;
    var en = lang === 'en';

    nodes.forEach(function (n) {
      var v = en && EN[n.key] !== undefined ? EN[n.key] : n.es;
      n.el.innerHTML = v;
      /* Los títulos que script.js parte en palabras para animarlos se vuelven a partir */
      if (opts.live && window.__atSplit && (n.el.hasAttribute('data-split') || n.el.hasAttribute('data-words') || n.el.hasAttribute('data-letters'))) {
        window.__atSplit(n.el);
      }
    });
    attrNodes.forEach(function (a) {
      var v = en && EN[a.key] !== undefined ? EN[a.key] : a.es;
      if (v !== null) a.el.setAttribute(a.attr, v);
    });

    document.documentElement.lang = en ? 'en' : ES_META.html;
    document.title = en && EN['meta.title'] ? EN['meta.title'] : ES_META.title;
    if (metaDesc) metaDesc.setAttribute('content', en && EN['meta.desc'] ? EN['meta.desc'] : ES_META.desc);

    if (opts.persist) { try { localStorage.setItem(STORE, lang); } catch (e) {} }
    syncButtons();

    if (opts.live) {
      document.dispatchEvent(new CustomEvent('at:lang', { detail: { lang: lang } }));
      /* Los textos cambian de largo: se vuelven a medir las secciones (flota, escenas...) */
      requestAnimationFrame(function () { window.dispatchEvent(new Event('resize')); });
    }
  }

  function initialLang() {
    var q = /[?&]lang=(es|en)(?:&|#|$)/i.exec(location.search);
    if (q) return q[1].toLowerCase();
    try { var s = localStorage.getItem(STORE); if (s === 'es' || s === 'en') return s; } catch (e) {}
    return 'es';
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('[data-lang]') : null;
    if (b) set(b.getAttribute('data-lang'), { persist: true, live: true });
  });

  window.ATi18n = {
    t: t,
    set: function (l) { set(l, { persist: true, live: true }); },
    get lang() { return lang; }
  };

  set(initialLang());   /* arranque silencioso: script.js aún no corrió, así que no hay nada que reiniciar */
  syncButtons();
})();
