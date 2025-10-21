const { Builder, By, Key, until } = require("selenium-webdriver");

async function screenShot() {
  let driver = await new Builder().forBrowser("chrome").build();
  try {
    await driver.get("https://www.duckduckgo.com");
    await driver.findElement(By.name("q")).sendKeys("Selenium WebDriver", Key.RETURN);
    await driver.wait(until.elementLocated(By.css("h2 a")), 10000);
    let results = await driver.findElements(By.css("h2 a"));
    const maxResults = Math.min(results.length, 3);

    for (let i = 0; i < maxResults; i++) {
      let title = await results[i].getText();
      console.log(` ${i + 1}:`, title);
    }
    await driver.takeScreenshot().then((image, err) => {
      require("fs").writeFileSync("exercise4.png", image, "base64");
    });
  } finally {
    await driver.quit();
  }
}

screenShot();
