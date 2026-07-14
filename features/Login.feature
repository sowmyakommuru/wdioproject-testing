Feature: Website Login Screen

  Background:
    Given I am on the login page

  Scenario: Successful login with valid credentials
    When I enter a valid username and valid password
    And I click the login button
    Then I should see the secure dashboard area

  Scenario: Unsuccessful login with invalid credentials
    When I enter an invalid username and invalid password
    And I click the login button
    Then I should see an error message saying "Your username is invalid!"

  Scenario: Unsuccessful login with empty fields
    When I click the login button without entering credentials
    Then I should see a validation warning saying "Fields cannot be empty"