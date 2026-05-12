// eslint-disable-next-line @typescript-eslint/no-var-requires, @typescript-eslint/no-unused-vars
const { Browser, Page } = require('puppeteer');

/**
 * @param {Page} page
 * @returns {function(cssSelector: string, timeout: number): boolean}
 */
const isVisibleInPage =
    page =>
    (cssSelector, timeout = 10000) =>
        page
            .waitForSelector(cssSelector, { visible: true, timeout })
            .then(() => true)
            .catch(() => false);

/**
 * @param {Browser} browser
 * @param {Record<string, unknown>} context
 */
module.exports = async browser => {
    const page = await browser.newPage();

    await page.goto(process.env.DEPLOY_URL, {
        waitUntil: 'networkidle0',
    });

    const isVisibleOnJutroApp = isVisibleInPage(page);

    const jutroImage = await isVisibleOnJutroApp('#welcomeHeader1', 3000);

    // if jutro image was found, it means the app is logged in
    if (jutroImage) {
        return;
    }

    // otherwise, go through the login process
    const usernameSelector = '#idp-discovery-username';
    const hasVisibleUsernameField = await isVisibleOnJutroApp(usernameSelector);

    if (hasVisibleUsernameField) {
        const username = process.env.E2E_AUTH_USERNAME;

        await page.type(usernameSelector, username);
        await page.click('#idp-discovery-submit');
    }

    const passwordSelector = '#okta-signin-password';
    const hasVisiblepasswordField = await isVisibleOnJutroApp(passwordSelector);

    if (hasVisiblepasswordField) {
        const password = process.env.E2E_AUTH_PASSWORD;

        await page.type(passwordSelector, password);
        await page.click('#okta-signin-submit');
    }

    await page.waitForNavigation();
    await page.close();
};
