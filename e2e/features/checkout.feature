
Feature: Checkout Payment

  Scenario: Successful card payment
    Given the customer is on the checkout page
    When the customer submits a valid card payment
    Then the payment should be successful
