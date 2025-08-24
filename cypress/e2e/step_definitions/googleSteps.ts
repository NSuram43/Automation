import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';

Given('a user navigates to Google', () => {
  cy.visit('https://www.google.com');
});

When('the user types {string} into the search bar', (searchTerm: string) => {
  cy.get('textarea[name="q"]').type(searchTerm);
});

When('the user presses Enter', () => {
  cy.get('textarea[name="q"]').type('{enter}');
});

Then('the search results page should be displayed', () => {
  cy.url().should('include', 'search');
});

Then('the search results should contain {string}', (expectedText: string) => {
  cy.contains(expectedText).should('be.visible');
});
