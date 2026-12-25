# Hotel Room Booking and Reservation API

## Introduction

This project is a beginner-level Node.js and Express.js REST API for a hotel
reservation system. It uses JSON files to store data instead of a database.

The project is divided into modules. Member 4 is responsible for Service
Request Management.

## Project objectives

- Learn how to create REST APIs with Express.js.
- Use CommonJS with `require` and `module.exports`.
- Store data in JSON files.
- Understand routes, controllers and models.
- Test APIs with Postman.
- Practice group project work.

## Technologies used

- Node.js
- Express.js
- JavaScript
- JSON file storage
- CommonJS
- Postman

## Required dependencies

The project has these dependencies in `package.json`:

- `express` - creates the server and REST API routes.
- `nodemon` - automatically restarts the server during development.

No database package is required.

## Installation

1. Install Node.js.
2. Open a terminal in the project folder.
3. Install the existing dependencies:

```text
npm install
```

## Start the server

Use:

```text
npm start
```

The server runs at:

```text
http://localhost:5000
```

For development with automatic restart:

```text
npm run dev
```

## Project folder structure

```text
HotelReservationAPI/
├── app.js
├── server.js
├── package.json
├── README.md
├── TESTING_REPORT.md
├── controllers/
│   ├── guestController.js
│   ├── roomController.js
│   ├── bookingController.js
│   ├── serviceRequestController.js
│   └── paymentController.js
├── models/
│   ├── guestModel.js
│   ├── roomModel.js
│   ├── bookingModel.js
│   ├── serviceRequestModel.js
│   └── paymentModel.js
├── routes/
│   ├── guestRoutes.js
│   ├── roomRoutes.js
│   ├── bookingRoutes.js
│   ├── serviceRequestRoutes.js
│   └── paymentRoutes.js
├── data/
│   ├── guests.json
│   ├── rooms.json
│   ├── bookings.json
│   ├── payments.json
│   └── serviceRequests.json
├── events/
│   └── bookingEvents.js
├── middleware/
│   ├── errorMiddleware.js
│   └── validationMiddleware.js
├── utils/
│   ├── fileHandler.js
│   ├── generateId.js
│   └── dateUtils.js
└── postman/
    └── HotelReservationAPI.postman_collection.json
```

## How the project files work

- `app.js` creates the Express app and registers all routes.
- `server.js` starts the server on port 5000.
- A route file connects an URL to a controller function.
- A controller checks input and sends HTTP responses.
- A model reads and writes JSON data.
- `utils/fileHandler.js` is the shared JSON file reader and writer.
- `events/bookingEvents.js` contains the shared EventEmitter.

## JSON storage

The project stores data in files inside the `data` folder.

For example, `serviceRequests.json` contains an array:

```json
[]
```

When a service request is created:

1. The model reads the JSON array.
2. The controller adds a new request object.
3. The model writes the complete array back to the file.

This is simple JSON storage. It is not a database.

## Available API endpoints

The base URL is:

```text
http://localhost:5000
```

### Guest APIs

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/guests` | Register a guest |
| GET | `/api/guests` | Get all guests |
| GET | `/api/guests/:id` | Get one guest |

Example POST body:

```json
{
  "name": "Test Guest",
  "email": "test.guest@example.com",
  "phone": "9123456780"
}
```

Example response:

```json
{
  "success": true,
  "message": "Guest registered successfully",
  "data": {
    "guestId": "G-example",
    "name": "Test Guest",
    "email": "test.guest@example.com",
    "phone": "9123456780"
  }
}
```

### Room APIs

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/rooms` | Add a room |
| GET | `/api/rooms` | Get all rooms |
| GET | `/api/rooms/available?checkIn=YYYY-MM-DD&checkOut=YYYY-MM-DD` | Get available rooms for a date range |

Example POST body:

```json
{
  "roomNumber": "TEST-999",
  "roomType": "STANDARD",
  "pricePerNight": 2500
}
```

### Booking APIs

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/bookings` | Create a booking |
| GET | `/api/bookings` | Get all bookings |
| GET | `/api/bookings/:id` | Get one booking |
| PATCH | `/api/bookings/:id/cancel` | Cancel a booking |

Example POST body:

```json
{
  "guestId": "G-example",
  "roomId": "R-example",
  "checkInDate": "2027-02-01",
  "checkOutDate": "2027-02-03"
}
```

### Service Request APIs

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/service-requests` | Create a service request |
| GET | `/api/service-requests/booking/:bookingId` | Get requests for one booking |
| PATCH | `/api/service-requests/:id` | Update request status |

Allowed service types:

- `ROOM_CLEANING`
- `FOOD_SERVICE`
- `LAUNDRY`
- `EXTRA_TOWELS`
- `MAINTENANCE`

Allowed statuses:

- `PENDING`
- `IN_PROGRESS`
- `COMPLETED`

Example POST body:

```json
{
  "bookingId": "B002",
  "serviceType": "ROOM_CLEANING",
  "description": "Please clean my room"
}
```

Example POST response:

```json
{
  "success": true,
  "message": "Service request created successfully",
  "serviceRequest": {
    "requestId": "SR-example",
    "bookingId": "B002",
    "serviceType": "ROOM_CLEANING",
    "description": "Please clean my room",
    "status": "PENDING"
  }
}
```

Example PATCH body:

```json
{
  "status": "COMPLETED"
}
```

### Payment APIs

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/payments` | Record a payment |
| GET | `/api/payments/booking/:bookingId` | Get payments for one booking |

Example POST body:

```json
{
  "bookingId": "B002",
  "amount": 6000,
  "method": "UPI"
}
```

Business rules:

- Methods are `UPI`, `CARD` or `CASH`.
- The amount must equal the booking total. Partial payments are not allowed.
- Cancelled bookings cannot be paid.
- A booking can have only one successful payment.
- Payments are simulated. Send `"simulateFailure": true` to record a `FAILED` payment.

## HTTP status codes

- `200` - The request was successful.
- `201` - A new record was created.
- `400` - The input is invalid or missing.
- `404` - The requested record was not found.
- `409` - The request conflicts with an existing record.
- `500` - An unexpected server error occurred.

## Test with Postman

1. Start the server with `npm start`.
2. Open Postman.
3. Select **Import**.
4. Import:

```text
postman/HotelReservationAPI.postman_collection.json
```

5. Open the `HotelReservationAPI` collection.
6. Check that the `baseUrl` variable is:

```text
http://localhost:5000
```

7. Run requests in order.

For Service Request testing:

1. Run `POST valid service request`.
2. Copy the returned `requestId` automatically stored by the test script.
3. Run `GET valid booking`.
4. Run `PATCH to COMPLETED`.

The collection test scripts check status codes and response fields.

## Member responsibilities

- **Member 1:** Guest APIs and guest JSON storage.
- **Member 2:** Room APIs and room JSON storage.
- **Member 3:** Payment APIs and payment JSON storage.
- **Member 4:** Service Request APIs and service request JSON storage.

The existing Booking module is used by the project and by the Service Request
module to check whether a booking exists.

## Testing report

The verified test results are recorded in:

```text
TESTING_REPORT.md
```
