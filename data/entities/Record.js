const { EntitySchema, JoinColumn } = require("typeorm");

module.exports = new EntitySchema({
  name: "Record",
  tableName: "records",
  columns: {
    id: {
      primary: true,
      type: "int",
      generated: true,
    },
    watchedPercent: {
      name: "watched_percent",
      type: "float",
      nullable: false,
    },
    createdAt: {
      name: "created_at",
      type: "timestamp",
      createDate: true,
      nullable: false,
    },
  },
  relations: {
    user: {
      type: "many-to-one",
      target: "User",
      JoinColumn: {
        // using email identifier, foreign key
        name: "user_email",
        nullable: false,
        eager: true,
      },
    },
    video: {
      type: "many-to-one",
      target: "Video",
      JoinColumn: {
        name: "video_id",
        nullable: false,
        eager: true,
      },
    },
  },
});

// current timestamp / total timestamp  = percent * 100
