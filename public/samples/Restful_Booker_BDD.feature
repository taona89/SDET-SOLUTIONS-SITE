# Written from the test data: one scenario per row, with the same case id.
# Step definitions are not generated.

Feature: Restful Booker

  # Booking

  @BOOKING-001 @positive @get
  Scenario: BOOKING-001 GET /booking - valid request
    Given I am authenticated
    When I send "GET /booking" with its default data
    Then the response status code should be 200
    And the response body should match the contract documented for its status code

  @BOOKING-002 @positive @post
  Scenario: BOOKING-002 POST /booking - valid request
    Given I am authenticated
    When I send "POST /booking" with:
      | body.firstname | Jim |
      | body.lastname | Brown |
      | body.totalprice | 111 |
      | body.depositpaid | true |
      | body.bookingdates.checkin | 2018-01-01 |
      | body.bookingdates.checkout | 2019-01-01 |
      | body.additionalneeds | Breakfast |
    Then the response status code should be 200
    And the response body should match the contract documented for its status code

  @BOOKING-003 @positive @get
  Scenario: BOOKING-003 GET /booking/{id} - valid request
    Given I am authenticated
    When I send "GET /booking/{id}" with its default data
    Then the response status code should be 200
    And the response body should match the contract documented for its status code

  @BOOKING-004 @negative @post
  Scenario: BOOKING-004 POST /booking - missing required field "firstname"
    Given I am authenticated
    When I send "POST /booking" with:
      | body.firstname | <missing> |
      | body.lastname | Brown |
      | body.totalprice | 111 |
      | body.depositpaid | true |
      | body.bookingdates.checkin | 2018-01-01 |
      | body.bookingdates.checkout | 2019-01-01 |
      | body.additionalneeds | Breakfast |
    Then the response status code should be one of 400/422
    And the response body should match the contract documented for its status code

  @BOOKING-005 @negative @post
  Scenario: BOOKING-005 POST /booking - missing required field "lastname"
    Given I am authenticated
    When I send "POST /booking" with:
      | body.firstname | Jim |
      | body.lastname | <missing> |
      | body.totalprice | 111 |
      | body.depositpaid | true |
      | body.bookingdates.checkin | 2018-01-01 |
      | body.bookingdates.checkout | 2019-01-01 |
      | body.additionalneeds | Breakfast |
    Then the response status code should be one of 400/422
    And the response body should match the contract documented for its status code

  @BOOKING-006 @negative @post
  Scenario: BOOKING-006 POST /booking - missing required field "totalprice"
    Given I am authenticated
    When I send "POST /booking" with:
      | body.firstname | Jim |
      | body.lastname | Brown |
      | body.totalprice | <missing> |
      | body.depositpaid | true |
      | body.bookingdates.checkin | 2018-01-01 |
      | body.bookingdates.checkout | 2019-01-01 |
      | body.additionalneeds | Breakfast |
    Then the response status code should be one of 400/422
    And the response body should match the contract documented for its status code

  @BOOKING-007 @negative @post
  Scenario: BOOKING-007 POST /booking - missing required field "depositpaid"
    Given I am authenticated
    When I send "POST /booking" with:
      | body.firstname | Jim |
      | body.lastname | Brown |
      | body.totalprice | 111 |
      | body.depositpaid | <missing> |
      | body.bookingdates.checkin | 2018-01-01 |
      | body.bookingdates.checkout | 2019-01-01 |
      | body.additionalneeds | Breakfast |
    Then the response status code should be one of 400/422
    And the response body should match the contract documented for its status code

  @BOOKING-008 @negative @post
  Scenario: BOOKING-008 POST /booking - missing required field "bookingdates"
    Given I am authenticated
    When I send "POST /booking" with:
      | body.firstname | Jim |
      | body.lastname | Brown |
      | body.totalprice | 111 |
      | body.depositpaid | true |
      | body.bookingdates | <missing> |
      | body.additionalneeds | Breakfast |
    Then the response status code should be one of 400/422
    And the response body should match the contract documented for its status code

  @BOOKING-009 @negative @post
  Scenario: BOOKING-009 POST /booking - "firstname" has the wrong type (string expected)
    Given I am authenticated
    When I send "POST /booking" with:
      | body.firstname | <json:12345> |
      | body.lastname | Brown |
      | body.totalprice | 111 |
      | body.depositpaid | true |
      | body.bookingdates.checkin | 2018-01-01 |
      | body.bookingdates.checkout | 2019-01-01 |
      | body.additionalneeds | Breakfast |
    Then the response status code should be one of 400/422
    And the response body should match the contract documented for its status code

  @BOOKING-010 @negative @post
  Scenario: BOOKING-010 POST /booking - "lastname" has the wrong type (string expected)
    Given I am authenticated
    When I send "POST /booking" with:
      | body.firstname | Jim |
      | body.lastname | <json:12345> |
      | body.totalprice | 111 |
      | body.depositpaid | true |
      | body.bookingdates.checkin | 2018-01-01 |
      | body.bookingdates.checkout | 2019-01-01 |
      | body.additionalneeds | Breakfast |
    Then the response status code should be one of 400/422
    And the response body should match the contract documented for its status code

  @BOOKING-011 @negative @post
  Scenario: BOOKING-011 POST /booking - "totalprice" has the wrong type (integer expected)
    Given I am authenticated
    When I send "POST /booking" with:
      | body.firstname | Jim |
      | body.lastname | Brown |
      | body.totalprice | not_a_number |
      | body.depositpaid | true |
      | body.bookingdates.checkin | 2018-01-01 |
      | body.bookingdates.checkout | 2019-01-01 |
      | body.additionalneeds | Breakfast |
    Then the response status code should be one of 400/422
    And the response body should match the contract documented for its status code

  @BOOKING-012 @negative @post
  Scenario: BOOKING-012 POST /booking - "depositpaid" has the wrong type (boolean expected)
    Given I am authenticated
    When I send "POST /booking" with:
      | body.firstname | Jim |
      | body.lastname | Brown |
      | body.totalprice | 111 |
      | body.depositpaid | not_a_boolean |
      | body.bookingdates.checkin | 2018-01-01 |
      | body.bookingdates.checkout | 2019-01-01 |
      | body.additionalneeds | Breakfast |
    Then the response status code should be one of 400/422
    And the response body should match the contract documented for its status code

  @BOOKING-013 @negative @post
  Scenario: BOOKING-013 POST /booking - "bookingdates" has the wrong type (object expected)
    Given I am authenticated
    When I send "POST /booking" with:
      | body.firstname | Jim |
      | body.lastname | Brown |
      | body.totalprice | 111 |
      | body.depositpaid | true |
      | body.bookingdates | not_an_object |
      | body.additionalneeds | Breakfast |
    Then the response status code should be one of 400/422
    And the response body should match the contract documented for its status code

  @BOOKING-014 @negative @post
  Scenario: BOOKING-014 POST /booking - "additionalneeds" has the wrong type (string expected)
    Given I am authenticated
    When I send "POST /booking" with:
      | body.firstname | Jim |
      | body.lastname | Brown |
      | body.totalprice | 111 |
      | body.depositpaid | true |
      | body.bookingdates.checkin | 2018-01-01 |
      | body.bookingdates.checkout | 2019-01-01 |
      | body.additionalneeds | <json:12345> |
    Then the response status code should be one of 400/422
    And the response body should match the contract documented for its status code

  @BOOKING-015 @negative @post
  Scenario: BOOKING-015 POST /booking - malformed JSON body
    Given I am authenticated
    When I send "POST /booking" with:
      | body | <text:{ "malformed": > |
    Then the response status code should be 400
    And the response body should match the contract documented for its status code

  @BOOKING-016 @negative @put
  Scenario: BOOKING-016 PUT /booking/{id} - missing required field "firstname"
    Given I am authenticated
    When I send "PUT /booking/{id}" with:
      | body.firstname | <missing> |
      | body.lastname | Brown |
      | body.totalprice | 111 |
      | body.depositpaid | true |
      | body.bookingdates.checkin | 2018-01-01 |
      | body.bookingdates.checkout | 2019-01-01 |
      | body.additionalneeds | Breakfast |
    Then the response status code should be 400
    And the response body should match the contract documented for its status code

  @BOOKING-017 @negative @put
  Scenario: BOOKING-017 PUT /booking/{id} - missing required field "lastname"
    Given I am authenticated
    When I send "PUT /booking/{id}" with:
      | body.firstname | James |
      | body.lastname | <missing> |
      | body.totalprice | 111 |
      | body.depositpaid | true |
      | body.bookingdates.checkin | 2018-01-01 |
      | body.bookingdates.checkout | 2019-01-01 |
      | body.additionalneeds | Breakfast |
    Then the response status code should be 400
    And the response body should match the contract documented for its status code

  @BOOKING-018 @negative @put
  Scenario: BOOKING-018 PUT /booking/{id} - missing required field "totalprice"
    Given I am authenticated
    When I send "PUT /booking/{id}" with:
      | body.firstname | James |
      | body.lastname | Brown |
      | body.totalprice | <missing> |
      | body.depositpaid | true |
      | body.bookingdates.checkin | 2018-01-01 |
      | body.bookingdates.checkout | 2019-01-01 |
      | body.additionalneeds | Breakfast |
    Then the response status code should be 400
    And the response body should match the contract documented for its status code

  @BOOKING-019 @negative @put
  Scenario: BOOKING-019 PUT /booking/{id} - missing required field "depositpaid"
    Given I am authenticated
    When I send "PUT /booking/{id}" with:
      | body.firstname | James |
      | body.lastname | Brown |
      | body.totalprice | 111 |
      | body.depositpaid | <missing> |
      | body.bookingdates.checkin | 2018-01-01 |
      | body.bookingdates.checkout | 2019-01-01 |
      | body.additionalneeds | Breakfast |
    Then the response status code should be 400
    And the response body should match the contract documented for its status code

  @BOOKING-020 @negative @put
  Scenario: BOOKING-020 PUT /booking/{id} - missing required field "bookingdates"
    Given I am authenticated
    When I send "PUT /booking/{id}" with:
      | body.firstname | James |
      | body.lastname | Brown |
      | body.totalprice | 111 |
      | body.depositpaid | true |
      | body.bookingdates | <missing> |
      | body.additionalneeds | Breakfast |
    Then the response status code should be 400
    And the response body should match the contract documented for its status code

  @BOOKING-021 @negative @put
  Scenario: BOOKING-021 PUT /booking/{id} - "firstname" has the wrong type (string expected)
    Given I am authenticated
    When I send "PUT /booking/{id}" with:
      | body.firstname | <json:12345> |
      | body.lastname | Brown |
      | body.totalprice | 111 |
      | body.depositpaid | true |
      | body.bookingdates.checkin | 2018-01-01 |
      | body.bookingdates.checkout | 2019-01-01 |
      | body.additionalneeds | Breakfast |
    Then the response status code should be 400
    And the response body should match the contract documented for its status code

  @BOOKING-022 @negative @put
  Scenario: BOOKING-022 PUT /booking/{id} - "lastname" has the wrong type (string expected)
    Given I am authenticated
    When I send "PUT /booking/{id}" with:
      | body.firstname | James |
      | body.lastname | <json:12345> |
      | body.totalprice | 111 |
      | body.depositpaid | true |
      | body.bookingdates.checkin | 2018-01-01 |
      | body.bookingdates.checkout | 2019-01-01 |
      | body.additionalneeds | Breakfast |
    Then the response status code should be 400
    And the response body should match the contract documented for its status code

  @BOOKING-023 @negative @put
  Scenario: BOOKING-023 PUT /booking/{id} - "totalprice" has the wrong type (integer expected)
    Given I am authenticated
    When I send "PUT /booking/{id}" with:
      | body.firstname | James |
      | body.lastname | Brown |
      | body.totalprice | not_a_number |
      | body.depositpaid | true |
      | body.bookingdates.checkin | 2018-01-01 |
      | body.bookingdates.checkout | 2019-01-01 |
      | body.additionalneeds | Breakfast |
    Then the response status code should be 400
    And the response body should match the contract documented for its status code

  @BOOKING-024 @negative @put
  Scenario: BOOKING-024 PUT /booking/{id} - "depositpaid" has the wrong type (boolean expected)
    Given I am authenticated
    When I send "PUT /booking/{id}" with:
      | body.firstname | James |
      | body.lastname | Brown |
      | body.totalprice | 111 |
      | body.depositpaid | not_a_boolean |
      | body.bookingdates.checkin | 2018-01-01 |
      | body.bookingdates.checkout | 2019-01-01 |
      | body.additionalneeds | Breakfast |
    Then the response status code should be 400
    And the response body should match the contract documented for its status code

  @BOOKING-025 @negative @put
  Scenario: BOOKING-025 PUT /booking/{id} - "bookingdates" has the wrong type (object expected)
    Given I am authenticated
    When I send "PUT /booking/{id}" with:
      | body.firstname | James |
      | body.lastname | Brown |
      | body.totalprice | 111 |
      | body.depositpaid | true |
      | body.bookingdates | not_an_object |
      | body.additionalneeds | Breakfast |
    Then the response status code should be 400
    And the response body should match the contract documented for its status code

  @BOOKING-026 @negative @put
  Scenario: BOOKING-026 PUT /booking/{id} - "additionalneeds" has the wrong type (string expected)
    Given I am authenticated
    When I send "PUT /booking/{id}" with:
      | body.firstname | James |
      | body.lastname | Brown |
      | body.totalprice | 111 |
      | body.depositpaid | true |
      | body.bookingdates.checkin | 2018-01-01 |
      | body.bookingdates.checkout | 2019-01-01 |
      | body.additionalneeds | <json:12345> |
    Then the response status code should be 400
    And the response body should match the contract documented for its status code

  @BOOKING-027 @negative @put
  Scenario: BOOKING-027 PUT /booking/{id} - malformed JSON body
    Given I am authenticated
    When I send "PUT /booking/{id}" with:
      | body | <text:{ "malformed": > |
    Then the response status code should be 400
    And the response body should match the contract documented for its status code

  @BOOKING-028 @negative @put
  Scenario: BOOKING-028 PUT /booking/{id} - invalid "id" format (not-a-number)
    Given I am authenticated
    When I send "PUT /booking/{id}" with:
      | path.id | not-a-number |
    Then the response status code should be 400
    And the response body should match the contract documented for its status code

  @BOOKING-029 @negative @put
  Scenario: BOOKING-029 PUT /booking/{id} - non-existent "id"
    Given I am authenticated
    When I send "PUT /booking/{id}" with:
      | path.id | 2147483647 |
    Then the response status code should be one of 404/410
    And the response body should match the contract documented for its status code

  @BOOKING-030 @negative @put
  Scenario: BOOKING-030 PUT /booking/{id} - no credentials
    Given I send no credentials
    When I send "PUT /booking/{id}" with its default data
    Then the response status code should be 403
    And the response body should match the contract documented for its status code

  @BOOKING-031 @negative @patch
  Scenario: BOOKING-031 PATCH /booking/{id} - "firstname" has the wrong type (string expected)
    Given I am authenticated
    When I send "PATCH /booking/{id}" with:
      | body.firstname | <json:12345> |
      | body.lastname | Brown |
    Then the response status code should be 400
    And the response body should match the contract documented for its status code

  @BOOKING-032 @negative @patch
  Scenario: BOOKING-032 PATCH /booking/{id} - "lastname" has the wrong type (string expected)
    Given I am authenticated
    When I send "PATCH /booking/{id}" with:
      | body.firstname | James |
      | body.lastname | <json:12345> |
    Then the response status code should be 400
    And the response body should match the contract documented for its status code

  @BOOKING-033 @negative @patch
  Scenario: BOOKING-033 PATCH /booking/{id} - "totalprice" has the wrong type (integer expected)
    Given I am authenticated
    When I send "PATCH /booking/{id}" with:
      | body.firstname | James |
      | body.lastname | Brown |
      | body.totalprice | not_a_number |
    Then the response status code should be 400
    And the response body should match the contract documented for its status code

  @BOOKING-034 @negative @patch
  Scenario: BOOKING-034 PATCH /booking/{id} - "depositpaid" has the wrong type (boolean expected)
    Given I am authenticated
    When I send "PATCH /booking/{id}" with:
      | body.firstname | James |
      | body.lastname | Brown |
      | body.depositpaid | not_a_boolean |
    Then the response status code should be 400
    And the response body should match the contract documented for its status code

  @BOOKING-035 @negative @patch
  Scenario: BOOKING-035 PATCH /booking/{id} - "bookingdates" has the wrong type (object expected)
    Given I am authenticated
    When I send "PATCH /booking/{id}" with:
      | body.firstname | James |
      | body.lastname | Brown |
      | body.bookingdates | not_an_object |
    Then the response status code should be 400
    And the response body should match the contract documented for its status code

  @BOOKING-036 @negative @patch
  Scenario: BOOKING-036 PATCH /booking/{id} - "additionalneeds" has the wrong type (string expected)
    Given I am authenticated
    When I send "PATCH /booking/{id}" with:
      | body.firstname | James |
      | body.lastname | Brown |
      | body.additionalneeds | <json:12345> |
    Then the response status code should be 400
    And the response body should match the contract documented for its status code

  @BOOKING-037 @negative @patch
  Scenario: BOOKING-037 PATCH /booking/{id} - malformed JSON body
    Given I am authenticated
    When I send "PATCH /booking/{id}" with:
      | body | <text:{ "malformed": > |
    Then the response status code should be 400
    And the response body should match the contract documented for its status code

  @BOOKING-038 @negative @patch
  Scenario: BOOKING-038 PATCH /booking/{id} - invalid "id" format (not-a-number)
    Given I am authenticated
    When I send "PATCH /booking/{id}" with:
      | path.id | not-a-number |
    Then the response status code should be 400
    And the response body should match the contract documented for its status code

  @BOOKING-039 @negative @patch
  Scenario: BOOKING-039 PATCH /booking/{id} - non-existent "id"
    Given I am authenticated
    When I send "PATCH /booking/{id}" with:
      | path.id | 2147483647 |
    Then the response status code should be one of 404/410
    And the response body should match the contract documented for its status code

  @BOOKING-040 @negative @patch
  Scenario: BOOKING-040 PATCH /booking/{id} - no credentials
    Given I send no credentials
    When I send "PATCH /booking/{id}" with its default data
    Then the response status code should be 403
    And the response body should match the contract documented for its status code

  @BOOKING-041 @negative @delete
  Scenario: BOOKING-041 DELETE /booking/{id} - invalid "id" format (not-a-number)
    Given I am authenticated
    When I send "DELETE /booking/{id}" with:
      | path.id | not-a-number |
    Then the response status code should be 404
    And the response body should match the contract documented for its status code

  @BOOKING-042 @negative @delete
  Scenario: BOOKING-042 DELETE /booking/{id} - non-existent "id"
    Given I am authenticated
    When I send "DELETE /booking/{id}" with:
      | path.id | 2147483647 |
    Then the response status code should be 404
    And the response body should match the contract documented for its status code

  @BOOKING-043 @negative @delete
  Scenario: BOOKING-043 DELETE /booking/{id} - no credentials
    Given I send no credentials
    When I send "DELETE /booking/{id}" with its default data
    Then the response status code should be 403
    And the response body should match the contract documented for its status code

  @BOOKING-044 @negative @get
  Scenario: BOOKING-044 GET /booking/{id} - invalid "id" format (not-a-number)
    Given I am authenticated
    When I send "GET /booking/{id}" with:
      | path.id | not-a-number |
    Then the response status code should be 404
    And the response body should match the contract documented for its status code

  @BOOKING-045 @negative @get
  Scenario: BOOKING-045 GET /booking/{id} - non-existent "id"
    Given I am authenticated
    When I send "GET /booking/{id}" with:
      | path.id | 2147483647 |
    Then the response status code should be 404
    And the response body should match the contract documented for its status code

  @BOOKING-046 @positive @put
  Scenario: BOOKING-046 PUT /booking/{id} - valid request
    Given I am authenticated
    When I send "PUT /booking/{id}" with:
      | body.firstname | James |
      | body.lastname | Brown |
      | body.totalprice | 111 |
      | body.depositpaid | true |
      | body.bookingdates.checkin | 2018-01-01 |
      | body.bookingdates.checkout | 2019-01-01 |
      | body.additionalneeds | Breakfast |
    Then the response status code should be 200
    And the response body should match the contract documented for its status code

  @BOOKING-047 @positive @patch
  Scenario: BOOKING-047 PATCH /booking/{id} - valid request
    Given I am authenticated
    When I send "PATCH /booking/{id}" with:
      | body.firstname | James |
      | body.lastname | Brown |
    Then the response status code should be 200
    And the response body should match the contract documented for its status code

  @BOOKING-048 @positive @delete
  Scenario: BOOKING-048 DELETE /booking/{id} - valid request
    Given I am authenticated
    When I send "DELETE /booking/{id}" with its default data
    Then the response status code should be 201
    And the response body should match the contract documented for its status code

  # Ping

  @PING-001 @positive @get
  Scenario: PING-001 GET /ping - valid request
    Given I am authenticated
    When I send "GET /ping" with its default data
    Then the response status code should be 201
    And the response body should match the contract documented for its status code
