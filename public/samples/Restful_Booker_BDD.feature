# Auto-generated BDD test cases from OpenAPI specification
# API: Restful Booker v1.0.0
# Specification-level scenarios: step definitions are not generated.

Feature: Booking
  As an API consumer
  I want to interact with the Booking endpoints
  So that I can manage booking resources

  Background:
    Given the API base URL is configured

  @positive @get
  Scenario: Successfully list booking (GET /booking)
    Given I am authenticated
    When I send a GET request to "/booking"
    Then the response status code should be 200
    And the response body should match the schema documented for that status code
    And the response time should be below the configured threshold

  @positive @post
  Scenario: Successfully create a booking (POST /booking)
    Given I am authenticated
    When I send a POST request to "/booking" with the body:
      | field | type | required | example |
      | firstname | string | yes | Jim |
      | lastname | string | yes | Brown |
      | totalprice | integer | yes | 111 |
      | depositpaid | boolean | yes | true |
      | bookingdates | object | yes | {"checkin":"2018-01-01","checkout":"2019-01-01"} |
      | additionalneeds | string | no | Breakfast |
    Then the response status code should be 200
    And the response body should match the schema documented for that status code
    And the response time should be below the configured threshold

  @negative @post
  Scenario: Reject POST /booking without required field "firstname"
    Given I am authenticated
    When I send a POST request to "/booking" with a valid body without the "firstname" field
    Then the response status code should be one of 400/422

  @negative @post
  Scenario: Reject POST /booking without required field "lastname"
    Given I am authenticated
    When I send a POST request to "/booking" with a valid body without the "lastname" field
    Then the response status code should be one of 400/422

  @negative @post
  Scenario: Reject POST /booking without required field "totalprice"
    Given I am authenticated
    When I send a POST request to "/booking" with a valid body without the "totalprice" field
    Then the response status code should be one of 400/422

  @negative @post
  Scenario: Reject POST /booking without required field "depositpaid"
    Given I am authenticated
    When I send a POST request to "/booking" with a valid body without the "depositpaid" field
    Then the response status code should be one of 400/422

  @negative @post
  Scenario: Reject POST /booking without required field "bookingdates"
    Given I am authenticated
    When I send a POST request to "/booking" with a valid body without the "bookingdates" field
    Then the response status code should be one of 400/422

  @negative @post
  Scenario: Reject POST /booking when "firstname" is not a string
    Given I am authenticated
    When I send a POST request to "/booking" with a valid body where "firstname" has the wrong type
    Then the response status code should be one of 400/422

  @negative @post
  Scenario: Reject POST /booking when "lastname" is not a string
    Given I am authenticated
    When I send a POST request to "/booking" with a valid body where "lastname" has the wrong type
    Then the response status code should be one of 400/422

  @negative @post
  Scenario: Reject POST /booking when "totalprice" is not a integer
    Given I am authenticated
    When I send a POST request to "/booking" with a valid body where "totalprice" has the wrong type
    Then the response status code should be one of 400/422

  @negative @post
  Scenario: Reject POST /booking when "depositpaid" is not a boolean
    Given I am authenticated
    When I send a POST request to "/booking" with a valid body where "depositpaid" has the wrong type
    Then the response status code should be one of 400/422

  @negative @post
  Scenario: Reject POST /booking when "bookingdates" is not a object
    Given I am authenticated
    When I send a POST request to "/booking" with a valid body where "bookingdates" has the wrong type
    Then the response status code should be one of 400/422

  @negative @post
  Scenario: Reject POST /booking when "additionalneeds" is not a string
    Given I am authenticated
    When I send a POST request to "/booking" with a valid body where "additionalneeds" has the wrong type
    Then the response status code should be one of 400/422

  @negative @post
  Scenario: Reject POST /booking with a malformed JSON body
    Given I am authenticated
    When I send a POST request to "/booking" with a malformed JSON body
    Then the response status code should be 400

  @positive @get
  Scenario: Successfully retrieve a booking (GET /booking/{id})
    Given I am authenticated
    And a "id" of a resource created by this test exists
    When I send a GET request to "/booking/{id}"
    Then the response status code should be 200
    And the response body should match the schema documented for that status code
    And the response time should be below the configured threshold

  @negative @get
  Scenario: Reject GET /booking/{id} for a non-existent "id"
    Given I am authenticated
    Given "id" refers to a resource that does not exist
    When I send a GET request to "/booking/{id}"
    Then the response status code should be 404

  @positive @put
  Scenario: Successfully update a booking (PUT /booking/{id})
    Given I am authenticated
    And a "id" of a resource created by this test exists
    When I send a PUT request to "/booking/{id}" with the body:
      | field | type | required | example |
      | firstname | string | yes | Jim |
      | lastname | string | yes | Brown |
      | totalprice | integer | yes | 111 |
      | depositpaid | boolean | yes | true |
      | bookingdates | object | yes | {"checkin":"2018-01-01","checkout":"2019-01-01"} |
      | additionalneeds | string | no | Breakfast |
    Then the response status code should be 200
    And the response body should match the schema documented for that status code
    And the response time should be below the configured threshold

  @negative @put
  Scenario: Reject PUT /booking/{id} without required field "firstname"
    Given I am authenticated
    When I send a PUT request to "/booking/{id}" with a valid body without the "firstname" field
    Then the response status code should be 400

  @negative @put
  Scenario: Reject PUT /booking/{id} without required field "lastname"
    Given I am authenticated
    When I send a PUT request to "/booking/{id}" with a valid body without the "lastname" field
    Then the response status code should be 400

  @negative @put
  Scenario: Reject PUT /booking/{id} without required field "totalprice"
    Given I am authenticated
    When I send a PUT request to "/booking/{id}" with a valid body without the "totalprice" field
    Then the response status code should be 400

  @negative @put
  Scenario: Reject PUT /booking/{id} without required field "depositpaid"
    Given I am authenticated
    When I send a PUT request to "/booking/{id}" with a valid body without the "depositpaid" field
    Then the response status code should be 400

  @negative @put
  Scenario: Reject PUT /booking/{id} without required field "bookingdates"
    Given I am authenticated
    When I send a PUT request to "/booking/{id}" with a valid body without the "bookingdates" field
    Then the response status code should be 400

  @negative @put
  Scenario: Reject PUT /booking/{id} when "firstname" is not a string
    Given I am authenticated
    When I send a PUT request to "/booking/{id}" with a valid body where "firstname" has the wrong type
    Then the response status code should be 400

  @negative @put
  Scenario: Reject PUT /booking/{id} when "lastname" is not a string
    Given I am authenticated
    When I send a PUT request to "/booking/{id}" with a valid body where "lastname" has the wrong type
    Then the response status code should be 400

  @negative @put
  Scenario: Reject PUT /booking/{id} when "totalprice" is not a integer
    Given I am authenticated
    When I send a PUT request to "/booking/{id}" with a valid body where "totalprice" has the wrong type
    Then the response status code should be 400

  @negative @put
  Scenario: Reject PUT /booking/{id} when "depositpaid" is not a boolean
    Given I am authenticated
    When I send a PUT request to "/booking/{id}" with a valid body where "depositpaid" has the wrong type
    Then the response status code should be 400

  @negative @put
  Scenario: Reject PUT /booking/{id} when "bookingdates" is not a object
    Given I am authenticated
    When I send a PUT request to "/booking/{id}" with a valid body where "bookingdates" has the wrong type
    Then the response status code should be 400

  @negative @put
  Scenario: Reject PUT /booking/{id} when "additionalneeds" is not a string
    Given I am authenticated
    When I send a PUT request to "/booking/{id}" with a valid body where "additionalneeds" has the wrong type
    Then the response status code should be 400

  @negative @put
  Scenario: Reject PUT /booking/{id} with a malformed JSON body
    Given I am authenticated
    When I send a PUT request to "/booking/{id}" with a malformed JSON body
    Then the response status code should be 400

  @negative @put @spec-gap
  Scenario: Reject PUT /booking/{id} for a non-existent "id"
    Given I am authenticated
    Given "id" refers to a resource that does not exist
    When I send a PUT request to "/booking/{id}"
    Then the response status code should be one of 404/410

  @negative @put
  Scenario: Reject PUT /booking/{id} without credentials
    Given I am not authenticated
    When I send a PUT request to "/booking/{id}"
    Then the response status code should be 403

  @positive @patch
  Scenario: Successfully update a booking (PATCH /booking/{id})
    Given I am authenticated
    And a "id" of a resource created by this test exists
    When I send a PATCH request to "/booking/{id}" with the body:
      | field | type | required | example |
      | firstname | string | no | James |
      | lastname | string | no | Brown |
      | totalprice | integer | no | 111 |
      | depositpaid | boolean | no | true |
      | bookingdates | object | no | {"checkin":"2018-01-01","checkout":"2019-01-01"} |
      | additionalneeds | string | no | Breakfast |
    Then the response status code should be 200
    And the response body should match the schema documented for that status code
    And the response time should be below the configured threshold

  @negative @patch
  Scenario: Reject PATCH /booking/{id} when "firstname" is not a string
    Given I am authenticated
    When I send a PATCH request to "/booking/{id}" with a valid body where "firstname" has the wrong type
    Then the response status code should be 400

  @negative @patch
  Scenario: Reject PATCH /booking/{id} when "lastname" is not a string
    Given I am authenticated
    When I send a PATCH request to "/booking/{id}" with a valid body where "lastname" has the wrong type
    Then the response status code should be 400

  @negative @patch
  Scenario: Reject PATCH /booking/{id} when "totalprice" is not a integer
    Given I am authenticated
    When I send a PATCH request to "/booking/{id}" with a valid body where "totalprice" has the wrong type
    Then the response status code should be 400

  @negative @patch
  Scenario: Reject PATCH /booking/{id} when "depositpaid" is not a boolean
    Given I am authenticated
    When I send a PATCH request to "/booking/{id}" with a valid body where "depositpaid" has the wrong type
    Then the response status code should be 400

  @negative @patch
  Scenario: Reject PATCH /booking/{id} when "bookingdates" is not a object
    Given I am authenticated
    When I send a PATCH request to "/booking/{id}" with a valid body where "bookingdates" has the wrong type
    Then the response status code should be 400

  @negative @patch
  Scenario: Reject PATCH /booking/{id} when "additionalneeds" is not a string
    Given I am authenticated
    When I send a PATCH request to "/booking/{id}" with a valid body where "additionalneeds" has the wrong type
    Then the response status code should be 400

  @negative @patch
  Scenario: Reject PATCH /booking/{id} with a malformed JSON body
    Given I am authenticated
    When I send a PATCH request to "/booking/{id}" with a malformed JSON body
    Then the response status code should be 400

  @negative @patch @spec-gap
  Scenario: Reject PATCH /booking/{id} for a non-existent "id"
    Given I am authenticated
    Given "id" refers to a resource that does not exist
    When I send a PATCH request to "/booking/{id}"
    Then the response status code should be one of 404/410

  @negative @patch
  Scenario: Reject PATCH /booking/{id} without credentials
    Given I am not authenticated
    When I send a PATCH request to "/booking/{id}"
    Then the response status code should be 403

  @positive @delete
  Scenario: Successfully delete a booking (DELETE /booking/{id})
    Given I am authenticated
    And a "id" of a resource created by this test exists
    When I send a DELETE request to "/booking/{id}"
    Then the response status code should be 201
    And the response time should be below the configured threshold

  @negative @delete
  Scenario: Reject DELETE /booking/{id} for a non-existent "id"
    Given I am authenticated
    Given "id" refers to a resource that does not exist
    When I send a DELETE request to "/booking/{id}"
    Then the response status code should be 404

  @negative @delete
  Scenario: Reject DELETE /booking/{id} without credentials
    Given I am not authenticated
    When I send a DELETE request to "/booking/{id}"
    Then the response status code should be 403


Feature: Ping
  As an API consumer
  I want to interact with the Ping endpoints
  So that I can manage ping resources

  Background:
    Given the API base URL is configured

  @positive @get
  Scenario: Successfully list ping (GET /ping)
    Given I am authenticated
    When I send a GET request to "/ping"
    Then the response status code should be 201
    And the response time should be below the configured threshold

