/* LittleWorks Lab free sample license: see LICENSE.txt. */
(function () {
  'use strict';
  const L = typeof module !== 'undefined' ? require('./common.js') : window.LW;
  function geometry(w, h, orientation, mode) {
    if (!Number.isInteger(w) || !Number.isInteger(h) || w < 1 || h < 1 ||
        w * h > 40000000 || !['portrait', 'landscape'].includes(orientation) ||
        !['crop', 'fit'].includes(mode)) throw Error('Invalid image dimensions or export settings.');
    const r = orientation === 'landscape' ? 3 / 2 : 2 / 3;
    let width = orientation === 'landscape' ? 800 : Math.round(800 * r);
    let height = orientation === 'landscape' ? Math.round(800 / r) : 800;
    let sourceWidth = w, sourceHeight = h;
    if (mode === 'crop') {
      if (w / h > r) sourceWidth = h * r;
      else sourceHeight = w / r;
    }
    const scale = mode === 'crop'
      ? Math.max(width / sourceWidth, height / sourceHeight)
      : Math.min(width / w, height / h);
    if (scale > 1) {
      width = Math.max(1, Math.round(width / scale));
      height = Math.max(1, Math.round(height / scale));
    }
    return {width, height, sourceWidth, sourceHeight};
  }
  if (typeof module !== 'undefined') module.exports = {geometry};
  if (typeof document === 'undefined') return;
  const $ = id => document.getElementById(id);
  let item = null, busy = false;
  function options() {
    return {orientation: $('orientation').value, mode: $('mode').value,
      format: $('format').value, background: $('background').value,
      x: Number($('focalx').value) / 100, y: Number($('focaly').value) / 100};
  }
  function controls() {
    document.querySelectorAll('input,select,button').forEach(el => { el.disabled = busy; });
    $('export').disabled = busy || !item;
    $('focalx').disabled = $('focaly').disabled = busy || $('mode').value === 'fit';
  }
  function draw(canvas, image, g, o) {
    const ctx = canvas.getContext('2d');
    if (!ctx) throw Error('Canvas export is unavailable in this browser.');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (o.format === 'jpeg' || o.mode === 'fit') {
      ctx.fillStyle = o.background;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    if (o.mode === 'crop') {
      ctx.drawImage(image, (image.naturalWidth - g.sourceWidth) * o.x,
        (image.naturalHeight - g.sourceHeight) * o.y,
        g.sourceWidth, g.sourceHeight, 0, 0, canvas.width, canvas.height);
    } else {
      const s = Math.min(canvas.width / image.naturalWidth, canvas.height / image.naturalHeight);
      const w = image.naturalWidth * s, h = image.naturalHeight * s;
      ctx.drawImage(image, (canvas.width - w) / 2, (canvas.height - h) / 2, w, h);
    }
  }
  function repaint() {
    const o = options();
    $('ratio').textContent = '2:3 ' + o.orientation;
    controls();
    if (!item) return;
    const g = geometry(item.image.naturalWidth, item.image.naturalHeight, o.orientation, o.mode);
    const c = $('preview');
    c.width = g.width; c.height = g.height;
    draw(c, item.image, g, o);
    $('source-info').textContent = `${item.name} · source ${item.image.naturalWidth} × ${item.image.naturalHeight}px · sample export ${g.width} × ${g.height}px`;
  }
  async function loadFile(file, internal = false) {
    if (busy || !file) return;
    busy = true; item = null; controls();
    const c = $('preview');
    c.getContext('2d').clearRect(0, 0, c.width, c.height);
    $('source-info').textContent = '';
    $('status').textContent = 'Reading one image locally…';
    let url;
    try {
      if (file.size > 30 * 1024 * 1024) throw Error('Use an image smaller than 30 MB.');
      if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) &&
          !(internal && file.type === 'image/svg+xml')) throw Error('Choose one JPG, PNG or WebP image.');
      url = URL.createObjectURL(file);
      const image = new Image();
      await new Promise((resolve, reject) => {
        image.onload = resolve;
        image.onerror = () => reject(Error('This image could not be decoded. Try another JPG, PNG or WebP.'));
        image.src = url;
      });
      geometry(image.naturalWidth, image.naturalHeight, 'portrait', 'crop');
      item = {name: file.name, image};
      $('focalx').value = $('focaly').value = '50';
      $('status').textContent = 'One image ready. Adjust the composition, then download a sample ZIP.';
    } catch (err) {
      $('status').textContent = err.message;
    } finally {
      if (url) URL.revokeObjectURL(url);
      busy = false; repaint();
    }
  }
  $('file').addEventListener('change', e => loadFile(e.target.files[0]));
  $('example').addEventListener('click', () => {
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="1800" height="2400" viewBox="0 0 1800 2400"><rect width="1800" height="2400" fill="#efe8d6"/><circle cx="1080" cy="900" r="540" fill="#c27754"/><path d="M-80 2020C640 910 1200 1740 1900 1280V2600H-80" fill="#285e51"/><path d="M-60 2240C620 1480 1430 2090 1900 1790V2500H-60" fill="#a7b293"/><circle cx="540" cy="550" r="110" fill="#ddbe78"/><path d="M900 720V1900M900 1000L560 790M900 1350L1250 1090" stroke="#eee6cf" stroke-width="25" fill="none"/><text x="140" y="2220" font-family="serif" font-size="60" fill="#fff">A QUIET PLACE</text></svg>';
    loadFile(new File([svg], 'sample-artwork.svg', {type: 'image/svg+xml'}), true);
  });
  ['orientation', 'mode', 'format', 'background'].forEach(id => $(id).addEventListener('change', repaint));
  ['focalx', 'focaly'].forEach(id => $(id).addEventListener('input', repaint));
  $('export').addEventListener('click', async () => {
    if (busy || !item) return;
    const current = item, o = options();
    busy = true; controls(); $('status').textContent = 'Preparing your sample ZIP…';
    const canvas = document.createElement('canvas');
    try {
      const g = geometry(current.image.naturalWidth, current.image.naturalHeight, o.orientation, o.mode);
      canvas.width = g.width; canvas.height = g.height;
      draw(canvas, current.image, g, o);
      const type = o.format === 'png' ? 'image/png' : 'image/jpeg';
      const blob = await new Promise(resolve => canvas.toBlob(resolve, type, .92));
      if (!blob) throw Error('The browser could not encode this image.');
      const base = current.name.replace(/\.[^.]+$/, '').replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 65) || 'artwork';
      const name = `01-${base}/2x3-${o.orientation}-${g.width}x${g.height}.${o.format === 'png' ? 'png' : 'jpg'}`;
      const manifest = [{file: name, source: current.name, width: g.width, height: g.height,
        mode: o.mode, enlarged: false, cropX: o.x, cropY: o.y, sample: true}];
      const zip = L.packZip([
        {name, data: new Uint8Array(await blob.arrayBuffer())},
        {name: 'dimensions.json', data: JSON.stringify(manifest, null, 2)},
        {name: 'PRINT-GUIDE.txt', data: 'PrintPack Studio — FREE SAMPLE\n\nOne 2:3 export, up to 800 pixels on the longest edge. This is a workflow preview, not a full-resolution print file. No enlargement was used. Actual pixel dimensions are in the filename and dimensions.json. Crop removes edges; fit adds the selected border color. Divide pixels by your working PPI to calculate inches. DPI labels do not add detail. Check source quality, crop and colour with your print provider. The $12 full edition is purchased separately.\n'}
      ]);
      L.download(zip, 'PrintPack-demo.zip');
      $('status').textContent = `Sample ZIP prepared: 1 image, ${g.width} × ${g.height}px, plus dimensions and print guide. If the browser asks, allow the download.`;
    } catch (err) {
      $('status').textContent = err.message;
    } finally {
      canvas.width = canvas.height = 1;
      busy = false; controls();
    }
  });
  controls();
})();
