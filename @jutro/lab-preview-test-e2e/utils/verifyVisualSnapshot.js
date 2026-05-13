const { takeScreenshotAndMatch } = require('./takeScreenshotAndMatch');

/**
 * Matches a visual snapshot with the one previously taken
 *
 * @param {object} t testcafe
 * @param {object} selectors testcafe selector or array of selectors. If undefined, screenshot of whole page is taken.
 * @param {Object} options
 * @param {number} delay anount of time to wait before verifying in ms.
 * @returns {object} result of the match
 */
async function verifyVisualSnapshot(t, selectors = undefined, options = {}) {
    const { delay } = options;

    if (delay) {
        await t.wait(delay);
    }

    const { isMatched, metadata } = await takeScreenshotAndMatch(t, selectors);

    return t
        .expect(isMatched)
        .ok(
            `Image is not matched, please check the metadata ${JSON.stringify(
                metadata
            )}`
        );
}

module.exports = { verifyVisualSnapshot };
