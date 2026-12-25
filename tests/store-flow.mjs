// @ts-check
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const listings = Object.freeze({ android: 'https://play.google.com/store/apps/details?id=com.mprlab.allergywheel', ios: 'https://apps.apple.com/app/id1234567890' });
const badgeNames = Object.freeze({ android: 'Get it on Google Play', ios: 'Download on the App Store' });

/** Verify installation links through the real website with controlled catalog responses. */
export async function runStoreFlow(browser, gameUrl) {
    const published = JSON.parse(await readFile('data/mobile-stores.json', 'utf8'));
    assert.deepEqual(published, {
        android: 'https://play.google.com/store/apps/details?id=com.mprlab.allergywheel',
        ios: 'https://apps.apple.com/app/id6809568034'
    }, 'The website must link to the verified store listings.');
    const cases = [
        { userAgent: 'Android', platform: 'Linux armv8l', touch: 1, first: 'android', stores: listings },
        { userAgent: 'iPhone', platform: 'iPhone', touch: 1, first: 'ios', stores: listings },
        { userAgent: 'Macintosh', platform: 'MacIntel', touch: 5, first: 'ios', stores: listings },
        { userAgent: 'Unknown', platform: 'Unknown', touch: 0, first: 'ios', stores: listings },
        { userAgent: 'Android', platform: 'Linux', touch: 1, first: 'ios', stores: { android: null, ios: listings.ios } },
        { userAgent: 'iPhone', platform: 'iPhone', touch: 1, first: 'ios', stores: published },
        { userAgent: 'Unknown', platform: 'Unknown', touch: 0, first: null, stores: { android: null, ios: null } }
    ];
    for (const scenario of cases) {
        const context = await browser.newContext({ userAgent: scenario.userAgent });
        await context.addInitScript(({ platform, touch }) => {
            Object.defineProperty(navigator, 'platform', { value: platform });
            Object.defineProperty(navigator, 'maxTouchPoints', { value: touch });
        }, scenario);
        await context.route('**/*', (route) => {
            const url = new URL(route.request().url());
            if (url.pathname === '/data/mobile-stores.json') return route.fulfill({ json: scenario.stores });
            return url.origin === new URL(gameUrl).origin ? route.continue() : route.abort();
        });
        const page = await context.newPage();
        await page.goto(gameUrl, { waitUntil: 'networkidle' });
        const links = page.locator('#mobile-installation a');
        assert.equal(await links.count(), Object.values(scenario.stores).filter(Boolean).length);
        const section = page.locator('#mobile-installation');
        assert.equal(await section.isVisible(), scenario.first !== null);
        if (scenario.first) assert.equal(await links.first().getAttribute('data-platform'), scenario.first);
        for (const link of await links.all()) {
            const platform = await link.getAttribute('data-platform');
            assert.equal(await link.getAttribute('href'), scenario.stores[platform]);
            assert.equal(await link.locator('img').getAttribute('alt'), badgeNames[platform]);
            assert.ok(await link.locator('img').evaluate((badge) => badge.decode().then(() => badge.naturalWidth > 0)), `The ${platform} badge must load.`);
        }
        assert.equal(await page.locator('#screen-allergy').isVisible(), true);
        await page.locator('input[value="peanuts"]').check();
        await page.locator('#start').click();
        await page.locator('#screen-wheel').waitFor();
        assert.equal(await section.isVisible(), false, 'Store links must leave the screen during play.');
        await page.getByRole('link', { name: 'Privacy and support', exact: true }).click();
        await page.locator('#privacy-text').waitFor();
        assert.ok((await page.locator('#privacy-text').innerText()).includes('support@mprlab.com'));
        assert.match(await page.locator('#store-credits').innerText(), /trademarks of Apple Inc\..*trademarks of Google LLC\./);
        assert.equal(await page.getByRole('button').count(), 0);
        await context.close();
    }
    console.info('Store links passed Android, iPhone, iPadOS, unknown OS, partial availability, published catalog, play, and unpublished cases.');
}
