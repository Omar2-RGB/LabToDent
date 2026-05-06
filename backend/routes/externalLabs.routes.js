const express = require("express");
const db = require("../db");

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const result = await db.query("SELECT * FROM external_labs ORDER BY id DESC");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const { name, phone, address, specialty, notes } = req.body;

    const result = await db.query(
      `INSERT INTO external_labs (name, phone, address, specialty, notes)
       VALUES ($1,$2,$3,$4,$5)
       RETURNING *`,
      [name, phone || "", address || "", specialty || "", notes || ""]
    );

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    await db.query("DELETE FROM external_labs WHERE id=$1", [req.params.id]);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;