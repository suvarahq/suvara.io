// Draw the landscape at the viewport's native resolution so its fine ink lines stay crisp.
const canvas = document.querySelector('#dawn');
const ctx = canvas.getContext('2d');

function paintDawn() {
  const {width, height} = canvas.getBoundingClientRect();
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  const mobile = width <= 760;
  const sunX = width * (mobile ? .79 : .76);
  const sunY = height * (mobile ? .78 : .43);
  const radius = Math.min(width * .115, height * .26);
  const glow = ctx.createRadialGradient(sunX, sunY, radius, sunX, sunY, radius * 3);
  glow.addColorStop(0, '#f6d38799');
  glow.addColorStop(1, '#f6d38700');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);
  for (let ring = 1; ring <= 4; ring++) {
    ctx.beginPath();
    ctx.arc(sunX, sunY, radius * (1 + ring * .21), 0, 2 * Math.PI);
    ctx.strokeStyle = '#a67f4524';
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.arc(sunX, sunY, radius, 0, Math.PI * 2);
  ctx.fillStyle = '#f3b338';
  ctx.fill();
  const layers = ['#bdcbb0', '#90b8a6', '#59988a', '#287869', '#11594f', '#093f3c'];
  layers.forEach((color, layer) => {
    const ridge = x => {
      const t = x / width;
      const wave = Math.sin(t * 8 + layer * .72) * .057 + Math.sin(t * 17 - layer) * .013;
      const slope = (mobile ? .21 : .49) * Math.pow(t, 1.4);
      return height * (1.03 + layer * .056 - slope + wave);
    };
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(0, height);
    for (let x = 0; x <= width + 4; x += 4) ctx.lineTo(x, ridge(x));
    ctx.lineTo(width + 4, height); ctx.closePath();
    ctx.fillStyle = color; ctx.fill(); ctx.clip();
    ctx.strokeStyle = '#fff6ce40';
    ctx.lineWidth = .8;
    for (let offset = 5; offset < height; offset += 6) {
      ctx.beginPath();
      for (let x = 0; x <= width + 6; x += 6) {
        const y = ridge(x) + offset * (1.15 + .35 * Math.sin(x / width * 8 + layer));
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    ctx.restore();
  });
}
if (ctx) new ResizeObserver(paintDawn).observe(canvas);
