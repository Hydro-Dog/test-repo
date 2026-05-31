const path = require('path');
const dotenv = require('dotenv');

dotenv.config({ path: path.resolve(__dirname, '../.env') });

const host = process.env.DB_HOST ?? process.env.POSTGRES_HOST ?? '127.0.0.1';
const port = Number(process.env.DB_PORT ?? process.env.POSTGRES_PORT ?? 5432);
const database = process.env.DB_NAME ?? process.env.POSTGRES_DB;
const username = process.env.DB_USER ?? process.env.POSTGRES_USER;
const password = process.env.DB_PASSWORD ?? process.env.POSTGRES_PASSWORD;

module.exports = {
  development: {
    dialect: 'postgres',
    host,
    port,
    database,
    username,
    password,
  },
  production: {
    dialect: 'postgres',
    host,
    port,
    database,
    username,
    password,
  },
};

