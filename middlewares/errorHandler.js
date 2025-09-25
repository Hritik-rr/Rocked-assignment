// Error handling middleware for JSON parsing and other errors

const jsonErrorHandler = (err, req, res, next) => {
  // Handle JSON parsing errors
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({
      error: "Invalid JSON",
      message:
        "Request body contains invalid JSON. Please check your JSON syntax.",
      details:
        "Make sure your JSON is properly formatted with matching braces and quotes.",
    });
  }

  // Handle body-parser errors
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({
      error: "JSON Parse Error",
      message: "Failed to parse request body as JSON.",
      details:
        "Ensure the request body is valid JSON or remove Content-Type: application/json if no body is needed.",
    });
  }

  // Handle empty body with JSON content-type
  if (err.message && err.message.includes("Unexpected end of JSON input")) {
    return res.status(400).json({
      error: "Empty JSON Body",
      message:
        "Request body is empty but Content-Type is set to application/json.",
      details:
        "Either provide a valid JSON body or remove the Content-Type header if no body is needed.",
    });
  }

  // Pass other errors to the next error handler
  next(err);
};

const globalErrorHandler = (err, req, res, next) => {
  console.error("Error occurred:", err);

  // Default error response
  const statusCode = err.statusCode || err.status || 500;
  const message = err.message || "Internal Server Error";

  res.status(statusCode).json({
    error: "Server Error",
    message: message,
    ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
  });
};

// Middleware to handle 404 routes
const notFoundHandler = (req, res) => {
  res.status(404).json({
    error: "Not Found",
    message: `Route ${req.method} ${req.path} not found`,
    availableRoutes: {
      "GET /health": "Health check endpoint",
      "GET /videos": "Get video information",
    },
  });
};

module.exports = {
  jsonErrorHandler,
  globalErrorHandler,
  notFoundHandler,
};
