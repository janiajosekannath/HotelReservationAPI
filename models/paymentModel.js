const { readData, writeData } = require('../utils/fileHandler');

const FILE_NAME = 'payments.json';

// Read all payments from the JSON file.
async function getAllPayments() {
    return await readData(FILE_NAME);
}

// Save the complete payment list to the JSON file.
async function savePayments(payments) {
    return await writeData(FILE_NAME, payments);
}

module.exports = {
    getAllPayments,
    savePayments
};
