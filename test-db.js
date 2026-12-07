import pool from "./config/db.js";

const result = await pool.query("SELECT NOW()");
console.log(result);
console.log(result.rows);
console.log(result.rowCount);

await pool.end();