const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("api", {
    leerProductos: () => ipcRenderer.invoke("leer-productos"),
    guardarProductos: (productos) => ipcRenderer.invoke("guardar-productos", productos),
});
