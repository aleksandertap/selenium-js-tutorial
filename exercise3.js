const {Builder, By, Key, until} = require('selenium-webdriver');

async function form(){
    let driver = await new Builder().forBrowser('chrome').build();
    try{
        await driver.get('https://www.w3schools.com/html/html_forms.asp');
        await driver.findElement(By.id("accept-choices")).click();
        await driver.findElement(By.id("fname")).clear()
        await driver.findElement(By.id("lname")).clear()
        await driver.findElement(By.id("fname")).sendKeys("Aleksander");
        await driver.findElement(By.id("lname")).sendKeys("Täpsi");
        await driver.findElement(By.css("input[type='submit']")).click();
        let confirmation = await driver.wait(until.elementLocated(By.css("h1")), 10000);
        console.log("Form submission confirmation:", await confirmation.getText());

    }finally {
        await driver.quit();
    }
}
form();