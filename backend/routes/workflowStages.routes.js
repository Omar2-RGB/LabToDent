const express = require("express");
const db = require("../db");

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const result = await db.query(`
      SELECT 
        s.*,
        u.name AS unit_name
      FROM workflow_stages s
      LEFT JOIN workflow_units u ON s.unit_id = u.id
      ORDER BY s.sort_order ASC, s.id DESC
    `);

    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const { name, code, unit_id, sort_order, description } = req.body;

    const result = await db.query(
      `INSERT INTO workflow_stages
       (name, code, unit_id, sort_order, description)
       VALUES ($1,$2,$3,$4,$5)
       RETURNING *`,
      [
        name,
        code || "",
        unit_id || null,
        Number(sort_order || 0),
        description || ""
      ]
    );

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    await db.query("DELETE FROM workflow_stages WHERE id=$1", [req.params.id]);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;