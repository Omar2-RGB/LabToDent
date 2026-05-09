const bcrypt = require("bcryptjs");
const pool = require("./db");

async function createAdmin() {
  const hash = await bcrypt.hash("123456", 10);

  await pool.query(
    `INSERT INTO users (name, username, password_hash)
     VALUES ($1, $2, $3)
     ON CONFLICT (username) DO NOTHING`,
    ["Admin", "admin", hash]
  );

  console.log("Admin created");
  process.exit();
}

createAdmin();