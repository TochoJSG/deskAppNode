console.log(">>> PRELOAD CARGADO <<<");

const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('inventoryAPI', {
  getAll: () => ipcRenderer.invoke('inventory:getAll'),
  getById: (id) => ipcRenderer.invoke('inventory:getById', id),
  add: (product) => ipcRenderer.invoke('inventory:add', product),
  update: (id, updatedProduct) => ipcRenderer.invoke('inventory:update', id, updatedProduct),
  delete: (id) => ipcRenderer.invoke('inventory:delete', id),
  
  writeSales: (sale) => ipcRenderer.invoke('inventory:writeSales', sale), 
  terminaJornada: ()=> ipcRenderer.invoke('inventory:terminaJornada'),
  
  leerProductos: () => ipcRenderer.invoke("leer-productos"),
  guardarProductos: (productos) => ipcRenderer.invoke("guardar-productos", productos)
});