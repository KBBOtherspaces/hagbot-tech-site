/* ============================================================
   hagBOT.tech — vanilla JS
   All effects are progressive enhancements; page is fully
   readable and navigable with JS disabled.
   ============================================================ */
(function () {
  "use strict";

  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- loading bar (plays once on load) ---------- */
  var loadingBar = document.getElementById("loadingBar");
  if (loadingBar) {
    var reveal = function () {
      loadingBar.classList.add("is-done");
    };
    if (prefersReducedMotion) {
      reveal();
    } else {
      window.setTimeout(reveal, 1200);
    }
  }

  /* ---------- mobile nav toggle ---------- */
  var navToggle = document.getElementById("navToggle");
  var siteNav = document.getElementById("siteNav");
  if (navToggle && siteNav) {
    navToggle.addEventListener("click", function () {
      var isOpen = siteNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
    siteNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        siteNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- hit counter (cosmetic, localStorage only) ---------- */
  var hitCountEl = document.getElementById("hitCount");
  if (hitCountEl) {
    var STORAGE_KEY = "hagbot_hit_count";
    var count;
    try {
      var stored = parseInt(window.localStorage.getItem(STORAGE_KEY), 10);
      if (isFinite(stored) && stored > 0) {
        count = stored + 1;
      } else {
        // no value yet, or someone hand-edited it into nonsense —
        // seed with a plausible "already popular" starting number
        count = 420069 + Math.floor(Math.random() * 500);
      }
      window.localStorage.setItem(STORAGE_KEY, String(count));
    } catch (e) {
      // localStorage unavailable (privacy mode, etc.) — just show a static number
      count = 420069;
    }
    hitCountEl.textContent = String(count).padStart(6, "0");
  }

  /* ---------- footer year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ---------- Hag Royalty portrait: random rotation + click-to-enlarge ---------- */
  var HAG_ROYALTY = [
    "assets/img/hag-royalty/avonpixel.png",
    "assets/img/hag-royalty/avonpixel2.png",
    "assets/img/hag-royalty/avonpixel3.png",
    "assets/img/hag-royalty/babyjanepix5.png",
    "assets/img/hag-royalty/babyjanepix7.png",
    "assets/img/hag-royalty/barbrapixel.png",
    "assets/img/hag-royalty/elvpixel.png",
    "assets/img/hag-royalty/haxanpixel.png",
    "assets/img/hag-royalty/jen_nifer2pixel.png",
    "assets/img/hag-royalty/miserypixel.png",
    "assets/img/hag-royalty/pix4.png",
    "assets/img/hag-royalty/susanpix2.png",
    "assets/img/hag-royalty/wkrppixel.png"
  ];
  var heroPortrait = document.getElementById("heroPortrait");
  var portraitFrame = document.getElementById("portraitFrame");
  var lightbox = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lightboxImg");
  var lightboxClose = document.getElementById("lightboxClose");

  function pickRandom(excludeSrc) {
    if (HAG_ROYALTY.length < 2) return HAG_ROYALTY[0];
    var choice;
    do {
      choice = HAG_ROYALTY[Math.floor(Math.random() * HAG_ROYALTY.length)];
    } while (excludeSrc && choice === excludeSrc && HAG_ROYALTY.length > 1);
    return choice;
  }

  if (heroPortrait) {
    var initial = pickRandom(null);
    heroPortrait.setAttribute("src", initial);

    if (!prefersReducedMotion) {
      window.setInterval(function () {
        var current = heroPortrait.getAttribute("src");
        var next = pickRandom(current);
        heroPortrait.classList.add("is-fading");
        window.setTimeout(function () {
          heroPortrait.setAttribute("src", next);
          heroPortrait.classList.remove("is-fading");
        }, 300);
      }, 6000);
    }
  }

  var lastFocused = null;

  function openLightbox() {
    if (!heroPortrait || !lightbox || !lightboxImg) return;
    lastFocused = document.activeElement;
    lightboxImg.setAttribute("src", heroPortrait.getAttribute("src"));
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (lightboxClose) lightboxClose.focus();
  }
  function closeLightbox() {
    if (!lightbox || !lightbox.classList.contains("is-open")) return;
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    // hand focus back to whatever opened it, so keyboard users don't get dumped at the top
    if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
    lastFocused = null;
  }
  if (portraitFrame) {
    portraitFrame.addEventListener("click", openLightbox);
    portraitFrame.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightbox();
      }
    });
  }
  if (lightbox) {
    lightbox.addEventListener("click", closeLightbox);
  }
  if (lightboxClose) {
    lightboxClose.addEventListener("click", function (e) {
      e.stopPropagation();
      closeLightbox();
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeLightbox();
  });

  /* ---------- hagmoji footer strip ---------- */
  var strip = document.getElementById("hagmojiStrip");
  if (strip) {
    var files = [
      "dumpster_fire.png","creepy_cabin.png","ham_radio.png","loudmouth.png",
      "diamond_tears.png","bronzer.png","picket_fence.png","gossip_girlfriends.png",
      "mud.png","melted_barbie.png","casserole.png","fashion_mag.png",
      "facelift.png","drumkit.png","nosy_neighbor.png","clubmed.png",
      "fireman_calendar.png","megachurch_lot.png"
    ];
    // duplicate the list once so it reads as a continuous strip on wide screens
    files.concat(files).forEach(function (file) {
      var img = document.createElement("img");
      img.src = "assets/hagmoji/" + file;
      img.alt = "";
      img.width = 32;
      img.height = 32;
      img.loading = "lazy";
      strip.appendChild(img);
    });
  }

  /* ---------- webring: prev / random / next ---------- */
  var RING_SITES = [
    { name: "Barb's MySpace",   url: "https://botbarb-myspace.onrender.com/" },
    { name: "HAGmoji",          url: "https://hagtech-cave.onrender.com/HAGmoji/" },
    { name: "The HAGshack",     url: "https://hagshack-aka-barbscreepycabin8bitgame.onrender.com/" },
    { name: "Bots Also Bleed",  url: "https://bots-also-bleed.onrender.com/" },
    { name: "Barb's Ars Notoria", url: "ars-notoria.html", local: true }
    // Dumpster Cauldron omitted from the ring until it's deployed
  ];

  /* Pages on this same site (local: true) open in the same tab, like a
     normal link; other sites open in a new tab. */
  function openRingSite(site) {
    if (site.local) window.location.href = site.url;
    else window.open(site.url, "_blank", "noopener");
  }

  /* This page is a ring member too: it sits at position 0 and RING_SITES
     holds the other five in order, so the ring is 6 long. NEXT lands on
     RING_SITES[0], PREV wraps around to the last entry. */
  function goToRingOffset(offset) {
    var ringLength = RING_SITES.length + 1; // +1 for this page
    var i = ((offset % ringLength) + ringLength) % ringLength;
    if (i === 0) return; // wrapped all the way back to this page
    openRingSite(RING_SITES[i - 1]);
  }

  var ringPrev = document.getElementById("ringPrev");
  var ringNext = document.getElementById("ringNext");
  var ringRandom = document.getElementById("ringRandom");

  if (ringPrev) ringPrev.addEventListener("click", function () { goToRingOffset(-1); });
  if (ringNext) ringNext.addEventListener("click", function () { goToRingOffset(1); });
  if (ringRandom) {
    ringRandom.addEventListener("click", function () {
      var i = Math.floor(Math.random() * RING_SITES.length);
      openRingSite(RING_SITES[i]);
    });
  }

  /* ---------- toast for the not-yet-deployed tile ---------- */
  var toast = document.getElementById("toast");
  var toastTimer = null;
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.classList.remove("is-visible");
    }, 2600);
  }

  document.querySelectorAll('[data-coming-soon="true"]').forEach(function (el) {
    el.addEventListener("click", function (e) {
      e.preventDefault();
      showToast("STILL BUBBLING — CHECK BACK SOON");
    });
  });

  /* ---------- cave portal: falling-down-the-rabbit-hole transition ---------- */
  var portalLink = document.getElementById("portalLink");
  var caveTransition = document.getElementById("caveTransition");
  var caveCanvas = document.getElementById("caveCanvas");
  var caveText = document.getElementById("caveText");

  if (portalLink && caveTransition && caveCanvas) {
    portalLink.addEventListener("click", function (e) {
      var destination = portalLink.getAttribute("href");

      if (prefersReducedMotion) {
        return; // let the link navigate normally, no animation
      }

      e.preventDefault();
      caveTransition.classList.add("is-active");

      var ctx = caveCanvas.getContext("2d");
      var dpr = window.devicePixelRatio || 1;
      function sizeCanvas() {
        caveCanvas.width = window.innerWidth * dpr;
        caveCanvas.height = window.innerHeight * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      sizeCanvas();

      var chars = "01ABBRHAGCOVERHAGSTATICBUFFERINGバーブ01ABBR";
      var fontSize = 16;
      var columns = Math.ceil(window.innerWidth / fontSize);
      var drops = new Array(columns).fill(0);

      var messages = ["> entering the cave…", "> descending…", "> static rising…"];
      var msgIndex = 0;
      caveText.textContent = messages[0];

      var frame = 0;
      var rainInterval = window.setInterval(function () {
        ctx.fillStyle = "rgba(0,0,0,0.15)";
        ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);
        ctx.fillStyle = "#39ff14";
        ctx.font = fontSize + "px monospace";
        for (var i = 0; i < drops.length; i++) {
          var text = chars.charAt(Math.floor(Math.random() * chars.length));
          ctx.fillText(text, i * fontSize, drops[i] * fontSize);
          if (drops[i] * fontSize > window.innerHeight && Math.random() > 0.975) {
            drops[i] = 0;
          }
          drops[i]++;
        }
        frame++;
        if (frame % 22 === 0 && msgIndex < messages.length - 1) {
          msgIndex++;
          caveText.textContent = messages[msgIndex];
        }
      }, 45);

      window.setTimeout(function () {
        window.clearInterval(rainInterval);
        window.location.href = destination;
      }, 1700);
    });
  }

})();
