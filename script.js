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
