const express = require('express');

const router = express.Router();

const serviceRequestController =
    require('../controllers/serviceRequestController');

router.post('/', serviceRequestController.createServiceRequest);

router.get(
    '/booking/:bookingId',
    serviceRequestController.getServiceRequestsByBooking
);

router.patch('/:id', serviceRequestController.updateServiceRequest);

module.exports = router;
