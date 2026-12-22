
const express = require('express');

const router = express.Router();

const {
    registerGuest,
    getGuests,
    getGuestById
} = require('../controllers/guestController');



router.post('/', registerGuest);

router.get('/', getGuests);


router.get('/:id', getGuestById);

module.exports = router;
