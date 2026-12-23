/* Les 5 transitions de page de la vidéo « TRANSITION ». Christopher Teghunian · Tint Studio.
   Sans bibliothèque. À mettre dans le <head> de CHAQUE page, sans defer ni async :
   <script src="/transitions.js" data-effet="rideau" data-couleur="#0A0A0A"></script>
   Effets : objet, rideau, mosaique, couleur, fenetre. Réglages : voir SKILL.md. */
(function () {
  "use strict";
  if (window.TransitionPage) return;
  var racine = document.documentElement, balise = document.currentScript, reglages = (balise && balise.dataset) || {};
  var CLE = "transition-page", calme = matchMedia("(prefers-reduced-motion: reduce)");
  var EFFETS = ["objet", "rideau", "mosaique", "couleur", "fenetre"];
  var effet = EFFETS.indexOf(reglages.effet) < 0 ? "rideau" : reglages.effet;
  var vitesse = Math.min(3, Math.max(0.4, parseFloat(reglages.vitesse) || 1));
  var couleur = reglages.couleur || { objet: "#F59A1B", rideau: "#0A0A0A", mosaique: "#1B3BFF", couleur: "#E10A2A", fenetre: "#0D0E12" }[effet];
  var palette = (reglages.palette || "#1B3BFF,#FF4B1F,#0FA958,#FFB300,#F59AE0").split(",").map(function (c) { return c.trim(); });
  var couche = null, occupe = false;

  /* ---------- outils ---------- */
  function el(css, parent) { var d = document.createElement("div"); d.style.cssText = css; (parent || couche).appendChild(d); return d; }
  function anime(e, images, duree, options) {
    var o = { duration: duree / vitesse, easing: "cubic-bezier(.76,0,.24,1)", fill: "both" };
    for (var k in options || {}) o[k] = k === "delay" ? options[k] / vitesse : options[k];
    return e.animate(images, o).finished.catch(function () {});
  }
  function pose() {
    retire();
    couche = document.createElement("div");
    couche.setAttribute("aria-hidden", "true"); couche.setAttribute("data-transition-page", "");
    couche.style.cssText = "all:initial;position:fixed;inset:0;z-index:2147483647;overflow:hidden;display:block;contain:strict";
    racine.appendChild(couche);
  }
  function retire() { if (couche) couche.remove(); couche = null; }
  function memoire(v) {
    try {
      if (v !== undefined) return sessionStorage.setItem(CLE, JSON.stringify(v));
      var m = JSON.parse(sessionStorage.getItem(CLE)); sessionStorage.removeItem(CLE); return m;
    } catch (e) { return null; }
  }

  /* ---------- 1. l'objet qui balaie ---------- */
  var RONDELLE = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><circle cx="100" cy="100" r="99" fill="#F07F09"/><circle cx="100" cy="100" r="91" fill="#FFE9BF"/><g fill="#FF9D1E">' +
    [0, 45, 90, 135, 180, 225, 270, 315].map(function (a) { return '<path d="M100 92 72 30Q100 8 128 30Z" stroke="#FF9D1E" stroke-width="7" stroke-linejoin="round" transform="rotate(' + a + ' 100 100)"/>'; }).join("") +
    '</g><g stroke="#FFC46B" stroke-width="4" stroke-linecap="round">' + [0, 45, 90, 135, 180, 225, 270, 315].map(function (a) { return '<path d="M92 40l4 18M109 36l-3 22" transform="rotate(' + a + ' 100 100)"/>'; }).join("") + "</g></svg>");
  function objets() {
    var L = innerWidth, H = innerHeight, s = Math.max(120, Math.min(260, Math.max(L, H) / 5.5)), px = s * 0.78, py = s * 0.66, liste = [];
    var fond = el("position:absolute;inset:0;background:" + couleur);
    for (var r = 0, y = 0; y < H + s; r++, y += py) for (var x = r % 2 ? -px / 2 : 0; x < L + s; x += px) {
      var i = document.createElement("img"); i.alt = ""; i.src = reglages.objet || RONDELLE;
      i.style.cssText = "all:initial;position:absolute;object-fit:contain;width:" + s + "px;height:" + s + "px;left:" + (x - s / 2) + "px;top:" + (y - s / 2) + "px";
      couche.appendChild(i);
      var dx = x - L / 2, dy = y - H / 2, d = Math.hypot(dx, dy) || 1, loin = Math.hypot(L, H) / 2 + s;
      liste.push({ e: i, d: d / loin, a: (r * 47 + x) % 360, vx: dx / d * (loin - d + s), vy: dy / d * (loin - d + s) });
    }
    return { fond: fond, liste: liste };
  }
  function hors(o) { return "translate(" + o.vx + "px," + o.vy + "px) rotate(" + (o.a + 160) + "deg)"; }
  function enPlace(o) { return "translate(0,0) rotate(" + o.a + "deg)"; }

  /* ---------- 3. la mosaïque ---------- */
  function mosaique(couvre, duree) {
    var c = document.createElement("canvas"), cote = Math.max(14, Math.round(Math.max(innerWidth, innerHeight) / 56));
    c.width = Math.ceil(innerWidth / cote); c.height = Math.ceil(innerHeight / cote);
    c.style.cssText = "all:initial;display:block;position:absolute;left:0;top:0;image-rendering:pixelated;width:" + c.width * cote + "px;height:" + c.height * cote + "px";
    couche.appendChild(c);
    var g = c.getContext("2d"), cases = [];
    for (var y = 0; y < c.height; y++) for (var x = 0; x < c.width; x++)
      cases.push([x, y, (1 - x / c.width) * 0.62 + Math.random() * 0.26, palette[Math.random() * palette.length | 0]]);
    function dessine(p) {
      g.clearRect(0, 0, c.width, c.height);
      for (var i = 0; i < cases.length; i++) {
        var k = cases[i], a = Math.max(0, Math.min(1, (p - k[2]) / 0.12));
        if (!couvre) a = 1 - a;
        if (a) { g.globalAlpha = a; g.fillStyle = k[3]; g.fillRect(k[0], k[1], 1, 1); }
      }
    }
    dessine(0);
    return function () {
      return new Promise(function (fini) {
        var t0 = performance.now();
        (function pas(t) { var p = Math.min(1, Math.max(0, (t - t0) / (duree / vitesse))); dessine(p); p < 1 ? requestAnimationFrame(pas) : fini(); })(t0);
      });
    };
  }

  /* ---------- 4. le bloc de couleur ---------- */
  function bandes(sortie) {
    var b = el("position:absolute;top:0;bottom:0;left:-60%;width:220%;will-change:transform");
    [[0, 100], [sortie ? -5 : 101.5, 3], [sortie ? -8 : 106, 1.2]].forEach(function (m) {
      el("position:absolute;top:-1px;bottom:-1px;left:" + m[0] + "%;width:" + m[1] + "%;transform:skewX(-18deg);background:" + couleur, b);
    });
    return b;
  }

  /* ---------- couvrir (page de départ) et découvrir (page d'arrivée) ---------- */
  var COUVRE = {
    objet: function () {
      var o = objets();
      anime(o.fond, [{ opacity: 0 }, { opacity: 0, offset: 0.8 }, { opacity: 1 }], 900, { easing: "linear" });
      return Promise.all(o.liste.map(function (k) { return anime(k.e, [{ transform: hors(k) }, { transform: enPlace(k) }], 620, { delay: (1 - Math.min(1, k.d)) * 260, easing: "cubic-bezier(.2,.8,.2,1)" }); }));
    },
    rideau: function (m) {
      var p = el("position:absolute;inset:0;background:" + couleur), t = nom(p, m);
      anime(t, [{ transform: "translateY(110%)" }, { transform: "none" }], 700, { delay: 380, easing: "cubic-bezier(.2,.8,.2,1)" });
      return anime(p, [{ transform: "translateY(100%)" }, { transform: "none" }], 750).then(function () { return attendre(m.titre ? 650 : 0); });
    },
    mosaique: function () { return mosaique(true, 850)(); },
    couleur: function () { return anime(bandes(false), [{ transform: "translateX(-105%)" }, { transform: "none" }], 700); },
    fenetre: function () {
      var p = el("position:absolute;inset:0;background:" + couleur);
      var corps = document.body; if (corps) anime(corps, [{ translate: "0 0" }, { translate: "0 -14vh" }], 520, { easing: "cubic-bezier(.5,0,.75,0)" });
      return anime(p, [{ opacity: 0 }, { opacity: 1 }], 520, { easing: "ease-in" });
    }
  };
  var DECOUVRE = {
    objet: function () {
      var o = objets(); o.liste.forEach(function (k) { k.e.style.transform = enPlace(k); });
      return function () {
        anime(o.fond, [{ opacity: 1 }, { opacity: 0 }], 160, { easing: "linear" });
        return Promise.all(o.liste.map(function (k) { return anime(k.e, [{ transform: enPlace(k) }, { transform: hors(k) }], 700, { delay: Math.min(1, k.d) * 160, easing: "cubic-bezier(.6,0,.8,.3)" }); }));
      };
    },
    rideau: function (m) {
      var p = el("position:absolute;inset:0;background:" + couleur), t = nom(p, m);
      return function () {
        anime(t, [{ transform: "none", opacity: 1 }, { transform: "translateY(-60%)", opacity: 0 }], 600, { easing: "ease-in" });
        return anime(p, [{ clipPath: "inset(0 0 0 0)" }, { clipPath: "inset(0 0 100% 0)" }], 900);
      };
    },
    mosaique: function () { return mosaique(false, 850); },
    couleur: function () { var b = bandes(true); return function () { return anime(b, [{ transform: "none" }, { transform: "translateX(105%)" }], 750); }; },
    fenetre: function () {
      // un trou transparent entouré d'une ombre immense : la page se voit à travers, sans la toucher
      var f = el("position:absolute;left:50%;top:50%;width:0;height:0;box-shadow:0 0 0 300vmax " + couleur);
      function cadre(l, h, r) { return { width: l + "px", height: h + "px", marginLeft: -l / 2 + "px", marginTop: -h / 2 + "px", borderRadius: r + "px" }; }
      return function () {
        var L = innerWidth, H = innerHeight;
        return anime(f, [
          Object.assign(cadre(L * 0.42, 0, 10), { easing: "cubic-bezier(.2,.8,.2,1)" }),
          Object.assign(cadre(L * 0.42, H * 0.24, 10), { offset: 0.36 }),
          Object.assign(cadre(L * 0.44, H * 0.26, 10), { offset: 0.5, easing: "cubic-bezier(.76,0,.24,1)" }),
          cadre(L, H, 0)], 1350, { easing: "linear" });
      };
    }
  };
  function nom(parent, m) {
    var masque = el("position:absolute;left:6%;right:6%;top:50%;transform:translateY(-50%);overflow:hidden;text-align:center", parent);
    var t = el("display:block;padding:.12em 0;color:" + (reglages.texte || "#fff") + ";font:400 clamp(28px,5vw,72px)/1.15 " + (m.police || "Georgia, serif"), masque);
    t.textContent = m.titre || ""; return t;
  }
  function attendre(ms) { return new Promise(function (f) { setTimeout(f, ms / vitesse); }); }
  function pret() {   // la page d'arrivée est lue : on découvre. Jamais plus de 2,5 s d'attente.
    return Promise.race([attendre(2500), new Promise(function (f) { document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", f, { once: true }) : f(); })
      .then(function () { return Promise.race([attendre(700), document.fonts ? document.fonts.ready : 0]); })]);
  }
  function details(titre) {
    var h = document.querySelector("h1,h2");
    return { quand: Date.now(), titre: (titre || "").replace(/\s+/g, " ").trim().slice(0, 48), police: reglages.police || (h ? getComputedStyle(h).fontFamily : "") };
  }
  function decouvre(m) {
    pose(); var mienne = couche, joue = DECOUVRE[effet](m);
    return pret().then(function () { return new Promise(requestAnimationFrame); }).then(joue).catch(function () {}).then(function () { if (couche === mienne) { retire(); occupe = false; } });
  }

  function libere() {   // rend la page normale, quoi qu'il se soit passé
    retire(); occupe = false;
    if (document.body) document.body.getAnimations().forEach(function (a) { if (!a.animationName && !a.transitionProperty) a.cancel(); });
  }
  function chemin(u) { return u.replace(/\/?(index)?(\.html?)?\/?$/, ""); }   // /page, /page/ et /page.html : la même page

  /* ---------- arrivée sur une page ---------- */
  var recu = memoire();
  if (recu && recu.vers === chemin(location.pathname) && Date.now() - recu.quand < 15000 && !calme.matches) { try { decouvre(recu); } catch (e) { retire(); } }

  /* ---------- départ : clic sur un lien du site ---------- */
  function lienDuSite(e) {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return null;
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download") || a.closest("[data-sans-transition]")) return null;
    var u = new URL(a.href, location.href);
    if (u.protocol !== location.protocol || u.host !== location.host) return null;
    if (/\.(pdf|zip|rar|7z|dmg|exe|jpe?g|png|webp|avif|gif|svg|mp4|mov|mp3|wav|docx?|xlsx?|pptx?|csv|txt|json|xml|epub|ics|vcf)$/i.test(u.pathname)) return null;
    if (u.pathname === location.pathname && u.search === location.search) return null;   // ancre ou même page
    return a;
  }
  if (reglages.mode !== "manuel") {
    document.addEventListener("click", function (e) {
      var a = lienDuSite(e); if (!a || calme.matches) return;
      e.preventDefault(); if (occupe) return; occupe = true;
      var m = details(a.dataset.titre || a.innerText), partie = false, secours;
      function part() { if (partie) return; partie = true; m.quand = Date.now(); m.vers = chemin(new URL(a.href).pathname); memoire(m); location.href = a.href;
        secours = setTimeout(function () { memoire(); libere(); }, 8000); }   // un téléchargement ou un serveur en panne : la page se libère
      addEventListener("pagehide", function () { partie = true; clearTimeout(secours); }, { once: true });
      setTimeout(part, 4000 / vitesse);   // quoi qu'il arrive, le lien marche
      try { pose(); COUVRE[effet](m).then(part, part); } catch (x) { part(); }
    });
  }
  // bouton Retour du navigateur : la page revient telle quelle, sans couche oubliée
  addEventListener("pageshow", function (e) { if (e.persisted) libere(); });

  /* ---------- sites en React, Next, Vue… : TransitionPage.aller(() => router.push("/projet"), "Titre") ---------- */
  window.TransitionPage = {
    aller: function (change, titre) {
      if (calme.matches) return Promise.resolve(change());
      if (occupe) return Promise.resolve(); occupe = true;
      var m = details(titre); pose();
      return COUVRE[effet](m).catch(function () {}).then(change).catch(function (e) { console.error(e); }).then(function () {
        if (document.body) document.body.getAnimations().forEach(function (a) { if (!a.animationName && !a.transitionProperty) a.cancel(); });
        return decouvre(m);
      });
    }
  };
})();
