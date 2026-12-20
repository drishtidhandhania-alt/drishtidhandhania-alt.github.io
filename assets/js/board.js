// Marks the project card in view on the side marker (A, B, C, D).
// The marker links work without this script; it only shows which card you're on.
(function () {
  var links = document.querySelectorAll(".reel-nav__link");
  if (!links.length || !("IntersectionObserver" in window)) return;

  var byId = {};
  links.forEach(function (link) {
    byId[link.getAttribute("href").slice(1)] = link;
  });

  function mark(id) {
    links.forEach(function (link) {
      if (link === byId[id]) {
        link.setAttribute("aria-current", "step");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) mark(entry.target.id);
      });
    },
    { rootMargin: "-45% 0px -45% 0px" }
  );

  Object.keys(byId).forEach(function (id) {
    var card = document.getElementById(id);
    if (card) observer.observe(card);
  });

  mark(Object.keys(byId)[0]);
})();
