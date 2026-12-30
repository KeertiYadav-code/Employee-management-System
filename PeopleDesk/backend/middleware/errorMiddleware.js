const errorMiddleware = (err, req, res, next) => {
  console.error("API Error:", err.message);

  const statusCode = err.statusCode || err.status || 500;

  res.status(statusCode).json({
    success: false,
    message:
      statusCode === 500
        ? "Internal Server Error"
        : err.message,
  });
};

module.exports = errorMiddleware;