const express = require("express");
const db = require("../db");

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const result = await db.query(`
      SELECT 
        dma.*,
        materials.name AS material_name,
        materials.unit AS material_unit
      FROM denture_material_assignments dma
      LEFT JOIN materials ON dma.material_id = materials.id
      ORDER BY dma.id DESC
    `);

    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const { denture_name, material_id, quantity, notes } = req.body;

    const result = await db.query(
      `INSERT INTO denture_material_assignments
       (denture_name, material_id, quantity, notes)
       VALUES ($1,$2,$3,$4)
       RETURNING *`,
      [
        denture_name,
        material_id || null,
        Number(quantity || 1),
        notes || ""
      ]
    );

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    await db.query("DELETE FROM denture_material_assignments WHERE id=$1", [req.params.id]);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;