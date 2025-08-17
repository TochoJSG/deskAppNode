import { useState, useEffect } from 'react';
import api from '../api/inventoryAPI';
import '../public/aplicacion.css';

function Update({   id  }){
    const [idBusq, setIdBusq] = useState(id);
    const [bc, setBc] = useState('');
    const [nameProd, setName] = useState('');
    const [price, setPrice] = useState('');
    const [quantity, setQuantity] = useState('');
    const [updatedProduct,setUpdatedProduct] = useState(null);
    const updateProduct = () =>{
        if(!api.inventoryAPI || !api.inventoryAPI.update){
            console.error("API no disponible, esta fuera de elctron por usar navegador");
            return;
        }
        api.inventoryAPI.update(idBusq,{
            barcode:bc,
            name:nameProd,
            price:Number(price),
            quantity:Number(quantity)
        }).then(updated=>{
            setUpdatedProduct(updated);
            alert('Producto Actualizado: ' + updated)
        })
    };
    /*const update = ()=>{
        const urlJSON = 'http://localhost:5000/api/actualiza';
        setIdBusq(props.id);
        const parametros = {
            method:'PUT',
            headers:{'Content-Type':'application/json'},
            body: JSON.stringify({ idBusq, bc, nameProd, price, quantity }),
        }; 
        fetch( urlJSON, parametros )
            .then( data=>{
                if (!data.ok) {
                  throw new Error('Respuesta no OK, código: ' + data.status);
                }
                return data.json();
              })
            .then( res=> alert('Estado de la Actualizacion: ' + res.message + res.error) )
            .catch( error=> alert('Fallo Peticion: ' + error ) );
    };*/
    return(
        <div className="container">
            <label><b>Actualiza el Registro</b></label>
            <input className="border p-2 m-1" type="text" name="nameProd" placeholder="Codigo de Barras" value={bc} onChange={e => setBc(e.target.value)}/>
            <input className="border p-2 m-1" type="text" name="nameProd" placeholder="Nombre" value={nameProd} onChange={e => setName(e.target.value)}/>
            <input className="border p-2 m-1" type="number" name="price" placeholder="Cantidad" value={price} onChange={e => setPrice(e.target.value)}/>
            <input className="border p-2 m-1" type="number" name="quantity" placeholder="Precio" value={quantity} onChange={e => setQuantity(e.target.value)}/>

            <button className="bg-blue-500 text-white p-2" onClick={ updateProduct }>Actualizar Producto</button>
            {updatedProduct && ( <pre>{JSON.stringify(updatedProduct,null,2)}</pre> )}
        </div>
    );
}

export default Update;