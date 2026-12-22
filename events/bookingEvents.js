
const EventEmitter = require('events');


const bookingEvents = new EventEmitter();


bookingEvents.on('bookingCreated', (booking) => {
    console.log('New booking created:', booking.bookingId);
});


bookingEvents.on('bookingCancelled', (booking) => {
    console.log('Booking cancelled:', booking.bookingId);
});


bookingEvents.on('paymentRecorded', (payment) => {
    console.log('Payment recorded:', payment.paymentId);
});


bookingEvents.on('serviceRequestCreated', (request) => {
    console.log('New service request created:', request.requestId);
});

module.exports = bookingEvents;
