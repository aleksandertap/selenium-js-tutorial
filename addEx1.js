const { Builder, By, Key, until } = require("selenium-webdriver");

async function pressingButtons() {
  let driver = await new Builder().forBrowser("chrome").build();

  try {
    await driver.get("https://practice.expandtesting.com/add-remove-elements");
    await driver.manage().window().fullscreen();
    await driver.sleep(2000);
    for (let i = 0; i < 5; i++) {
      await driver.findElement(By.className("btn-primary")).click();
      await driver.sleep(1000);
    }
    let deleteButtons = await driver.findElements(By.className("added-manually"));
    for (let button of deleteButtons) {
      await button.click();
      await driver.sleep(1000);
    }
    console.log("Delete buttons made and deleted:", deleteButtons.length);
  } finally {
    await driver.quit();
  }
}

pressingButtons();
