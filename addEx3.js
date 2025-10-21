const { Builder, By, Key, until } = require("selenium-webdriver");

async function register(){
  let driver = await new Builder().forBrowser("chrome").build();

  const uniqueUsername = "seleniumuser" + Math.floor(Math.random() * 10000);
  try{
    await driver.get("https://parabank.parasoft.com/parabank/index.htm");
    await driver.findElement(By.linkText("Register")).click();
    await driver.findElement(By.id("customer.firstName")).sendKeys("Selenium");
    await driver.findElement(By.id("customer.lastName")).sendKeys("User");
    await driver.findElement(By.id("customer.address.street")).sendKeys("123 Test Street");
    await driver.findElement(By.id("customer.address.city")).sendKeys("Testville");
    await driver.findElement(By.id("customer.address.state")).sendKeys("TestState");
    await driver.findElement(By.id("customer.address.zipCode")).sendKeys("12345");
    await driver.findElement(By.id("customer.phoneNumber")).sendKeys("123-456-7890");
    await driver.findElement(By.id("customer.ssn")).sendKeys("123-45-6789");
    await driver.findElement(By.id("customer.username")).sendKeys(uniqueUsername);
    await driver.findElement(By.id("customer.password")).sendKeys("TestPassword123");
    await driver.findElement(By.id("repeatedPassword")).sendKeys("TestPassword123");
    await driver.findElement(By.css("#customerForm input[type='submit']")).click();

    await driver.wait(
      until.elementLocated(
        By.xpath("//*[contains(text(),'Your account was created successfully')]")
      ),
      10000
    );

    await driver.wait(until.elementLocated(By.linkText("Accounts Overview")), 5000);
    await driver.findElement(By.linkText("Accounts Overview")).click();
    await driver.sleep(2000);

    await driver.takeScreenshot().then(function(image, err) {
      require('fs').writeFileSync('addEx3.png', image, 'base64');
    });
  } finally{
    await driver.quit();
  }
}

register();