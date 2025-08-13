import { useState, useEffect } from "react";
const filePath = '../../../backend/data/products.json';
import '../../public/aplicacion.css';
//import productos from '../../../backend/data/products.json';

const readProducts = () => {
  const data = fs.readFileSync(filePath);
  return JSON.parse(data);
};
const writeProducts = (products) => {
  fs.writeFileSync(filePath, JSON.stringify(products, null, 2));
};

function Nuevo(){
    const [name, setName] = useState([]);
    const [price, setPrice] = useState([]);
    const [quantity, setQuantity] = useState([]);
    const [barcode,setBarcode] = useState([]);

    /*const handleSubmit = ()=>{
      const producto = {name, price, quantity };
      //const inventario = JSON.parse(productos);//inventario es un arreglo js
      const inventario = readProducts()
      producto.id = inventario.length? inventario[inventario.length-1].id+1 : 1;
      inventario.push(producto);
      writeProducts(inventario);
    };*/

    const handleSubmit = (e) =>{
        e.preventDefault();
        const urlJSON = 'http://localhost:5000/api/agrega';
        const detalles = {
          method:'POST',
          headers:{
            'Content-Type': 'application/json'
          },
          body:JSON.stringify({ name, price, quantity, barcode })
        };
        fetch(urlJSON, detalles)
          .then((res) => res.json())
          .then((data) => alert('Producto agregado correctamente',data) )
          .catch((error)=> console.error("fallo algo:",error) )
    };
    return(
        <div className="agrega mb-4">
            <label><b>Registrar un Producto</b></label><br/>
            <input type="text" name="name" placeholder="Nombre del producto" className="border p-2 m-1" onChange={(e) => setName(e.target.value)}/>
            <input type="number" name="price" placeholder="Precio" className="border p-2 m-1" onChange={(e) => setPrice(e.target.value)}/>
            <input type="number" name="quantity" placeholder="Cantidad" className="border p-2 m-1" onChange={(e) => setQuantity(e.target.value)} />
            <input type="number" name="barcode" placeholder="Ingresa/Escanea el Codigo de barras" onChange={(e)=>setBarcode(e.target.value)} />
            <button className="bg-blue-500 text-white p-2" onClick={handleSubmit}>Agregar Producto</button>
        </div>
    );
    
}

export default Nuevo;
/*
{
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ name, price, quantity }),
}
*/