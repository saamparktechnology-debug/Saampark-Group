require("dotenv").config({ path: require("path").join(__dirname, "../.env") });
const pool = require("../src/config/db");
(async () => {
  const [u] = await pool.execute("SHOW COLUMNS FROM users");
  console.log(
    "users:",
    u.map((x) => x.Field + ":" + x.Type).join(", ")
  );
  const [c] = await pool.execute("SHOW COLUMNS FROM companies");
  console.log(
    "companies id:",
    c.filter((x) => x.Field === "id" || x.Field === "slug").map((x) => x.Field + ":" + x.Type)
  );
  await pool.end();
})();