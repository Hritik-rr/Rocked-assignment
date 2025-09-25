require("dotenv").config();
const express = require("express");
const AppDataSource = require("./data-source");
const videoRoutes = require("./routes/videoRouter");
const recordRoutes = require("./routes/recordRouter");
const {
  jsonErrorHandler,
  globalErrorHandler,
  notFoundHandler,
} = require("./middlewares/errorHandler");

const app = express();
const PORT = 3000;

// JSON parsing middleware with error handling
app.use(express.json());
app.use(jsonErrorHandler);

// Routes
app.use("/videos", videoRoutes);
app.use("/records", recordRoutes);

app.get("/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// 404 handler for unknown routes
app.use(notFoundHandler);

// Global error handler (must be last)
app.use(globalErrorHandler);

AppDataSource.initialize()
  .then(() => {
    console.log(`Data source initialized`);
    app.listen(PORT, () => {
      console.log(`Server running on ${PORT}`);
    });
  })
  .catch((err) => {
    console.log(`Error initialzing Data Source`, err);
    process.exit(1); //Exit initializing process
  });
