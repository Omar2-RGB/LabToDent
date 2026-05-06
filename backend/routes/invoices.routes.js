const express = require("express");
const pool = require("../db");

const router = express.Router();

// جلب كل الفواتير
router.get("/", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT 
        invoices.*,
        cases.patient_name,
        cases.work_type,
        doctors.name AS doctor_name
      FROM invoices
      LEFT JOIN cases ON invoices.case_id = cases.id
      LEFT JOIN doctors ON cases.doctor_id = doctors.id
      ORDER BY invoices.id DESC
    `);

    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// إنشاء فاتورة من طلب
router.post("/", async (req, res) => {
  try {
    const { case_id, total, paid } = req.body;

    const result = await pool.query(
      `INSERT INTO invoices (case_id, total, paid, status)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [
        case_id,
        total,
        paid || 0,
        Number(paid || 0) >= Number(total) ? "paid" : Number(paid || 0) > 0 ? "partial" : "unpaid"
      ]
    );

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// تحديث الدفع
router.put("/:id/payment", async (req, res) => {
  try {
    const { id } = req.params;
    const { paid } = req.body;

    const invoiceResult = await pool.query(
      "SELECT total FROM invoices WHERE id = $1",
      [id]
    );

    if (invoiceResult.rows.length === 0) {
      return res.status(404).json({ message: "Invoice not found" });
    }

    const total = Number(invoiceResult.rows[0].total);
    const paidValue = Number(paid || 0);

    const status =
      paidValue >= total ? "paid" : paidValue > 0 ? "partial" : "unpaid";

    const result = await pool.query(
      `UPDATE invoices
       SET paid = $1, status = $2
       WHERE id = $3
       RETURNING *`,
      [paidValue, status, id]
    );

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});
// إضافة دفعة على الفاتورة
router.put("/:id/add-payment", async (req, res) => {
  try {
    const { id } = req.params;
    const { amount } = req.body;

    const invoiceResult = await pool.query(
      "SELECT total, paid FROM invoices WHERE id = $1",
      [id]
    );

    if (invoiceResult.rows.length === 0) {
      return res.status(404).json({ message: "Invoice not found" });
    }

    const total = Number(invoiceResult.rows[0].total);
    const currentPaid = Number(invoiceResult.rows[0].paid);
    const newPaid = currentPaid + Number(amount || 0);

    const status =
      newPaid >= total ? "paid" : newPaid > 0 ? "partial" : "unpaid";

    const result = await pool.query(
      `UPDATE invoices
       SET paid = $1, status = $2
       WHERE id = $3
       RETURNING *`,
      [newPaid, status, id]
    );

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});
module.exports = router;