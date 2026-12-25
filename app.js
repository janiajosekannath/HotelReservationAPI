
const express = require('express');

const app = express();


app.use(express.json());


app.use('/api/guests', require('./routes/guestRoutes'));


app.use('/api/rooms', require('./routes/roomRoutes'));

app.use('/api/bookings', require('./routes/bookingRoutes'));

app.use('/api/bookings', require('./routes/bookingRoutes'));

app.use('/api/payments', require('./routes/paymentRoutes'));

app.use('/api/service-requests', require('./routes/serviceRequestRoutes'));


app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'Hotel Reservation API is running'
    });
});


const errorMiddleware = require('./middleware/errorMiddleware');

app.use(errorMiddleware);

module.exports = app;
