
const fs = require('fs').promises;
const path = require('path');


const dataFolder = path.join(__dirname, '..', 'data');


const allowedFiles = [
    'guests.json',
    'rooms.json',
    'bookings.json',
    'payments.json',
    'serviceRequests.json'
];


async function readData(filename) {
    if (!allowedFiles.includes(filename)) {
        throw new Error('Invalid data filename');
    }

    const filePath = path.join(dataFolder, filename);

    const data = await fs.readFile(filePath, 'utf8');

    return JSON.parse(data);
}


async function writeData(filename, data) {
    if (!allowedFiles.includes(filename)) {
        throw new Error('Invalid data filename');
    }

    const filePath = path.join(dataFolder, filename);

    await fs.writeFile(
        filePath,
        JSON.stringify(data, null, 2)
    );
}

module.exports = { readData, writeData };
