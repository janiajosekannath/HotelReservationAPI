
const { readData, writeData } = require('../utils/fileHandler');

const FILE = 'rooms.json';


async function getAllRooms() {
    return await readData(FILE);
}


async function saveRooms(rooms) {
    return await writeData(FILE, rooms);
}

module.exports = {
    getAllRooms,
    saveRooms
};
