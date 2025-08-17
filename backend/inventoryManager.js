/**
 * Codigo con las funciones comprobadas en terminal
 * https://Adming-Consulting.com
 */
/*const fs = require('fs');
const path = require('path');*/
import fs from 'fs';
import path from 'path';

/*const filePath = path.join(__dirname, 'data', 'products.json');
//const filePath = './data/products.json';*/
// Para reemplazar __dirname
import { fileURLToPath } from 'url';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Ruta del archivo de productos
const filePath = path.join(__dirname, 'data', 'products.json');

const readProducts = () => {
  const data = fs.readFileSync(filePath, 'utf8');
  return JSON.parse(data);
  //return data;
};


const writeProducts = (products) => {
  fs.writeFileSync(filePath, JSON.stringify(products, null, 2));
};

const getProducts = () => {
  return readProducts();
};

const getProductById = (id) => {
  const products = readProducts();
  return products.find(product => product.id === id);
};
const getProductByName = (name) => {
  const products = readProducts();
  return products.find(product => product.name === name);
};
const addProduct = (product) => {
  const products = readProducts();
  product.id = products.length? products[products.length-1].id + 1 : 1;
  products.push(product);
  writeProducts(products);
  return product;
};

const updateProduct = (id, updatedProduct) => {
  const products = readProducts();
  const index = products.findIndex(product => product.id === id);
  if (index !== -1) {
    products[index] = { id, ...updatedProduct };
    writeProducts(products);
    return products[index];
  } else {
    return null;
  }
};

const updateProductByName = (name, updatedProduct) => {
  const products = readProducts();
  const index = products.findIndex(product => product.name === name);
  if(index !== -1) {
    products[index] = { id, ...updatedProduct };
    writeProducts(products);
    return products[index];
  } else {
    return null;
  }
};

const deleteProduct = (id) => {
  let products = readProducts();
  const product = products.find(product => product.id === id);
  if (product) {
    products = products.filter(product => product.id !== id);
    writeProducts(products);
    return product;
  } else {
    return null;
  }
};
const deleteProductByName = (id) => {
  let products = readProducts();
  const product = products.find(product => product.id === id);
  if (product) {
    products = products.filter(product => product.id !== id);
    writeProducts(products);
    return product;
  } else {
    return null;
  }
};

export default {
  readProducts,
  getProducts,
  getProductById,
  getProductByName,
  addProduct,
  updateProduct,
  deleteProduct,
  updateProductByName,
  deleteProductByName
};