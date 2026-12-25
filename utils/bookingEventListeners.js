const bookingEvents = require('./bookingEvents');

bookingEvents.on('bookingCreated', (booking) => {
    console.log(`Booking created: ${booking.bookingId}`);
});

bookingEvents.on('bookingCancelled', (booking) => {
    console.log(`Booking cancelled: ${booking.bookingId}`);
});