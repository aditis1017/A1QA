class Page {
    async open(path = '') {
        await browser.url(`https://store.steampowered.com/${path}`);
    }

    async waitForElement(selector) {
        await $(selector).waitForDisplayed();
    }
}

module.exports = Page;
