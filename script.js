// ===== EDIT HERE when you add a new article =====
// Popular posts: list your most-read articles here, best first.
var POPULAR = [
  { slug: "beginner-guide-to-investing", title: "A Beginner\u2019s Guide to Investing: Start Small, Stay Steady" },
  { slug: "budget-50-30-20", title: "How to Build a Budget You Will Actually Follow" },
  { slug: "emergency-fund-basics", title: "Emergency Fund Basics: How Much to Save and Where to Keep It" }
];
// ================================================

(function () {
  // Popular posts list
  var box = document.getElementById("popular");
  if (box) {
    var here = location.pathname.split("/").pop().replace(".html", "");
    var items = POPULAR.filter(function (p) { return p.slug !== here; });
    if (items.length) {
      var html = "<h2>Popular posts</h2><ol>";
      items.forEach(function (p) {
        html += '<li><a href="' + p.slug + '.html">' + p.title + "</a></li>";
      });
      box.innerHTML = html + "</ol>";
    }
  }

  // Email subscribe: stay on the same page
  document.querySelectorAll("form.sub").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var btn = form.querySelector("button");
      var old = btn.textContent;
      btn.disabled = true;
      btn.textContent = "Subscribing...";
      fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" }
      }).then(function (r) {
        if (!r.ok) throw new Error("fail");
        form.innerHTML = '<p class="done" role="status"><strong>\u2713 Subscribed!</strong> Thank you for joining fintips. Your first tip is on its way.</p>';
      }).catch(function () {
        btn.disabled = false;
        btn.textContent = old;
        var m = form.querySelector(".err");
        if (!m) { m = document.createElement("p"); m.className = "small err"; m.setAttribute("role", "alert"); form.appendChild(m); }
        m.textContent = "Sorry, something went wrong. Please check your email and try again.";
      });
    });
  });
})();

// Share buttons (article pages only)
(function () {
  var art = document.querySelector("article.post");
  if (!art) return;
  var link = location.href.split("#")[0];
  var u = encodeURIComponent(link);
  var t = encodeURIComponent(document.title);
  var box = document.createElement("div");
  box.className = "share";
  var st = document.createElement("style");
  st.textContent =
    ".share{margin:2.2rem 0 0;padding:1.1rem 1.3rem;background:#eef5f0;border-radius:10px;font-family:'Times New Roman',Times,serif}" +
    ".share strong{display:block;font-size:1.15rem}" +
    ".sbtns{display:flex;flex-wrap:wrap;gap:.6rem;margin-top:.7rem}" +
    ".sbtns a,.sbtns button{font-family:inherit;font-size:1rem;padding:.5rem 1rem;border:1px solid #1e4a35;color:#1e4a35;background:#fff;border-radius:6px;text-decoration:none;cursor:pointer;line-height:1.3;display:inline-block}" +
    ".sbtns a:hover,.sbtns button:hover{background:#1e4a35;color:#fff}";
  document.head.appendChild(st);
  box.innerHTML =
    "<strong>Share this article</strong>" +
    '<div class="sbtns">' +
    '<a target="_blank" rel="noopener" href="https://www.facebook.com/sharer/sharer.php?u=' + u + '">Facebook</a>' +
    '<a target="_blank" rel="noopener" href="https://wa.me/?text=' + t + "%20" + u + '">WhatsApp</a>' +
    '<a target="_blank" rel="noopener" href="https://twitter.com/intent/tweet?text=' + t + "&url=" + u + '">X</a>' +
    '<a target="_blank" rel="noopener" href="https://www.linkedin.com/sharing/share-offsite/?url=' + u + '">LinkedIn</a>' +
    '<button type="button" class="copy">Copy link</button>' +
    "</div>";
  var note = art.querySelector(".note");
  if (note) art.insertBefore(box, note); else art.appendChild(box);

  var copy = box.querySelector(".copy");
  copy.addEventListener("click", function () {
    var done = function () { copy.textContent = "Link copied!"; setTimeout(function () { copy.textContent = "Copy link"; }, 2000); };
    if (navigator.clipboard) { navigator.clipboard.writeText(link).then(done); }
    else { var i = document.createElement("input"); i.value = link; document.body.appendChild(i); i.select(); document.execCommand("copy"); i.remove(); done(); }
  });

  if (navigator.share) {
    var n = document.createElement("button");
    n.type = "button"; n.textContent = "Share...";
    n.addEventListener("click", function () { navigator.share({ title: document.title, url: link }).catch(function () {}); });
    box.querySelector(".sbtns").insertBefore(n, copy);
  }
})();
