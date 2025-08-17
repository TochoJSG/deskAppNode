import React,{ useState, useEffect } from 'react';
import api from '../api/inventoryAPI';
import '../public/aplicacion.css';

function Deleted(props){
    const [delatedProduct, setDelatedProduct] = useState(null);
    setId(props.id);
    //setProd(props.name);
    useEffect(() => {
        api.inventoryAPI.delete(idDel).then(delated=>{
            setDelatedProduct(delated);
            alert('Producto Actualizado: ' + delated)
        })
    },[]);

    return(
        <div className="container">
            <div><p>Producto Eliminado</p></div>
            <div><p>Tenia ID: {props.id}</p></div>
            <div><p>Producto: {props.name}</p></div>
            {delatedProduct && ( <pre>{JSON.stringify(delatedProduct,null,2)}</pre> )}
        </div>
    );
}

export default Deleted;