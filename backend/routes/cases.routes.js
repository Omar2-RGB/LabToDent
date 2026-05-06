const express = require("express");
const router = express.Router();
const db = require("../db");

// GET ALL CASES
router.get("/", async (req, res) => {
  try {
    const result = await db.query(`
      SELECT c.*, d.name AS doctor_name
      FROM cases c
      LEFT JOIN doctors d ON c.doctor_id = d.id
      ORDER BY c.id DESC
    `);

    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// CREATE CASE
router.post("/", async (req, res) => {
  try {
    const {
      patient_name,
      doctor_id,
      work_type,
      price,
      status,
      notes,
      shade,
      teeth_count,
      delivery_date
    } = req.body;

    const result = await db.query(
      `
      INSERT INTO cases
      (patient_name, doctor_id, work_type, price, status, notes, shade, teeth_count, delivery_date)
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)
      RETURNING *
      `,
      [
        patient_name,
        doctor_id,
        work_type,
        Number(price || 0),
        status || "new",
        notes || "",
        shade || "",
        teeth_count || 1,
        delivery_date || null
      ]
    );

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// UPDATE CASE
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const {
      patient_name,
      doctor_id,
      work_type,
      price,
      status,
      notes,
      shade,
      teeth_count,
      delivery_date
    } = req.body;

    const result = await db.query(
      `
      UPDATE cases SET
      patient_name=$1,
      doctor_id=$2,
      work_type=$3,
      price=$4,
      status=$5,
      notes=$6,
      shade=$7,
      teeth_count=$8,
      delivery_date=$9
      WHERE id=$10
      RETURNING *
      `,
      [
        patient_name,
        doctor_id,
        work_type,
        price,
        status,
        notes,
        shade,
        teeth_count,
        delivery_date,
        id
      ]
    );

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE CASE
router.delete("/:id", async (req, res) => {
  try {
    await db.query("DELETE FROM cases WHERE id=$1", [req.params.id]);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
// UPDATE CASE STATUS
router.put("/:id/status", async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const result = await db.query(
      `
      UPDATE cases
      SET status = $1
      WHERE id = $2
      RETURNING *
      `,
      [status, id]
    );

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
module.exports = router;