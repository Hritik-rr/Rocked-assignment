const AppDataSource = require("../data-source");
const UserEntity = require("../data/entities/User");
const RecordEntity = require("../data/entities/Record");
const VideoEntity = require("../data/entities/Video");

function userRepo() {
  return AppDataSource.getRepository(UserEntity);
}

function recordRepo() {
  return AppDataSource.getRepository(RecordEntity);
}

async function createRecord(payload) {
  const { userEmail, videoId } = payload;

  //   const { userEmail, videoId, videoDuration } = payload;
  if (!userEmail || !videoId) {
    const err = new Error("User email and video id are required.");
    err.status = 400;
    throw err;
  }
  const uRepo = userRepo();

  // updating the user stars
  const user = await uRepo.findOne({ where: { email: userEmail } });
  if (!user) {
    const err = new Error(`User with email ${userEmail} not found.`);
    err.status = 404;
    throw err;
  }
  const currentStars = parseInt(user.stars) || 0;
  const newStars = currentStars + 20;
  user.stars = newStars.toString();
  await uRepo.save(user);

  const rRepo = recordRepo();

  // Create record with proper structure
  const recordData = {
    watchedPercent: 0.0, // Default to 0% watched, you can calculate this based on your logic
    user_email: userEmail,
    video_id: videoId,
  };

  const newRecord = rRepo.create(recordData);
  const saveRecord = await rRepo.save(newRecord);

  return { message: "New record entry submitted", saveRecord };
}

module.exports = {
  createRecord,
};
