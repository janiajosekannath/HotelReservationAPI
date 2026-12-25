const { readData, writeData } = require('../utils/fileHandler');

const FILE_NAME = 'bookings.json';

async function getAllBookings() {
    return await readData(FILE_NAME);
}

async function saveBookings(bookings) {
    return await writeData(FILE_NAME, bookings);
}

async function getBookingById(id) {
    const bookings = await getAllBookings();

    return bookings.find(
        booking => booking.bookingId === id
    );
}

module.exports = {
    getAllBookings,
    saveBookings,
    getBookingById
};