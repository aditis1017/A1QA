Feature: Steam Market Search Functionality

  Scenario: Advanced search for Dota 2 items
    Given I am on the Steam store homepage
    When I navigate to Community Market
    And I click "Show advanced options"
    And I select game "Dota 2"
    And I select hero "Phantom Assassin"
    And I select rarity "Rare"
    And I click "Search"
    Then I should see correct tags in "Showing results for"
    When I click the first item
    Then the item info should match selected filters

  Scenario: Price sorting for Dota 2 items
    Given I am on the Steam store homepage
    When I navigate to Community Market
    And I click "Show advanced options"
    And I select game "Dota 2"
    And I select hero "Anti-Mage"
    And I select rarity "Uncommon"
    And I click "Search"
    Then I should see correct tags in "Showing results for"
    When I sort prices by ascending order
    Then prices should be sorted in ascending order
    When I sort prices by descending order
    Then prices should be sorted in descending order
