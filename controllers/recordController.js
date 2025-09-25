const VideoService = require("../services/recordService");

async function createRecord(req, res) {
  try {
    // console.log(req.body);
    if (!req.body.userEmail || !req.body.videoId) {
      return res.status(400).json({
        message:
          "Invalid request payload. User email and video Id, both required.",
      });
    }
    const record = await VideoService.createRecord(req.body);
    res.status(200).json(record);
  } catch (error) {
    console.error("Error in createRecord:", error);
    res
      .status(400)
      .json({ message: "Invalid request payload.", error: error.message });
  }
}

module.exports = {
  createRecord,
};
