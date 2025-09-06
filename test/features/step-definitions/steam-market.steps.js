const { Given, When, Then } = require('@wdio/cucumber-framework');
const { expect } = require('chai');
const MarketPage = require('../pageobjects/market.page');

Given('I am on the Steam store homepage', async () => {
    await MarketPage.open();
});

When('I navigate to Community Market', async () => {
    await browser.url('https://steamcommunity.com/market/');
});

When('I click "Show advanced options"', async () => {
    await MarketPage.showAdvancedOptions();
});

When('I select game {string}', async (game) => {
    await MarketPage.selectGame(game);
});

When('I select hero {string}', async (hero) => {
    await MarketPage.selectHero(hero);
});

When('I select rarity {string}', async (rarity) => {
    await MarketPage.selectRarity(rarity);
});

When('I click "Search"', async () => {
    await MarketPage.search();
});

Then('I should see correct tags in "Showing results for"', async () => {
    const resultText = await MarketPage.getResultTags();
    expect(resultText).to.include('Dota 2');
});

When('I click the first item', async () => {
    await MarketPage.clickFirstItem();
});

Then('the item info should match selected filters', async () => {
    // Add verification logic for item details
    // This will depend on the specific item page structure
});

When('I sort prices by ascending order', async () => {
    await MarketPage.sortPricesByAscending();
});

When('I sort prices by descending order', async () => {
    await MarketPage.sortPricesByDescending();
});

Then('prices should be sorted in ascending order', async () => {
    const prices = await MarketPage.getPrices();
    const sortedPrices = [...prices].sort((a, b) => a - b);
    expect(prices).to.deep.equal(sortedPrices);
});

Then('prices should be sorted in descending order', async () => {
    const prices = await MarketPage.getPrices();
    const sortedPrices = [...prices].sort((a, b) => b - a);
    expect(prices).to.deep.equal(sortedPrices);
});
