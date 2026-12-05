
import config from ".";
import { Pool } from "pg";

const pool = new Pool({
  connectionString: config.Connection_string,
});

export default pool;
