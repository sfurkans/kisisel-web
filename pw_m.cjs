const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.setViewportSize({ width: 1200, height: 2800 });
  await p.goto('file:///C:/Users/furkn/desktop/software/furkansahin-web/mockups.html', { waitUntil: 'networkidle' });

  const sections = await p.evaluate(() => {
    const tops = document.querySelectorAll('body > div');
    return Array.from(tops).map(el => {
      const rect = el.getBoundingClientRect();
      return { top: Math.round(rect.top + window.scrollY), height: Math.round(rect.height) };
    });
  });
  console.log(JSON.stringify(sections));

  for (let i = 0; i < sections.length; i++) {
    const s = sections[i];
    await p.screenshot({
      path: `C:/Users/furkn/AppData/Local/Temp/mockup_${i+1}.png`,
      clip: { x: 0, y: Math.max(0, s.top - 8), width: 1200, height: s.height + 16 }
    });
  }
  await b.close();
})();
