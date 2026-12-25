# Hotel Reservation API Testing Report

## Test information

- Server: `http://localhost:5000`
- Test date: 25 December 2026
- Test method: Actual HTTP requests sent to the running Express server.
- Test data: Temporary guest, room and booking data was created.
- Cleanup: The JSON data files were restored after testing.

The test data was not kept permanently.

## Test result table

| API name | Method | Endpoint | Test input | Expected result | Actual result | Status |
|---|---|---|---|---|---|---|
| Guest create | POST | `/api/guests` | Name `Test Guest`, email `test.guest@example.com`, phone `9123456780` | `201`, guest created | `201`; guest ID `G-a1088ff5-edaa-46d9-919d-f031ab43fc0b` returned | PASS |
| Guest list | GET | `/api/guests` | No body | `200`, guest array returned | `200`; count `3`, array returned | PASS |
| Guest by ID | GET | `/api/guests/:id` | Created guest ID | `200`, requested guest returned | `200`; created guest returned | PASS |
| Room create | POST | `/api/rooms` | Room number `TEST-999`, type `STANDARD`, price `2500` | `201`, room created | `201`; room ID `R-a37af3a7-f3aa-4fa5-9b32-459f44dbf990` returned | PASS |
| Room list | GET | `/api/rooms` | No body | `200`, room array returned | `200`; count `3`, array returned | PASS |
| Available rooms | GET | `/api/rooms/available?checkIn=2027-02-01&checkOut=2027-02-03` | Valid date range | `200`, available room array returned | `200`; count `3`, array returned | PASS |
| Booking create | POST | `/api/bookings` | Created guest ID, created room ID, dates `2027-02-01` to `2027-02-03` | `201`, booking created | `201`; booking ID `B003`, nights `2`, total `5000` | PASS |
| Booking list | GET | `/api/bookings` | No body | `200`, booking array returned | `200`; count `3`, array returned | PASS |
| Booking by ID | GET | `/api/bookings/:id` | Booking ID `B003` | `200`, requested booking returned | `200`; booking `B003` returned | PASS |
| Cancel booking | PATCH | `/api/bookings/:id/cancel` | Booking ID `B003` | `200`, status changed to `CANCELLED` | `200`; status `CANCELLED` | PASS |
| Create valid request | POST | `/api/service-requests` | Booking `B002`, type `ROOM_CLEANING`, description provided | `201`, request created with `PENDING` status | `201`; request ID `SR-a7bdd874-d3e7-418c-b2cd-61f96037dbab`, status `PENDING` | PASS |
| Missing booking ID | POST | `/api/service-requests` | No `bookingId` | `400`, required-field error | `400`; `Booking ID, service type and description are required` | PASS |
| Invalid booking ID | POST | `/api/service-requests` | Booking `B999` | `404`, booking not found | `404`; `Booking not found` | PASS |
| Cancelled booking | POST | `/api/service-requests` | Booking `B001` | `400`, cancelled booking error | `400`; `Cannot create a request for a cancelled booking` | PASS |
| Invalid service type | POST | `/api/service-requests` | Service type `INVALID_TYPE` | `400`, invalid service type error | `400`; `Invalid service type` | PASS |
| Missing description | POST | `/api/service-requests` | Booking `B002`, type `ROOM_CLEANING`, no description | `400`, required-field error | `400`; `Booking ID, service type and description are required` | PASS |
| Get valid booking requests | GET | `/api/service-requests/booking/:bookingId` | Booking `B002` | `200`, matching request array returned | `200`; array with created request returned | PASS |
| Get invalid booking requests | GET | `/api/service-requests/booking/:bookingId` | Booking `B999` | `404`, booking not found | `404`; `Booking not found` | PASS |
| Update to COMPLETED | PATCH | `/api/service-requests/:id` | Created request ID, status `COMPLETED` | `200`, status changed to `COMPLETED` | `200`; status `COMPLETED` | PASS |
| Update invalid request ID | PATCH | `/api/service-requests/:id` | Request ID `SR-INVALID` | `404`, request not found | `404`; `Service request not found` | PASS |
| Update invalid status | PATCH | `/api/service-requests/:id` | Created request ID, status `DONE` | `400`, invalid status error | `400`; `Invalid status` | PASS |
| Failed payment | POST | `/api/payments` | `B002`, `6000`, `simulateFailure` | `201`, status `FAILED` | `201`, as expected | PASS |
| Valid payment | POST | `/api/payments` | `B002`, `6000`, `UPI` | `201`, status `SUCCESS` | `201`, as expected | PASS |
| Duplicate payment | POST | `/api/payments` | `B002` again | `409`, already paid | `409`, as expected | PASS |
| Negative amount | POST | `/api/payments` | amount `-500` | `400`, positive number error | `400`, as expected | PASS |
| Wrong amount | POST | `/api/payments` | amount `100` | `400`, exact amount error | `400`, as expected | PASS |
| Invalid method | POST | `/api/payments` | method `CHEQUE` | `400`, invalid method error | `400`, as expected | PASS |
| Cancelled booking payment | POST | `/api/payments` | booking `B001` | `400`, cancelled booking error | `400`, as expected | PASS |
| Invalid booking payment | POST | `/api/payments` | booking `B999` | `404`, booking not found | `404`, as expected | PASS |
| Get booking payments | GET | `/api/payments/booking/:bookingId` | `B002` | `200`, payment array returned | `200`, as expected | PASS |
| Get invalid booking payments | GET | `/api/payments/booking/:bookingId` | `B999` | `404`, booking not found | `404`, as expected | PASS |

## Expected error tests

The following tests intentionally caused errors. They are PASS because the API
returned the expected error response.

| Test | Actual error |
|---|---|
| Missing booking ID | `400` - required fields message |
| Invalid booking ID | `404` - Booking not found |
| Cancelled booking | `400` - Cannot create a request for a cancelled booking |
| Invalid service type | `400` - Invalid service type |
| Missing description | `400` - required fields message |
| Invalid booking for GET | `404` - Booking not found |
| Invalid request ID for PATCH | `404` - Service request not found |
| Invalid status | `400` - Invalid status |

## Unexpected failures

No unexpected failures occurred during this test run.

## Payment status

The Payment module is implemented. It was tested on 25 December 2026 on a copy
of the project, using the requests in the Postman collection.

## Cleanup

After testing:

- `guests.json` was restored to its original two guests.
- `rooms.json` was restored to its original two rooms.
- `bookings.json` was restored to its original two bookings.
- `serviceRequests.json` was restored to `[]`.
