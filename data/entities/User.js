const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "User",
  tableName: "users",
  columns: {
    id: {
      primary: true,
      type: "int",
      generated: true,
    },
    name: {
      type: "varchar",
      length: 255,
      nullable: false,
    },
    email: {
      type: "varchar",
      length: 255,
      nullable: false,
      unique: true,
    },
    stars: {
      type: "varchar",
      length: 255,
      nullable: true,
    },
  },
  relations: {
    record: {
      type: "one-to-many",
      target: "Record",
      inverseSide: "user",
    },
  },
});

// create new user sample query:
// INSERT INTO users (name, email, stars) VALUES ('John Doe2', 'john.doe2@example.com', 0);
