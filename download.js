// Points the download buttons straight at the files of the latest GitHub
// release, and ticks the visitor's system. Without JavaScript, or if GitHub
// doesn't answer, the buttons keep linking to the release page.
(function () {
  var ua = navigator.userAgent;
  var os = /Mac/.test(ua) && !/iPhone|iPad/.test(ua) ? "mac"
    : /Windows/.test(ua) ? "win"
    : /Linux/.test(ua) && !/Android/.test(ua) ? "linux" : null;
  var names = { mac: "macOS", win: "Windows", linux: "Linux" };
  var hero = document.getElementById("hero-download");
  var card = os && document.querySelector('.dl[data-os="' + os + '"]');
  if (card) {
    card.classList.add("mine");
    card.querySelector(".cap").insertAdjacentText("beforeend", " · tu sistema");
    if (hero) hero.textContent = "Descargar para " + names[os];
  }

  fetch("https://api.github.com/repos/thistinct/gancho/releases/latest", {
    headers: { Accept: "application/vnd.github+json" }
  })
    .then(function (r) { return r.ok ? r.json() : Promise.reject(r.status); })
    .then(function (release) {
      var assets = release.assets || [];
      document.querySelectorAll("a[data-asset]").forEach(function (a) {
        var re = new RegExp(a.getAttribute("data-asset"));
        var match = assets.find(function (x) { return re.test(x.name) && !/\.sig$/.test(x.name); });
        if (match) a.href = match.browser_download_url;
      });
      // The hero button downloads the first file of the visitor's system.
      var first = card && card.querySelector("a[data-asset]");
      if (hero && first && first.href.indexOf("/releases/download/") > 0) hero.href = first.href;
      var version = (release.tag_name || "").replace(/^v/, "");
      if (version) document.querySelectorAll("[data-version]").forEach(function (el) { el.textContent = version; });
    })
    .catch(function () {});
})();
