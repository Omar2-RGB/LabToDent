const express = require("express");
const db = require("../db");

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const result = await db.query(`
      SELECT 
        t.*,
        w.name AS warehouse_name,
        m.name AS material_name,
        m.unit AS material_unit
      FROM inventory_transactions t
      LEFT JOIN warehouses w ON t.warehouse_id = w.id
      LEFT JOIN materials m ON t.material_id = m.id
      ORDER BY t.id DESC
    `);

    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const { warehouse_id, material_id, transaction_type, quantity, transaction_date, notes } = req.body;

    const result = await db.query(
      `INSERT INTO inventory_transactions
       (warehouse_id, material_id, transaction_type, quantity, transaction_date, notes)
       VALUES ($1,$2,$3,$4,$5,$6)
       RETURNING *`,
      [
        warehouse_id || null,
        material_id || null,
        transaction_type,
        Number(quantity || 0),
        transaction_date || null,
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
    await db.query("DELETE FROM inventory_transactions WHERE id=$1", [req.params.id]);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;