import '../../public/aplicacion.css';
//import productos from '../../../backend/data/products.json';
import { useState } from 'react';

function Producto(){
    const [producto, setProducto] = useState([]);

    const [id,setId] = useState([]);
    const [name,setName] = useState([]);
    const [price,setPrice] = useState([]);
    const [quantity,setQuantity] = useState([]);

    const buscaProducto = () =>{
        const url = 'http://localhost:5000/api/busca';
        const parametros = {
            method:'GET',
            headers:{
                'Content-Type': 'application/json'
            },
        };
        fetch(url,parametros)
            .then(response => response.json())//response.text()
            .then(data =>{
                data.map((item)=>{
                    if(item.name === producto){
                        setId(item.id)
                        setName(item.name)
                        setPrice(item.price)
                        setQuantity(item.quantity)
                    }
                });
                //alert('Obvtuvimos la data pero que psasa?'+data);
            })
            .catch(error=> alert('Problemas tecnicos con la peticion:'+error) );
    };
    return(
        <div className="container">
            
            <label><b>Busca un Producto por su nombre</b></label><br/>
            <input type="text" name="name" placeholder="Nombre del producto"
                className="border p-2 m-1"
                onChange={(e)=>setProducto(e.target.value)}
            />
            <input type="button" name="name" value="Buscar Producto"
                className="border p-2 m-1"
                onClick={ buscaProducto }
            />
            <h2>Estos son los productos del inventario con ese nombre</h2>
            {/*productos.map((producto)=>(
                producto.name === name? <div id={producto.id}>{producto.name} - ${producto.price}</div> : <p></p>
            ))*/}
            <div id={id}>{name}: ${price} - Cantidad:{quantity}</div>
        </div>
    );
    
}

export default Producto;