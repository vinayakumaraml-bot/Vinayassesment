const { remote } = require('webdriverio');
const { main: startAppium } = require('appium/lib/appium');
const path = require('path');

let driver;
let appiumServer;

(async () => {
  try {
    console.log(' Starting Appium server...');
    appiumServer = await startAppium({
      port: 4723,
      loglevel: 'info',
    });

    const caps = {
      platformName: 'Android',
      deviceName: 'emulator-5554',
      automationName: 'UiAutomator2',
      app: path.resolve(__dirname, './app.apk'), 
      appPackage: 'com.example.', 
      appActivity: '.MainActivity',
      noReset: false,
      autoGrantPermissions: true,
    };


    console.log('Launching app on emulator-5554...');
    driver = await remote({
      protocol: 'http',
      hostname: 'localhost',
      port: 4723,
      path: '/wd/hub',
      capabilities: caps,
    });


    console.log('App launched! Waiting for 5 seconds...');
    await driver.pause(5000); 

    const activity = await driver.getCurrentActivity();
    console.log('Current activity:', activity);

  } catch (error) {
    console.error('Error during automation:', error);
  } finally {

    if (driver) {
      console.log('🧹 Quitting driver...');
      await driver.deleteSession();
    }
    if (appiumServer && appiumServer.close) {
      console.log('Stopping Appium server...');
      await appiumServer.close();
    }
    console.log('Cleanup done!');
  }
})();