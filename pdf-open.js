(function () {
  if (window.__tensonPdfOpen) return;
  window.__tensonPdfOpen = true;

  function isPdfHref(href) {
    return !!href && href.charAt(0) === "/" && /\.pdf(\?|#|$)/i.test(href) && href.indexOf("..") < 0;
  }

  document.addEventListener("click", function (event) {
    var node = event.target;
    while (node && node.nodeType === 1 && node.tagName !== "A") node = node.parentNode;
    if (!node || node.tagName !== "A" || node.hasAttribute("download")) return;
    var href = node.getAttribute("href");
    if (!isPdfHref(href)) return;
    event.preventDefault();
    location.href = "/pdfview.html?f=" + encodeURIComponent(href);
  }, true);
})();
