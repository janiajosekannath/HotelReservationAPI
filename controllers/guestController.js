
const {
    getAllGuests,
    saveGuests
} = require('../models/guestModel');

const generateId = require('../utils/generateId');


async function registerGuest(req, res, next) {
    try {
        const { name, email, phone } = req.body;

        
        if (!name || !email || !phone) {
            return res.status(400).json({
                success: false,
                message: 'Name, email and phone are required'
            });
        }

        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid email format'
            });
        }

        
        if (!/^\d{10}$/.test(phone)) {
            return res.status(400).json({
                success: false,
                message: 'Phone number must contain exactly 10 digits'
            });
        }

        
        const guests = await getAllGuests();


        const existingGuest = guests.find(
            guest => guest.email.toLowerCase() === email.trim().toLowerCase()
        );

        if (existingGuest) {
            return res.status(409).json({
                success: false,
                message: 'Guest with this email already exists'
            });
        }

        
        const newGuest = {
            guestId: generateId('G'),
            name: name.trim(),
            email: email.trim().toLowerCase(),
            phone
        };

       
        guests.push(newGuest);
        await saveGuests(guests);

        return res.status(201).json({
            success: true,
            message: 'Guest registered successfully',
            data: newGuest
        });

    } catch (error) {
        next(error);
    }
}



async function getGuests(req, res, next) {
    try {
        const guests = await getAllGuests();

        res.status(200).json({
            success: true,
            count: guests.length,
            data: guests
        });

    } catch (error) {
        next(error);
    }
}



async function getGuestById(req, res, next) {
    try {
        const guests = await getAllGuests();

        const guest = guests.find(
            item => item.guestId === req.params.id
        );

        if (!guest) {
            return res.status(404).json({
                success: false,
                message: 'Guest not found'
            });
        }

        res.status(200).json({
            success: true,
            data: guest
        });

    } catch (error) {
        next(error);
    }
}


module.exports = {
    registerGuest,
    getGuests,
    getGuestById
};
