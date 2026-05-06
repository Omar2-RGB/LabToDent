const express = require("express");
const pool = require("../db");

const router = express.Router();

// جلب كل الأطباء
router.get("/", async (req, res) => {
  const result = await pool.query("SELECT * FROM doctors ORDER BY id DESC");
  res.json(result.rows);
});

// إضافة طبيب
router.post("/", async (req, res) => {
  const { name, phone, clinic_id } = req.body;

  const result = await pool.query(
    `INSERT INTO doctors (name, phone, clinic_id)
     VALUES ($1,$2,$3) RETURNING *`,
    [name, phone, clinic_id]
  );

  res.json(result.rows[0]);
});

module.exports = router;