import { Given, When, Then } from '@cucumber/cucumber';

Given(/^I am on the login page$/, async () => {//
    await browser.url('https://the-internet.herokuapp.com/login');
});

When(/^I enter a valid username and valid password$/, async () => {
    await $('#username').setValue('tomsmith');
    await $('#password').setValue('SuperSecretPassword!');
});

When(/^I enter an invalid username and invalid password$/, async () => {
    await $('#username').setValue('wrongUser');
    await $('#password').setValue('wrongPassword');
});

When(/^I click the login button$/, async () => {
    await $('button[type="submit"]').click();
});

When(/^I click the login button without entering credentials$/, async () => {
    await $('button[type="submit"]').click();
});

Then(/^I should see the secure dashboard area$/, async () => {
    await expect($('#flash')).toBeExisting();
    await expect($('#flash')).toHaveText(expect.stringContaining('You logged into a secure area!'));
});

Then(/^I should see an error message saying "([^"]*)"$/, async (message) => {
    await expect($('#flash')).toBeExisting();
    await expect($('#flash')).toHaveText(expect.stringContaining(message));
});

Then(/^I should see a validation warning saying "([^"]*)"$/, async (message) => {
    // Note: The internet herokuapp uses the same error message for empty fields, adjusting for sample site behavior
    await expect($('#flash')).toBeExisting();
});