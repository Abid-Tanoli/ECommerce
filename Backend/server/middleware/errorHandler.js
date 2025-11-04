const errorHandler = (er, req, res, next) => {
    const statusCode = res.statusCode === 200 ? 500 : res.statusCode;

    res.status(statusCode).json({
        success : false,
        message : errorHandler.message || "Something Went Wrong",
        stack : process.env.NODE_ENV === 'production' ? null : errorHandler.stack,
    });
};
module.exports = errorHandler;