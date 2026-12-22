# Restful Booker - Technical Specification

**Version:** 1.0.0
**Date:** 2026-12-22

## Document Information

| Property | Value |
|----------|-------|
| API Name | Restful Booker |
| Version | 1.0.0 |
| Base URL | https://restful-booker.herokuapp.com |
| Spec Format | openapi-3.0.0 |
| Generated | 2026-12-22 |

---

## Overview

A hotel booking API for practising REST API testing. Base URL: https://restful-booker.herokuapp.com

### Key Features

- **Total Endpoints:** 8
- **HTTP Methods:** POST, GET, PUT, PATCH, DELETE
- **Authentication:** The specification declares no security scheme, but `POST /auth` issues credentials and these operations document a 401 or 403 response: `PUT /booking/{id}`, `PATCH /booking/{id}`, `DELETE /booking/{id}`

### Supported Operations

- **CREATE:** 2 endpoint(s)
- **READ:** 3 endpoint(s)
- **UPDATE:** 2 endpoint(s)
- **DELETE:** 1 endpoint(s)

---

## Authentication

The specification declares no security scheme, but `POST /auth` issues credentials and these operations document a 401 or 403 response: `PUT /booking/{id}`, `PATCH /booking/{id}`, `DELETE /booking/{id}`.

---

## API Endpoints

### Endpoint Summary

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST   | `/auth` | Create Token |
| GET    | `/booking` | GetBookingIds |
| POST   | `/booking` | CreateBooking |
| GET    | `/booking/{id}` | GetBooking |
| PUT    | `/booking/{id}` | UpdateBooking |
| PATCH  | `/booking/{id}` | PartialUpdateBooking |
| DELETE | `/booking/{id}` | DeleteBooking |
| GET    | `/ping` | HealthCheck |

### Detailed Endpoint Documentation

#### Auth

##### POST `/auth`

**Summary:** Create Token

**Description:** Creates a new auth token to use for access to the PUT and PATCH endpoints.





**Request Body** (`application/json`):

```json
{
  "username": "admin",
  "password": "password123"
}
```

**Schema:**
- **username** (required): string - No description
- **password** (required): string - No description


**Responses:**

| Status Code | Description |
|-------------|-------------|
| 200 | Token created successfully |
| 400 | Bad credentials |

**Example Request:**

```bash
curl -X POST 'https://restful-booker.herokuapp.com/auth' \
  -H 'Content-Type: application/json' \
  -d '{"username":"admin","password":"password123"}'
```

#### Booking

##### GET `/booking`

**Summary:** GetBookingIds

**Description:** Returns the ids of all the bookings that exist within the API. Can take optional query strings to search and return a subset of booking ids.



**Query Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| firstname | string | No | Return bookings with a specific firstname |
| lastname | string | No | Return bookings with a specific lastname |
| checkin | string | No | Return bookings that have a checkin date greater than or equal to the set checkin date |
| checkout | string | No | Return bookings that have a checkout date greater than or equal to the set checkout date |




**Responses:**

| Status Code | Description |
|-------------|-------------|
| 200 | List of booking IDs |

**Example Request:**

```bash
curl -X GET 'https://restful-booker.herokuapp.com/booking'
```

##### POST `/booking`

**Summary:** CreateBooking

**Description:** Creates a new booking in the API.





**Request Body** (`application/json`):

```json
{
  "firstname": "Jim",
  "lastname": "Brown",
  "totalprice": 111,
  "depositpaid": true,
  "bookingdates": {
    "checkin": "2018-01-01",
    "checkout": "2019-01-01"
  },
  "additionalneeds": "Breakfast"
}
```

**Schema:**
- **firstname** (required): string - No description
- **lastname** (required): string - No description
- **totalprice** (required): integer - No description
- **depositpaid** (required): boolean - No description
- **bookingdates** (required): object - No description
- **additionalneeds** (optional): string - No description


**Responses:**

| Status Code | Description |
|-------------|-------------|
| 200 | Booking created |
| 400 | Bad request - invalid body |
| 422 | Unprocessable entity - missing required fields |

**Example Request:**

```bash
curl -X POST 'https://restful-booker.herokuapp.com/booking' \
  -H 'Content-Type: application/json' \
  -d '{"firstname":"Jim","lastname":"Brown","totalprice":111,"depositpaid":true,"bookingdates":{"checkin":"2018-01-01","checkout":"2019-01-01"},"additionalneeds":"Breakfast"}'
```

##### GET `/booking/{id}`

**Summary:** GetBooking

**Description:** Returns a specific booking based upon the booking id provided.

**Path Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| id | integer | Yes | The id of the booking you would like to retrieve |






**Responses:**

| Status Code | Description |
|-------------|-------------|
| 200 | Booking details |
| 404 | Booking not found |

**Example Request:**

```bash
curl -X GET 'https://restful-booker.herokuapp.com/booking/{id}'
```

##### PUT `/booking/{id}`

**Summary:** UpdateBooking

**Description:** Updates a current booking with a new set of data.

**Path Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| id | integer | Yes | The id of the booking you would like to update |




**Request Body** (`application/json`):

```json
{
  "firstname": "James",
  "lastname": "Brown",
  "totalprice": 111,
  "depositpaid": true,
  "bookingdates": {
    "checkin": "2018-01-01",
    "checkout": "2019-01-01"
  },
  "additionalneeds": "Breakfast"
}
```

**Schema:**
- **firstname** (required): string - No description
- **lastname** (required): string - No description
- **totalprice** (required): integer - No description
- **depositpaid** (required): boolean - No description
- **bookingdates** (required): object - No description
- **additionalneeds** (optional): string - No description


**Responses:**

| Status Code | Description |
|-------------|-------------|
| 200 | Booking updated |
| 400 | Bad request |
| 403 | Forbidden - auth token not supplied or invalid |

**Example Request:**

```bash
curl -X PUT 'https://restful-booker.herokuapp.com/booking/{id}' \
  -H 'Content-Type: application/json' \
  -d '{"firstname":"James","lastname":"Brown","totalprice":111,"depositpaid":true,"bookingdates":{"checkin":"2018-01-01","checkout":"2019-01-01"},"additionalneeds":"Breakfast"}'
```

##### PATCH `/booking/{id}`

**Summary:** PartialUpdateBooking

**Description:** Updates a current booking with a partial payload.

**Path Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| id | integer | Yes | The id of the booking you would like to partially update |




**Request Body** (`application/json`):

```json
{
  "firstname": "James",
  "lastname": "Brown"
}
```

**Schema:**
- **firstname** (optional): string - No description
- **lastname** (optional): string - No description
- **totalprice** (optional): integer - No description
- **depositpaid** (optional): boolean - No description
- **bookingdates** (optional): object - No description
- **additionalneeds** (optional): string - No description


**Responses:**

| Status Code | Description |
|-------------|-------------|
| 200 | Booking partially updated |
| 400 | Bad request |
| 403 | Forbidden - auth token not supplied or invalid |

**Example Request:**

```bash
curl -X PATCH 'https://restful-booker.herokuapp.com/booking/{id}' \
  -H 'Content-Type: application/json' \
  -d '{"firstname":"James","lastname":"Brown"}'
```

##### DELETE `/booking/{id}`

**Summary:** DeleteBooking

**Description:** Returns a 201 response with the message 'Created' when the booking has been deleted.

**Path Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| id | integer | Yes | The id of the booking you would like to delete |






**Responses:**

| Status Code | Description |
|-------------|-------------|
| 201 | Booking deleted |
| 403 | Forbidden - auth token not supplied or invalid |
| 404 | Booking not found |

**Example Request:**

```bash
curl -X DELETE 'https://restful-booker.herokuapp.com/booking/{id}'
```

#### Ping

##### GET `/ping`

**Summary:** HealthCheck

**Description:** A simple health check endpoint to confirm whether the API is up and running.







**Responses:**

| Status Code | Description |
|-------------|-------------|
| 201 | API is up and running |

**Example Request:**

```bash
curl -X GET 'https://restful-booker.herokuapp.com/ping'
```

---

## Data Models

### AuthRequest

No description provided

**Type:** object

**Properties:**

| Property | Type | Required | Description |
|----------|------|----------|-------------|
| username | string | Yes | - |
| password | string | Yes | - |

**Example:**

```json
{
  "username": "admin",
  "password": "password123"
}
```

### AuthResponse

No description provided

**Type:** object

**Properties:**

| Property | Type | Required | Description |
|----------|------|----------|-------------|
| token | string | No | - |

**Example:**

```json
{
  "token": "abc123"
}
```

### BookingId

No description provided

**Type:** object

**Properties:**

| Property | Type | Required | Description |
|----------|------|----------|-------------|
| bookingid | integer | No | - |

**Example:**

```json
{
  "bookingid": 1
}
```

### BookingDates

No description provided

**Type:** object

**Properties:**

| Property | Type | Required | Description |
|----------|------|----------|-------------|
| checkin | string | Yes | - |
| checkout | string | Yes | - |

**Example:**

```json
{
  "checkin": "2018-01-01",
  "checkout": "2019-01-01"
}
```

### Booking

No description provided

**Type:** object

**Properties:**

| Property | Type | Required | Description |
|----------|------|----------|-------------|
| firstname | string | Yes | - |
| lastname | string | Yes | - |
| totalprice | integer | Yes | - |
| depositpaid | boolean | Yes | - |
| bookingdates | object | Yes | - |
| additionalneeds | string | No | - |

**Example:**

```json
{
  "firstname": "Jim",
  "lastname": "Brown",
  "totalprice": 111,
  "depositpaid": true,
  "bookingdates": {},
  "additionalneeds": "Breakfast"
}
```

### BookingPartial

No description provided

**Type:** object

**Properties:**

| Property | Type | Required | Description |
|----------|------|----------|-------------|
| firstname | string | No | - |
| lastname | string | No | - |
| totalprice | integer | No | - |
| depositpaid | boolean | No | - |
| bookingdates | object | No | - |
| additionalneeds | string | No | - |

**Example:**

```json
{
  "firstname": "James",
  "lastname": "Brown",
  "totalprice": 111,
  "depositpaid": true,
  "bookingdates": {},
  "additionalneeds": "Breakfast"
}
```

### BookingCreatedResponse

No description provided

**Type:** object

**Properties:**

| Property | Type | Required | Description |
|----------|------|----------|-------------|
| bookingid | integer | No | - |
| booking | object | No | - |

**Example:**

```json
{
  "bookingid": 1,
  "booking": {}
}
```

### ErrorResponse

No description provided

**Type:** object

**Properties:**

| Property | Type | Required | Description |
|----------|------|----------|-------------|
| reason | string | No | - |

**Example:**

```json
{
  "reason": "Bad credentials"
}
```

---

## Error Handling

Error responses documented in the specification:

| Operation | Status | Description |
|-----------|--------|-------------|
| POST /auth | 400 | Bad credentials |
| POST /booking | 400 | Bad request - invalid body |
| POST /booking | 422 | Unprocessable entity - missing required fields |
| GET /booking/{id} | 404 | Booking not found |
| PUT /booking/{id} | 400 | Bad request |
| PUT /booking/{id} | 403 | Forbidden - auth token not supplied or invalid |
| PATCH /booking/{id} | 400 | Bad request |
| PATCH /booking/{id} | 403 | Forbidden - auth token not supplied or invalid |
| DELETE /booking/{id} | 403 | Forbidden - auth token not supplied or invalid |
| DELETE /booking/{id} | 404 | Booking not found |

---

<!-- test cases: begin -->
## Test Cases

49 test cases: 7 positive and 42 negative. They come from the rows of the Excel test data, with the same case ids. Change them there and run sync; changes made here are replaced.

| Operation | Positive | Negative | Total |
|-----------|----------|----------|-------|
| GET /booking | 1 | 0 | 1 |
| GET /ping | 1 | 0 | 1 |
| POST /booking | 1 | 12 | 13 |
| GET /booking/{id} | 1 | 2 | 3 |
| PUT /booking/{id} | 1 | 15 | 16 |
| PATCH /booking/{id} | 1 | 10 | 11 |
| DELETE /booking/{id} | 1 | 3 | 4 |

### `GET /booking`

| Case | Type | Scenario | Data under test | Expected status | Contract | Other checks |
|------|------|----------|-----------------|-----------------|----------|--------------|
| BOOKING-001 | positive | valid request | - | 200 | yes | - |

### `GET /ping`

| Case | Type | Scenario | Data under test | Expected status | Contract | Other checks |
|------|------|----------|-----------------|-----------------|----------|--------------|
| PING-001 | positive | valid request | - | 201 | yes | - |

### `POST /booking`

| Case | Type | Scenario | Data under test | Expected status | Contract | Other checks |
|------|------|----------|-----------------|-----------------|----------|--------------|
| BOOKING-002 | positive | valid request | - | 200 | yes | - |
| BOOKING-004 | negative | missing required field "firstname" | `body.firstname = <missing>` | 400/422 | yes | - |
| BOOKING-005 | negative | missing required field "lastname" | `body.lastname = <missing>` | 400/422 | yes | - |
| BOOKING-006 | negative | missing required field "totalprice" | `body.totalprice = <missing>` | 400/422 | yes | - |
| BOOKING-007 | negative | missing required field "depositpaid" | `body.depositpaid = <missing>` | 400/422 | yes | - |
| BOOKING-008 | negative | missing required field "bookingdates" | `body.bookingdates = <missing>` | 400/422 | yes | - |
| BOOKING-009 | negative | "firstname" has the wrong type (string expected) | `body.firstname = <json:12345>` | 400/422 | yes | - |
| BOOKING-010 | negative | "lastname" has the wrong type (string expected) | `body.lastname = <json:12345>` | 400/422 | yes | - |
| BOOKING-011 | negative | "totalprice" has the wrong type (integer expected) | `body.totalprice = not_a_number` | 400/422 | yes | - |
| BOOKING-012 | negative | "depositpaid" has the wrong type (boolean expected) | `body.depositpaid = not_a_boolean` | 400/422 | yes | - |
| BOOKING-013 | negative | "bookingdates" has the wrong type (object expected) | `body.bookingdates = not_an_object` | 400/422 | yes | - |
| BOOKING-014 | negative | "additionalneeds" has the wrong type (string expected) | `body.additionalneeds = <json:12345>` | 400/422 | yes | - |
| BOOKING-015 | negative | malformed JSON body | `body = <text:{ "malformed": >` | 400 | yes | - |

### `GET /booking/{id}`

| Case | Type | Scenario | Data under test | Expected status | Contract | Other checks |
|------|------|----------|-----------------|-----------------|----------|--------------|
| BOOKING-003 | positive | valid request | - | 200 | yes | - |
| BOOKING-044 | negative | invalid "id" format (not-a-number) | `path.id = not-a-number` | 404 | yes | - |
| BOOKING-045 | negative | non-existent "id" | `path.id = 2147483647` | 404 | yes | - |

### `PUT /booking/{id}`

| Case | Type | Scenario | Data under test | Expected status | Contract | Other checks |
|------|------|----------|-----------------|-----------------|----------|--------------|
| BOOKING-016 | negative | missing required field "firstname" | `body.firstname = <missing>` | 400 | yes | - |
| BOOKING-017 | negative | missing required field "lastname" | `body.lastname = <missing>` | 400 | yes | - |
| BOOKING-018 | negative | missing required field "totalprice" | `body.totalprice = <missing>` | 400 | yes | - |
| BOOKING-019 | negative | missing required field "depositpaid" | `body.depositpaid = <missing>` | 400 | yes | - |
| BOOKING-020 | negative | missing required field "bookingdates" | `body.bookingdates = <missing>` | 400 | yes | - |
| BOOKING-021 | negative | "firstname" has the wrong type (string expected) | `body.firstname = <json:12345>` | 400 | yes | - |
| BOOKING-022 | negative | "lastname" has the wrong type (string expected) | `body.lastname = <json:12345>` | 400 | yes | - |
| BOOKING-023 | negative | "totalprice" has the wrong type (integer expected) | `body.totalprice = not_a_number` | 400 | yes | - |
| BOOKING-024 | negative | "depositpaid" has the wrong type (boolean expected) | `body.depositpaid = not_a_boolean` | 400 | yes | - |
| BOOKING-025 | negative | "bookingdates" has the wrong type (object expected) | `body.bookingdates = not_an_object` | 400 | yes | - |
| BOOKING-026 | negative | "additionalneeds" has the wrong type (string expected) | `body.additionalneeds = <json:12345>` | 400 | yes | - |
| BOOKING-027 | negative | malformed JSON body | `body = <text:{ "malformed": >` | 400 | yes | - |
| BOOKING-028 | negative | invalid "id" format (not-a-number) | `path.id = not-a-number` | 400 | yes | - |
| BOOKING-029 | negative | non-existent "id" | `path.id = 2147483647` | 404/410 | yes | - |
| BOOKING-030 | negative | no credentials | `no credentials` | 403 | yes | - |
| BOOKING-046 | positive | valid request | - | 200 | yes | - |

### `PATCH /booking/{id}`

| Case | Type | Scenario | Data under test | Expected status | Contract | Other checks |
|------|------|----------|-----------------|-----------------|----------|--------------|
| BOOKING-031 | negative | "firstname" has the wrong type (string expected) | `body.firstname = <json:12345>` | 400 | yes | - |
| BOOKING-032 | negative | "lastname" has the wrong type (string expected) | `body.lastname = <json:12345>` | 400 | yes | - |
| BOOKING-033 | negative | "totalprice" has the wrong type (integer expected) | `body.totalprice = not_a_number` | 400 | yes | - |
| BOOKING-034 | negative | "depositpaid" has the wrong type (boolean expected) | `body.depositpaid = not_a_boolean` | 400 | yes | - |
| BOOKING-035 | negative | "bookingdates" has the wrong type (object expected) | `body.bookingdates = not_an_object` | 400 | yes | - |
| BOOKING-036 | negative | "additionalneeds" has the wrong type (string expected) | `body.additionalneeds = <json:12345>` | 400 | yes | - |
| BOOKING-037 | negative | malformed JSON body | `body = <text:{ "malformed": >` | 400 | yes | - |
| BOOKING-038 | negative | invalid "id" format (not-a-number) | `path.id = not-a-number` | 400 | yes | - |
| BOOKING-039 | negative | non-existent "id" | `path.id = 2147483647` | 404/410 | yes | - |
| BOOKING-040 | negative | no credentials | `no credentials` | 403 | yes | - |
| BOOKING-047 | positive | valid request | - | 200 | yes | - |

### `DELETE /booking/{id}`

| Case | Type | Scenario | Data under test | Expected status | Contract | Other checks |
|------|------|----------|-----------------|-----------------|----------|--------------|
| BOOKING-041 | negative | invalid "id" format (not-a-number) | `path.id = not-a-number` | 404 | yes | - |
| BOOKING-042 | negative | non-existent "id" | `path.id = 2147483647` | 404 | yes | - |
| BOOKING-043 | negative | no credentials | `no credentials` | 403 | yes | - |
| BOOKING-048 | positive | valid request | - | 201 | yes | - |
<!-- test cases: end -->

---

*Generated from the OpenAPI specification.*
