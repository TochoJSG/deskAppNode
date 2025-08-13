const fs = require('fs');
const path = require('path');
const cors = require('cors');
const express = require('express');

const router = express.Router();

const filePath = path.join(__dirname, 'data', 'products.json');
//const filePath = './data/products.json';
const inventoryManager = require('./inventoryManager');//Backend
const { isUtf8 } = require('buffer');

router.use(cors());
router.use(express.json());

router.get('/productos',(req,res)=>{
    return inventoryManager.getProducts();
    //return fs.readFileSync(filePath);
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
    const { idBusq, nameProd, price, quantity } = req.body;//(parseInt(id), { name, price:parseFloat(price), quantity:parseInt(quantity) })
    
    if(!idBusq || !nameProd || !price || !quantity ){   return res.status(400).json({ error: 'Todos los campos son obligatorios' }); }
    if(isNaN(price) || isNaN(quantity)){    return res.status(400).json({ error: 'Precio y cantidad deben ser números válidos' }); }

    try{// Leer productos actuales
        let products = [];
        if(fs.existsSync(filePath) ){
            let data = fs.readFileSync(filePath, 'utf8');
            products = JSON.parse(data);
            if(!Array.isArray(products)){ return res.status(500).json({ error: 'El archivo JSON no contiene un array válido' }); }
        }else{ return res.status(404).json({ error:' No existe el archivo de datos'}) }
        //const index = products.findIndex(product => Number(product.id.trim()) === Number(idBusq.trim()));
        //let index=products.map(product=>product.id===idBusq);//const indexes = products.map((product, index)=>Number(product.id) === Number(idBusq) ? index : -1).filter(index=> index !== -1);     if(indexes.length===0) 
        let index = -1;
        products.forEach( (product)=> (Number(product.id) === Number(idBusq))? index = idBusq : index);
        if(index === -1){   return res.status(400).json({ error:' El Producto No exite ' + idBusq + '=' + index})   }//Aqui cae
        products[index] = {
            id: idBusq,
            name: nameProd,
            price: parseFloat(price),
            quantity: parseInt(quantity)
        };
        fs.writeFileSync(filePath, JSON.stringify(products, null, 2));
        res.json({ producto : products[index] });
    }catch(error){
        res.status(600).json({ error: 'Error al guardar el producto'+error });
    }
});//icacls "C:\Users\Jorge\Desktop\deskApp\backend\data\products.json" /grant "Todos:(F)" /T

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
    let index = products.find(product => Number(product.id) === Number(idBusq) );
    if(index !== -1) {
        /*products[index] = { idBusq, ...{nameProd, price, quantity} };*/
        products[index] = {
            id: idBusq,
            nameProd,
            price: parseFloat(price),
            quantity: parseInt(quantity)
          };
        fs.writeFileSync(filePath, JSON.stringify(products, null, 2), 'utf-8');
        return res.json({ message:' Actualiado con exito '+products[index] });
    }else{
        return res.json({ error:'No se pudo actualizar'});
    }

});

router.delete('/eliminar',(req,res)=>{
    const { idBusq } = req.body;
    //return inventoryManager.deleteProduct(idBusq);
    const fileContent = fs.readFileSync(filePath, 'utf-8');
    const products = JSON.parse(fileContent);
    let product = products.findIndex(product => Number(product.id) === Number(idBusq) );
    if(product) {
        products = products.filter(prod => prod.id !== idBusq);
        fs.writeFileSync(filePath, JSON.stringify(products, null, 2), 'utf-8');
        return res.json({ message:' Eliminado Exitosamente, espera los cambios'});
    }else{
        return res.json({ error:'No se pudo eliminar producto'});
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

module.exports = router;

//app.listen(5000, () => console.log('Servidor backend corriendo en http://localhost:5000'));