Feature: Google Search Functionality

  Scenario: User searches for a term on Google
    Given a user navigates to Google
    When the user types "Cypress Cucumber TypeScript" into the search bar
    And the user presses Enter
    Then the search results page should be displayed
    And the search results should contain "Cypress Cucumber TypeScript"