// Centralized image fallback safeguard.
// Tier 1: the original remote image.
// Tier 2: a local, always-available placeholder graphic.
// Tier 3: if even the placeholder fails, the image is hidden so the
//         existing neutral background behind it (bg-brand-hairline on the
//         parent container) shows through instead of a broken-image icon.
// A per-image flag prevents any possibility of a retry loop.
(function () {
  var FALLBACK_SRC = "/images/vehicle-photo-unavailable.jpg";

  function handleError(img) {
    var stage = img.getAttribute("data-fallback-stage") || "0";
    if (stage === "0") {
      img.setAttribute("data-fallback-stage", "1");
      img.src = FALLBACK_SRC;
      img.classList.add("object-contain", "p-8");
      img.classList.remove("object-cover");
    } else {
      img.setAttribute("data-fallback-stage", "2");
      img.style.display = "none";
    }
  }

  function attach(img) {
    if (img.getAttribute("data-fallback-attached")) return;
    img.setAttribute("data-fallback-attached", "true");
    img.addEventListener("error", function () {
      handleError(img);
    });
    // Handle images that had already failed before this script ran.
    if (img.complete && img.naturalWidth === 0 && img.getAttribute("src")) {
      handleError(img);
    }
  }

  function init() {
    document.querySelectorAll("img").forEach(attach);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
