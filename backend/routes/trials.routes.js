const express = require("express");
const db = require("../db");

const router = express.Router();

// GET ALL TRIALS WITH CASE + DOCTOR
router.get("/", async (req, res) => {
  try {
    const result = await db.query(`
      SELECT 
        trials.*,
        cases.patient_name AS case_patient_name,
        cases.work_type,
        doctors.name AS doctor_name
      FROM trials
      LEFT JOIN cases ON trials.case_id = cases.id
      LEFT JOIN doctors ON cases.doctor_id = doctors.id
      ORDER BY trials.id DESC
    `);

    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// CREATE TRIAL
router.post("/", async (req, res) => {
  try {
    const { case_id, patient_name, trial_type, trial_date, status, notes } = req.body;

    const result = await db.query(
      `
      INSERT INTO trials
      (case_id, patient_name, trial_type, trial_date, status, notes)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING *
      `,
      [
        case_id || null,
        patient_name,
        trial_type,
        trial_date || null,
        status || "pending",
        notes || ""
      ]
    );

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// MARK DELIVERED
router.put("/:id/delivered", async (req, res) => {
  try {
    const result = await db.query(
      `
      UPDATE trials
      SET status = 'delivered'
      WHERE id = $1
      RETURNING *
      `,
      [req.params.id]
    );

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE TRIAL
router.delete("/:id", async (req, res) => {
  try {
    await db.query("DELETE FROM trials WHERE id = $1", [req.params.id]);
    res.json({ message: "Trial deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;