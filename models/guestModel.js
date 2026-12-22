
const { readData, writeData } = require('../utils/fileHandler');

const FILE = 'guests.json';

async function getAllGuests() {
    return await readData(FILE);
}

async function saveGuests(guests) {
    return await writeData(FILE, guests);
}

module.exports = {
    getAllGuests,
    saveGuests
};
