const express = require("express");
const db = require("../db");

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const result = await db.query("SELECT * FROM artificial_teeth ORDER BY id DESC");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const { name, type, shade, material, price, notes } = req.body;

    const result = await db.query(
      `INSERT INTO artificial_teeth (name, type, shade, material, price, notes)
       VALUES ($1,$2,$3,$4,$5,$6)
       RETURNING *`,
      [name, type || "", shade || "", material || "", Number(price || 0), notes || ""]
    );

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    await db.query("DELETE FROM artificial_teeth WHERE id=$1", [req.params.id]);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;