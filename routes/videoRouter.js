const express = require("express");
const router = express.Router();
const videoController = require("../controllers/videoController");

// passing id as a parameter
router.get("/", videoController.getVideoInfo);
router.post("/", videoController.createVideo);
module.exports = router;
