import { useState } from 'react';
import '../../public/aplicacion.css';

function Update(props){
    const [idBusq, setIdBusq] = useState([]);
    const [nameProd, setName] = useState([]);
    const [price, setPrice] = useState([]);
    const [quantity, setQuantity] = useState([]);

    const update = ()=>{
        const urlJSON = 'http://localhost:5000/api/actualiza';
        const parametros = {
            method:'PUT',
            headers:{
                'Content-Type':'application/json'
            },
            body: JSON.stringify({ idBusq, nameProd, price, quantity }),
        };
        fetch( urlJSON, parametros )
            .then( data=> data.json() )
            .then( res=> alert(' Todo fine con la actualizacion ' + res.producto + ' ' + res.error) )
            .catch( error=> alert('Fallo Peticion: ' + error ) );
    };
    const procesoUpdate = () =>{
        setIdBusq(props.idBusqueda);
        update();
    };
    return(
        <div className="container">
            <label><b>Actualiza el Registro</b></label>
            <input className="border p-2 m-1" type="text" name="nameProd" placeholder="Nombre" onChange={(e) => setName(e.target.value)}/>
            <input className="border p-2 m-1" type="number" name="price" placeholder="Cantidad" onChange={(e) => setPrice(e.target.value)}/>
            <input className="border p-2 m-1" type="number" name="quantity" placeholder="Precio" onChange={(e) => setQuantity(e.target.value)}/>
            
            <button className="bg-blue-500 text-white p-2" onClick={ procesoUpdate }>Actualizar Producto</button>
        </div>
    );
}

export default Update;