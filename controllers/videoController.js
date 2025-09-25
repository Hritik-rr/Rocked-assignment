const VideoService = require("../services/videoService");

async function createVideo(req, res) {
  try {
    const video = await VideoService.createVideo(req.body);
    res.status(200).json(video);
  } catch (error) {
    res.status(500).json({ message: "Invalid request payload." });
  }
}

async function getVideoInfo(req, res) {
  try {
    const { id } = req.body;
    if (!req.body.id) {
      return res.status(400).json({ message: "Invalid request payload(id)." });
    }

    const video = await VideoService.getVideoInfo(req.body.id);
    res.status(200).json(video);
  } catch (error) {
    res.status(500).json({ message: "Invalid request payload." });
  }
}

module.exports = {
  createVideo,
  getVideoInfo,
};
