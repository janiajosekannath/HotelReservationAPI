const { getAllPayments, savePayments } = require('../models/paymentModel');
const { getBookingById } = require('../models/bookingModel');
const bookingEvents = require('../events/bookingEvents');

const allowedMethods = ['UPI', 'CARD', 'CASH'];

// Record a simulated payment for a booking.
async function recordPayment(req, res, next) {
    try {
        const { bookingId, amount, method, simulateFailure } = req.body || {};

        if (!bookingId || amount === undefined || !method) {
            return res.status(400).json({
                success: false,
                message: 'Booking ID, amount and method are required'
            });
        }

        if (typeof amount !== 'number' || amount <= 0) {
            return res.status(400).json({
                success: false,
                message: 'Amount must be a positive number'
            });
        }

        if (!allowedMethods.includes(method)) {
            return res.status(400).json({
                success: false,
                message: 'Payment method must be UPI, CARD or CASH'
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
                message: 'Cannot pay for a cancelled booking'
            });
        }

        // Partial payments are not allowed.
        if (amount !== booking.totalAmount) {
            return res.status(400).json({
                success: false,
                message: `Amount must be exactly ${booking.totalAmount}`
            });
        }

        const payments = await getAllPayments();

        const alreadyPaid = payments.some(
            payment => payment.bookingId === bookingId &&
                payment.status === 'SUCCESS'
        );

        if (alreadyPaid) {
            return res.status(409).json({
                success: false,
                message: 'This booking is already paid'
            });
        }

        const newPayment = {
            paymentId: 'P' + String(payments.length + 1).padStart(3, '0'),
            bookingId,
            amount,
            method,
            // No real gateway: send "simulateFailure": true to test a failure.
            status: simulateFailure === true ? 'FAILED' : 'SUCCESS'
        };

        payments.push(newPayment);
        await savePayments(payments);

        if (newPayment.status === 'SUCCESS') {
            bookingEvents.emit('paymentRecorded', newPayment);
        }

        return res.status(201).json({
            success: true,
            message: newPayment.status === 'SUCCESS'
                ? 'Payment recorded successfully'
                : 'Payment failed and was recorded',
            payment: newPayment
        });
    } catch (error) {
        next(error);
    }
}

// Return all payments that belong to one booking.
async function getPaymentsByBooking(req, res, next) {
    try {
        const bookingId = req.params.bookingId;
        const booking = await getBookingById(bookingId);

        if (!booking) {
            return res.status(404).json({
                success: false,
                message: 'Booking not found'
            });
        }

        const payments = await getAllPayments();

        return res.status(200).json({
            success: true,
            payments: payments.filter(
                payment => payment.bookingId === bookingId
            )
        });
    } catch (error) {
        next(error);
    }
}

module.exports = {
    recordPayment,
    getPaymentsByBooking
};
