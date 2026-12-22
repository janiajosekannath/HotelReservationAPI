
const {
    getAllRooms,
    saveRooms
} = require('../models/roomModel');

const { readData } = require('../utils/fileHandler');

const generateId = require('../utils/generateId');

const { validateDateRange } = require('../utils/dateUtils');



async function addRoom(req, res, next) {
    try {
        const { roomNumber, roomType, pricePerNight } = req.body;

        
        if (
            roomNumber === undefined ||
            roomNumber === null ||
            String(roomNumber).trim() === '' ||
            roomType === undefined ||
            typeof roomType !== 'string' ||
            roomType.trim() === '' ||
            pricePerNight === undefined ||
            pricePerNight === null ||
            String(pricePerNight).trim() === ''
        ) {
            return res.status(400).json({
                success: false,
                message: 'Room number, room type and price per night are required'
            });
        }

       
        const validRoomTypes = ['STANDARD', 'DELUXE', 'SUITE'];
        const normalizedRoomType = roomType.trim().toUpperCase();

        if (!validRoomTypes.includes(normalizedRoomType)) {
            return res.status(400).json({
                success: false,
                message: 'Room type must be STANDARD, DELUXE or SUITE'
            });
        }

       
        const price = Number(pricePerNight);

        if (!Number.isFinite(price) || price <= 0) {
            return res.status(400).json({
                success: false,
                message: 'Price per night must be a positive number'
            });
        }

        
        const rooms = await getAllRooms();

     
        const normalizedRoomNumber = String(roomNumber).trim();

        const existingRoom = rooms.find(
            room => String(room.roomNumber).toLowerCase() ===
                    normalizedRoomNumber.toLowerCase()
        );

        if (existingRoom) {
            return res.status(409).json({
                success: false,
                message: 'Room number already exists'
            });
        }

        
        const newRoom = {
            roomId: generateId('R'),
            roomNumber: normalizedRoomNumber,
            roomType: normalizedRoomType,
            pricePerNight: price,
            status: 'AVAILABLE'
        };

        
        rooms.push(newRoom);
        await saveRooms(rooms);

        return res.status(201).json({
            success: true,
            message: 'Room added successfully',
            data: newRoom
        });

    } catch (error) {
        next(error);
    }
}



async function getRooms(req, res, next) {
    try {
        const rooms = await getAllRooms();

        res.status(200).json({
            success: true,
            count: rooms.length,
            data: rooms
        });

    } catch (error) {
        next(error);
    }
}



async function getAvailableRooms(req, res, next) {
    try {
        const { checkIn, checkOut } = req.query;

        if (!validateDateRange(checkIn, checkOut)) {
            return res.status(400).json({
                success: false,
                message: 'Provide valid dates in YYYY-MM-DD format. Check-out must be after check-in.'
            });
        }

        
        const rooms = await getAllRooms();
        const bookings = await readData('bookings.json');

        
        const availableRooms = rooms.filter(room => {

            
            if (room.status !== 'AVAILABLE') {
                return false;
            }

            
            const hasOverlappingBooking = bookings.some(booking => {

                return (
                    booking.roomId === room.roomId &&
                    booking.status === 'CONFIRMED' &&
                    booking.checkInDate < checkOut &&
                    booking.checkOutDate > checkIn
                );
            });

            return !hasOverlappingBooking;
        });

        return res.status(200).json({
            success: true,
            count: availableRooms.length,
            data: availableRooms
        });

    } catch (error) {
        next(error);
    }
}


module.exports = {
    addRoom,
    getRooms,
    getAvailableRooms
};
