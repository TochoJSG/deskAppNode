//import { useEffect, useState } from 'react';
import productos from '../../../backend/data/products.json';
import '../../public/aplicacion.css';

function Productos(){
    /*const [mensaje, setMensaje] = useState([]);
    const urlJSON = '../../../backend/data/products.json';
    useEffect(() => {
        //fetch('http://localhost:5000/backend/data/products.json')
        fetch(urlJSON)
            .then(response => response.json())
            .then(data => setMensaje(data.mensaje));
    }, []);*/
    //const listaProductos = JSON.parse(productos);

    return(
        <div className="container">
            <h1>Estos son todos los productos del inventario </h1>
            <ul className='lista'>
                {
                productos.map((producto)=>(
                    <li key={producto.id}> <span>{producto.name}</span> :: ${producto.price} :: Existencia:{producto.quantity}</li>
                ))
                }
            </ul>
        </div>
    );
}

export default Productos;