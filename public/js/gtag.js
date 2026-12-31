// Loaded as an external file (not inline) so the CSP does not need a per-request nonce,
// which would break HTML cached in KV. The measurement ID comes from the data attribute.
(function () {
  var id = document.currentScript && document.currentScript.dataset.gaId;
  if (!id) return;
  window.dataLayer = window.dataLayer || [];
  function gtag() {
    dataLayer.push(arguments);
  }
  gtag("js", new Date());
  gtag("config", id);
})();
