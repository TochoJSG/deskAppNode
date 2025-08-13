import React,{ useState, useEffect } from 'react';
import '../../public/aplicacion.css';

function Deleted(props){
    const [id,setId] = useState(null);

    useEffect(() => {
        const urlJSON = 'http://localhost:5000/api/eliminar';
        setId(props.id)
        const parametros = {
            method:'DELETE',
            //headers:{'Content-Type':'application/json'},
            body:JSON.stringify({idBusq:id}),
        }
        fetch( urlJSON,parametros)
            .then( data=> data.json() )
            .then( res=> alert('Estatus: ' + res.message + res.error) )
            .catch( error=> alert('Fallo Peticion: ' + error ) )
    },[]);

    return(
        <div className="container">
            <div><p>Producto Eliminado</p></div>
            <div><p>Tenia ID: {props.id}</p></div>
            <div><p>Producto: {props.name}</p></div>
        </div>
    );
}

export default Deleted;