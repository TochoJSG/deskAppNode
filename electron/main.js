const { app, BrowserWindow, ipcMain } = require("electron");
const inventoryManager = require("../backend/inventoryManagerBase");
const path = require("path");
const fs = require("fs");

console.log("PRELOAD PATH:", path.join(__dirname, "preload.js"));

let mainWindow;
const filePath = path.join(__dirname, "../backend/data/products.json"); // lectura/escritura

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      enableRemoteModule: false,
      preload: path.join(__dirname, "preload.js"),
    },
  });

  if (process.env.NODE_ENV === "development") {
    mainWindow.loadURL("http://localhost:5173");
  } else {
    mainWindow.loadFile(path.join(__dirname, "../frontend/dist/index.html"));
  }
}

// App ready
app.whenReady().then(createWindow);

// Cerrar si no es macOS
app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});

// Volver a abrir en macOS
app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});

// IPC Handlers
ipcMain.handle("inventory:getAll", () => inventoryManager.getProducts());

ipcMain.handle("inventory:getById", (event, id) =>
  inventoryManager.getProductById(id)
);

ipcMain.handle("inventory:add", (event, product) =>
  inventoryManager.addProduct(product)
);

ipcMain.handle("inventory:update", (event, id, updatedProduct) =>
  inventoryManager.updateProduct(id, updatedProduct)
);

ipcMain.handle("inventory:delete", (event, id) =>
  inventoryManager.deleteProduct(id)
);

ipcMain.handle("inventory:writeSales", (event, sale) =>
  inventoryManager.writeSales(sale)
);

ipcMain.handle("inventory:terminaJornada",(event)=>
  inventoryManager.terminaJornada()
);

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

/**
 * const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const inventoryManager = require('./inventoryManager');

function createWindow() {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'), // Aquí va el puente
    }
  });

  win.loadFile('index.html');
}

app.whenReady().then(() => {
  createWindow();

  // Enlaces genéricos para el front
  ipcMain.handle('inventory:getAll', () => {
    return inventoryManager.getProducts();
  });

  ipcMain.handle('inventory:getById', (event, id) => {
    return inventoryManager.getProductById(id);
  });

  ipcMain.handle('inventory:add', (event, product) => {
    return inventoryManager.addProduct(product);
  });

  ipcMain.handle('inventory:update', (event, id, updatedProduct) => {
    return inventoryManager.updateProduct(id, updatedProduct);
  });

  ipcMain.handle('inventory:delete', (event, id) => {
    return inventoryManager.deleteProduct(id);
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

 */