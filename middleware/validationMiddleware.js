
function validateRequiredFields(fields) {

    return function (req, res, next) {

        const missingFields = fields.filter((field) => {
            const value = req.body[field];

            return value === undefined ||
                   value === null ||
                   (typeof value === 'string' && value.trim() === '');
        });

        if (missingFields.length > 0) {
            return res.status(400).json({
                success: false,
                message: 'Required fields are missing',
                missingFields: missingFields
            });
        }

        next();
    };
}

module.exports = { validateRequiredFields };
