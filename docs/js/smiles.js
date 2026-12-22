// smiles.js — renders all <canvas data-smiles="..."> elements on the page
(function () {
  function renderSmiles() {
    if (typeof SmilesDrawer === 'undefined') {
      console.warn('SmilesDrawer library not loaded — skipping SMILES rendering.');
      return;
    }
    var canvasList = document.querySelectorAll('canvas[data-smiles]');
    if (canvasList.length === 0) return;

    SmilesDrawer.apply(
      { width: 220, height: 180 },
      'canvas[data-smiles]',
      'light',
      function (err) { console.error('SMILES error:', err); }
    );
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderSmiles);
  } else {
    renderSmiles();
  }
})();
