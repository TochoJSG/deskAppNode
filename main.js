const { app, BrowserWindow, ipcMain } = require("electron");//Node fuera de Navegador
const path = require("path");
const fs = require("fs");

let mainWindow;

app.whenReady().then(() => {
    mainWindow = new BrowserWindow({
        width: 900,
        height: 600,
        webPreferences: {
            nodeIntegration: false,
            contextIsolation: true,
            enableRemoteModule: false,
            preload: path.join(__dirname, "preload.js"), // Agrega un preload
        },
    });

    if (process.env.NODE_ENV === "development") {
        mainWindow.loadURL("http://localhost:5173");
    } else {
        mainWindow.loadFile(path.join(__dirname, "frontend", "dist", "index.html"));
    }
});

const filePath = path.join(__dirname, "backend/data/products.json");// Manejo de lectura y escritura

ipcMain.handle("leer-productos", () => {
    const data = fs.readFileSync(filePath, "utf-8");
    return JSON.parse(data);
});

ipcMain.handle("guardar-productos", (_, productos) => {
    fs.writeFileSync(filePath, JSON.stringify(productos, null, 2));
});


/*const { app, BrowserWindow, ipcMain } = require("electron");
const path = require('path');
const fs = require("fs");

let mainWindow;

app.whenReady().then(() => {
    mainWindow = new BrowserWindow({
        width: 800,
        height: 600,
        webPreferences: {
            nodeIntegration: true
        }
    });

    if(process.env.NODE_ENV === 'development'){// Carga app React en producción|desarrollo
        mainWindow.loadURL('http://localhost:5173'); // Puerto de Vite
    }else{
        mainWindow.loadFile(path.join(__dirname, 'frontend', 'dist', 'index.html'));
    }
});*/