const { Builder, By, until } = require('selenium-webdriver');

async function loginAutomation() {
    let driver = await new Builder().forBrowser('chrome').build();

    try {
        // 1. Open local login page
        await driver.get('file:///C:/Users/PrakritiTiwari/Selenium/login.html');

        // 2. Wait for username field
        await driver.wait(until.elementLocated(By.id('username')), 5000);

        // 3. Enter username
        await driver.findElement(By.id('username')).sendKeys('admin');

        // 4. Enter password
        await driver.findElement(By.id('password')).sendKeys('admin123');

        // 5. Click login
        await driver.findElement(By.id('loginBtn')).click();

        // 6. Validate title
        await driver.wait(until.titleIs('Dashboard'), 5000);

        console.log("Login Test Passed");

    } catch (error) {
        console.error("Login Test Failed", error);
    } 
    // finally {
    //     await driver.quit();
    // }
}

loginAutomation();
