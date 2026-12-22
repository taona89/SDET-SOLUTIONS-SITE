// Scenarios offered in the phone viewer. The text is copied from the feature files in wdio-mobile-api-demo.
export const scenarios = [
  {
    name: 'A short password is rejected',
    shot: 'the-form-rejects-a-password-one-character-too-short',
    steps: ['When I log in with email "qa.login@example.com" and password "aaaaaaa"', 'Then I see the validation message "Please enter at least 8 characters"', 'And no alert appears within 3 seconds'],
  },
  {
    name: 'A malformed email is rejected',
    shot: 'the-form-rejects-a-malformed-email-address',
    steps: ['When I log in with email "not-an-email" and password "Str0ngPass!"', 'Then I see the validation message "Please enter a valid email address"', 'And no alert appears within 3 seconds'],
  },
  {
    name: 'The switch flips its label',
    shot: 'toggling-the-switch-flips-its-label',
    steps: ['Given the switch label reads "Click to turn the switch ON"', 'When I toggle the switch', 'Then the switch label reads "Click to turn the switch OFF"'],
  },
  {
    name: 'A swipe moves the carousel',
    shot: 'swiping-the-carousel-left-moves-on-to-the-next-card',
    steps: ['Given the carousel shows "FULLY OPEN SOURCE"', 'When I swipe the carousel left', 'Then the carousel shows "GREAT COMMUNITY"', 'And the carousel no longer shows "FULLY OPEN SOURCE"'],
  },
  {
    name: 'Scrolling finds hidden content',
    shot: 'scrolling-down-reveals-what-the-screen-hides-below-the-fold',
    steps: ['Given the WebdriverIO logo is not displayed', 'When I scroll down to the hidden message', 'Then I see the text "You found me!!!"'],
  },
];
