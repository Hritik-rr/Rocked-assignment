const express = require("express");
const router = express.Router();
const recordController = require("../controllers/recordController");

// passing id as a parameter
router.get("/", recordController.createRecord);
module.exports = router;
