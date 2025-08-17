import fs from 'fs';
import path from 'path';
import express from 'express';
import cors from 'cors';
import { isUtf8 } from 'buffer';
import { exit } from 'process';
import getConnection from '../electron/database.js';
import inventoryManager from './inventoryManager.js';

// Para reemplazar __dirname
import { fileURLToPath } from 'url';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Ruta del archivo de productos
const filePath = path.join(__dirname, 'data', 'products.json');
const filePathSales = path.join(__dirname,'data','sales.json');

const router = express.Router();

router.use(cors());
router.use(express.json());

router.get('/productos', (req, res) => {
    const data = fs.readFileSync(filePath, 'utf-8');
    res.send(data);
});

router.get('/busca', (req, res) => {
    res.sendFile(filePath);
});

router.get('/producto', (req, res) => {
    const product = inventoryManager.getProductByName(parseInt(req.name));
    res.json(product || { error: 'Producto no encontrado' });
});

router.get('/productoById', (req, res) => {
    const product = inventoryManager.getProductById(parseInt(req.id));
    res.json(product || { error: 'Producto no encontrado' });
});

router.get('/buscar', (req, res) => {
    if (fs.existsSync(filePath)) {
        const data = fs.readFileSync(filePath, 'utf-8');
        const producto = JSON.parse(data);
        res.json(producto);
    } else {
        res.status(404).json("Archivo no hallado");
    }
});

router.post('/agrega', (req, res) => {
    const { name, price, quantity, barcode } = req.body;
    if (!name || !price || !quantity || !barcode) {
        return res.status(400).json({ error: 'Todos los campos son obligatorios' });
    }
    try {
        let products = [];

        if (fs.existsSync(filePath)) {
            const data = fs.readFileSync(filePath, 'utf8');
            products = JSON.parse(data);
        }
        const newProduct = {
            id: products.length ? products[products.length - 1].id + 1 : 1,
            name,
            price,
            quantity,
            barcode
        };
        products.push(newProduct);
        fs.writeFileSync(filePath, JSON.stringify(products, null, 2));
        res.json({ message: 'Producto agregado correctamente', product: newProduct });
    } catch (error) {
        res.status(500).json({ error: 'Error al guardar el producto' });
    }
});

router.post('/venta', (req, res) => {
    const { id, name, price, quantity } = req.body;
    if (!id || !name || !price || !quantity) {
        return res.status(400).json({ error: 'Todos los campos son obligatorios' });
    }
    try {
        let venta = [];
        if (fs.existsSync(filePathSales)) {
            const data = fs.readFileSync(filePathSales, 'utf8');
            venta = JSON.parse(data);
        }
        const newSale = {
            id,
            name,
            price,
            quantity
        };
        venta.push(newSale);
        fs.writeFileSync(filePathSales, JSON.stringify(venta, null, 2));
        res.json({ message: 'Venta registrada correctamente', sale: newSale });
    } catch (error) {
        res.status(500).json({ error: 'Error al guardar la Venta' });
    }
});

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

router.post('/terminaJornada', (req, res) => {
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
  
      // Insertar venta
      getConnection.query(
        'CALL inserta_venta(?,?,?,?,?,?,?,?)',
        [idTransaccion, fecha, status, clienteId, monto, plataformaId, modoId, clientePaypal],
        (err, ventaResult) => {
        if (err) {
            console.error(" Error al insertar venta:", err);
            return res.status(500).send("Error al insertar venta");
        }
  
        const idVenta = ventaResult[0][0].idVentaInsertada;
        if (!idVenta) {
            return res.status(500).send("No se pudo obtener idVenta");
        }
        
        // Insertar detalles (uno por uno)
        let pendientes = synthesizedSales.length;
        if  (pendientes === 0) {
            return res.json({ success: true, idVenta });
        }
  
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
                  return res.status(500).send("Error al insertar detalles");
                }
  
                pendientes--;
                if (pendientes === 0) {
                  console.log("✅ Jornada finalizada correctamente, idVenta:", idVenta);
                  res.json({ success: true, idVenta });
                }
              }
            );
          });
        }
      );
    } catch (err) {
      console.error(" Error inesperado en terminaJornada:", err);
      res.status(500).send("Error inesperado");
    }
});
  

router.put('/actualizar', (req, res) => {
    try {
        const { idBusq, nameProd, price, quantity } = req.body;
        if ([idBusq, nameProd, price, quantity].some(v => !v && v !== 0)) {
            return res.status(400).json({ error: 'Todos los campos son obligatorios' });
        }
        const priceNum = Number(price);
        const qtyNum = Number(quantity);
        if (Number.isNaN(priceNum) || Number.isNaN(qtyNum)) {
            return res.status(400).json({ error: 'Precio y cantidad deben ser números válidos' });
        }
        if (!fs.existsSync(filePath)) {
            return res.status(404).json({ error: 'No existe el archivo de datos' });
        }
        const raw = fs.readFileSync(filePath, 'utf8') || '[]';
        const products = JSON.parse(raw);
        if (!Array.isArray(products)) {
            return res.status(500).json({ error: 'El archivo JSON no contiene un array válido' });
        }
        const idx = products.findIndex(p => String(p.id).trim() === String(idBusq).trim());
        if (idx === -1) {
            return res.status(404).json({ error: `El producto ${idBusq} no existe` });
        }
        const updated = {
            ...products[idx],
            id: products[idx].id,
            nameProd,
            price: priceNum,
            quantity: qtyNum
        };

        products[idx] = updated;
        fs.writeFileSync(filePath, JSON.stringify(products, null, 2), 'utf8');
        return res.json({ ok: true, producto: updated });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ error: 'Error al guardar el producto' });
    }
});

router.post('/agregar', (req, res) => {
    const newProduct = inventoryManager.addProduct(req.body.name, parseFloat(req.body.price), parseInt(req.body.quantity));
    res.json({ mensaje: 'Producto agregado', producto: newProduct });
});

router.put('/editar', (req, res) => {
    const { idBusq, nameProd, price, quantity } = req.body;

    const fileContent = fs.readFileSync(filePath, 'utf-8');
    const products = JSON.parse(fileContent);
    const index = products.findIndex(product => Number(product.id) === Number(idBusq));

    if (index !== -1) {
        products[index] = {
            id: parseInt(idBusq),
            nameProd,
            price: parseFloat(price),
            quantity: parseInt(quantity)
        };
        fs.writeFileSync(filePath, JSON.stringify(products, null, 2), 'utf-8');
        return res.json({ message: 'Actualizado con éxito', producto: products[index] });
    } else {
        return res.status(404).json({ error: 'No se pudo actualizar' });
    }
});

router.delete('/elimina', (req, res) => {
    const { idBusq } = req.body;

    const fileContent = fs.readFileSync(filePath, 'utf-8');
    const products = JSON.parse(fileContent);
    const index = products.findIndex(product => Number(product.id) === Number(idBusq));

    if (index !== -1) {
        const newProducts = products.filter(prod => Number(prod.id) !== Number(idBusq));
        fs.writeFileSync(filePath, JSON.stringify(newProducts, null, 2), 'utf-8');
        return res.json({ message: 'Eliminado exitosamente' });
    } else {
        return res.status(404).json({ error: 'No se pudo eliminar producto' });
    }
});

router.delete('/eliminar', (req, res) => {
    try {
        const { idBusq } = req.body;
        if (!idBusq) {
            return res.status(400).json({ error: 'idBusq es obligatorio' });
        }

        if (!fs.existsSync(filePath)) {
            return res.status(404).json({ error: 'No existe el archivo de datos' });
        }

        const raw = fs.readFileSync(filePath, 'utf8') || '[]';
        const products = JSON.parse(raw);

        const idx = products.findIndex(p => String(p.id).trim() === String(idBusq).trim());
        if (idx === -1) {
            return res.status(404).json({ error: `El producto ${idBusq} no existe` });
        }

        const newProducts = products.filter((_, i) => i !== idx);
        fs.writeFileSync(filePath, JSON.stringify(newProducts, null, 2), 'utf8');
        return res.json({ ok: true, message: 'Eliminado exitosamente' });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ error: 'Error al eliminar el producto' });
    }
});

router.put('/editarByName', (req, res) => {
    const { nameProd, price, quantity } = req.body;
    const result = inventoryManager.updateProductByName(nameProd, {
        nameProd,
        price: parseFloat(price),
        quantity: parseInt(quantity)
    });
    return res.json(result);
});

router.get('/busca-cb/:cb', (req, res) => {
    const cb = Number(req.params.cb);
    if (fs.existsSync(filePath)) {
        const data = fs.readFileSync(filePath, 'utf-8');
        const productos = JSON.parse(data);

        const productoEncontrado = productos.find(producto => producto.barcode === cb);
        if (productoEncontrado) {
            return res.send({ productoEncontrado });
        }
    }
    res.status(400).json({ message: "Producto no hallado" });
});

// Exportar como ESM
export default router;
