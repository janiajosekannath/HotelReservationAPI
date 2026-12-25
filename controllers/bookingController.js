const {
    getAllBookings,
    saveBookings,
    getBookingById
} = require('../models/bookingModel');

const { getAllGuests } = require('../models/guestModel');

const { getAllRooms } = require('../models/roomModel');

const bookingEvents = require('../utils/bookingEvents');

function generateBookingId(bookings) {
    const number = bookings.length + 1;

    return 'B' + String(number).padStart(3, '0');
}

async function createBooking(req, res, next) {
    try {
        const {
            guestId,
            roomId,
            checkInDate,
            checkOutDate
        } = req.body;

        if (!guestId || !roomId || !checkInDate || !checkOutDate) {
            return res.status(400).json({
                success: false,
                message: 'All fields are required'
            });
        }

        const guests = await getAllGuests();
        const rooms = await getAllRooms();

        const guest = guests.find(
            g => g.guestId === guestId
        );

        if (!guest) {
            return res.status(404).json({
                success: false,
                message: 'Guest not found'
            });
        }

        const room = rooms.find(
            r => r.roomId === roomId
        );

        if (!room) {
            return res.status(404).json({
                success: false,
                message: 'Room not found'
            });
        }

        const datePattern = /^\d{4}-\d{2}-\d{2}$/;

        const checkIn = new Date(`${checkInDate}T00:00:00Z`);
        const checkOut = new Date(`${checkOutDate}T00:00:00Z`);

        if (
            !datePattern.test(checkInDate) ||
            !datePattern.test(checkOutDate) ||
            isNaN(checkIn.getTime()) ||
            isNaN(checkOut.getTime()) ||
            checkIn.toISOString().slice(0, 10) !== checkInDate ||
            checkOut.toISOString().slice(0, 10) !== checkOutDate ||
            checkOut <= checkIn
        ) {
            return res.status(400).json({
                success: false,
                message: 'Invalid booking dates. Use YYYY-MM-DD format.'
            });
        }

        const bookings = await getAllBookings();

        const isRoomBooked = bookings.some(booking =>
            booking.roomId === roomId &&
            booking.status === 'CONFIRMED' &&
            new Date(booking.checkInDate) < checkOut &&
            new Date(booking.checkOutDate) > checkIn
        );

        if (isRoomBooked) {
            return res.status(409).json({
                success: false,
                message: 'Room is already booked for these dates'
            });
        }

        const nights = Math.ceil(
            (checkOut - checkIn) / (1000 * 60 * 60 * 24)
        );

        const totalAmount = nights * room.pricePerNight;

        const newBooking = {
            bookingId: generateBookingId(bookings),
            guestId,
            roomId,
            checkInDate,
            checkOutDate,
            nights,
            totalAmount,
            status: 'CONFIRMED'
        };

        bookings.push(newBooking);

        await saveBookings(bookings);

        bookingEvents.emit('bookingCreated', newBooking);

        return res.status(201).json({
            success: true,
            message: 'Booking created successfully',
            booking: newBooking
        });

        } catch (error) {
        next(error);
    }
}
     


async function getAllBookingsController(req, res, next) {
    try {
        const { status, date } = req.query;

        let bookings = await getAllBookings();

        if (status) {
            bookings = bookings.filter(
                booking => booking.status === status.toUpperCase()
            );
        }

        if (date) {
            const datePattern = /^\d{4}-\d{2}-\d{2}$/;
            const requestedDate = new Date(`${date}T00:00:00Z`);

            if (
                !datePattern.test(date) ||
                isNaN(requestedDate.getTime()) ||
                requestedDate.toISOString().slice(0, 10) !== date
            ) {
                return res.status(400).json({
                    success: false,
                    message: 'Invalid date. Use YYYY-MM-DD format.'
                });
            }

            bookings = bookings.filter(booking =>
                booking.checkInDate <= date &&
                booking.checkOutDate > date
            );
        }

        return res.status(200).json({
            success: true,
            count: bookings.length,
            bookings
        });

    } catch (error) {
        next(error);
    }
}


async function getBookingByIdController(req, res, next) {
    try {
        const booking = await getBookingById(req.params.id);

        if (!booking) {
            return res.status(404).json({
                success: false,
                message: 'Booking not found'
            });
        }

        res.status(200).json({
            success: true,
            booking
        });
    } catch (error) {
        next(error);
    }
}


async function getBookingsByGuestIdController(req, res, next) {
    try {
        const { guestId } = req.params;

        const bookings = await getAllBookings();

        const guestBookings = bookings.filter(
            booking => booking.guestId === guestId
        );

        return res.status(200).json({
            success: true,
            count: guestBookings.length,
            bookings: guestBookings
        });

    } catch (error) {
        next(error);
    }
}


async function cancelBooking(req, res, next) {
    try {
        const bookings = await getAllBookings();

        const booking = bookings.find(
            b => b.bookingId === req.params.id
        );

        if (!booking) {
            return res.status(404).json({
                success: false,
                message: 'Booking not found'
            });
        }

        if (booking.status === 'CANCELLED') {
            return res.status(400).json({
                success: false,
                message: 'Booking is already cancelled'
            });
        }

        booking.status = 'CANCELLED';

        await saveBookings(bookings);

        bookingEvents.emit('bookingCancelled', booking);

        return res.status(200).json({
            success: true,
            message: 'Booking cancelled successfully',
            booking
        });

    } catch (error) {
        next(error);
    }
}

module.exports = {
    createBooking,
    getAllBookingsController,
    getBookingByIdController,
    getBookingsByGuestIdController,
    cancelBooking
};
