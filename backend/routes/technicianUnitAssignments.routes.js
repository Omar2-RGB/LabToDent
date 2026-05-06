const express = require("express");
const db = require("../db");

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const result = await db.query(`
      SELECT 
        a.*,
        t.name AS technician_name,
        t.specialty AS technician_specialty,
        u.name AS unit_name
      FROM technician_unit_assignments a
      LEFT JOIN technicians t ON a.technician_id = t.id
      LEFT JOIN workflow_units u ON a.unit_id = u.id
      ORDER BY a.id DESC
    `);

    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const { technician_id, unit_id, notes } = req.body;

    const result = await db.query(
      `INSERT INTO technician_unit_assignments
       (technician_id, unit_id, notes)
       VALUES ($1,$2,$3)
       RETURNING *`,
      [technician_id || null, unit_id || null, notes || ""]
    );

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    await db.query("DELETE FROM technician_unit_assignments WHERE id=$1", [req.params.id]);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;