const { generate } = require('multiple-cucumber-html-reporter');
const isDryRun = process.env.DRY_RUN === 'true';

exports.config = {
  runner: 'local',
  specs: ['./src/featurefile/**/*.feature'],
  maxInstances: 1,
  capabilities: isDryRun
    ? [{
        browserName: 'chrome', // Dummy browser for dry run
      }]
    : [{
         platformName: 'Android',
    'appium:deviceName': 'emulator-5554',
    'appium:platformVersion': '14', 
    'appium:automationName': 'UiAutomator2',
    'appium:appPackage': 'com.example.Aptoide', 
    'appium:appActivity': '.MainActivity',     
    'appium:noReset': true,
    'appium:newCommandTimeout': 240,
      }],
  logLevel: 'info',
  framework: 'cucumber',

  cucumberOpts: {
    require: ['./src/stepdefinition/*.js'],
    timeout: 60000,
    dryRun: isDryRun,
  },

  reporters: [
    ['cucumberjs-json', {
      jsonFolder: './reports/json',
      language: 'en',
    }]
  ],

  onComplete: () => {
    console.log(isDryRun ? 'Dry run completed — generating mock report.' : 'Test run completed — generating report.');
    generate({
      jsonDir: './reports/json',
      reportPath: './reports/html',
      pageTitle: 'Cucumber Report',
      reportName: isDryRun ? 'Dry Run Report' : 'Test Execution Report',
      metadata: {
        device: isDryRun ? 'DryRunDevice' : 'Android Emulator',
        platform: {
          name: isDryRun ? 'Mock' : 'Android',
          version: 'N/A'
        }
      }
    });
  }
};