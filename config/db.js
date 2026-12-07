import pg from "pg";

const { Pool } = pg;

const pool = new Pool({
  user: "sankalptaral",
  host: "localhost",
  database: "mailflow",
  port: 5432,
});

export default pool;