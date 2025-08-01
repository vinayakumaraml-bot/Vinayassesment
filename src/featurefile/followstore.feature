Feature: Aptoide Games and app store application

  Background:
    Given Aptoide application is launched

  Scenario: As a user verify able to follow and unfollow the store
    Given User is in the apps screen
    When User tap on store button in the bottom menu
    Then User should navigate to store screen
    Then "Funcashword" option is displayed in the recomended stores section
    Then User tap on "Follow" link on Funcashword store
    Then "Funcashword" should added to Followed stores
    Then User tap on funcashword store link from the  follwed stores
    Then User Should Navigate to funcashword store home screen
    Then Verify the "Apps","Following" and "Followers" details displayed
    Then Verify "Latest Apps" list should displayed
    Then Verify "Top Apps in this store" list should displayed
    Then Verify "Comments" on this store option should displayed
    Then Tap on "Application" button in the top menu bar
    Then User should navigte to "Application" page
    Then Tap on "Latest Review" button in the top menu bar 
    Then User should navigte to "Latest Review" page