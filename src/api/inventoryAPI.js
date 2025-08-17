// Detecta si estamos en Electron
const isElectron = !!(window && window.inventoryAPI);

const api = {
  getAll: () => {
    if (isElectron) return window.inventoryAPI.getAll();
    return fetch("http://localhost:5000/api/busca").then(res => res.json());
  },
  getById: (id) => {
    if (isElectron) return window.inventoryAPI.getById(id);
    return fetch(`http://localhost:5000/api/busca-cb/${id}`).then(res => res.json());
  },
  add: (product) => {
    if (isElectron) return window.inventoryAPI.add(product);
    return fetch("http://localhost:5000/api/agrega", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product)
    }).then(res => res.json());
  },
  update: (id, updatedProduct) => {
    if (isElectron) return window.inventoryAPI.update(id, updatedProduct);
    return fetch('http://localhost:5000/api/actualiza', {
      //return fetch(`http://localhost:5000/products/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedProduct)
    }).then(res => res.json());
  },  
  delete: (id) => {
    if (isElectron) return window.inventoryAPI.delete(id);
    return fetch(`http://localhost:5000/api/products/elimina/${id}`, {
      method: "DELETE"
    }).then(res => res.json());
  },
  writeSales: (sale) => {
    if (isElectron) return window.inventoryAPI.writeSales(sale);
    return fetch(`http://localhost:5000/api/venta/${id}`, {
      method: "POST"
    }).then(res => res.json());
  },
  terminaJornada: () => {
    if (isElectron) return window.inventoryAPI.terminaJornada();
    return fetch('http://localhost:5000/api/terminaJornada', {
      method: "POST"
    }).then(res => res.json());
  },

};

export default api;