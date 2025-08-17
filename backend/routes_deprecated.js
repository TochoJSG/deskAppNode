//const fs = require('fs');
import fs from 'fs';
//const path = require('path');
import path from 'path';
//const express = require('express');
import express from 'express';
//const cors = require('cors');
import cors from 'cors';


const router = express.Router();

//const filePath = path.join(__dirname, 'data', 'products.json');
const filePath = './data/products.json';
//const inventoryManager = require('./inventoryManager');//Backend
//const { isUtf8 } = require('buffer');
//const { exit } = require('process');
import { isUtf8 } from 'buffer';
import { exit } from 'process';

router.use(cors());
router.use(express.json());

router.get('/productos',(req,res)=>{
    //return inventoryManager.getProducts();
    return fs.readFileSync(filePath);
});

router.get('/busca',(req,res)=>{//Cambiar metodo
    res.sendFile(filePath);
});

router.get('/producto',(req,res)=>{
    const product = inventoryManager.getProductByName(parseInt(req.name));
    res.json(product || { error: 'Producto no encontrado' });
    //console.log(product || 'Producto no encontrado');
});

router.get('/productoById',(req,res)=>{
    const product = inventoryManager.getProductById(parseInt(req.id));
    res.json(product || { error: 'Producto no encontrado' });
    //console.log(product || 'Producto no encontrado');
});

router.get('/buscar',(req,res)=>{
    const producto = [];
    if(fs.existsSync(filePath) ){
        const data = fs.readFileSync(filePath,'utf-8');
        producto = JSON.parse(data);
        return producto;
    }else{ res.status(404).json("Arrchivo no hayado"); return }
});

router.post('/agrega', (req, res)=>{
    const { name, price, quantity, barcode } = req.body;

    if(!name || !price || !quantity || !barcode) return res.status(400).json({ error: 'Todos los campos son obligatorios' });
    
    try{// Leer productos actuales
        let products = [];
        
        if(fs.existsSync(filePath) ){
            const data = fs.readFileSync(filePath, 'utf8');
            products = JSON.parse(data);
        }
        const newProduct = {// Asignar un ID único
            id: products.length ? products[products.length-1].id+1 : 1,
            name,
            price,
            quantity,
            barcode
        };
        products.push(newProduct);// Agregar el nuevo producto
        fs.writeFileSync(filePath, JSON.stringify(products, null, 2));// Guardar el archivo actualizado; movi parametros
        res.json({ message: 'Producto agregado correctamente', product: newProduct });
        }catch(error){
            //console.error("Error al guardar el producto:", error);
            res.status(500).json({ error: 'Error al guardar el producto' });
    }//icacls backend\data\products.json /grant Everyone:F /T
});

router.put('/actualiza', (req, res)=>{
    const { idBusq, name, price, quantity } = req.body;//(parseInt(id), { name, price:parseFloat(price), quantity:parseInt(quantity) })
    
    if(!idBusq || !name || !price || !quantity ){   return res.status(400).json({ error: 'Todos los campos son obligatorios' }); }
    if(isNaN(price) || isNaN(quantity)){    return res.status(400).json({ error: 'Precio y cantidad deben ser números válidos' }); }

    try{// Leer productos actuales
        let products = [];
        if(fs.existsSync(filePath) ){
            let data = fs.readFileSync(filePath, 'utf8');
            products = JSON.parse(data);
            if(!Array.isArray(products)){ return res.status(500).json({ error: 'El archivo JSON no contiene un array válido' }); }
        }else{ return res.status(404).json({ error:' No existe el archivo de datos'}) }
        ///let index = -1;
        //let index = products.forEach( (product)=>{ if(Number(product.id) === Number(id)){ index=-1; exit; }else{ index=id; exit; } });
        let index = products.findIndex(product => Number(product.id) === Number(idBusq));

        if(index === -1){   return res.status(400).json({ error:' El Producto No exite ' + idBusq + '=' + index})   }//Aqui cae
        const updated = {
            ...products[index],
            id:products[index].idBusq,
            name:name,
            price:price,
            quantity:quantity,
        };
        //products[index] = updated;
        /*const updated = {
            id:idBusq,
            name:nameProd,
            price:price,
            quantity:quantity
        };*/
        
        //let productosFiltados = products.filter(prod => prod.id !== idBusq);// Eliminar el viejo
        //let productosReFiltados = productosFiltados.filter(prod => prod.id !== idBusq);// Eliminar el viejo
        
        //productosFiltados.push(updated);// Insertar el nuevo
        products[index] = updated;
        fs.writeFileSync(filePath, JSON.stringify(products, null, 2), 'utf8');
        return res.json({ ok: true, producto: updated });
    }catch(error){
        res.status(600).json({ error: 'Error al guardar el producto'+error });
    }
});//icacls "C:\Users\Jorge\Desktop\deskApp\backend\data\products.json" /grant "Todos:(F)" /T
router.put('/actualizar', (req, res) => {
    try {
      const { idBusq, nameProd, price, quantity } = req.body;
  
      // Validaciones
      if ([idBusq, nameProd, price, quantity].some(v => v === undefined || v === null || v === '')) {
        return res.status(400).json({ error: 'Todos los campos son obligatorios' });
      }
      const priceNum = Number(price);
      const qtyNum = Number(quantity);
      if (Number.isNaN(priceNum) || Number.isNaN(qtyNum)) {
        return res.status(400).json({ error: 'Precio y cantidad deben ser números válidos' });
      }
  
      // Leer productos
      if (!fs.existsSync(filePath)) {
        return res.status(404).json({ error: 'No existe el archivo de datos' });
      }
      const raw = fs.readFileSync(filePath, 'utf8') || '[]';
      const products = JSON.parse(raw);
      if (!Array.isArray(products)) {
        return res.status(500).json({ error: 'El archivo JSON no contiene un array válido' });
      }
  
      // Buscar índice de forma segura
      const targetId = String(idBusq).trim();
      const idx = products.findIndex(p => String(p.id).trim() === targetId);
  
      if (idx === -1) {
        return res.status(404).json({ error: `El producto ${targetId} no existe` });
      }
  
      // Actualizar preservando id y campos existentes
      const updated = {
        ...products[idx],              // conserva id y otros campos
        id: products[idx].id,          // asegura el id
        nameProd,                      // usa SIEMPRE la misma clave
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
  
router.post('/agregar',(req,res)=>{
    console.log("fallo pero llego");
    const newProduct = inventoryManager.addProduct( req.name, parseFloat(req.price), parseInt(req.quantity) );
    res.json({ mensaje: 'Producto agregado', producto: newProduct });
    console.log('Producto agregado: ', newProduct);
});

router.put('/editar',(req,res)=>{
    const { idBusq, nameProd, price, quantity } = req.body;
    //return inventoryManager.updateProduct(parseInt(idBusq), { nameProd, price:parseFloat(price), quantity:parseInt(quantity) });
    const fileContent = fs.readFileSync(filePath, 'utf-8');
    const products = JSON.parse(fileContent);
    let index = products.findIndex(product => Number(product.id) === Number(idBusq));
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

router.delete('/elimina',(req,res)=>{
    const { idBusq } = req.body;
    //return inventoryManager.deleteProduct(idBusq);
    const fileContent = fs.readFileSync(filePath, 'utf-8');
    const products = JSON.parse(fileContent);
    let product = products.findIndex(product => Number(product.id) === Number(idBusq) );
    let index = products.findIndex(product => Number(product.id) === Number(idBusq));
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
      if (idBusq === undefined || idBusq === null || idBusq === '') {
        return res.status(400).json({ error: 'idBusq es obligatorio' });
      }
  
      if (!fs.existsSync(filePath)) {
        return res.status(404).json({ error: 'No existe el archivo de datos' });
      }
      const raw = fs.readFileSync(filePath, 'utf8') || '[]';
      const products = JSON.parse(raw);
      if (!Array.isArray(products)) {
        return res.status(500).json({ error: 'El archivo JSON no contiene un array válido' });
      }
  
      const targetId = String(idBusq).trim();
      const idx = products.findIndex(p => String(p.id).trim() === targetId);
      if (idx === -1) {
        return res.status(404).json({ error: `El producto ${targetId} no existe` });
      }
  
      const newProducts = products.filter((_, i) => i !== idx);
      fs.writeFileSync(filePath, JSON.stringify(newProducts, null, 2), 'utf8');
      return res.json({ ok: true, message: 'Eliminado exitosamente' });
  
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: 'Error al eliminar el producto' });
    }
  });
  
router.put('/editarByName',(req,res)=>{
    const { nameProd, price, quantity } = req.body;
    return inventoryManager.updateProductByName(nameProd, { nameProd, price:parseFloat(price), quantity:parseInt(quantity) });
});

router.get('/busca-cb/:cb',(req,res)=>{
    const cb = Number(req.params.cb);
    if(fs.existsSync(filePath) ){
        let data = fs.readFileSync(filePath,'utf-8');
        let productos = JSON.parse(data);

        let productoEncontrado = productos.find(producto => producto.barcode === cb);
        if(productoEncontrado){
            return res.send({ productoEncontrado })
            //return res.status(200).json(productoEncontrado);
        }
        /*productos.map( (producto)=>{
            if( producto.barcode === cb ){
                //res.status(200).json(producto);
                //return JSON.parse(producto);
                return res.send({ producto })
                //return JSON.stringify(producto);
                //return producto;
            }
        });*/
    }else{
        res.status(400).json({message:"producto No hayado"});
    }
});

//module.exports = router;
//export default router;