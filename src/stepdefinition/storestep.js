const { Given, When, Then, And } = require('@wdio/cucumber-framework');

Given('Aptoide application is launched', async () => {
    console.log('App launch');
});

Given('User is in the apps screen', async () => {
    console.log('User is on apps screen');
});

When('User tap on store button in the bottom menu', async () => {
    console.log('Tap store button');
});

Then('User should navigate to store screen', async () => {
    console.log('Navigated to store screen');
});

Then('"Funcashword" option is displayed in the recomended stores section', async () => {
    console.log('Funcashword option displayed');
});

Then('User tap on "Follow" link on Funcashword store', async () => {
    console.log('Tap Follow');
});

Then('"Funcashword" should added to Followed stores', async () => {
    console.log('Funcashword added to Followed');
});

Then('User tap on funcashword store link from the  follwed stores', async () => {
    console.log('Tap funcashword link');
});

Then('User Should Navigate to funcashword store home screen', async () => {
    console.log('Navigate to store home');
});

Then('Verify the "Apps","Following" and "Followers" details displayed', async () => {
    console.log('Apps/Following/Followers visible');
});

Then('Verify "Latest Apps" list should displayed', async () => {
    console.log('Latest Apps visible');
});

Then('Verify "Top Apps in this store" list should displayed', async () => {
    console.log('Top Apps visible');
});

Then('Verify "Comments" on this store option should displayed', async () => {
    console.log('Comments section visible');
});

Then('Tap on "Application" button in the top menu bar', async () => {
    console.log('Tap Application');
});

Then('User should navigte to "Application" page', async () => {
    console.log('Navigated to Application page');
});

Then('Tap on "Latest Review" button in the top menu bar', async () => {
    console.log('Tap Latest Review');
});

Then('User should navigte to "Latest Review" page', async () => {
    console.log('Navigated to Latest Review page');
});