const { readData, writeData } = require('../utils/fileHandler');

const FILE_NAME = 'serviceRequests.json';

// Read all service requests from the JSON file.
async function getAllServiceRequests() {
    return await readData(FILE_NAME);
}

// Save the complete service request list to the JSON file.
async function saveServiceRequests(serviceRequests) {
    return await writeData(FILE_NAME, serviceRequests);
}

// Find one service request by its request ID.
async function getServiceRequestById(requestId) {
    const serviceRequests = await getAllServiceRequests();

    return serviceRequests.find(
        request => request.requestId === requestId
    );
}

module.exports = {
    getAllServiceRequests,
    saveServiceRequests,
    getServiceRequestById
};
