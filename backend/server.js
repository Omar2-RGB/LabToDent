require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");
const authRoutes = require("./routes/auth.routes");
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "../frontend")));
app.get("/", (req, res) => {
  res.json({ message: "Dental Lab API is running" });
});

app.use("/api/auth", authRoutes);
app.get("/app", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/index.html"));
});

app.get("/login", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/login.html"));
});
app.listen(5000, () => {
  console.log("Backend running on https://labtodent.onrender.com");
});
const casesRoutes = require("./routes/cases.routes");

app.use("/api/cases", casesRoutes);
const doctorsRoutes = require("./routes/doctors.routes");

app.use("/api/doctors", doctorsRoutes);
const invoicesRoutes = require("./routes/invoices.routes");
app.use("/api/invoices", invoicesRoutes);
const trialsRoutes = require("./routes/trials.routes");
app.use("/api/trials", trialsRoutes);
const clinicsRoutes = require("./routes/clinics.routes");
app.use("/api/clinics", clinicsRoutes);
const techniciansRoutes = require("./routes/technicians.routes");
app.use("/api/technicians", techniciansRoutes);
const artificialTeethRoutes = require("./routes/artificialTeeth.routes");
app.use("/api/artificial-teeth", artificialTeethRoutes);
const shadesRoutes = require("./routes/shades.routes");
app.use("/api/shades", shadesRoutes);
const trialTypesRoutes = require("./routes/trialTypes.routes");
app.use("/api/trial-types", trialTypesRoutes);
const externalLabsRoutes = require("./routes/externalLabs.routes");
app.use("/api/external-labs", externalLabsRoutes);
const priceListRoutes = require("./routes/priceList.routes");
app.use("/api/price-list", priceListRoutes);
const dentureCustomizationsRoutes = require("./routes/dentureCustomizations.routes");
app.use("/api/denture-customizations", dentureCustomizationsRoutes);
const materialsRoutes = require("./routes/materials.routes");
app.use("/api/materials", materialsRoutes);
const bankAccountsRoutes = require("./routes/bankAccounts.routes");
app.use("/api/bank-accounts", bankAccountsRoutes);
const dentureMaterialAssignmentsRoutes = require("./routes/dentureMaterialAssignments.routes");
app.use("/api/denture-material-assignments", dentureMaterialAssignmentsRoutes);
const rptReasonsRoutes = require("./routes/rptReasons.routes");
app.use("/api/rpt-reasons", rptReasonsRoutes);
const warehousesRoutes = require("./routes/warehouses.routes");
app.use("/api/warehouses", warehousesRoutes);
const inventoryGroupsRoutes = require("./routes/inventoryGroups.routes");
app.use("/api/inventory-groups", inventoryGroupsRoutes);
const inventoryDeliveriesRoutes = require("./routes/inventoryDeliveries.routes");
app.use("/api/inventory-deliveries", inventoryDeliveriesRoutes);
const inventoryTransactionsRoutes = require("./routes/inventoryTransactions.routes");
app.use("/api/inventory-transactions", inventoryTransactionsRoutes);
const workflowUnitsRoutes = require("./routes/workflowUnits.routes");
app.use("/api/workflow-units", workflowUnitsRoutes);
const workflowStagesRoutes = require("./routes/workflowStages.routes");
app.use("/api/workflow-stages", workflowStagesRoutes);
const technicianUnitAssignmentsRoutes = require("./routes/technicianUnitAssignments.routes");
app.use("/api/technician-unit-assignments", technicianUnitAssignmentsRoutes);
const pool = require("./db");

pool.query("SELECT NOW()", (err, res) => {
  if (err) {
    console.log(err);
  } else {
    console.log(res.rows);
  }
});