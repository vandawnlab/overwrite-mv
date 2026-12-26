// SPDX-License-Identifier: MIT
// Visible by default in exported pixels. This is a credit, not an access control.
(() => {
  const author = "Dawn";
  const source = "https://github.com/vandawnlab/overwrite-mv";
  function paint(g) {
    const {width, height} = g.canvas;
    g.save();
    g.setTransform(width/1920, 0, 0, height/1080, 0, 0);
    g.globalCompositeOperation = 'source-over';
    g.globalAlpha = 0.89;
    g.shadowColor = '#0d031e';
    g.shadowBlur = 4 * width / 1920;
    g.font = '600 24px "Segoe UI", Arial, sans-serif';
    g.textAlign = 'right';
    g.textBaseline = 'middle';
    g.lineWidth = 3;
    g.lineJoin = 'round';
    g.strokeStyle = 'rgba(13,5,29,.65)';
    g.fillStyle = '#fff3ff';
    const label = 'Framework adaptation  /  ' + author;
    g.strokeText(label, 1862, 1022);
    g.fillText(label, 1862, 1022);
    g.restore();
  }
  globalThis.OverwriteCredit = Object.freeze({ author, source, paint });
})();
