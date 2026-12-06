(() => {
  const now = new Date();
  if (now.getMonth() !== 11 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const storageKey = `wtb-holiday-fireworks-${now.getFullYear()}`;
  try {
    if (localStorage.getItem(storageKey)) return;
  } catch {
    return;
  }

  const style = document.createElement('style');
  style.textContent = `
    .holiday-fireworks{position:fixed;inset:0;z-index:9999;overflow:hidden;pointer-events:none;contain:layout paint}
    .holiday-burst{position:absolute;left:var(--x);top:var(--y)}
    .holiday-burst::before{content:"";position:absolute;left:-5px;top:-5px;width:10px;height:10px;border:2px solid #f3b51f;border-radius:50%;opacity:0;animation:holiday-ring 900ms ease-out var(--burst-delay) both}
    .holiday-spark{position:absolute;left:-2px;top:-5px;width:4px;height:10px;border-radius:4px;background:var(--spark-color);box-shadow:0 0 7px var(--spark-color);opacity:0;animation:holiday-spark 1050ms ease-out var(--delay) both}
    @keyframes holiday-ring{12%{opacity:.9;transform:scale(1)}100%{opacity:0;transform:scale(5)}}
    @keyframes holiday-spark{0%{opacity:0;transform:rotate(var(--angle)) translateY(0) scale(.3)}16%{opacity:1}72%{opacity:.95}100%{opacity:0;transform:rotate(var(--angle)) translateY(var(--distance)) scale(.45)}}
    @media(prefers-reduced-motion:reduce){.holiday-fireworks{display:none}}
  `;

  const layer = document.createElement('div');
  layer.className = 'holiday-fireworks';
  layer.setAttribute('aria-hidden', 'true');
  const mobile = window.matchMedia('(max-width: 600px)').matches;
  const colors = ['#f3b51f', '#155dfc', '#d63332', '#18806b', '#f7d46a'];
  const bursts = [[20, 26, 0], [78, 21, 420], [55, 42, 830]];

  bursts.forEach(([x, y, delay], burstIndex) => {
    const burst = document.createElement('div');
    burst.className = 'holiday-burst';
    burst.style.setProperty('--x', `${x}%`);
    burst.style.setProperty('--y', `${y}%`);
    burst.style.setProperty('--burst-delay', `${delay}ms`);

    for (let index = 0; index < 12; index += 1) {
      const spark = document.createElement('span');
      spark.className = 'holiday-spark';
      spark.style.setProperty('--angle', `${index * 30}deg`);
      spark.style.setProperty('--distance', `${mobile ? -42 : -62}px`);
      spark.style.setProperty('--delay', `${delay + (index % 3) * 20}ms`);
      spark.style.setProperty('--spark-color', colors[(index + burstIndex) % colors.length]);
      burst.appendChild(spark);
    }
    layer.appendChild(burst);
  });

  document.head.appendChild(style);
  document.body.appendChild(layer);
  try {
    localStorage.setItem(storageKey, '1');
  } catch {
    // The effect can finish even if the browser declines to remember it.
  }
  window.setTimeout(() => {
    layer.remove();
    style.remove();
  }, 2400);
})();
