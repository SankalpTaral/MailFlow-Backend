export function sendResponse(res, statusCode, message, data, meta = null) {
    const response = {
        success: true,
        message,
        data
    };

    if (meta !== null) {
        response.meta = meta;
    }

    return res.status(statusCode).json(response);
}

