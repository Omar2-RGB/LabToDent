const { app, BrowserWindow } = require('electron');
const path = require('path');
const server = require('./server.js'); // استدعاء ملف السيرفر الخاص بك

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 800,
    title: "Dental Lab Pro",
    webPreferences: { nodeIntegration: true }
  });

  // بدلاً من رابط أونلاين، سيقرأ من السيرفر المحلي الذي يعمل الآن
  win.loadURL('https://labtodent.onrender.com'); 
}

app.whenReady().then(createWindow);
