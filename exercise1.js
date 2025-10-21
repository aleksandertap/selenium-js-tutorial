const {Builder, By, Key, until} = require('selenium-webdriver');

async function basicSearch(){
    let driver = await new Builder().forBrowser('chrome').build();
    try {
        await driver.get('https://www.duckduckgo.com');
        await driver.findElement(By.name('q')).sendKeys('WebDriver', Key.RETURN);
        let firstResult = await driver.wait(until.elementLocated(By.css('h2 a')), 10000);
        console.log("First result:", await firstResult.getText());
    } finally {
        await driver.quit();
    }
}

basicSearch();