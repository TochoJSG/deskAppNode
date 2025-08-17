//import { useState } from 'react';
import productos from '../../backend/data/products.json';
import '../public/aplicacion.css';

function Productos() {
    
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
                }
            </ul>
        </div>
    );
}

export default Productos;