const API = "https://labtodent.onrender.com/api";

if (!localStorage.getItem("token")) {
  window.location.href = "login.html";
}

let currentLang = localStorage.getItem("lang") || "ar";

const translations = {
  ar: {
    systemName: "نظام إدارة المخبر",
    dashboard: "الرئيسية",
    cases: "الطلبات",
    doctors: "الأطباء",
    invoices: "الفواتير",
    settings: "الإعدادات",
    logout: "تسجيل الخروج",

    dashboardTitle: "لوحة التحكم",
    dashboardSub: "نظرة عامة على المخبر",

    casesTitle: "الطلبات",
    casesSub: "إدارة طلبات الأطباء والحالات",

    doctorsTitle: "الأطباء",
    doctorsSub: "إدارة بيانات الأطباء والعيادات",

    invoicesTitle: "الفواتير",
    invoicesSub: "إدارة الحسابات والمدفوعات",

    settingsTitle: "الإعدادات",
    settingsSub: "إعدادات البرنامج واللغة",

    totalCases: "عدد الطلبات",
    totalDoctors: "عدد الأطباء",
    totalMoney: "إجمالي المبالغ",
    latestCases: "آخر الطلبات",
    addCase: "إضافة طلب",
    casesList: "قائمة الطلبات",
    addDoctor: "إضافة طبيب",
    doctorsList: "قائمة الأطباء",
    add: "إضافة",
    comingSoon: "سيتم بناء هذه الصفحة في الخطوة التالية",
    changeLanguage: "تغيير اللغة",

    patientName: "اسم المريض",
    workType: "نوع العمل",
    price: "السعر",
    doctorName: "اسم الطبيب",
    phone: "رقم الهاتف",
    clinicName: "اسم العيادة",
    noDoctor: "بدون طبيب",
    noCases: "لا يوجد طلبات بعد",
    noDoctors: "لا يوجد أطباء بعد",
    createInvoice: "إنشاء فاتورة",
invoicesList: "قائمة الفواتير",
total: "المجموع",
paid: "المدفوع",
remaining: "المتبقي",
status: "الحالة",
paidStatus: "مدفوعة",
partialStatus: "جزئية",
unpaidStatus: "غير مدفوعة",
selectCase: "اختر الطلب",
noInvoices: "لا يوجد فواتير بعد",
status: "الحالة",
new: "جديد",
in_progress: "قيد العمل",
ready: "جاهز",
delivered: "تم التسليم",
delete: "حذف",
cancel: "إلغاء",
save: "حفظ",
editCase: "تعديل الطلب",
trialsTitle: "التجارب",
trialsSub: "إدارة تجارب المخبر",
reportsTitle: "التقارير",
reportsSub: "تقارير المخبر والتحليلات",
clinicsTitle: "العيادات",
clinicsSub: "إدارة بيانات العيادات",
techniciansTitle: "الفنيين",
techniciansSub: "إدارة الفنيين",
definitionsTitle: "التعريفات",
definitionsSub: "إدارة تعريفات النظام",
inventoryTitle: "المخزون",
inventorySub: "إدارة المستودعات والمخزون",
workflowTitle: "سير العمل",
workflowSub: "إدارة الوحدات والمراحل",
activeCasesTitle: "أوامر العمل النشطة",
activeCasesSub: "الطلبات التي ما زالت قيد التنفيذ",
completedCasesTitle: "أوامر العمل المكتملة",
completedCasesSub: "الطلبات التي تم تسليمها",
cancelledCasesTitle: "أوامر العمل الملغاة",
cancelledCasesSub: "الطلبات التي تم إلغاؤها",
cancelled: "ملغى",
sendCompletedTitle: "إرسال العوامل المكتملة",
sendCompletedSub: "الطلبات الجاهزة للإرسال أو التسليم",
pendingTrialsTitle: "التجارب غير المسلّمة",
pendingTrialsSub: "تجارب لم يتم تسليمها بعد",
trialExitTitle: "خروج تجربة",
trialExitSub: "تسجيل خروج التجارب غير المسلّمة",
dentureReportTitle: "تقرير قطع الأسنان الصناعية",
dentureReportSub: "تقرير حسب التاريخ والطبيب",
rptReportTitle: "تقرير أعمال RPT",
rptReportSub: "تقرير أعمال RPT حسب التاريخ والطبيب",
paymentsTitle: "الدفع",
paymentsSub: "إضافة دفعات على الفواتير",
collectionsTitle: "التحصيل",
collectionsSub: "الفواتير المدفوعة بالكامل",
currentMovementsTitle: "الحركات الحالية",
currentMovementsSub: "متابعة الفواتير والمدفوعات الحالية",
currentLedgerTitle: "السجل الحالي",
currentLedgerSub: "سجل كامل للفواتير والحسابات",
clinicsTitle: "العيادات",
clinicsSub: "إدارة بيانات العيادات",
techniciansTitle: "الفني",
techniciansSub: "إدارة بيانات الفنيين",
artificialTeethTitle: "الأسنان الاصطناعية",
artificialTeethSub: "إدارة أصناف الأسنان الاصطناعية",
shadesTitle: "تعريف الظل / اللون",
shadesSub: "إدارة أكواد وأسماء ألوان الأسنان",
trialTypesTitle: "أنواع التجربة",
trialTypesSub: "إدارة وتعريف أنواع التجارب",
externalLabsTitle: "مختبر خارجي جديد",
externalLabsSub: "إدارة المختبرات الخارجية",
priceListTitle: "قائمة الأسعار",
priceListSub: "إدارة أسعار الخدمات والأصناف",
dentureCustomizationsTitle: "تخصيص الأطقم",
dentureCustomizationsSub: "إدارة تخصيصات الأطقم والمواد",
materialsTitle: "المواد",
materialsSub: "إدارة مواد المخبر",
bankAccountsTitle: "الحساب البنكي",
bankAccountsSub: "إدارة الحسابات البنكية",
dentureMaterialAssignmentsTitle: "Denture Material Assignment",
dentureMaterialAssignmentsSub: "ربط مواد الأطقم",
rptReasonsTitle: "أسباب RPT",
rptReasonsSub: "إدارة أسباب إعادة العمل RPT",
warehousesTitle: "المستودعات",
warehousesSub: "إدارة مستودعات المخبر",
inventoryGroupsTitle: "مجموعات المخزون",
inventoryGroupsSub: "إدارة تصنيفات ومجموعات المخزون",
inventoryDeliveryTitle: "تسليم المخزون",
inventoryDeliverySub: "تسجيل عمليات تسليم المواد من المستودع",
inventoryTransactionTitle: "معاملة مخزون",
inventoryTransactionSub: "إدخال أو إخراج أو تعديل مواد المخزون",
inventoryDeliveryListTitle: "قائمة تسليم المخزون",
inventoryDeliveryListSub: "عرض جميع عمليات تسليم المخزون",
warehouseStatusTitle: "حالة المستودع",
warehouseStatusSub: "متابعة رصيد المواد في المستودعات",
inventoryTransactionsTitle: "معاملات المخزون",
inventoryTransactionsSub: "عرض جميع معاملات المخزون",
workflowUnitsTitle: "الوحدات",
workflowUnitsSub: "إدارة وحدات سير العمل",
workflowStagesTitle: "المراحل",
workflowStagesSub: "إدارة مراحل سير العمل",
technicianUnitAssignmentsTitle: "تخصيص الفني للوحدة",
technicianUnitAssignmentsSub: "ربط الفنيين بوحدات سير العمل",
  },

  en: {
    systemName: "Lab Management System",
    dashboard: "Dashboard",
    cases: "Cases",
    doctors: "Doctors",
    invoices: "Invoices",
    settings: "Settings",
    logout: "Logout",

    dashboardTitle: "Dashboard",
    dashboardSub: "Overview of your dental lab",

    casesTitle: "Cases",
    casesSub: "Manage doctor requests and lab cases",

    doctorsTitle: "Doctors",
    doctorsSub: "Manage doctors and clinics",

    invoicesTitle: "Invoices",
    invoicesSub: "Manage payments and invoices",

    settingsTitle: "Settings",
    settingsSub: "Application and language settings",

    totalCases: "Total Cases",
    totalDoctors: "Total Doctors",
    totalMoney: "Total Amount",
    latestCases: "Latest Cases",
    addCase: "Add Case",
    casesList: "Cases List",
    addDoctor: "Add Doctor",
    doctorsList: "Doctors List",
    add: "Add",
    comingSoon: "This page will be built in the next step",
    changeLanguage: "Change Language",

    patientName: "Patient Name",
    workType: "Work Type",
    price: "Price",
    doctorName: "Doctor Name",
    phone: "Phone",
    clinicName: "Clinic Name",
    noDoctor: "No Doctor",
    noCases: "No cases yet",
    noDoctors: "No doctors yet",
    createInvoice: "Create Invoice",
invoicesList: "Invoices List",
total: "Total",
paid: "Paid",
remaining: "Remaining",
status: "Status",
paidStatus: "Paid",
partialStatus: "Partial",
unpaidStatus: "Unpaid",
selectCase: "Select Case",
noInvoices: "No invoices yet",
status: "Status",
new: "New",
in_progress: "In Progress",
ready: "Ready",
delivered: "Delivered",
delete: "Delete",
cancel: "Cancel",
save: "Save",
editCase: "Edit Case",
trialsTitle: "Trials",
trialsSub: "Manage lab trials",
reportsTitle: "Reports",
reportsSub: "Lab reports and analytics",
clinicsTitle: "Clinics",
clinicsSub: "Manage clinic information",
techniciansTitle: "Technicians",
techniciansSub: "Manage technicians",
definitionsTitle: "Definitions",
definitionsSub: "Manage system definitions",
inventoryTitle: "Inventory",
inventorySub: "Manage warehouses and stock",
workflowTitle: "Workflow",
workflowSub: "Manage units and stages",
activeCasesTitle: "Active Work Orders",
activeCasesSub: "Cases that are still in progress",
completedCasesTitle: "Completed Work Orders",
completedCasesSub: "Delivered cases",
sendCompletedTitle: "Send Completed Work",
sendCompletedSub: "Cases ready to send or deliver",
pendingTrialsTitle: "Pending Trials",
pendingTrialsSub: "Trials not delivered yet",
trialExitTitle: "Trial Exit",
trialExitSub: "Register pending trials as delivered",
dentureReportTitle: "Denture Parts Report",
dentureReportSub: "Report by date and doctor",
rptReportTitle: "RPT Work Report",
rptReportSub: "RPT report by date and doctor",
paymentsTitle: "Payments",
paymentsSub: "Add payments to invoices",
collectionsTitle: "Collections",
collectionsSub: "Fully paid invoices",
currentMovementsTitle: "Current Movements",
currentMovementsSub: "Track current invoices and payments",
currentLedgerTitle: "Current Ledger",
currentLedgerSub: "Full invoices and accounts ledger",
clinicsTitle: "Clinics",
clinicsSub: "Manage clinics information",
techniciansTitle: "Technicians",
techniciansSub: "Manage technicians information",
artificialTeethTitle: "Artificial Teeth",
artificialTeethSub: "Manage artificial teeth items",
shadesTitle: "Shade / Color Definition",
shadesSub: "Manage dental shade codes and colors",
trialTypesTitle: "Trial Types",
trialTypesSub: "Manage trial type definitions",
externalLabsTitle: "External Labs",
externalLabsSub: "Manage external laboratories",
priceListTitle: "Price List",
priceListSub: "Manage services and item prices",
dentureCustomizationsTitle: "Denture Customizations",
dentureCustomizationsSub: "Manage denture customizations and materials",
materialsTitle: "Materials",
materialsSub: "Manage lab materials",
bankAccountsTitle: "Bank Accounts",
bankAccountsSub: "Manage bank accounts",
dentureMaterialAssignmentsTitle: "Denture Material Assignment",
dentureMaterialAssignmentsSub: "Assign materials to dentures",
rptReasonsTitle: "RPT Reasons",
rptReasonsSub: "Manage RPT remake reasons",
warehousesTitle: "Warehouses",
warehousesSub: "Manage lab warehouses",
inventoryGroupsTitle: "Inventory Groups",
inventoryGroupsSub: "Manage inventory groups and categories",
inventoryDeliveryTitle: "Inventory Delivery",
inventoryDeliverySub: "Register material deliveries from warehouse",
inventoryTransactionTitle: "Inventory Transaction",
inventoryTransactionSub: "Add in/out/adjustment inventory transaction",
inventoryDeliveryListTitle: "Inventory Delivery List",
inventoryDeliveryListSub: "View all inventory deliveries",
warehouseStatusTitle: "Warehouse Status",
warehouseStatusSub: "Track material balances in warehouses",
inventoryTransactionsTitle: "Inventory Transactions",
inventoryTransactionsSub: "View all inventory transactions",
workflowUnitsTitle: "Workflow Units",
workflowUnitsSub: "Manage workflow units",
workflowStagesTitle: "Workflow Stages",
workflowStagesSub: "Manage workflow stages",
technicianUnitAssignmentsTitle: "Technician Unit Assignment",
technicianUnitAssignmentsSub: "Assign technicians to workflow units",
  }
};
const pageMeta = {
  dashboard: ["dashboardTitle", "dashboardSub"],
  cases: ["casesTitle", "casesSub"],
  doctors: ["doctorsTitle", "doctorsSub"],
  invoices: ["invoicesTitle", "invoicesSub"],
  settings: ["settingsTitle", "settingsSub"],

  trials: ["trialsTitle", "trialsSub"],
  reports: ["reportsTitle", "reportsSub"],
  clinics: ["clinicsTitle", "clinicsSub"],
  technicians: ["techniciansTitle", "techniciansSub"],
  definitions: ["definitionsTitle", "definitionsSub"],
  inventory: ["inventoryTitle", "inventorySub"],
  workflow: ["workflowTitle", "workflowSub"],
  activeCases: ["activeCasesTitle", "activeCasesSub"],
  completedCases: ["completedCasesTitle", "completedCasesSub"],
  cancelledCases: ["cancelledCasesTitle", "cancelledCasesSub"],
  cancelledCasesTitle: "Cancelled Work Orders",
cancelledCasesSub: "Cancelled cases",
cancelled: "Cancelled",
sendCompleted: ["sendCompletedTitle", "sendCompletedSub"],
pendingTrials: ["pendingTrialsTitle", "pendingTrialsSub"],
trialExit: ["trialExitTitle", "trialExitSub"],
dentureReport: ["dentureReportTitle", "dentureReportSub"],
rptReport: ["rptReportTitle", "rptReportSub"],
payments: ["paymentsTitle", "paymentsSub"],
collections: ["collectionsTitle", "collectionsSub"],
currentMovements: ["currentMovementsTitle", "currentMovementsSub"],
currentLedger: ["currentLedgerTitle", "currentLedgerSub"],
clinics: ["clinicsTitle", "clinicsSub"],
technicians: ["techniciansTitle", "techniciansSub"],
artificialTeeth: ["artificialTeethTitle", "artificialTeethSub"],
shades: ["shadesTitle", "shadesSub"],
trialTypes: ["trialTypesTitle", "trialTypesSub"],
externalLabs: ["externalLabsTitle", "externalLabsSub"],
priceList: ["priceListTitle", "priceListSub"],
dentureCustomizations: ["dentureCustomizationsTitle", "dentureCustomizationsSub"],
materials: ["materialsTitle", "materialsSub"],
bankAccounts: ["bankAccountsTitle", "bankAccountsSub"],
dentureMaterialAssignments: ["dentureMaterialAssignmentsTitle", "dentureMaterialAssignmentsSub"],
rptReasons: ["rptReasonsTitle", "rptReasonsSub"],
warehouses: ["warehousesTitle", "warehousesSub"],
inventoryGroups: ["inventoryGroupsTitle", "inventoryGroupsSub"],
inventoryDelivery: ["inventoryDeliveryTitle", "inventoryDeliverySub"],
inventoryTransaction: ["inventoryTransactionTitle", "inventoryTransactionSub"],
inventoryDeliveryList: ["inventoryDeliveryListTitle", "inventoryDeliveryListSub"],
warehouseStatus: ["warehouseStatusTitle", "warehouseStatusSub"],
inventoryTransactions: ["inventoryTransactionsTitle", "inventoryTransactionsSub"],
workflowUnits: ["workflowUnitsTitle", "workflowUnitsSub"],
workflowStages: ["workflowStagesTitle", "workflowStagesSub"],
technicianUnitAssignments: ["technicianUnitAssignmentsTitle", "technicianUnitAssignmentsSub"],
};

function applyLanguage() {
  const t = translations[currentLang];

  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    el.textContent = t[key];
  });

  document.querySelectorAll("[data-placeholder]").forEach((el) => {
    const key = el.dataset.placeholder;
    el.placeholder = t[key];
  });

  document.getElementById("langBtn").textContent =
    currentLang === "ar" ? "English" : "العربية";

  const activeBtn = document.querySelector(".nav-btn.active");
  const activePage = activeBtn?.dataset.page || "dashboard";
  updatePageTitle(activePage);
}

function toggleLanguage() {
  currentLang = currentLang === "ar" ? "en" : "ar";
  localStorage.setItem("lang", currentLang);
  applyLanguage();
  loadDoctors();
  loadCases();
}

function updatePageTitle(page) {
  const t = translations[currentLang];
  const [titleKey, subKey] = pageMeta[page];

  document.getElementById("pageTitle").textContent = t[titleKey];
  document.getElementById("pageSubtitle").textContent = t[subKey];
}
document.querySelectorAll(".nav-btn[data-page]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".nav-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    document.querySelectorAll(".page").forEach((page) => page.classList.remove("active-page"));

    const pageName = btn.dataset.page;
    const targetPage = document.getElementById(`${pageName}Page`);

    if (targetPage) {
      targetPage.classList.add("active-page");
      updatePageTitle(pageName);
      if (pageName === "activeCases") {
  loadActiveCases();
}
if (pageName === "completedCases") {
  loadCompletedCases();
}
if (pageName === "cancelledCases") {
  loadCancelledCases();
}
if (pageName === "sendCompleted") {
  loadSendCompleted();
}
if (pageName === "trials") {
  loadTrials();
  loadCasesForTrials();

  document.getElementById("trialCaseSelect").addEventListener("change", async function () {
    const caseId = this.value;
    if (!caseId) return;

    const res = await fetch(`${API}/cases`);
    const cases = await res.json();

    const selected = cases.find(c => c.id == caseId);

    if (selected) {
      document.getElementById("trialPatientName").value = selected.patient_name;
    }
    if (pageName === "pendingTrials") {
  loadPendingTrials();
}
  });
}
if (pageName === "trialExit") {
  loadTrialExit();
}
if (pageName === "dentureReport") {
  loadDoctorsForDentureReport();
  loadDentureReport();
}
if (pageName === "rptReport") {
  loadDoctorsForRptReport();
  loadRptReport();
}
if (pageName === "payments") {
  loadPaymentsPage();
}
if (pageName === "collections") {
  loadCollectionsPage();
}
if (pageName === "currentMovements") {
  loadCurrentMovementsPage();
}
if (pageName === "currentLedger") {
  loadCurrentLedgerPage();
}
if (pageName === "clinics") {
  loadClinics();
}
if (pageName === "technicians") {
  loadTechnicians();
}
if (pageName === "artificialTeeth") {
  loadArtificialTeeth();
}
if (pageName === "shades") {
  loadShades();
}
if (pageName === "trialTypes") {
  loadTrialTypes();
}
if (pageName === "externalLabs") {
  loadExternalLabs();
}
if (pageName === "priceList") {
  loadPriceList();
}
if (pageName === "dentureCustomizations") {
  loadDentureCustomizations();
}
if (pageName === "materials") {
  loadMaterials();
}
if (pageName === "bankAccounts") {
  loadBankAccounts();
}
if (pageName === "dentureMaterialAssignments") {
  loadMaterialsForDMA();
  loadDentureMaterialAssignments();
}
if (pageName === "rptReasons") {
  loadRptReasons();
}
if (pageName === "warehouses") {
  loadWarehouses();
}
if (pageName === "inventoryGroups") {
  loadInventoryGroups();
}
if (pageName === "inventoryDelivery") {
  loadInventoryDeliveryOptions();
  loadInventoryDeliveries();
}
if (pageName === "inventoryTransaction") {
  loadInventoryTransactionOptions();
  loadInventoryTransactions();
}
if (pageName === "inventoryDeliveryList") {
  loadInventoryDeliveryListPage();
}
if (pageName === "warehouseStatus") {
  loadWarehouseStatusPage();
}
if (pageName === "inventoryTransactions") {
  loadInventoryTransactionsPage();
}
if (pageName === "workflowUnits") {
  loadWorkflowUnits();
}
if (pageName === "workflowStages") {
  loadWorkflowStageUnits();
  loadWorkflowStages();
}
if (pageName === "technicianUnitAssignments") {
  loadTechnicianUnitAssignmentOptions();
  loadTechnicianUnitAssignments();
}
    }
  });
});

function logout() {
  localStorage.removeItem("token");
  window.location.href = "login.html";
}

async function loadDoctors() {
  const t = translations[currentLang];

  const res = await fetch(`${API}/doctors`);
  const doctors = await res.json();

  document.getElementById("totalDoctors").textContent = doctors.length;

  const select = document.getElementById("doctorSelect");
  select.innerHTML =
    `<option value="">${t.noDoctor}</option>` +
    doctors.map((d) => `<option value="${d.id}">${d.name}</option>`).join("");

  const list = document.getElementById("doctorsList");

  if (!doctors.length) {
    list.innerHTML = `<div class="item">${t.noDoctors}</div>`;
    return;
  }

  list.innerHTML = doctors.map((d) => `
    <div class="item">
      <strong>${d.name || "-"}</strong><br>
      ${d.phone || "-"}<br>
      ${d.clinic_name || "-"}
    </div>
  `).join("");
}

async function addDoctor() {
  const name = document.getElementById("doctorName").value.trim();
  const phone = document.getElementById("doctorPhone").value.trim();
 const clinic_id = document.getElementById("doctorClinicSelect").value;
  if (!name) return;

  await fetch(`${API}/doctors`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, phone, clinic_id })
  });

  document.getElementById("doctorName").value = "";
  document.getElementById("doctorPhone").value = "";
  document.getElementById("clinicName").value = "";

  loadDoctors();
}

async function loadCases() {
  const t = translations[currentLang];

  const res = await fetch(`${API}/cases`);
  const cases = await res.json();

  window.allCases = cases;

  document.getElementById("totalCases").textContent = cases.length;

  const total = cases.reduce((sum, c) => sum + Number(c.price || 0), 0);
  document.getElementById("totalMoney").textContent = `$${total}`;

  if (!cases.length) {
    document.getElementById("casesList").innerHTML = `<div class="item">${t.noCases}</div>`;
    document.getElementById("latestCasesList").innerHTML = `<div class="item">${t.noCases}</div>`;
    return;
  }

  function statusLabel(status) {
    return t[status] || status;
  }

  const tableHtml = `
    <div class="table-wrap">
      <table class="pro-table">
        <thead>
          <tr>
            <th>${t.patientName}</th>
            <th>${t.doctors}</th>
            <th>${t.workType}</th>
            <th>Shade</th>
            <th>Teeth</th>
            <th>Delivery</th>
            <th>${t.price}</th>
            <th>${t.status}</th>
            <th>Workflow</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          ${cases.map(c => `
            <tr>
              <td>
                <div class="patient-cell">
                  <div class="patient-avatar">👤</div>
                  <strong>${c.patient_name || "-"}</strong>
                </div>
              </td>

              <td>${c.doctor_name || t.noDoctor}</td>

              <td>🦷 ${c.work_type || "-"}</td>

              <td>${c.shade || "-"}</td>

              <td>${c.teeth_count || 1}</td>

              <td>${c.delivery_date ? new Date(c.delivery_date).toLocaleDateString() : "-"}</td>

              <td class="money">$${c.price || 0}</td>

              <td>
                <span class="status-badge ${c.status || "new"}">
                  ${statusLabel(c.status || "new")}
                </span>
              </td>

              <td>
                <div class="status-actions">
                  <button class="status-mini" onclick="updateCaseStatus(${c.id}, 'new')">${t.new}</button>
                  <button class="status-mini" onclick="updateCaseStatus(${c.id}, 'in_progress')">${t.in_progress}</button>
                  <button class="status-mini" onclick="updateCaseStatus(${c.id}, 'ready')">${t.ready}</button>
                  <button class="status-mini" onclick="updateCaseStatus(${c.id}, 'delivered')">${t.delivered}</button>
                </div>
              </td>

              <td class="actions">
                <button onclick="openEditCase(${c.id})">✏️</button>
                <button class="danger" onclick="deleteCase(${c.id})">🗑</button>
              </td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;

  document.getElementById("casesList").innerHTML = tableHtml;

  document.getElementById("latestCasesList").innerHTML = cases.slice(0, 5).map(c => `
    <div class="item">
      <div class="patient-cell">
        <div class="patient-avatar">👤</div>
        <div>
          <strong>${c.patient_name || "-"}</strong><br>
          🦷 ${c.work_type || "-"} — ${c.doctor_name || t.noDoctor}<br>
          🎨 ${c.shade || "-"} — 🦷 ${c.teeth_count || 1} — 📅 ${c.delivery_date ? new Date(c.delivery_date).toLocaleDateString() : "-"}<br>
          💰 $${c.price || 0}
          <br>
          <span class="status-badge ${c.status || "new"}">
            ${statusLabel(c.status || "new")}
          </span>
        </div>
      </div>
    </div>
  `).join("");

  renderCharts(cases);
}

async function addCase() {
  const doctor_id = document.getElementById("doctorSelect").value;
  const patient_name = document.getElementById("patientName").value.trim();
  const work_type = document.getElementById("workType").value.trim();
  const shade = document.getElementById("shade").value.trim();
  const teeth_count = document.getElementById("teethCount").value || 1;
  const delivery_date = document.getElementById("deliveryDate").value || null;
  const price = document.getElementById("price").value || 0;
  const notes = document.getElementById("notes").value.trim();

  if (!patient_name || !work_type) return;

  await fetch(`${API}/cases`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      doctor_id,
      patient_name,
      work_type,
      shade,
      teeth_count,
      delivery_date,
      price,
      notes
    })
  });

  clearCaseForm();
  loadCases();
  loadInvoiceCases();
}

function clearCaseForm() {
  document.getElementById("doctorSelect").value = "";
  document.getElementById("patientName").value = "";
  document.getElementById("workType").value = "";
  document.getElementById("shade").value = "";
  document.getElementById("teethCount").value = 1;
  document.getElementById("deliveryDate").value = "";
  document.getElementById("price").value = "";
  document.getElementById("notes").value = "";
}
async function loadInvoices() {
  const t = translations[currentLang];

  const res = await fetch(`${API}/invoices`);
  const invoices = await res.json();

  const list = document.getElementById("invoicesList");

  if (!invoices.length) {
    list.innerHTML = `<div class="item">${t.noInvoices}</div>`;
    return;
  }

  list.innerHTML = invoices.map((inv) => {
    const statusText =
      inv.status === "paid"
        ? t.paidStatus
        : inv.status === "partial"
        ? t.partialStatus
        : t.unpaidStatus;

    const statusClass =
      inv.status === "paid"
        ? "paid"
        : inv.status === "partial"
        ? "partial"
        : "unpaid";

    return `
      <div class="item invoice-item">
        <div>
          <strong>${inv.patient_name || "-"}</strong><br>
          🦷 ${inv.work_type || "-"}<br>
          👨‍⚕️ ${inv.doctor_name || t.noDoctor}
        </div>

        <div>
          ${t.total}: $${inv.total || 0}<br>
          ${t.paid}: $${inv.paid || 0}<br>
          ${t.remaining}: $${inv.remaining || 0}
        </div>

        <span class="invoice-status ${statusClass}">
          ${statusText}
        </span>

        <button onclick="addPayment(${inv.id})">
          💰 ${t.paid}
        </button>
        <button onclick="downloadInvoicePDF(${inv.id})">📄 PDF</button>
      </div>
    `;
  }).join("");
}

async function addPayment(invoiceId) {
  const amount = prompt("Payment amount:");

  if (!amount || Number(amount) <= 0) return;

  await fetch(`${API}/invoices/${invoiceId}/add-payment`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ amount })
  });

  loadInvoices();
}

async function loadInvoiceCases() {
  const t = translations[currentLang];

  const res = await fetch(`${API}/cases`);
  const cases = await res.json();

  const select = document.getElementById("invoiceCaseSelect");

  select.innerHTML =
    `<option value="">${t.selectCase}</option>` +
    cases.map((c) => `
      <option value="${c.id}" data-price="${c.price || 0}">
        ${c.patient_name || "-"} - ${c.work_type || "-"} - $${c.price || 0}
      </option>
    `).join("");

  select.addEventListener("change", () => {
    const selected = select.options[select.selectedIndex];
    document.getElementById("invoiceTotal").value =
      selected.dataset.price || "";
  });
}

async function addInvoice() {
  const case_id = document.getElementById("invoiceCaseSelect").value;
  const total = document.getElementById("invoiceTotal").value;
  const paid = document.getElementById("invoicePaid").value || 0;

  if (!case_id || !total) return;

  await fetch(`${API}/invoices`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ case_id, total, paid })
  });

  document.getElementById("invoiceCaseSelect").value = "";
  document.getElementById("invoiceTotal").value = "";
  document.getElementById("invoicePaid").value = "";

  loadInvoices();
}

async function updateCaseStatus(id, status) {
  await fetch(`${API}/cases/${id}/status`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status })
  });

  loadCases();
}

async function deleteCase(id) {
  if (!confirm("Delete this case?")) return;

  await fetch(`${API}/cases/${id}`, {
    method: "DELETE"
  });

  loadCases();
}
function openEditCase(id) {
  const c = window.allCases.find(item => item.id === id);
  if (!c) return;

  const doctorSelect = document.getElementById("editDoctorSelect");
  const mainDoctorSelect = document.getElementById("doctorSelect");

doctorSelect.innerHTML = mainDoctorSelect.innerHTML;
doctorSelect.style.direction = currentLang === "ar" ? "rtl" : "ltr";
  doctorSelect.value = c.doctor_id || "";

  document.getElementById("editCaseId").value = c.id;
  document.getElementById("editPatientName").value = c.patient_name || "";
  document.getElementById("editWorkType").value = c.work_type || "";
  document.getElementById("editPrice").value = c.price || 0;

  document.getElementById("editModal").classList.add("show");
}

function closeEditModal() {
  document.getElementById("editModal").classList.remove("show");
}

async function saveEditCase() {
  const id = document.getElementById("editCaseId").value;

  const data = {
    doctor_id: document.getElementById("editDoctorSelect").value,
    patient_name: document.getElementById("editPatientName").value.trim(),
    work_type: document.getElementById("editWorkType").value.trim(),
    price: document.getElementById("editPrice").value,
    status: window.allCases.find(c => c.id == id)?.status || "new"
  };

  await updateCase(id, data);
  closeEditModal();
}

async function updateCase(id, data) {
  await fetch(`${API}/cases/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });

  loadCases();
  loadInvoiceCases();
}
let revenueChart;
let statusChart;

function renderCharts(cases) {
  const revenueCanvas = document.getElementById("revenueChart");
  const statusCanvas = document.getElementById("casesStatusChart");

  if (!revenueCanvas || !statusCanvas) return;

  const total = cases.reduce((sum, c) => sum + Number(c.price || 0), 0);

  const statusCounts = {
    new: 0,
    in_progress: 0,
    ready: 0,
    delivered: 0
  };

  cases.forEach(c => {
    if (statusCounts[c.status] !== undefined) {
      statusCounts[c.status]++;
    }
  });

  if (revenueChart) revenueChart.destroy();
  if (statusChart) statusChart.destroy();

  revenueChart = new Chart(revenueCanvas, {
    type: "bar",
    data: {
      labels: ["Revenue"],
      datasets: [{
        data: [total],
        backgroundColor: "#22d3ee"
      }]
    },
    options: {
      plugins: { legend: { display: false } }
    }
  });

  statusChart = new Chart(statusCanvas, {
    type: "doughnut",
    data: {
      labels: ["New", "In Progress", "Ready", "Delivered"],
      datasets: [{
        data: [
          statusCounts.new,
          statusCounts.in_progress,
          statusCounts.ready,
          statusCounts.delivered
        ],
        backgroundColor: ["#94a3b8", "#3b82f6", "#22c55e", "#7c3aed"]
      }]
    }
  });
}
async function downloadInvoicePDF(id) {
  const res = await fetch(`${API}/invoices`);
  const invoices = await res.json();

  const inv = invoices.find(i => i.id === id);
  if (!inv) return alert("Invoice not found");

  const total = Number(inv.total || inv.price || 0);
  const paid = Number(inv.paid || inv.paid_amount || 0);
  const remaining = Math.max(total - paid, 0);

  const statusText =
    inv.status === "paid"
      ? "مدفوعة"
      : inv.status === "partial"
      ? "مدفوعة جزئياً"
      : "غير مدفوعة";

  const invoice = document.createElement("div");

  invoice.style.position = "fixed";
  invoice.style.left = "-9999px";
  invoice.style.top = "0";

  invoice.innerHTML = `
    <div style="
      width: 794px;
      min-height: 1123px;
      padding: 42px;
      background: #f8fafc;
      color: #0f172a;
      font-family: Arial, sans-serif;
      direction: rtl;
    ">
      <div style="
        background: linear-gradient(135deg, #07111f, #0f2a44);
        color: white;
        padding: 28px;
        border-radius: 24px;
        display: flex;
        justify-content: space-between;
        align-items: center;
      ">
        <div>
          <h1 style="margin:0;font-size:34px;">Dental Lab Pro</h1>
          <p style="margin:8px 0 0;color:#b8c7d9;font-size:16px;">
            نظام إدارة مخابر الأسنان
          </p>
        </div>
        <img src="./assets/logo.jpg" style="
  width:90px;
  height:90px;
  object-fit:contain;
  border-radius:16px;
  background:white;
  padding:6px;
  box-shadow:0 10px 30px rgba(0,0,0,.2);
">
      </div>

      <div style="
        margin-top:30px;
        display:flex;
        justify-content:space-between;
        align-items:center;
      ">
        <div>
          <h2 style="margin:0;font-size:28px;">فاتورة</h2>
          <p style="margin:8px 0 0;color:#64748b;">
            Invoice #${inv.id}
          </p>
        </div>

        <div style="
          padding:10px 18px;
          border-radius:999px;
          background:${
            inv.status === "paid"
              ? "#dcfce7"
              : inv.status === "partial"
              ? "#fef9c3"
              : "#fee2e2"
          };
          color:${
            inv.status === "paid"
              ? "#166534"
              : inv.status === "partial"
              ? "#854d0e"
              : "#991b1b"
          };
          font-weight:900;
        ">
          ${statusText}
        </div>
      </div>

      <div style="
        margin-top:28px;
        display:grid;
        grid-template-columns:1fr 1fr;
        gap:18px;
      ">
        <div style="
          background:white;
          border:1px solid #e2e8f0;
          border-radius:18px;
          padding:20px;
        ">
          <h3 style="margin:0 0 14px;color:#0f172a;">بيانات الحالة</h3>
          <p><strong>المريض:</strong> ${inv.patient_name || "-"}</p>
          <p><strong>الطبيب:</strong> ${inv.doctor_name || "-"}</p>
          <p><strong>نوع العمل:</strong> ${inv.work_type || "-"}</p>
        </div>

        <div style="
          background:white;
          border:1px solid #e2e8f0;
          border-radius:18px;
          padding:20px;
        ">
          <h3 style="margin:0 0 14px;color:#0f172a;">بيانات الفاتورة</h3>
          <p><strong>التاريخ:</strong> ${new Date().toLocaleDateString("ar")}</p>
          <p><strong>الحالة:</strong> ${statusText}</p>
          <p><strong>رقم الفاتورة:</strong> ${inv.id}</p>
        </div>
      </div>

      <div style="
        margin-top:28px;
        background:white;
        border:1px solid #e2e8f0;
        border-radius:18px;
        overflow:hidden;
      ">
        <table style="
          width:100%;
          border-collapse:collapse;
          text-align:right;
        ">
          <thead>
            <tr style="background:#0f2a44;color:white;">
              <th style="padding:16px;">الوصف</th>
              <th style="padding:16px;">المجموع</th>
              <th style="padding:16px;">المدفوع</th>
              <th style="padding:16px;">المتبقي</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td style="padding:18px;border-bottom:1px solid #e2e8f0;">
                ${inv.work_type || "-"}
              </td>
              <td style="padding:18px;border-bottom:1px solid #e2e8f0;">
                $${total.toFixed(2)}
              </td>
              <td style="padding:18px;border-bottom:1px solid #e2e8f0;">
                $${paid.toFixed(2)}
              </td>
              <td style="padding:18px;border-bottom:1px solid #e2e8f0;">
                $${remaining.toFixed(2)}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div style="
        margin-top:28px;
        display:flex;
        justify-content:flex-end;
      ">
        <div style="
          width:310px;
          background:linear-gradient(135deg,#ecfeff,#eff6ff);
          border:1px solid #bfdbfe;
          border-radius:20px;
          padding:22px;
        ">
          <div style="display:flex;justify-content:space-between;margin-bottom:12px;">
            <span>المجموع</span>
            <strong>$${total.toFixed(2)}</strong>
          </div>

          <div style="display:flex;justify-content:space-between;margin-bottom:12px;">
            <span>المدفوع</span>
            <strong style="color:#16a34a;">$${paid.toFixed(2)}</strong>
          </div>

          <div style="
            display:flex;
            justify-content:space-between;
            padding-top:12px;
            border-top:1px solid #bfdbfe;
            font-size:20px;
          ">
            <span>المتبقي</span>
            <strong style="color:#dc2626;">$${remaining.toFixed(2)}</strong>
          </div>
        </div>
      </div>

      <div style="
        margin-top:60px;
        display:flex;
        justify-content:space-between;
        color:#64748b;
        font-size:13px;
      ">
        <span>Dental Lab Pro ©</span>
        <span>Laboratory Management System</span>
      </div>
    </div>
  `;

  document.body.appendChild(invoice);

  const canvas = await html2canvas(invoice, {
    scale: 2,
    backgroundColor: "#f8fafc"
  });

  const imgData = canvas.toDataURL("image/png");

  const { jsPDF } = window.jspdf;
  const pdf = new jsPDF("p", "mm", "a4");

  pdf.addImage(imgData, "PNG", 0, 0, 210, 297);
  pdf.save(`invoice_${inv.id}.pdf`);

  document.body.removeChild(invoice);
}

function toggleMenuSection(button) {
  const section = button.closest(".menu-section");
  section.classList.toggle("open");
}
async function loadActiveCases() {
  const t = translations[currentLang];

  const res = await fetch(`${API}/cases`);
  const cases = await res.json();

  const activeCases = cases.filter(c =>
    ["new", "in_progress", "ready"].includes(c.status || "new")
  );

  const list = document.getElementById("activeCasesList");

  if (!activeCases.length) {
    list.innerHTML = `<div class="item">لا يوجد أوامر نشطة حالياً</div>`;
    return;
  }

  list.innerHTML = activeCases.map(c => `
    <div class="item">
      <div class="patient-cell">
        <div class="patient-avatar">🦷</div>
        <div>
          <strong>${c.patient_name || "-"}</strong><br>
          👨‍⚕️ ${c.doctor_name || t.noDoctor}<br>
          🦷 ${c.work_type || "-"} — 🎨 ${c.shade || "-"} — عدد: ${c.teeth_count || 1}<br>
          📅 ${c.delivery_date ? new Date(c.delivery_date).toLocaleDateString() : "-"}<br>
          💰 $${Number(c.price || 0).toFixed(2)}<br>
          <span class="status-badge ${c.status || "new"}">
            ${t[c.status || "new"] || c.status || "new"}
          </span>
        </div>
      </div>
    </div>
  `).join("");
}
async function loadCompletedCases() {
  const t = translations[currentLang];

  const res = await fetch(`${API}/cases`);
  const cases = await res.json();

  const completedCases = cases.filter(c => c.status === "delivered");

  const list = document.getElementById("completedCasesList");

  if (!completedCases.length) {
    list.innerHTML = `<div class="item">لا يوجد أوامر مكتملة حالياً</div>`;
    return;
  }

  list.innerHTML = completedCases.map(c => `
    <div class="item">
      <div class="patient-cell">
        <div class="patient-avatar">✅</div>
        <div>
          <strong>${c.patient_name || "-"}</strong><br>
          👨‍⚕️ ${c.doctor_name || t.noDoctor}<br>
          🦷 ${c.work_type || "-"} — 🎨 ${c.shade || "-"} — عدد: ${c.teeth_count || 1}<br>
          📅 ${c.delivery_date ? new Date(c.delivery_date).toLocaleDateString() : "-"}<br>
          💰 $${Number(c.price || 0).toFixed(2)}<br>
          <span class="status-badge delivered">
            ${t.delivered}
          </span>
        </div>
      </div>
    </div>
  `).join("");
}
async function loadCancelledCases() {
  const t = translations[currentLang];

  const res = await fetch(`${API}/cases`);
  const cases = await res.json();

  const cancelledCases = cases.filter(c => c.status === "cancelled");

  const list = document.getElementById("cancelledCasesList");

  if (!cancelledCases.length) {
    list.innerHTML = `<div class="item">لا يوجد أوامر ملغاة حالياً</div>`;
    return;
  }

  list.innerHTML = cancelledCases.map(c => `
    <div class="item">
      <div class="patient-cell">
        <div class="patient-avatar">❌</div>
        <div>
          <strong>${c.patient_name || "-"}</strong><br>
          👨‍⚕️ ${c.doctor_name || t.noDoctor}<br>
          🦷 ${c.work_type || "-"} — 🎨 ${c.shade || "-"} — عدد: ${c.teeth_count || 1}<br>
          📅 ${c.delivery_date ? new Date(c.delivery_date).toLocaleDateString() : "-"}<br>
          💰 $${Number(c.price || 0).toFixed(2)}<br>
          <span class="status-badge cancelled">
            ${t.cancelled}
          </span>
        </div>
      </div>
    </div>
  `).join("");
}

async function loadSendCompleted() {
  const t = translations[currentLang];

  const res = await fetch(`${API}/cases`);
  const cases = await res.json();

  const readyCases = cases.filter(c => c.status === "ready");

  const list = document.getElementById("sendCompletedList");

  if (!readyCases.length) {
    list.innerHTML = `<div class="item">لا يوجد طلبات جاهزة للإرسال حالياً</div>`;
    return;
  }

  list.innerHTML = readyCases.map(c => `
    <div class="item">
      <div class="patient-cell">
        <div class="patient-avatar">📤</div>
        <div>
          <strong>${c.patient_name || "-"}</strong><br>
          👨‍⚕️ ${c.doctor_name || t.noDoctor}<br>
          🦷 ${c.work_type || "-"} — 🎨 ${c.shade || "-"} — عدد: ${c.teeth_count || 1}<br>
          📅 ${c.delivery_date ? new Date(c.delivery_date).toLocaleDateString() : "-"}<br>
          💰 $${Number(c.price || 0).toFixed(2)}<br>
          <span class="status-badge ready">${t.ready}</span><br>

          <button class="primary-btn" onclick="markCaseDelivered(${c.id})">
            تأكيد الإرسال / التسليم
          </button>
        </div>
      </div>
    </div>
  `).join("");
}

async function markCaseDelivered(id) {
  await updateCaseStatus(id, "delivered");
  loadSendCompleted();
  loadCases();
  loadCompletedCases();
}
// تحميل التجارب
async function loadTrials() {
  const list = document.getElementById("trialsList");

  const res = await fetch(`${API}/trials`);
  const trials = await res.json();

  if (!trials.length) {
    list.innerHTML = `<div class="item">لا يوجد تجارب حالياً</div>`;
    return;
  }

  list.innerHTML = trials.map(trial => `
    <div class="item">
      <div class="patient-cell">
        <div class="patient-avatar">📝</div>
        <div>
          <strong>${trial.patient_name || "-"}</strong><br>
          🧪 ${trial.trial_type || "-"}<br>
📅 ${trial.trial_date ? new Date(trial.trial_date).toLocaleDateString() : "-"}<br>
          <span class="status-badge ${trial.status === "delivered" ? "delivered" : "new"}">
            ${trial.status === "delivered" ? "مسلّمة" : "غير مسلّمة"}
          </span><br>

          📝 ${trial.notes || "-"}<br>

          ${
            trial.status !== "delivered"
              ? `<button class="primary-btn" onclick="markTrialDelivered(${trial.id})">تسليم</button>`
              : ""
          }

          <button class="danger" onclick="deleteTrial(${trial.id})">🗑 حذف</button>
        </div>
      </div>
    </div>
  `).join("");
}

// إضافة تجربة
async function addTrial() {
  const case_id = document.getElementById("trialCaseSelect")?.value || null;
  const patient_name = document.getElementById("trialPatientName").value.trim();
  const trial_type = document.getElementById("trialType").value.trim();
  const trial_date = document.getElementById("trialDate").value || null;
  const status = document.getElementById("trialStatus").value;
  const notes = document.getElementById("trialNotes").value.trim();

  if (!patient_name || !trial_type) {
    alert("اكتب اسم المريض ونوع التجربة");
    return;
  }

  await fetch(`${API}/trials`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      case_id,
      patient_name,
      trial_type,
      trial_date,
      status,
      notes
    })
  });

  clearTrialForm();
  loadTrials();
}
// تفريغ الفورم
function clearTrialForm() {
  document.getElementById("trialPatientName").value = "";
  document.getElementById("trialType").value = "";
  document.getElementById("trialDate").value = "";
  document.getElementById("trialStatus").value = "pending";
  document.getElementById("trialNotes").value = "";
}

// تسليم التجربة
async function markTrialDelivered(id) {
  await fetch(`${API}/trials/${id}/delivered`, {
    method: "PUT"
  });

  loadTrials();
}

// حذف
async function deleteTrial(id) {
  if (!confirm("حذف التجربة؟")) return;

  await fetch(`${API}/trials/${id}`, {
    method: "DELETE"
  });

  loadTrials();
}
async function loadCasesForTrials() {
  const res = await fetch(`${API}/cases`);
  const cases = await res.json();

  const select = document.getElementById("trialCaseSelect");

  select.innerHTML = `
    <option value="">-- اختر الحالة --</option>
    ${cases.map(c => `
      <option value="${c.id}">
        ${c.patient_name} - ${c.work_type} (#${c.id})
      </option>
    `).join("")}
  `;
}
async function loadPendingTrials() {
  const res = await fetch(`${API}/trials`);
  const trials = await res.json();

  const pending = trials.filter(t => t.status !== "delivered");

  const list = document.getElementById("pendingTrialsList");

  if (!pending.length) {
    list.innerHTML = `<div class="item">لا يوجد تجارب غير مسلّمة حالياً</div>`;
    return;
  }

  list.innerHTML = pending.map(trial => `
    <div class="item">
      <div class="patient-cell">
        <div class="patient-avatar">📭</div>
        <div>
          <strong>${trial.patient_name || trial.case_patient_name || "-"}</strong><br>
          👨‍⚕️ ${trial.doctor_name || "-"}<br>
          🦷 ${trial.work_type || "-"}<br>
          🧪 ${trial.trial_type || "-"}<br>
          📅 ${trial.trial_date ? new Date(trial.trial_date).toLocaleDateString() : "-"}<br>
          📝 ${trial.notes || "-"}<br>
          <span class="status-badge new">غير مسلّمة</span><br>

          <button class="primary-btn" onclick="markTrialDelivered(${trial.id}); setTimeout(loadPendingTrials, 300);">
            تسليم
          </button>
        </div>
      </div>
    </div>
  `).join("");
}
async function loadTrialExit() {
  const res = await fetch(`${API}/trials`);
  const trials = await res.json();

  const pending = trials.filter(t => t.status !== "delivered");
  const list = document.getElementById("trialExitList");

  if (!pending.length) {
    list.innerHTML = `<div class="item">لا يوجد تجارب بحاجة للخروج</div>`;
    return;
  }

  list.innerHTML = pending.map(trial => `
    <div class="item">
      <div class="patient-cell">
        <div class="patient-avatar">🚪</div>
        <div>
          <strong>${trial.patient_name || trial.case_patient_name || "-"}</strong><br>
          👨‍⚕️ ${trial.doctor_name || "-"}<br>
          🦷 ${trial.work_type || "-"}<br>
          🧪 ${trial.trial_type || "-"}<br>
          📅 ${trial.trial_date ? new Date(trial.trial_date).toLocaleDateString() : "-"}<br>
          📝 ${trial.notes || "-"}<br>
          <span class="status-badge new">غير مسلّمة</span><br><br>

          <button class="primary-btn" onclick="exitTrial(${trial.id})">
            تسجيل خروج تجربة
          </button>
        </div>
      </div>
    </div>
  `).join("");
}

async function exitTrial(id) {
  await fetch(`${API}/trials/${id}/delivered`, {
    method: "PUT"
  });
async function loadDoctorsForDentureReport() {
  const res = await fetch(`${API}/doctors`);
  const doctors = await res.json();

  const select = document.getElementById("dentureDoctorFilter");
  if (!select) return;

  select.innerHTML =
    `<option value="">كل الأطباء</option>` +
    doctors.map(d => `<option value="${d.id}">${d.name}</option>`).join("");
}

async function loadDentureReport() {
  const from = document.getElementById("dentureFromDate").value;
  const to = document.getElementById("dentureToDate").value;
  const doctorId = document.getElementById("dentureDoctorFilter").value;

  const res = await fetch(`${API}/cases`);
  let cases = await res.json();

  cases = cases.filter(c => {
    const work = (c.work_type || "").toLowerCase();
    return work.includes("denture") || work.includes("طقم") || work.includes("أسنان");
  });

  if (from) {
    cases = cases.filter(c => c.delivery_date && c.delivery_date.slice(0, 10) >= from);
  }

  if (to) {
    cases = cases.filter(c => c.delivery_date && c.delivery_date.slice(0, 10) <= to);
  }

  if (doctorId) {
    cases = cases.filter(c => String(c.doctor_id) === String(doctorId));
  }

  const list = document.getElementById("dentureReportResult");

  if (!cases.length) {
    list.innerHTML = `<div class="item">لا توجد نتائج</div>`;
    return;
  }

  const totalTeeth = cases.reduce((sum, c) => sum + Number(c.teeth_count || 0), 0);
  const totalMoney = cases.reduce((sum, c) => sum + Number(c.price || 0), 0);

  list.innerHTML = `
    <div class="cards">
      <div class="card"><span>عدد الطلبات</span><strong>${cases.length}</strong></div>
      <div class="card"><span>عدد الأسنان</span><strong>${totalTeeth}</strong></div>
      <div class="card"><span>الإجمالي</span><strong>$${totalMoney.toFixed(2)}</strong></div>
    </div>

    <div class="table-wrap">
      <table class="pro-table">
        <thead>
          <tr>
            <th>المريض</th>
            <th>الطبيب</th>
            <th>نوع العمل</th>
            <th>عدد الأسنان</th>
            <th>التسليم</th>
            <th>السعر</th>
            <th>الحالة</th>
          </tr>
        </thead>
        <tbody>
          ${cases.map(c => `
            <tr>
              <td>${c.patient_name || "-"}</td>
              <td>${c.doctor_name || "-"}</td>
              <td>${c.work_type || "-"}</td>
              <td>${c.teeth_count || 1}</td>
              <td>${c.delivery_date ? new Date(c.delivery_date).toLocaleDateString() : "-"}</td>
              <td class="money">$${Number(c.price || 0).toFixed(2)}</td>
              <td><span class="status-badge ${c.status || "new"}">${c.status || "new"}</span></td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;
}
  loadTrialExit();
  loadTrials();
  loadPendingTrials();
}
async function loadDoctorsForRptReport() {
  const res = await fetch(`${API}/doctors`);
  const doctors = await res.json();

  const select = document.getElementById("rptDoctorFilter");
  if (!select) return;

  select.innerHTML =
    `<option value="">كل الأطباء</option>` +
    doctors.map(d => `<option value="${d.id}">${d.name}</option>`).join("");
}

async function loadRptReport() {
  const from = document.getElementById("rptFromDate").value;
  const to = document.getElementById("rptToDate").value;
  const doctorId = document.getElementById("rptDoctorFilter").value;

  const res = await fetch(`${API}/cases`);
  let cases = await res.json();

  cases = cases.filter(c => {
    const work = (c.work_type || "").toLowerCase();
    const notes = (c.notes || "").toLowerCase();

    return (
      work.includes("rpt") ||
      notes.includes("rpt") ||
      work.includes("repair") ||
      work.includes("إصلاح") ||
      work.includes("تصليح")
    );
  });

  if (from) {
    cases = cases.filter(c => c.delivery_date && c.delivery_date.slice(0, 10) >= from);
  }

  if (to) {
    cases = cases.filter(c => c.delivery_date && c.delivery_date.slice(0, 10) <= to);
  }

  if (doctorId) {
    cases = cases.filter(c => String(c.doctor_id) === String(doctorId));
  }

  const list = document.getElementById("rptReportResult");

  if (!cases.length) {
    list.innerHTML = `<div class="item">لا توجد نتائج</div>`;
    return;
  }

  const totalCases = cases.length;
  const totalTeeth = cases.reduce((sum, c) => sum + Number(c.teeth_count || 0), 0);
  const totalMoney = cases.reduce((sum, c) => sum + Number(c.price || 0), 0);

  list.innerHTML = `
    <div class="cards">
      <div class="card"><span>عدد أعمال RPT</span><strong>${totalCases}</strong></div>
      <div class="card"><span>عدد الأسنان</span><strong>${totalTeeth}</strong></div>
      <div class="card"><span>الإجمالي</span><strong>$${totalMoney.toFixed(2)}</strong></div>
    </div>

    <div class="table-wrap">
      <table class="pro-table">
        <thead>
          <tr>
            <th>المريض</th>
            <th>الطبيب</th>
            <th>نوع العمل</th>
            <th>Shade</th>
            <th>عدد الأسنان</th>
            <th>التسليم</th>
            <th>السعر</th>
            <th>الحالة</th>
          </tr>
        </thead>
        <tbody>
          ${cases.map(c => `
            <tr>
              <td>${c.patient_name || "-"}</td>
              <td>${c.doctor_name || "-"}</td>
              <td>${c.work_type || "-"}</td>
              <td>${c.shade || "-"}</td>
              <td>${c.teeth_count || 1}</td>
              <td>${c.delivery_date ? new Date(c.delivery_date).toLocaleDateString() : "-"}</td>
              <td class="money">$${Number(c.price || 0).toFixed(2)}</td>
              <td><span class="status-badge ${c.status || "new"}">${c.status || "new"}</span></td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;
}
async function loadPaymentsPage() {
  const t = translations[currentLang];

  const res = await fetch(`${API}/invoices`);
  const invoices = await res.json();

  const unpaid = invoices.filter(inv => inv.status !== "paid");

  const list = document.getElementById("paymentsList");

  if (!unpaid.length) {
    list.innerHTML = `<div class="item">لا يوجد فواتير بحاجة لدفع</div>`;
    return;
  }

  list.innerHTML = unpaid.map(inv => {
    const total = Number(inv.total || 0);
    const paid = Number(inv.paid || 0);
    const remaining = Math.max(total - paid, 0);

    return `
      <div class="item invoice-item">
        <div>
          <strong>${inv.patient_name || "-"}</strong><br>
          🦷 ${inv.work_type || "-"}<br>
          👨‍⚕️ ${inv.doctor_name || t.noDoctor}
        </div>

        <div>
          المجموع: $${total.toFixed(2)}<br>
          المدفوع: $${paid.toFixed(2)}<br>
          المتبقي: $${remaining.toFixed(2)}
        </div>

        <input id="paymentAmount_${inv.id}" type="number" placeholder="قيمة الدفعة" />

        <button class="primary-btn" onclick="payInvoiceFromPage(${inv.id})">
          دفع
        </button>
      </div>
    `;
  }).join("");
}

async function payInvoiceFromPage(invoiceId) {
  const amount = document.getElementById(`paymentAmount_${invoiceId}`).value;

  if (!amount || Number(amount) <= 0) {
    alert("أدخل قيمة الدفعة");
    return;
  }

  const res = await fetch(`${API}/invoices/${invoiceId}/add-payment`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ amount: Number(amount) })
  });

  const data = await res.json();

  if (!res.ok) {
    alert(data.message || "فشل تسجيل الدفعة");
    return;
  }

  loadPaymentsPage();
  loadInvoices();
}
async function loadCollectionsPage() {
  const t = translations[currentLang];

  const res = await fetch(`${API}/invoices`);
  const invoices = await res.json();

  const paidInvoices = invoices.filter(inv => inv.status === "paid");

  const list = document.getElementById("collectionsList");

  if (!paidInvoices.length) {
    list.innerHTML = `<div class="item">لا يوجد فواتير محصّلة حالياً</div>`;
    return;
  }

  const totalCollected = paidInvoices.reduce(
    (sum, inv) => sum + Number(inv.paid || 0),
    0
  );

  list.innerHTML = `
    <div class="cards">
      <div class="card">
        <span>عدد الفواتير المحصّلة</span>
        <strong>${paidInvoices.length}</strong>
      </div>

      <div class="card">
        <span>إجمالي التحصيل</span>
        <strong>$${totalCollected.toFixed(2)}</strong>
      </div>

      <div class="card">
        <span>الحالة</span>
        <strong>Paid</strong>
      </div>
    </div>

    <div class="table-wrap">
      <table class="pro-table">
        <thead>
          <tr>
            <th>المريض</th>
            <th>الطبيب</th>
            <th>نوع العمل</th>
            <th>المجموع</th>
            <th>المدفوع</th>
            <th>الحالة</th>
          </tr>
        </thead>
        <tbody>
          ${paidInvoices.map(inv => `
            <tr>
              <td>${inv.patient_name || "-"}</td>
              <td>${inv.doctor_name || t.noDoctor}</td>
              <td>${inv.work_type || "-"}</td>
              <td class="money">$${Number(inv.total || 0).toFixed(2)}</td>
              <td class="money">$${Number(inv.paid || 0).toFixed(2)}</td>
              <td>
                <span class="invoice-status paid">
                  ${t.paidStatus || "Paid"}
                </span>
              </td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;
}
async function loadCurrentMovementsPage() {
  const t = translations[currentLang];

  const res = await fetch(`${API}/invoices`);
  const invoices = await res.json();

  const list = document.getElementById("currentMovementsList");

  if (!invoices.length) {
    list.innerHTML = `<div class="item">لا يوجد حركات حالية</div>`;
    return;
  }

  const total = invoices.reduce((sum, inv) => sum + Number(inv.total || 0), 0);
  const paid = invoices.reduce((sum, inv) => sum + Number(inv.paid || 0), 0);
  const remaining = Math.max(total - paid, 0);

  list.innerHTML = `
    <div class="cards">
      <div class="card">
        <span>إجمالي الفواتير</span>
        <strong>$${total.toFixed(2)}</strong>
      </div>

      <div class="card">
        <span>إجمالي المدفوع</span>
        <strong>$${paid.toFixed(2)}</strong>
      </div>

      <div class="card">
        <span>إجمالي المتبقي</span>
        <strong>$${remaining.toFixed(2)}</strong>
      </div>
    </div>

    <div class="table-wrap">
      <table class="pro-table">
        <thead>
          <tr>
            <th>رقم</th>
            <th>المريض</th>
            <th>الطبيب</th>
            <th>العمل</th>
            <th>المجموع</th>
            <th>المدفوع</th>
            <th>المتبقي</th>
            <th>الحالة</th>
          </tr>
        </thead>

        <tbody>
          ${invoices.map(inv => {
            const invTotal = Number(inv.total || 0);
            const invPaid = Number(inv.paid || 0);
            const invRemaining = Math.max(invTotal - invPaid, 0);

            const statusClass =
              inv.status === "paid"
                ? "paid"
                : inv.status === "partial"
                ? "partial"
                : "unpaid";

            const statusText =
              inv.status === "paid"
                ? (t.paidStatus || "مدفوعة")
                : inv.status === "partial"
                ? (t.partialStatus || "جزئية")
                : (t.unpaidStatus || "غير مدفوعة");

            return `
              <tr>
                <td>#${inv.id}</td>
                <td>${inv.patient_name || "-"}</td>
                <td>${inv.doctor_name || t.noDoctor}</td>
                <td>${inv.work_type || "-"}</td>
                <td class="money">$${invTotal.toFixed(2)}</td>
                <td class="money">$${invPaid.toFixed(2)}</td>
                <td class="money">$${invRemaining.toFixed(2)}</td>
                <td>
                  <span class="invoice-status ${statusClass}">
                    ${statusText}
                  </span>
                </td>
              </tr>
            `;
          }).join("")}
        </tbody>
      </table>
    </div>
  `;
}
async function loadCurrentLedgerPage() {
  const t = translations[currentLang];

  const res = await fetch(`${API}/invoices`);
  const invoices = await res.json();

  const list = document.getElementById("currentLedgerList");

  if (!invoices.length) {
    list.innerHTML = `<div class="item">لا يوجد سجل حالي</div>`;
    return;
  }

  list.innerHTML = `
    <div class="table-wrap">
      <table class="pro-table">
        <thead>
          <tr>
            <th>رقم الفاتورة</th>
            <th>المريض</th>
            <th>الطبيب</th>
            <th>نوع العمل</th>
            <th>المجموع</th>
            <th>المدفوع</th>
            <th>المتبقي</th>
            <th>الحالة</th>
            <th>التاريخ</th>
          </tr>
        </thead>

        <tbody>
          ${invoices.map(inv => {
            const total = Number(inv.total || 0);
            const paid = Number(inv.paid || 0);
            const remaining = Math.max(total - paid, 0);

            const statusClass =
              inv.status === "paid"
                ? "paid"
                : inv.status === "partial"
                ? "partial"
                : "unpaid";

            const statusText =
              inv.status === "paid"
                ? (t.paidStatus || "مدفوعة")
                : inv.status === "partial"
                ? (t.partialStatus || "جزئية")
                : (t.unpaidStatus || "غير مدفوعة");

            return `
              <tr>
                <td>#${inv.id}</td>
                <td>${inv.patient_name || "-"}</td>
                <td>${inv.doctor_name || t.noDoctor}</td>
                <td>${inv.work_type || "-"}</td>
                <td class="money">$${total.toFixed(2)}</td>
                <td class="money">$${paid.toFixed(2)}</td>
                <td class="money">$${remaining.toFixed(2)}</td>
                <td><span class="invoice-status ${statusClass}">${statusText}</span></td>
                <td>${inv.created_at ? new Date(inv.created_at).toLocaleDateString() : "-"}</td>
              </tr>
            `;
          }).join("")}
        </tbody>
      </table>
    </div>
  `;
}
async function loadClinics() {
  const res = await fetch(`${API}/clinics`);
  const clinics = await res.json();

  const list = document.getElementById("clinicsList");

  if (!clinics.length) {
    list.innerHTML = `<div class="item">لا يوجد عيادات حالياً</div>`;
    return;
  }

  list.innerHTML = clinics.map(c => `
    <div class="item">
      <strong>${c.name}</strong><br>
      📞 ${c.phone || "-"}<br>
      📍 ${c.address || "-"}<br>
      <button class="danger" onclick="deleteClinic(${c.id})">🗑 حذف</button>
    </div>
  `).join("");
}

async function addClinic() {
  const name = document.getElementById("clinicNameInput").value.trim();
  const phone = document.getElementById("clinicPhoneInput").value.trim();
  const address = document.getElementById("clinicAddressInput").value.trim();

  if (!name) {
    alert("اكتب اسم العيادة");
    return;
  }

  await fetch(`${API}/clinics`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, phone, address })
  });

  document.getElementById("clinicNameInput").value = "";
  document.getElementById("clinicPhoneInput").value = "";
  document.getElementById("clinicAddressInput").value = "";

  loadClinics();
}

async function deleteClinic(id) {
  if (!confirm("حذف العيادة؟")) return;

  await fetch(`${API}/clinics/${id}`, {
    method: "DELETE"
  });

  loadClinics();
}
async function loadClinicsForDoctors() {
  const res = await fetch(`${API}/clinics`);
  const clinics = await res.json();

  const select = document.getElementById("doctorClinicSelect");

  select.innerHTML = `
    <option value="">بدون</option>
    ${clinics.map(c => `<option value="${c.id}">${c.name}</option>`).join("")}
  `;
}
async function loadTechnicians() {
  const res = await fetch(`${API}/technicians`);
  const technicians = await res.json();

  const list = document.getElementById("techniciansList");

  if (!technicians.length) {
    list.innerHTML = `<div class="item">لا يوجد فنيين حالياً</div>`;
    return;
  }

  list.innerHTML = technicians.map(t => `
    <div class="item">
      <strong>${t.name}</strong><br>
      📞 ${t.phone || "-"}<br>
      🛠 ${t.specialty || "-"}<br>
      <button class="danger" onclick="deleteTechnician(${t.id})">🗑 حذف</button>
    </div>
  `).join("");
}

async function addTechnician() {
  const name = document.getElementById("technicianNameInput").value.trim();
  const phone = document.getElementById("technicianPhoneInput").value.trim();
  const specialty = document.getElementById("technicianSpecialtyInput").value.trim();

  if (!name) {
    alert("اكتب اسم الفني");
    return;
  }

  await fetch(`${API}/technicians`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, phone, specialty })
  });

  document.getElementById("technicianNameInput").value = "";
  document.getElementById("technicianPhoneInput").value = "";
  document.getElementById("technicianSpecialtyInput").value = "";

  loadTechnicians();
}

async function deleteTechnician(id) {
  if (!confirm("حذف الفني؟")) return;

  await fetch(`${API}/technicians/${id}`, {
    method: "DELETE"
  });

  loadTechnicians();
}
async function loadArtificialTeeth() {
  const res = await fetch(`${API}/artificial-teeth`);
  const items = await res.json();

  const list = document.getElementById("artificialTeethList");

  if (!items.length) {
    list.innerHTML = `<div class="item">لا يوجد أسنان اصطناعية حالياً</div>`;
    return;
  }

  list.innerHTML = items.map(item => `
    <div class="item">
      <strong>${item.name}</strong><br>
      🦷 النوع: ${item.type || "-"}<br>
      🎨 اللون: ${item.shade || "-"}<br>
      🧱 المادة: ${item.material || "-"}<br>
      💰 $${Number(item.price || 0).toFixed(2)}<br>
      📝 ${item.notes || "-"}<br>
      <button class="danger" onclick="deleteArtificialTooth(${item.id})">🗑 حذف</button>
    </div>
  `).join("");
}

async function addArtificialTooth() {
  const name = document.getElementById("artificialToothName").value.trim();
  const type = document.getElementById("artificialToothType").value.trim();
  const shade = document.getElementById("artificialToothShade").value.trim();
  const material = document.getElementById("artificialToothMaterial").value.trim();
  const price = document.getElementById("artificialToothPrice").value || 0;
  const notes = document.getElementById("artificialToothNotes").value.trim();

  if (!name) {
    alert("اكتب اسم الصنف");
    return;
  }

  await fetch(`${API}/artificial-teeth`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, type, shade, material, price, notes })
  });

  document.getElementById("artificialToothName").value = "";
  document.getElementById("artificialToothType").value = "";
  document.getElementById("artificialToothShade").value = "";
  document.getElementById("artificialToothMaterial").value = "";
  document.getElementById("artificialToothPrice").value = "";
  document.getElementById("artificialToothNotes").value = "";

  loadArtificialTeeth();
}

async function deleteArtificialTooth(id) {
  if (!confirm("حذف الصنف؟")) return;

  await fetch(`${API}/artificial-teeth/${id}`, {
    method: "DELETE"
  });

  loadArtificialTeeth();
}
async function loadShades() {
  const res = await fetch(`${API}/shades`);
  const shades = await res.json();

  const list = document.getElementById("shadesList");

  if (!shades.length) {
    list.innerHTML = `<div class="item">لا يوجد ألوان حالياً</div>`;
    return;
  }

  list.innerHTML = shades.map(s => `
    <div class="item">
      <strong>🎨 ${s.code}</strong><br>
      الاسم: ${s.name || "-"}<br>
      التصنيف: ${s.category || "-"}<br>
      📝 ${s.notes || "-"}<br>
      <button class="danger" onclick="deleteShade(${s.id})">🗑 حذف</button>
    </div>
  `).join("");
}

async function addShade() {
  const code = document.getElementById("shadeCode").value.trim();
  const name = document.getElementById("shadeName").value.trim();
  const category = document.getElementById("shadeCategory").value.trim();
  const notes = document.getElementById("shadeNotes").value.trim();

  if (!code) {
    alert("اكتب كود اللون");
    return;
  }

  await fetch(`${API}/shades`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ code, name, category, notes })
  });

  document.getElementById("shadeCode").value = "";
  document.getElementById("shadeName").value = "";
  document.getElementById("shadeCategory").value = "";
  document.getElementById("shadeNotes").value = "";

  loadShades();
}

async function deleteShade(id) {
  if (!confirm("حذف اللون؟")) return;

  await fetch(`${API}/shades/${id}`, {
    method: "DELETE"
  });

  loadShades();
}
async function loadTrialTypes() {
  const res = await fetch(`${API}/trial-types`);
  const types = await res.json();

  const list = document.getElementById("trialTypesList");

  if (!types.length) {
    list.innerHTML = `<div class="item">لا يوجد أنواع تجربة حالياً</div>`;
    return;
  }

  list.innerHTML = types.map(t => `
    <div class="item">
      <strong>🔬 ${t.name}</strong><br>
      الكود: ${t.code || "-"}<br>
      📝 ${t.description || "-"}<br>
      <button class="danger" onclick="deleteTrialType(${t.id})">🗑 حذف</button>
    </div>
  `).join("");
}

async function addTrialType() {
  const name = document.getElementById("trialTypeName").value.trim();
  const code = document.getElementById("trialTypeCode").value.trim();
  const description = document.getElementById("trialTypeDescription").value.trim();

  if (!name) {
    alert("اكتب اسم نوع التجربة");
    return;
  }

  await fetch(`${API}/trial-types`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, code, description })
  });

  document.getElementById("trialTypeName").value = "";
  document.getElementById("trialTypeCode").value = "";
  document.getElementById("trialTypeDescription").value = "";

  loadTrialTypes();
}

async function deleteTrialType(id) {
  if (!confirm("حذف نوع التجربة؟")) return;

  await fetch(`${API}/trial-types/${id}`, {
    method: "DELETE"
  });

  loadTrialTypes();
}

async function loadExternalLabs() {
  const res = await fetch(`${API}/external-labs`);
  const labs = await res.json();

  const list = document.getElementById("externalLabsList");

  if (!labs.length) {
    list.innerHTML = `<div class="item">لا يوجد مختبرات خارجية حالياً</div>`;
    return;
  }

  list.innerHTML = labs.map(lab => `
    <div class="item">
      <strong>🧪 ${lab.name}</strong><br>
      📞 ${lab.phone || "-"}<br>
      🛠 ${lab.specialty || "-"}<br>
      📍 ${lab.address || "-"}<br>
      📝 ${lab.notes || "-"}<br>
      <button class="danger" onclick="deleteExternalLab(${lab.id})">🗑 حذف</button>
    </div>
  `).join("");
}

async function addExternalLab() {
  const name = document.getElementById("externalLabName").value.trim();
  const phone = document.getElementById("externalLabPhone").value.trim();
  const specialty = document.getElementById("externalLabSpecialty").value.trim();
  const address = document.getElementById("externalLabAddress").value.trim();
  const notes = document.getElementById("externalLabNotes").value.trim();

  if (!name) {
    alert("اكتب اسم المختبر");
    return;
  }

  await fetch(`${API}/external-labs`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, phone, specialty, address, notes })
  });

  document.getElementById("externalLabName").value = "";
  document.getElementById("externalLabPhone").value = "";
  document.getElementById("externalLabSpecialty").value = "";
  document.getElementById("externalLabAddress").value = "";
  document.getElementById("externalLabNotes").value = "";

  loadExternalLabs();
}

async function deleteExternalLab(id) {
  if (!confirm("حذف المختبر؟")) return;

  await fetch(`${API}/external-labs/${id}`, {
    method: "DELETE"
  });

  loadExternalLabs();
}
async function loadPriceList() {
  const res = await fetch(`${API}/price-list`);
  const items = await res.json();

  const list = document.getElementById("priceListItems");

  if (!items.length) {
    list.innerHTML = `<div class="item">لا يوجد أسعار حالياً</div>`;
    return;
  }

  list.innerHTML = items.map(item => `
    <div class="item">
      <strong>💲 ${item.item_name}</strong><br>
      التصنيف: ${item.category || "-"}<br>
      السعر: <span class="money">$${Number(item.price || 0).toFixed(2)}</span><br>
      📝 ${item.notes || "-"}<br>
      <button class="danger" onclick="deletePriceItem(${item.id})">🗑 حذف</button>
    </div>
  `).join("");
}

async function addPriceItem() {
  const item_name = document.getElementById("priceItemName").value.trim();
  const category = document.getElementById("priceCategory").value.trim();
  const price = document.getElementById("priceValue").value || 0;
  const notes = document.getElementById("priceNotes").value.trim();

  if (!item_name) {
    alert("اكتب اسم الخدمة أو الصنف");
    return;
  }

  await fetch(`${API}/price-list`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ item_name, category, price, notes })
  });

  document.getElementById("priceItemName").value = "";
  document.getElementById("priceCategory").value = "";
  document.getElementById("priceValue").value = "";
  document.getElementById("priceNotes").value = "";

  loadPriceList();
}

async function deletePriceItem(id) {
  if (!confirm("حذف السعر؟")) return;

  await fetch(`${API}/price-list/${id}`, {
    method: "DELETE"
  });

  loadPriceList();
}
async function loadDentureCustomizations() {
  const res = await fetch(`${API}/denture-customizations`);
  const items = await res.json();

  const list = document.getElementById("dentureCustomizationsList");

  if (!items.length) {
    list.innerHTML = `<div class="item">لا يوجد تخصيصات أطقم حالياً</div>`;
    return;
  }

  list.innerHTML = items.map(item => `
    <div class="item">
      <strong>🧩 ${item.name}</strong><br>
      النوع: ${item.type || "-"}<br>
      المادة: ${item.material || "-"}<br>
      اللون: ${item.shade || "-"}<br>
      📝 ${item.notes || "-"}<br>
      <button class="danger" onclick="deleteDentureCustomization(${item.id})">🗑 حذف</button>
    </div>
  `).join("");
}

async function addDentureCustomization() {
  const name = document.getElementById("dentureCustomizationName").value.trim();
  const type = document.getElementById("dentureCustomizationType").value.trim();
  const material = document.getElementById("dentureCustomizationMaterial").value.trim();
  const shade = document.getElementById("dentureCustomizationShade").value.trim();
  const notes = document.getElementById("dentureCustomizationNotes").value.trim();

  if (!name) {
    alert("اكتب اسم التخصيص");
    return;
  }

  await fetch(`${API}/denture-customizations`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, type, material, shade, notes })
  });

  document.getElementById("dentureCustomizationName").value = "";
  document.getElementById("dentureCustomizationType").value = "";
  document.getElementById("dentureCustomizationMaterial").value = "";
  document.getElementById("dentureCustomizationShade").value = "";
  document.getElementById("dentureCustomizationNotes").value = "";

  loadDentureCustomizations();
}

async function deleteDentureCustomization(id) {
  if (!confirm("حذف التخصيص؟")) return;

  await fetch(`${API}/denture-customizations/${id}`, {
    method: "DELETE"
  });

  loadDentureCustomizations();
}
async function loadMaterials() {
  const res = await fetch(`${API}/materials`);
  const materials = await res.json();

  const list = document.getElementById("materialsList");

  if (!materials.length) {
    list.innerHTML = `<div class="item">لا يوجد مواد حالياً</div>`;
    return;
  }

  list.innerHTML = materials.map(m => `
    <div class="item">
      <strong>🧱 ${m.name}</strong><br>
      التصنيف: ${m.category || "-"}<br>
      الوحدة: ${m.unit || "-"}<br>
      الكمية: ${Number(m.quantity || 0).toFixed(2)}<br>
      📝 ${m.notes || "-"}<br>
      <button class="danger" onclick="deleteMaterial(${m.id})">🗑 حذف</button>
    </div>
  `).join("");
}

async function addMaterial() {
  const name = document.getElementById("materialName").value.trim();
  const category = document.getElementById("materialCategory").value.trim();
  const unit = document.getElementById("materialUnit").value.trim();
  const quantity = document.getElementById("materialQuantity").value || 0;
  const notes = document.getElementById("materialNotes").value.trim();

  if (!name) {
    alert("اكتب اسم المادة");
    return;
  }

  await fetch(`${API}/materials`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, category, unit, quantity, notes })
  });

  document.getElementById("materialName").value = "";
  document.getElementById("materialCategory").value = "";
  document.getElementById("materialUnit").value = "";
  document.getElementById("materialQuantity").value = "";
  document.getElementById("materialNotes").value = "";

  loadMaterials();
}

async function deleteMaterial(id) {
  if (!confirm("حذف المادة؟")) return;

  await fetch(`${API}/materials/${id}`, {
    method: "DELETE"
  });

  loadMaterials();
}
async function loadBankAccounts() {
  const res = await fetch(`${API}/bank-accounts`);
  const accounts = await res.json();

  const list = document.getElementById("bankAccountsList");

  if (!accounts.length) {
    list.innerHTML = `<div class="item">لا يوجد حسابات بنكية حالياً</div>`;
    return;
  }

  list.innerHTML = accounts.map(a => `
    <div class="item">
      <strong>🏦 ${a.bank_name}</strong><br>
      اسم الحساب: ${a.account_name || "-"}<br>
      رقم الحساب: ${a.account_number || "-"}<br>
      IBAN: ${a.iban || "-"}<br>
      الرصيد: <span class="money">$${Number(a.balance || 0).toFixed(2)}</span><br>
      📝 ${a.notes || "-"}<br>
      <button class="danger" onclick="deleteBankAccount(${a.id})">🗑 حذف</button>
    </div>
  `).join("");
}

async function addBankAccount() {
  const bank_name = document.getElementById("bankName").value.trim();
  const account_name = document.getElementById("accountName").value.trim();
  const account_number = document.getElementById("accountNumber").value.trim();
  const iban = document.getElementById("iban").value.trim();
  const balance = document.getElementById("bankBalance").value || 0;
  const notes = document.getElementById("bankNotes").value.trim();

  if (!bank_name) {
    alert("اكتب اسم البنك");
    return;
  }

  await fetch(`${API}/bank-accounts`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      bank_name,
      account_name,
      account_number,
      iban,
      balance,
      notes
    })
  });

  document.getElementById("bankName").value = "";
  document.getElementById("accountName").value = "";
  document.getElementById("accountNumber").value = "";
  document.getElementById("iban").value = "";
  document.getElementById("bankBalance").value = "";
  document.getElementById("bankNotes").value = "";

  loadBankAccounts();
}

async function deleteBankAccount(id) {
  if (!confirm("حذف الحساب البنكي؟")) return;

  await fetch(`${API}/bank-accounts/${id}`, {
    method: "DELETE"
  });

  loadBankAccounts();
}
async function loadMaterialsForDMA() {
  const res = await fetch(`${API}/materials`);
  const materials = await res.json();

  const select = document.getElementById("dmaMaterialSelect");
  if (!select) return;

  select.innerHTML =
    `<option value="">اختر المادة</option>` +
    materials.map(m => `
      <option value="${m.id}">
        ${m.name} ${m.unit ? `(${m.unit})` : ""}
      </option>
    `).join("");
}

async function loadDentureMaterialAssignments() {
  const res = await fetch(`${API}/denture-material-assignments`);
  const items = await res.json();

  const list = document.getElementById("dentureMaterialAssignmentsList");

  if (!items.length) {
    list.innerHTML = `<div class="item">لا يوجد ربط مواد حالياً</div>`;
    return;
  }

  list.innerHTML = items.map(item => `
    <div class="item">
      <strong>🦷 ${item.denture_name}</strong><br>
      المادة: ${item.material_name || "-"} ${item.material_unit ? `(${item.material_unit})` : ""}<br>
      الكمية: ${Number(item.quantity || 0).toFixed(2)}<br>
      📝 ${item.notes || "-"}<br>
      <button class="danger" onclick="deleteDentureMaterialAssignment(${item.id})">🗑 حذف</button>
    </div>
  `).join("");
}

async function addDentureMaterialAssignment() {
  const denture_name = document.getElementById("dmaDentureName").value.trim();
  const material_id = document.getElementById("dmaMaterialSelect").value;
  const quantity = document.getElementById("dmaQuantity").value || 1;
  const notes = document.getElementById("dmaNotes").value.trim();

  if (!denture_name) {
    alert("اكتب اسم الطقم");
    return;
  }

  await fetch(`${API}/denture-material-assignments`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ denture_name, material_id, quantity, notes })
  });

  document.getElementById("dmaDentureName").value = "";
  document.getElementById("dmaMaterialSelect").value = "";
  document.getElementById("dmaQuantity").value = 1;
  document.getElementById("dmaNotes").value = "";

  loadDentureMaterialAssignments();
}

async function deleteDentureMaterialAssignment(id) {
  if (!confirm("حذف الربط؟")) return;

  await fetch(`${API}/denture-material-assignments/${id}`, {
    method: "DELETE"
  });

  loadDentureMaterialAssignments();
}
async function loadRptReasons() {
  const res = await fetch(`${API}/rpt-reasons`);
  const reasons = await res.json();

  const list = document.getElementById("rptReasonsList");

  if (!reasons.length) {
    list.innerHTML = `<div class="item">لا يوجد أسباب RPT حالياً</div>`;
    return;
  }

  list.innerHTML = reasons.map(r => `
    <div class="item">
      <strong>📑 ${r.reason}</strong><br>
      التصنيف: ${r.category || "-"}<br>
      📝 ${r.notes || "-"}<br>
      <button class="danger" onclick="deleteRptReason(${r.id})">🗑 حذف</button>
    </div>
  `).join("");
}

async function addRptReason() {
  const reason = document.getElementById("rptReasonInput").value.trim();
  const category = document.getElementById("rptReasonCategory").value.trim();
  const notes = document.getElementById("rptReasonNotes").value.trim();

  if (!reason) {
    alert("اكتب سبب RPT");
    return;
  }

  await fetch(`${API}/rpt-reasons`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ reason, category, notes })
  });

  document.getElementById("rptReasonInput").value = "";
  document.getElementById("rptReasonCategory").value = "";
  document.getElementById("rptReasonNotes").value = "";

  loadRptReasons();
}

async function deleteRptReason(id) {
  if (!confirm("حذف السبب؟")) return;

  await fetch(`${API}/rpt-reasons/${id}`, {
    method: "DELETE"
  });

  loadRptReasons();
}
async function loadWarehouses() {
  const res = await fetch(`${API}/warehouses`);
  const warehouses = await res.json();

  const list = document.getElementById("warehousesList");

  if (!warehouses.length) {
    list.innerHTML = `<div class="item">لا يوجد مستودعات حالياً</div>`;
    return;
  }

  list.innerHTML = warehouses.map(w => `
    <div class="item">
      <strong>🏢 ${w.name}</strong><br>
      📍 الموقع: ${w.location || "-"}<br>
      👤 المسؤول: ${w.manager_name || "-"}<br>
      📝 ${w.notes || "-"}<br>
      <button class="danger" onclick="deleteWarehouse(${w.id})">🗑 حذف</button>
    </div>
  `).join("");
}

async function addWarehouse() {
  const name = document.getElementById("warehouseName").value.trim();
  const location = document.getElementById("warehouseLocation").value.trim();
  const manager_name = document.getElementById("warehouseManager").value.trim();
  const notes = document.getElementById("warehouseNotes").value.trim();

  if (!name) {
    alert("اكتب اسم المستودع");
    return;
  }

  await fetch(`${API}/warehouses`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, location, manager_name, notes })
  });

  document.getElementById("warehouseName").value = "";
  document.getElementById("warehouseLocation").value = "";
  document.getElementById("warehouseManager").value = "";
  document.getElementById("warehouseNotes").value = "";

  loadWarehouses();
}

async function deleteWarehouse(id) {
  if (!confirm("حذف المستودع؟")) return;

  await fetch(`${API}/warehouses/${id}`, {
    method: "DELETE"
  });

  loadWarehouses();
}
async function loadInventoryGroups() {
  const res = await fetch(`${API}/inventory-groups`);
  const groups = await res.json();

  const list = document.getElementById("inventoryGroupsList");

  if (!groups.length) {
    list.innerHTML = `<div class="item">لا يوجد مجموعات مخزون حالياً</div>`;
    return;
  }

  list.innerHTML = groups.map(g => `
    <div class="item">
      <strong>📦 ${g.name}</strong><br>
      الكود: ${g.code || "-"}<br>
      📝 ${g.description || "-"}<br>
      <button class="danger" onclick="deleteInventoryGroup(${g.id})">🗑 حذف</button>
    </div>
  `).join("");
}

async function addInventoryGroup() {
  const name = document.getElementById("inventoryGroupName").value.trim();
  const code = document.getElementById("inventoryGroupCode").value.trim();
  const description = document.getElementById("inventoryGroupDescription").value.trim();

  if (!name) {
    alert("اكتب اسم المجموعة");
    return;
  }

  await fetch(`${API}/inventory-groups`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, code, description })
  });

  document.getElementById("inventoryGroupName").value = "";
  document.getElementById("inventoryGroupCode").value = "";
  document.getElementById("inventoryGroupDescription").value = "";

  loadInventoryGroups();
}

async function deleteInventoryGroup(id) {
  if (!confirm("حذف المجموعة؟")) return;

  await fetch(`${API}/inventory-groups/${id}`, {
    method: "DELETE"
  });

  loadInventoryGroups();
}
async function loadInventoryDeliveryOptions() {
  const warehousesRes = await fetch(`${API}/warehouses`);
  const warehouses = await warehousesRes.json();

  const materialsRes = await fetch(`${API}/materials`);
  const materials = await materialsRes.json();

  const warehouseSelect = document.getElementById("deliveryWarehouseSelect");
  const materialSelect = document.getElementById("deliveryMaterialSelect");

  if (warehouseSelect) {
    warehouseSelect.innerHTML =
      `<option value="">اختر المستودع</option>` +
      warehouses.map(w => `<option value="${w.id}">${w.name}</option>`).join("");
  }

  if (materialSelect) {
    materialSelect.innerHTML =
      `<option value="">اختر المادة</option>` +
      materials.map(m => `
        <option value="${m.id}">
          ${m.name} ${m.unit ? `(${m.unit})` : ""}
        </option>
      `).join("");
  }
}

async function loadInventoryDeliveries() {
  const res = await fetch(`${API}/inventory-deliveries`);
  const deliveries = await res.json();

  const list = document.getElementById("inventoryDeliveriesList");

  if (!deliveries.length) {
    list.innerHTML = `<div class="item">لا يوجد عمليات تسليم مخزون حالياً</div>`;
    return;
  }

  list.innerHTML = deliveries.map(d => `
    <div class="item">
      <strong>📤 ${d.material_name || "-"}</strong><br>
      المستودع: ${d.warehouse_name || "-"}<br>
      الكمية: ${Number(d.quantity || 0).toFixed(2)} ${d.material_unit || ""}<br>
      المستلم: ${d.delivered_to || "-"}<br>
      التاريخ: ${d.delivery_date ? new Date(d.delivery_date).toLocaleDateString() : "-"}<br>
      📝 ${d.notes || "-"}<br>
      <button class="danger" onclick="deleteInventoryDelivery(${d.id})">🗑 حذف</button>
    </div>
  `).join("");
}

async function addInventoryDelivery() {
  const warehouse_id = document.getElementById("deliveryWarehouseSelect").value;
  const material_id = document.getElementById("deliveryMaterialSelect").value;
  const quantity = document.getElementById("deliveryQuantity").value || 0;
  const delivered_to = document.getElementById("deliveredTo").value.trim();
  const delivery_date = document.getElementById("inventoryDeliveryDate").value || null;
  const notes = document.getElementById("inventoryDeliveryNotes").value.trim();

  if (!warehouse_id || !material_id || Number(quantity) <= 0) {
    alert("اختر المستودع والمادة وأدخل الكمية");
    return;
  }

  await fetch(`${API}/inventory-deliveries`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      warehouse_id,
      material_id,
      quantity,
      delivered_to,
      delivery_date,
      notes
    })
  });

  document.getElementById("deliveryWarehouseSelect").value = "";
  document.getElementById("deliveryMaterialSelect").value = "";
  document.getElementById("deliveryQuantity").value = "";
  document.getElementById("deliveredTo").value = "";
  document.getElementById("inventoryDeliveryDate").value = "";
  document.getElementById("inventoryDeliveryNotes").value = "";

  loadInventoryDeliveries();
}

async function deleteInventoryDelivery(id) {
  if (!confirm("حذف عملية التسليم؟")) return;

  await fetch(`${API}/inventory-deliveries/${id}`, {
    method: "DELETE"
  });

  loadInventoryDeliveries();
}
async function loadInventoryTransactionOptions() {
  const warehousesRes = await fetch(`${API}/warehouses`);
  const warehouses = await warehousesRes.json();

  const materialsRes = await fetch(`${API}/materials`);
  const materials = await materialsRes.json();

  const warehouseSelect = document.getElementById("transactionWarehouseSelect");
  const materialSelect = document.getElementById("transactionMaterialSelect");

  if (warehouseSelect) {
    warehouseSelect.innerHTML =
      `<option value="">اختر المستودع</option>` +
      warehouses.map(w => `<option value="${w.id}">${w.name}</option>`).join("");
  }

  if (materialSelect) {
    materialSelect.innerHTML =
      `<option value="">اختر المادة</option>` +
      materials.map(m => `
        <option value="${m.id}">
          ${m.name} ${m.unit ? `(${m.unit})` : ""}
        </option>
      `).join("");
  }
}

async function loadInventoryTransactions() {
  const res = await fetch(`${API}/inventory-transactions`);
  const transactions = await res.json();

  const list = document.getElementById("inventoryTransactionsList");

  if (!transactions.length) {
    list.innerHTML = `<div class="item">لا يوجد معاملات مخزون حالياً</div>`;
    return;
  }

  list.innerHTML = transactions.map(t => {
    const typeText =
      t.transaction_type === "in"
        ? "إدخال"
        : t.transaction_type === "out"
        ? "إخراج"
        : "تعديل";

    return `
      <div class="item">
        <strong>🔄 ${t.material_name || "-"}</strong><br>
        المستودع: ${t.warehouse_name || "-"}<br>
        النوع: ${typeText}<br>
        الكمية: ${Number(t.quantity || 0).toFixed(2)} ${t.material_unit || ""}<br>
        التاريخ: ${t.transaction_date ? new Date(t.transaction_date).toLocaleDateString() : "-"}<br>
        📝 ${t.notes || "-"}<br>
        <button class="danger" onclick="deleteInventoryTransaction(${t.id})">🗑 حذف</button>
      </div>
    `;
  }).join("");
}

async function addInventoryTransaction() {
  const warehouse_id = document.getElementById("transactionWarehouseSelect").value;
  const material_id = document.getElementById("transactionMaterialSelect").value;
  const transaction_type = document.getElementById("transactionType").value;
  const quantity = document.getElementById("transactionQuantity").value || 0;
  const transaction_date = document.getElementById("transactionDate").value || null;
  const notes = document.getElementById("transactionNotes").value.trim();

  if (!warehouse_id || !material_id || Number(quantity) <= 0) {
    alert("اختر المستودع والمادة وأدخل الكمية");
    return;
  }

  await fetch(`${API}/inventory-transactions`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      warehouse_id,
      material_id,
      transaction_type,
      quantity,
      transaction_date,
      notes
    })
  });

  document.getElementById("transactionWarehouseSelect").value = "";
  document.getElementById("transactionMaterialSelect").value = "";
  document.getElementById("transactionType").value = "in";
  document.getElementById("transactionQuantity").value = "";
  document.getElementById("transactionDate").value = "";
  document.getElementById("transactionNotes").value = "";

  loadInventoryTransactions();
}

async function deleteInventoryTransaction(id) {
  if (!confirm("حذف معاملة المخزون؟")) return;

  await fetch(`${API}/inventory-transactions/${id}`, {
    method: "DELETE"
  });

  loadInventoryTransactions();
}
async function loadInventoryDeliveryListPage() {
  const res = await fetch(`${API}/inventory-deliveries`);
  const deliveries = await res.json();

  const list = document.getElementById("inventoryDeliveryListResult");

  if (!deliveries.length) {
    list.innerHTML = `<div class="item">لا يوجد عمليات تسليم مخزون حالياً</div>`;
    return;
  }

  list.innerHTML = `
    <div class="table-wrap">
      <table class="pro-table">
        <thead>
          <tr>
            <th>المادة</th>
            <th>المستودع</th>
            <th>الكمية</th>
            <th>المستلم</th>
            <th>التاريخ</th>
            <th>ملاحظات</th>
            <th>إجراء</th>
          </tr>
        </thead>
        <tbody>
          ${deliveries.map(d => `
            <tr>
              <td>${d.material_name || "-"}</td>
              <td>${d.warehouse_name || "-"}</td>
              <td>${Number(d.quantity || 0).toFixed(2)} ${d.material_unit || ""}</td>
              <td>${d.delivered_to || "-"}</td>
              <td>${d.delivery_date ? new Date(d.delivery_date).toLocaleDateString() : "-"}</td>
              <td>${d.notes || "-"}</td>
              <td>
                <button class="danger" onclick="deleteInventoryDelivery(${d.id}); setTimeout(loadInventoryDeliveryListPage, 300);">
                  🗑 حذف
                </button>
              </td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;
}
async function loadWarehouseStatusPage() {
  const transactionsRes = await fetch(`${API}/inventory-transactions`);
  const transactions = await transactionsRes.json();

  const deliveriesRes = await fetch(`${API}/inventory-deliveries`);
  const deliveries = await deliveriesRes.json();

  const balances = {};

  transactions.forEach(t => {
    const key = `${t.warehouse_id || "none"}_${t.material_id || "none"}`;

    if (!balances[key]) {
      balances[key] = {
        warehouse: t.warehouse_name || "-",
        material: t.material_name || "-",
        unit: t.material_unit || "",
        inQty: 0,
        outQty: 0,
        deliveredQty: 0,
        adjustmentQty: 0
      };
    }

    const qty = Number(t.quantity || 0);

    if (t.transaction_type === "in") {
      balances[key].inQty += qty;
    } else if (t.transaction_type === "out") {
      balances[key].outQty += qty;
    } else if (t.transaction_type === "adjustment") {
      balances[key].adjustmentQty += qty;
    }
  });

  deliveries.forEach(d => {
    const key = `${d.warehouse_id || "none"}_${d.material_id || "none"}`;

    if (!balances[key]) {
      balances[key] = {
        warehouse: d.warehouse_name || "-",
        material: d.material_name || "-",
        unit: d.material_unit || "",
        inQty: 0,
        outQty: 0,
        deliveredQty: 0,
        adjustmentQty: 0
      };
    }

    balances[key].deliveredQty += Number(d.quantity || 0);
  });

  const rows = Object.values(balances);

  const list = document.getElementById("warehouseStatusResult");

  if (!rows.length) {
    list.innerHTML = `<div class="item">لا يوجد حركات مخزون حالياً</div>`;
    return;
  }

  list.innerHTML = `
    <div class="table-wrap">
      <table class="pro-table">
        <thead>
          <tr>
            <th>المستودع</th>
            <th>المادة</th>
            <th>إدخال</th>
            <th>إخراج</th>
            <th>تسليم</th>
            <th>تعديل</th>
            <th>الرصيد</th>
          </tr>
        </thead>
        <tbody>
          ${rows.map(r => {
            const balance = r.inQty - r.outQty - r.deliveredQty + r.adjustmentQty;

            return `
              <tr>
                <td>${r.warehouse}</td>
                <td>${r.material}</td>
                <td class="money">${r.inQty.toFixed(2)} ${r.unit}</td>
                <td>${r.outQty.toFixed(2)} ${r.unit}</td>
                <td>${r.deliveredQty.toFixed(2)} ${r.unit}</td>
                <td>${r.adjustmentQty.toFixed(2)} ${r.unit}</td>
                <td>
                  <span class="status-badge ${balance > 0 ? "ready" : "cancelled"}">
                    ${balance.toFixed(2)} ${r.unit}
                  </span>
                </td>
              </tr>
            `;
          }).join("")}
        </tbody>
      </table>
    </div>
  `;
}
async function loadInventoryTransactionsPage() {
  const res = await fetch(`${API}/inventory-transactions`);
  const transactions = await res.json();

  const list = document.getElementById("inventoryTransactionsPageList");

  if (!transactions.length) {
    list.innerHTML = `<div class="item">لا يوجد معاملات مخزون حالياً</div>`;
    return;
  }

  list.innerHTML = `
    <div class="table-wrap">
      <table class="pro-table">
        <thead>
          <tr>
            <th>المادة</th>
            <th>المستودع</th>
            <th>نوع المعاملة</th>
            <th>الكمية</th>
            <th>التاريخ</th>
            <th>ملاحظات</th>
            <th>إجراء</th>
          </tr>
        </thead>
        <tbody>
          ${transactions.map(t => {
            const typeText =
              t.transaction_type === "in"
                ? "إدخال"
                : t.transaction_type === "out"
                ? "إخراج"
                : "تعديل";

            const typeClass =
              t.transaction_type === "in"
                ? "ready"
                : t.transaction_type === "out"
                ? "cancelled"
                : "in_progress";

            return `
              <tr>
                <td>${t.material_name || "-"}</td>
                <td>${t.warehouse_name || "-"}</td>
                <td>
                  <span class="status-badge ${typeClass}">
                    ${typeText}
                  </span>
                </td>
                <td>${Number(t.quantity || 0).toFixed(2)} ${t.material_unit || ""}</td>
                <td>${t.transaction_date ? new Date(t.transaction_date).toLocaleDateString() : "-"}</td>
                <td>${t.notes || "-"}</td>
                <td>
                  <button class="danger" onclick="deleteInventoryTransaction(${t.id}); setTimeout(loadInventoryTransactionsPage, 300);">
                    🗑 حذف
                  </button>
                </td>
              </tr>
            `;
          }).join("")}
        </tbody>
      </table>
    </div>
  `;
}
async function loadWorkflowUnits() {
  const res = await fetch(`${API}/workflow-units`);
  const units = await res.json();

  const list = document.getElementById("workflowUnitsList");

  if (!units.length) {
    list.innerHTML = `<div class="item">لا يوجد وحدات حالياً</div>`;
    return;
  }

  list.innerHTML = units.map(u => `
    <div class="item">
      <strong>🏗 ${u.name}</strong><br>
      الكود: ${u.code || "-"}<br>
      📝 ${u.description || "-"}<br>
      <button class="danger" onclick="deleteWorkflowUnit(${u.id})">🗑 حذف</button>
    </div>
  `).join("");
}

async function addWorkflowUnit() {
  const name = document.getElementById("workflowUnitName").value.trim();
  const code = document.getElementById("workflowUnitCode").value.trim();
  const description = document.getElementById("workflowUnitDescription").value.trim();

  if (!name) {
    alert("اكتب اسم الوحدة");
    return;
  }

  await fetch(`${API}/workflow-units`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, code, description })
  });

  document.getElementById("workflowUnitName").value = "";
  document.getElementById("workflowUnitCode").value = "";
  document.getElementById("workflowUnitDescription").value = "";

  loadWorkflowUnits();
}

async function deleteWorkflowUnit(id) {
  if (!confirm("حذف الوحدة؟")) return;

  await fetch(`${API}/workflow-units/${id}`, {
    method: "DELETE"
  });

  loadWorkflowUnits();
}
async function loadWorkflowStageUnits() {
  const res = await fetch(`${API}/workflow-units`);
  const units = await res.json();

  const select = document.getElementById("workflowStageUnitSelect");
  if (!select) return;

  select.innerHTML =
    `<option value="">بدون وحدة</option>` +
    units.map(u => `<option value="${u.id}">${u.name}</option>`).join("");
}

async function loadWorkflowStages() {
  const res = await fetch(`${API}/workflow-stages`);
  const stages = await res.json();

  const list = document.getElementById("workflowStagesList");

  if (!stages.length) {
    list.innerHTML = `<div class="item">لا يوجد مراحل حالياً</div>`;
    return;
  }

  list.innerHTML = stages.map(s => `
    <div class="item">
      <strong>🛠 ${s.name}</strong><br>
      الكود: ${s.code || "-"}<br>
      الوحدة: ${s.unit_name || "-"}<br>
      الترتيب: ${s.sort_order || 0}<br>
      📝 ${s.description || "-"}<br>
      <button class="danger" onclick="deleteWorkflowStage(${s.id})">🗑 حذف</button>
    </div>
  `).join("");
}

async function addWorkflowStage() {
  const name = document.getElementById("workflowStageName").value.trim();
  const code = document.getElementById("workflowStageCode").value.trim();
  const unit_id = document.getElementById("workflowStageUnitSelect").value;
  const sort_order = document.getElementById("workflowStageOrder").value || 0;
  const description = document.getElementById("workflowStageDescription").value.trim();

  if (!name) {
    alert("اكتب اسم المرحلة");
    return;
  }

  await fetch(`${API}/workflow-stages`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, code, unit_id, sort_order, description })
  });

  document.getElementById("workflowStageName").value = "";
  document.getElementById("workflowStageCode").value = "";
  document.getElementById("workflowStageUnitSelect").value = "";
  document.getElementById("workflowStageOrder").value = "";
  document.getElementById("workflowStageDescription").value = "";

  loadWorkflowStages();
}

async function deleteWorkflowStage(id) {
  if (!confirm("حذف المرحلة؟")) return;

  await fetch(`${API}/workflow-stages/${id}`, {
    method: "DELETE"
  });

  loadWorkflowStages();
}
async function loadTechnicianUnitAssignmentOptions() {
  const techniciansRes = await fetch(`${API}/technicians`);
  const technicians = await techniciansRes.json();

  const unitsRes = await fetch(`${API}/workflow-units`);
  const units = await unitsRes.json();

  const technicianSelect = document.getElementById("assignmentTechnicianSelect");
  const unitSelect = document.getElementById("assignmentUnitSelect");

  if (technicianSelect) {
    technicianSelect.innerHTML =
      `<option value="">اختر الفني</option>` +
      technicians.map(t => `
        <option value="${t.id}">
          ${t.name} ${t.specialty ? `- ${t.specialty}` : ""}
        </option>
      `).join("");
  }

  if (unitSelect) {
    unitSelect.innerHTML =
      `<option value="">اختر الوحدة</option>` +
      units.map(u => `<option value="${u.id}">${u.name}</option>`).join("");
  }
}

async function loadTechnicianUnitAssignments() {
  const res = await fetch(`${API}/technician-unit-assignments`);
  const assignments = await res.json();

  const list = document.getElementById("technicianUnitAssignmentsList");

  if (!assignments.length) {
    list.innerHTML = `<div class="item">لا يوجد تخصيصات حالياً</div>`;
    return;
  }

  list.innerHTML = assignments.map(a => `
    <div class="item">
      <strong>👨‍🔧 ${a.technician_name || "-"}</strong><br>
      التخصص: ${a.technician_specialty || "-"}<br>
      الوحدة: ${a.unit_name || "-"}<br>
      📝 ${a.notes || "-"}<br>
      <button class="danger" onclick="deleteTechnicianUnitAssignment(${a.id})">🗑 حذف</button>
    </div>
  `).join("");
}

async function addTechnicianUnitAssignment() {
  const technician_id = document.getElementById("assignmentTechnicianSelect").value;
  const unit_id = document.getElementById("assignmentUnitSelect").value;
  const notes = document.getElementById("assignmentNotes").value.trim();

  if (!technician_id || !unit_id) {
    alert("اختر الفني والوحدة");
    return;
  }

  await fetch(`${API}/technician-unit-assignments`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ technician_id, unit_id, notes })
  });

  document.getElementById("assignmentTechnicianSelect").value = "";
  document.getElementById("assignmentUnitSelect").value = "";
  document.getElementById("assignmentNotes").value = "";

  loadTechnicianUnitAssignments();
}

async function deleteTechnicianUnitAssignment(id) {
  if (!confirm("حذف التخصيص؟")) return;

  await fetch(`${API}/technician-unit-assignments/${id}`, {
    method: "DELETE"
  });

  loadTechnicianUnitAssignments();
}
applyLanguage();
loadDoctors();
loadCases();
loadInvoiceCases();
loadInvoices();
loadActiveCases();
loadCompletedCases();
loadCancelledCases();
loadSendCompleted();
loadTrials();
loadPendingTrials();
