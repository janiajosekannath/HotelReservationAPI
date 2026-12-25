const express = require('express');

const router = express.Router();

const bookingController =
    require('../controllers/bookingController');

router.post('/', bookingController.createBooking);

router.get('/', bookingController.getAllBookingsController);

router.get(
    '/guest/:guestId',
    bookingController.getBookingsByGuestIdController
); 

router.get('/:id', bookingController.getBookingByIdController);

router.patch('/:id/cancel', bookingController.cancelBooking);

module.exports = router;