require("dotenv").config();
const { DataSource } = require("typeorm");
const path = require("path");

const entities = [
  require(path.join(__dirname, "data", "entities", "User")),
  require(path.join(__dirname, "data", "entities", "Video")),
  require(path.join(__dirname, "data", "entities", "Record")),
];

const AppDataSource = new DataSource({
  type: "mysql",
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT),
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  synchronize: true, //for dev
  logging: false,
  entities,
});

module.exports = AppDataSource;
