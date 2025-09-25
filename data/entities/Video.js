const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "Video",
  tableName: "videos",
  columns: {
    id: {
      primary: true,
      type: "int",
      generated: true,
    },
    title: {
      type: "varchar",
      length: 255,
      nullable: false,
    },
    description: {
      type: "varchar",
      length: 1024,
      nullable: false,
    },
    url: {
      type: "varchar",
      length: 1024,
      nullable: false,
    },
    videoDuration: {
      name: "video_duration",
      type: "int",
      nullable: "true",
    },
  },
  relations: {
    record: {
      type: "one-to-many",
      target: "Record",
      inverseSide: "video",
    },
  },
});

// sample video query
// INSERT INTO videos (title, description, url) VALUES ('Video 2', 'Description 2', 'https://www.youtube.com/test2');
