const AppDataSource = require("../data-source");
const UserEntity = require("../data/entities/User");
const RecordEntity = require("../data/entities/Record");
const VideoEntity = require("../data/entities/Video");

function videoRepo() {
  return AppDataSource.getRepository(VideoEntity);
}

async function createVideo(payload) {
  const { title, description, url } = payload;
  const vRepo = videoRepo();
  const videoCheck = await vRepo.findOne({ where: { url } });

  if (!videoCheck) {
    const err = new Error(`Video with url: ${url} already available.`);
    err.status = 400;
    throw err;
  }
  const newVideo = vRepo.create(payload);
  const saveVideo = await vRepo.save(newVideo);
  return { message: "New video entry submitted", saveVideo };
}

async function getVideoInfo(id) {
  const vRepo = videoRepo();
  const videoData = await vRepo.findOne({ where: { id: id } });
  return videoData;
}
module.exports = {
  getVideoInfo,
};

// Logic to calculate the watched percentage for a video
// 10%  - 2 stars, 20% - 4 stars, 30% - 6 stars, 40% - 8 stars, 50% - 10 stars
/*
  watchedPercent = (watchedTime / totalTime) * 100
  watchedTime = currentTime - createdAt
  totalTime = videoDuration
  */
// var currentTime = Math.round(Date.now() / 1000);
