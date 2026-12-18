import assert from 'node:assert/strict';
import { preview } from 'astro';
import { chromium } from 'playwright';

async function check(browser, origin, pathname, width) {
  const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
  page.setDefaultTimeout(8000);
  await page.route('**/*', route =>
    new URL(route.request().url()).origin === origin ? route.continue() : route.abort());
  await page.goto(origin + pathname);
  const requests = [];
  page.on('request', request => {
    if (request.method() !== 'GET' || ['fetch', 'xhr'].includes(request.resourceType())) {
      requests.push(request.url());
    }
  });
  page.on('websocket', socket => requests.push(socket.url()));

  const firmware = page.locator('#firmware-demo');
  const charger = page.locator('#charger-demo');
  const fits = async demo => {
    const surface = demo.locator('.lab-surface');
    assert.ok(await surface.evaluate(el => el.scrollWidth <= el.clientWidth), pathname + ' at ' + width);
  };
  await page.locator('a[href="#firmware-demo"]').click();
  const next = firmware.locator('[data-next]');
  await firmware.locator('[data-fault]').click();
  await firmware.locator('[data-phase]').filter({ hasText: /자동 중단|Halted/ }).waitFor();
  await fits(firmware);
  assert.deepEqual(await firmware.locator('dd').allTextContents(), ['80', '20']);
  await next.click();
  assert.deepEqual(await firmware.locator('dd').allTextContents(), ['0', '100']);
  await firmware.locator('[data-stage]').first().click();
  for (const count of ['1', '5', '25', '80']) {
    assert.equal(await firmware.locator('[data-installed]').innerText(), count);
    await next.click();
  }
  assert.equal(await firmware.locator('[data-percent]').innerText(), '100%');

  await page.locator('a[href="#charger-demo"]').click();
  const network = charger.locator('[data-network]');
  await network.click();
  await charger.locator('[data-time]').click();
  assert.equal(await charger.locator('[data-meter]').innerText(), '4.67');
  assert.equal(await charger.locator('[data-server]').innerText(), '3.50');
  await fits(charger);
  for (const offline of [100, 75, 50, 25, 0]) {
    if (offline < 100) await network.click();
    assert.equal(await charger.locator('dd[data-offline]').innerText(), String(offline));
    assert.equal(await charger.locator('.device.disconnected').count(), offline);
  }
  assert.equal(await charger.locator('[data-server]').innerText(), '4.67');

  await charger.locator('[aria-controls="recovery-scenario"]').click();
  const totals = charger.locator('[data-total]');
  assert.deepEqual(await totals.allTextContents(), ['3', '0', '0']);
  for (const expected of [['0', '3', '0'], ['0', '0', '3'], ['0', '0', '3']]) {
    await charger.locator('[data-replay]').click();
    assert.deepEqual(await totals.allTextContents(), expected);
  }
  await fits(charger);
  await charger.locator('[aria-controls="network-scenario"]').click();
  assert.equal(await charger.locator('[data-meter]').innerText(), '4.67');

  await page.locator('a[href="#review-deck-demo"]').click();
  const review = page.locator('#review-deck-demo');
  await review.locator('textarea').first().fill('Check the refund amount');
  await review.locator('[data-open]').click();
  assert.match(await review.locator('dialog').innerText(), /Check the refund amount/);
  await page.keyboard.press('Escape');
  assert.equal(await review.locator('dialog').isVisible(), false);
  assert.deepEqual(requests, []);
  await page.close();
  console.log('PASS', pathname, width);
}

const server = await preview({ server: { host: '127.0.0.1', port: 0 } });
let browser;
try {
  const origin = 'http://127.0.0.1:' + server.server.address().port;
  browser = await chromium.launch().catch(() => chromium.launch({ channel: 'chrome' }));
  for (const lang of ['ko', 'en']) {
    await check(browser, origin, '/portfolio/' + lang + '/', 1440);
    await check(browser, origin, '/' + lang + '/portfolio/', 320);
  }
} finally {
  await browser?.close();
  await server.stop();
}
