
const express = require('express');

const router = express.Router();

const {
    addRoom,
    getRooms,
    getAvailableRooms
} = require('../controllers/roomController');



router.post('/', addRoom);


router.get('/available', getAvailableRooms);


router.get('/', getRooms);

module.exports = router;
