/**
 * Codigo con las funciones comprobadas en terminal
 * https://Adming-Consulting.com
 */
//const mysql = require('promise-mysql');
//const {getConnection} = require('../electron/database');
const fs = require('fs');
const path = require('path');
const {getConnection} = require('../electron/database');

const filePath = path.join(__dirname, 'data', 'products.json');
//const filePath = './data/products.json';
const filePathSales = path.join(__dirname, 'data', 'sales.json'); 
//const database = path.join(__dirname, 'electron', 'database.js');

const readProducts = () => {
  const data = fs.readFileSync(filePath, 'utf8');
  return JSON.parse(data);
  //return data;
};
const readSales = () =>{
  const data = fs.readFileSync(filePathSales,'utf8');
  return JSON.parse(data);
};

const writeProducts = (products) => {
  fs.writeFileSync(filePath, JSON.stringify(products, null, 2));
};

const writeSales = (sale) =>{
  fs.writeFileSync(filePathSales, JSON.stringify(sale, null, 2));
};
const synthesizeSales = (sales)=>{
  const aggregatedSales = {};
  sales.forEach((item)=>{
    if(aggregatedSales[item.id]){
      aggregatedSales[item.id].quantity += item.quantity;
    }else{
      aggregatedSales[item.id] = { ...item};
    }
  });
  return Object.values(aggregatedSales);
};

/*const terminaJornada = async () => {
  const connectionPromise = connection.promise(); // usar versión con promesas

  try {
    const sales = readSales(); // registros JSON
    const synthesizedSales = synthesizeSales(sales);

    // Datos de la venta
    const idTransaccion = 'Compra_en_Tienda';
    const fecha = new Date();
    const status = 'COMPLETED';
    const clienteId = 2;
    const monto = synthesizedSales.reduce((acc, sale) => acc + sale.total, 0);
    const plataformaId = 2;
    const modoId = 1;
    const clientePaypal = 'no-aplica';

    //  Iniciar transacción
    await connectionPromise.beginTransaction();

    // Insertar venta
    const [ventaResult] = await connectionPromise.query(
      'CALL inserta_venta(?,?,?,?,?,?,?,?)',
      [idTransaccion, fecha, status, clienteId, monto, plataformaId, modoId, clientePaypal]
    );

    // Extraer idVenta del SP
    const idVenta = ventaResult[0][0].idVentaInsertada;

    if (!idVenta) {
      throw new Error("No se pudo obtener idVenta");
    }

    // Insertar detalles
    for (const sale of synthesizedSales) {
      const idSale = sale.id;
      const prodName = sale.name;
      const saleUP = sale.price;
      const quantitySold = sale.quantity;

      await connectionPromise.query(
        'CALL inserta_detalles_venta(?,?,?,?,?,?)',
        [idSale, idVenta, prodName, saleUP, quantitySold, idTransaccion]
      );
    }

    // Confirmar transacción
    await connectionPromise.commit();
    console.log("Jornada finalizada correctamente, idVenta:", idVenta);

  } catch (err) {
    // Revertir si hay error
    await connection.promise().rollback();
    console.error(" Error al finalizar jornada, rollback ejecutado:", err.message);
  }
};*/

const terminaJornada = () => {
  try {
    const sales = readSales(); // registros JSON de venta
    const synthesizedSales = synthesizeSales(sales);

    // Datos necesarios
    const idTransaccion = 'Compra_en_Tienda';
    const fecha = new Date(); // DATETIME completo
    const status = 'COMPLETED';
    const clienteId = 2;
    const monto = synthesizedSales.reduce((acc, sale) => acc + sale.total, 0);
    const plataformaId = 2;
    const modoId = 1;
    const clientePaypal = 'no-aplica';

    getConnection.query(   // Insertar venta
      'CALL inserta_venta(?,?,?,?,?,?,?,?)',
      [idTransaccion, fecha, status, clienteId, monto, plataformaId, modoId, clientePaypal],
      (err, ventaResult) => {
        if (err) {
          console.error(" Error al insertar venta:", err);
          return;
        }

        const idVenta = ventaResult[0][0].idVentaInsertada;
        if (!idVenta) {
          console.error(" No se pudo obtener idVenta");
          return;
        }

        if (synthesizedSales.length === 0) {
          console.log(" Jornada finalizada sin ventas, idVenta:", idVenta);
          return;
        }

        let pendientes = synthesizedSales.length;   // Insertar detalles (uno por uno)
        synthesizedSales.forEach(sale => {
          const idSale = sale.id;
          const prodName = sale.name;
          const saleUP = sale.price;
          const quantitySold = sale.quantity;

          getConnection.query(
            'CALL inserta_detalles_venta(?,?,?,?,?,?)',
            [idSale, idVenta, prodName, saleUP, quantitySold, idTransaccion],
            (errDetalle) => {
              if (errDetalle) {
                console.error("❌ Error al insertar detalle:", errDetalle);
                return;
              }
              pendientes--;
              if (pendientes === 0) {
                console.log("✅ Jornada finalizada correctamente, idVenta:", idVenta);
              }
            }
          );
        });
      }
    );
  } catch (err) {
    console.error(" Error inesperado en terminaJornada:", err);
  }
};

const getProducts = () => {
  return readProducts();
};

const getSales = () =>{
  return readSales();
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

module.exports = {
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