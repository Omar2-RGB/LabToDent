const API_URL = "https://labtodent.onrender.com/api";

const translations = {
  ar: {
    langButton: "English",
    eyebrow: "نظام مخابر الأسنان الذكي",
    title: "إدارة مخبر الأسنان من أول طلب حتى التسليم",
    subtitle: "نظام احترافي لإدارة الطلبات، الأطباء، الفواتير، المدفوعات، والتقارير.",
    stat1: "متابعة مستمرة",
    stat2: "لغتين",
    stat3: "فواتير جاهزة",
    loginTitle: "تسجيل الدخول",
    loginSub: "أدخل بياناتك للوصول للنظام",
    username: "اسم المستخدم",
    password: "كلمة المرور",
    loginBtn: "دخول",
    footer: "Dental Lab Pro — نظام إدارة مخابر الأسنان",
    serverError: "السيرفر غير شغال",
    loginFailed: "اسم المستخدم أو كلمة المرور غير صحيحة"
  },
  en: {
    langButton: "العربية",
    eyebrow: "Smart Dental Lab System",
    title: "Manage your dental lab from first case to delivery",
    subtitle: "A professional system for cases, doctors, invoices, payments, and reports.",
    stat1: "Live tracking",
    stat2: "Languages",
    stat3: "PDF invoices",
    loginTitle: "Sign In",
    loginSub: "Enter your credentials to access the system",
    username: "Username",
    password: "Password",
    loginBtn: "Login",
    footer: "Dental Lab Pro — Dental Laboratory Management System",
    serverError: "Server is not running",
    loginFailed: "Invalid username or password"
  }
};

let currentLang = localStorage.getItem("lang") || "ar";

function applyLanguage() {
  const t = translations[currentLang];

  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";

  document.getElementById("langBtn").textContent = t.langButton;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    el.textContent = t[key];
  });
}

document.getElementById("langBtn").addEventListener("click", () => {
  currentLang = currentLang === "ar" ? "en" : "ar";
  localStorage.setItem("lang", currentLang);
  applyLanguage();
});

applyLanguage();

document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;
  const errorMsg = document.getElementById("errorMsg");
  const btn = document.querySelector(".login-btn");

  errorMsg.textContent = "";
  btn.disabled = true;
  btn.style.opacity = "0.7";
  btn.style.cursor = "not-allowed";

  try {
    const res = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ username, password })
    });

    const data = await res.json();

    if (!res.ok) {
      errorMsg.textContent = data.message || translations[currentLang].loginFailed;
      return;
    }

    localStorage.setItem("token", data.token);
    window.location.href = "index.html";
  } catch (error) {
    errorMsg.textContent = translations[currentLang].serverError;
  } finally {
    btn.disabled = false;
    btn.style.opacity = "1";
    btn.style.cursor = "pointer";
  }
});