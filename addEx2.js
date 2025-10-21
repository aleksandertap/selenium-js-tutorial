const { Builder, By, Key, until } = require("selenium-webdriver");

async function loggingIn() {
  let driver = await new Builder().forBrowser("chrome").build();
  try {
    await driver.get("https://www.saucedemo.com/")
    await driver.findElement(By.id("user-name")).sendKeys("standard_user");
    await driver.findElement(By.id("password")).sendKeys("secret_sauce")
    await driver.findElement(By.css("input[type='submit']")).click();
    let productTitles = await driver.findElements(By.className("inventory_item_name"));
    for (let title of productTitles) {
      console.log("Product title:", await title.getText());
    }
  } finally {
    await driver.quit();
  }
}

loggingIn();
