// GendyMED phase 2 — shared Firebase Auth wiring (two-layer model).
// - Detects the sign-in state AUTOMATICALLY via onAuthStateChanged.
// - When signed in, the header login button becomes a staff-area link and a
//   sign-out button appears — no extra steps for the user.
// - Exposes window.GendyAuth for login.html / staff.html.
// - If the Firebase config is still a placeholder (see firebase-config.js),
//   nothing is initialised and pages show a clear "setup pending" state.
(function () {
  "use strict";

  var SDK_VERSION = "10.12.2";
  var SDK_BASE = "https://www.gstatic.com/firebasejs/" + SDK_VERSION + "/";
  var cfg = window.GENDYMED_FIREBASE_CONFIG || {};
  var configured =
    typeof cfg.apiKey === "string" && cfg.apiKey.indexOf("REPLACE_") !== 0 &&
    typeof cfg.appId === "string" && cfg.appId.indexOf("REPLACE_") !== 0;

  var state = { user: null, ready: false, auth: null };
  var listeners = [];

  function emit() {
    listeners.slice().forEach(function (fn) {
      try { fn(state.user); } catch (e) { /* listener errors must not break auth */ }
    });
    document.dispatchEvent(new CustomEvent("gendy-auth", {
      detail: { user: state.user, configured: configured }
    }));
  }

  window.GendyAuth = {
    configured: configured,
    get user() { return state.user; },
    get ready() { return state.ready; },
    onUser: function (fn) {
      listeners.push(fn);
      if (state.ready) { try { fn(state.user); } catch (e) {} }
    },
    signOut: function () {
      if (state.auth) return state.auth.signOut();
      return Promise.resolve();
    },
    _sdk: null
  };

  function updateHeader(user) {
    var link = document.querySelector("[data-auth-link]");
    if (!link) return;
    var en = document.documentElement.lang === "en";
    if (user) {
      link.textContent = en ? "Staff area" : "منطقة الفريق الطبي";
      link.setAttribute("href", link.getAttribute("data-staff-href") || "staff.html");
      if (!document.querySelector("[data-signout]")) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "btn btn-outline";
        btn.setAttribute("data-signout", "");
        btn.textContent = en ? "Sign out" : "تسجيل الخروج";
        btn.addEventListener("click", function () {
          window.GendyAuth.signOut().then(function () { window.location.reload(); });
        });
        link.parentNode.appendChild(btn);
      }
    }
  }

  if (!configured) {
    state.ready = true;
    emit();
    return;
  }

  Promise.all([
    import(SDK_BASE + "firebase-app.js"),
    import(SDK_BASE + "firebase-auth.js"),
    import(SDK_BASE + "firebase-firestore.js")
  ]).then(function (mods) {
    var app = mods[0].initializeApp(cfg);
    var auth = mods[1].getAuth(app);
    var db = mods[2].getFirestore(app);
    state.auth = auth;
    window.GendyAuth._sdk = { app: app, auth: auth, db: db, authMod: mods[1], fsMod: mods[2] };
    mods[1].onAuthStateChanged(auth, function (user) {
      state.user = user;
      state.ready = true;
      updateHeader(user);
      emit();
    });
  }).catch(function (err) {
    state.ready = true;
    emit();
    if (window.console) console.error("GendyMED auth init failed:", err);
  });
})();
