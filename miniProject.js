const {Builder, By, Key, until} = require('selenium-webdriver');

async function startMiniProject(){
    let driver = await new Builder().forBrowser('chrome').build();
    try {
        await driver.get('https://www.demoblaze.com/');
        await driver.findElement(By.linkText('Laptops')).click();
        await driver.sleep(2000);
        let results = await driver.findElements(By.css('.card-title'));
        const fiveResults = Math.min(results.length, 5);
        for (let i = 0; i < fiveResults; i++) {
            let laptopName = await results[i].getText();
            console.log(`Laptop ${i + 1}: ${laptopName}`);
        }
        await driver.takeScreenshot().then((image, err) => {
            require("fs").writeFileSync("miniProject.png", image, "base64");
        });
    } finally {
        await driver.quit();
    }
}
startMiniProject();
