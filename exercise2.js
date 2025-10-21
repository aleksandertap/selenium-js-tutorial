const {Builder, By, Key, until} = require('selenium-webdriver');

async function getPageTitle() {
    let driver = await new Builder().forBrowser('chrome').build();
    try{
        await driver.get("https://en.wikipedia.org/wiki/Selenium_%28software%29");
        let title = await driver.getTitle();
        console.log("Page title is:", title);
    } finally {
        await driver.quit();
    }
}
getPageTitle();