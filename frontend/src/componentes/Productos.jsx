//import { useState } from 'react';
import productos from '../../../backend/data/products.json';
import '../../public/aplicacion.css';

function Productos() {
    /*const [productos,setProductos] = useState([]);
    setProductos(JSON.stringify(productosJson));*/
    /*const [mensaje, setMensaje] = useState([]);
    const pideProductos = () => {
        fetch('http://localhost:5000/api/productos',{
            method:'GET',
            headers:{'Content-Type':'application/json'},       
        })
        .then(response => response.json())
        .then(data => {
            alert('Datos recibidos:' + data);
            setMensaje(JSON.parse(data) );
        })
        .catch(error => alert('Error al ver Catalogo:' + error));
    };*/

    return (
        <div className="container">
            <h1>Estos son todos los productos del inventario</h1>
            {/*<button onClick={pideProductos}>Ver Productos</button>*/}
            <ul className='lista'>
                {productos.map((producto) => (
                        <li key={producto.id}>
                            <span>{producto.name}</span> :: ${producto.price} :: Existencia:{producto.quantity}
                        </li>
                    ))
                /*Array.isArray(mensaje) ? (
                    mensaje.map((producto) => (
                        <li key={producto.id}>
                            <span>{producto.name}</span> :: ${producto.price} :: Existencia:{producto.quantity}
                        </li>
                    ))
                ) : (
                    <p>No hay productos disponibles.</p>
                )*/}
            </ul>
        </div>
    );
}

export default Productos;