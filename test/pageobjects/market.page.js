const Page = require('./page');

class MarketPage extends Page {
    // Selectors
    get advancedOptionsButton() { return $('.market_search_advanced_button'); }
    get gameDropdown() { return $('#market_advancedsearch_appselect'); }
    get heroDropdown() { return $('#market_advancedsearch_dialog_hero'); }
    get rarityDropdown() { return $('#market_advancedsearch_dialog_rarity'); }
    get searchButton() { return $('#market_advancedsearch_dialog_searchbutton'); }
    get searchResults() { return $('.market_listing_table_header'); }
    get firstItem() { return $('.market_listing_row_link'); }
    get priceHeader() { return $('.market_sortable_column[data-sorttype="price"]'); }
    get resultTags() { return $('.market_search_results_header'); }
    get itemPrices() { return $$('.market_listing_price_with_fee'); }

    async showAdvancedOptions() {
        await this.advancedOptionsButton.click();
    }

    async selectGame(gameName) {
        await this.gameDropdown.selectByVisibleText(gameName);
    }

    async selectHero(heroName) {
        await this.heroDropdown.selectByVisibleText(heroName);
    }

    async selectRarity(rarity) {
        await this.rarityDropdown.selectByVisibleText(rarity);
    }

    async search() {
        await this.searchButton.click();
        await this.searchResults.waitForDisplayed();
    }

    async clickFirstItem() {
        await this.firstItem.click();
    }

    async sortPricesByAscending() {
        await this.priceHeader.click();
    }

    async sortPricesByDescending() {
        await this.priceHeader.click();
        await this.priceHeader.click();
    }

    async getPrices() {
        const priceElements = await this.itemPrices;
        return Promise.all(
            priceElements.map(async (element) => {
                const text = await element.getText();
                return parseFloat(text.replace(/[^0-9.]/g, ''));
            })
        );
    }

    async getResultTags() {
        return this.resultTags.getText();
    }
}

module.exports = new MarketPage();
