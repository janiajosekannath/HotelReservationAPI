const {
    getAllServiceRequests,
    saveServiceRequests,
    getServiceRequestById
} = require('../models/serviceRequestModel');

const { getBookingById } = require('../models/bookingModel');
const generateId = require('../utils/generateId');
const bookingEvents = require('../events/bookingEvents');

const allowedServiceTypes = [
    'ROOM_CLEANING',
    'FOOD_SERVICE',
    'LAUNDRY',
    'EXTRA_TOWELS',
    'MAINTENANCE'
];

const allowedStatuses = [
    'PENDING',
    'IN_PROGRESS',
    'COMPLETED'
];

// Create a new service request for an existing, non-cancelled booking.
async function createServiceRequest(req, res, next) {
    try {
        const body = req.body || {};
        const bookingId = body.bookingId;
        const serviceType = body.serviceType;
        const description = body.description;

        if (!bookingId || !serviceType || !description) {
            return res.status(400).json({
                success: false,
                message: 'Booking ID, service type and description are required'
            });
        }

        if (!allowedServiceTypes.includes(serviceType)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid service type'
            });
        }

        const booking = await getBookingById(bookingId);

        if (!booking) {
            return res.status(404).json({
                success: false,
                message: 'Booking not found'
            });
        }

        if (booking.status === 'CANCELLED') {
            return res.status(400).json({
                success: false,
                message: 'Cannot create a request for a cancelled booking'
            });
        }

        const serviceRequests = await getAllServiceRequests();

        const newRequest = {
            requestId: generateId('SR'),
            bookingId,
            serviceType,
            description,
            status: 'PENDING'
        };

        serviceRequests.push(newRequest);
        await saveServiceRequests(serviceRequests);

        bookingEvents.emit('serviceRequestCreated', newRequest);

        return res.status(201).json({
            success: true,
            message: 'Service request created successfully',
            serviceRequest: newRequest
        });
    } catch (error) {
        next(error);
    }
}

// Return all service requests that belong to one booking.
async function getServiceRequestsByBooking(req, res, next) {
    try {
        const bookingId = req.params.bookingId;
        const booking = await getBookingById(bookingId);

        if (!booking) {
            return res.status(404).json({
                success: false,
                message: 'Booking not found'
            });
        }

        const serviceRequests = await getAllServiceRequests();

        const matchingRequests = serviceRequests.filter(
            request => request.bookingId === bookingId
        );

        return res.status(200).json({
            success: true,
            serviceRequests: matchingRequests
        });
    } catch (error) {
        next(error);
    }
}

// Update the status of an existing service request.
async function updateServiceRequest(req, res, next) {
    try {
        const requestId = req.params.id;
        const body = req.body || {};
        const newStatus = body.status;

        const serviceRequest = await getServiceRequestById(requestId);

        if (!serviceRequest) {
            return res.status(404).json({
                success: false,
                message: 'Service request not found'
            });
        }

        if (!allowedStatuses.includes(newStatus)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid status'
            });
        }

        serviceRequest.status = newStatus;

        const serviceRequests = await getAllServiceRequests();

        const requestIndex = serviceRequests.findIndex(
            request => request.requestId === requestId
        );

        serviceRequests[requestIndex] = serviceRequest;
        await saveServiceRequests(serviceRequests);

        return res.status(200).json({
            success: true,
            message: 'Service request updated successfully',
            serviceRequest
        });
    } catch (error) {
        next(error);
    }
}

module.exports = {
    createServiceRequest,
    getServiceRequestsByBooking,
    updateServiceRequest
};
