import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import test from 'node:test';
import { chromium } from 'playwright-core';

const extension = resolve('.output/chrome-mv3');

test('the shipped popup clears sends, switches avatars and resets on close', async () => {
  const manifest = JSON.parse(await readFile(resolve(extension, 'manifest.json'), 'utf8'));
  assert.equal(manifest.manifest_version, 3);
  assert.deepEqual(manifest.permissions ?? [], []);
  assert.deepEqual(manifest.host_permissions ?? [], []);
  assert.match(manifest.content_security_policy.extension_pages, /connect-src 'none'/);

  const context = await chromium.launchPersistentContext('', {
    channel: 'chromium',
    executablePath: process.env.CHROMIUM_PATH || undefined,
    args: [`--disable-extensions-except=${extension}`, `--load-extension=${extension}`],
    viewport: { width: 460, height: 600 },
  });
  try {
    // Chromium derives an unpacked extension's ID from its absolute directory.
    const id = createHash('sha256').update(extension, process.platform === 'win32' ? 'utf16le' : 'utf8')
      .digest('hex').slice(0, 32).replace(/./g, digit => String.fromCharCode(97 + parseInt(digit, 16)));
    const url = `chrome-extension://${id}/${manifest.action.default_popup}`;
    const page = await context.newPage();
    const externals = [];
    const errors = [];
    context.on('request', request => {
      if (/^https?:/.test(request.url())) externals.push(request.url());
    });
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(url);
    const byButton = name => page.getByRole('button', { name, exact: true });
    await page.getByRole('heading', { name: 'Orbit' }).waitFor();
    await page.evaluate(() => document.fonts.ready);
    assert.ok(await page.locator('.cosmos').evaluate(img => img.complete && img.naturalWidth > 0));
    assert.ok(await page.locator('main').evaluate(main => main.offsetHeight <= 600));
    if (process.env.ORBIT_SCREENSHOT) {
      await page.locator('main').screenshot({ path: process.env.ORBIT_SCREENSHOT });
    }

    for (const theme of ['Insta', 'WhatsApp', 'Telegram', 'General']) {
      await byButton(theme).click();
      assert.equal(await byButton(theme).getAttribute('aria-pressed'), 'true');
      assert.equal(await page.locator('main').getAttribute('data-theme'), theme.toLowerCase());
    }
    const message = page.getByRole('textbox', { name: 'Message', exact: true });
    await byButton('Writing to Cosmic Ghost').click();
    await byButton('Future Me').click();
    assert.equal(await message.getAttribute('placeholder'), 'Dear Future Me,');
    assert.equal(await message.inputValue(), '');
    await message.fill('   ');
    assert.ok(await byButton('Send').isDisabled());
    await message.fill('Ephemeral 🪐');
    await message.press('Shift+Enter');
    await message.press('End');
    await message.press('x');
    assert.equal(await message.inputValue(), 'Ephemeral 🪐\nx');
    await message.press('Enter');
    await page.getByText('Let go.').waitFor();
    assert.equal(await message.inputValue(), '');
    assert.ok(!(await page.locator('body').textContent()).includes('Ephemeral 🪐'));

    await message.fill('unsent draft');
    await byButton('Writing to Future Me').click();
    await page.getByLabel('Name', { exact: true }).fill('Night Owl');
    await byButton('Cat').click();
    await byButton('Create avatar').click();
    assert.equal(await message.getAttribute('placeholder'), 'Dear Night Owl,');
    await byButton('Writing to Night Owl').click();
    await byButton('Cosmic Ghost').click();
    assert.equal(await message.inputValue(), 'unsent draft');
    await byButton('Send').click();
    assert.equal(await message.inputValue(), '');
    await byButton('Telegram').click();
    await message.fill('another draft');
    assert.deepEqual(await page.evaluate(() => [localStorage.length, sessionStorage.length]), [0, 0]);
    await page.close();

    const reopened = await context.newPage();
    await reopened.goto(url);
    assert.equal(await reopened.getByRole('textbox', { name: 'Message' }).inputValue(), '');
    assert.equal(await reopened.getByRole('button', { name: 'General' }).getAttribute('aria-pressed'), 'true');
    await reopened.getByRole('button', { name: 'Writing to Cosmic Ghost' }).click();
    assert.equal(await reopened.getByRole('button', { name: 'Night Owl' }).count(), 0);
    await reopened.keyboard.press('Escape');
    assert.equal(await reopened.getByRole('dialog').count(), 0);
    assert.deepEqual(externals, []);
    assert.deepEqual(errors, []);
  } finally {
    await context.close();
  }
});
