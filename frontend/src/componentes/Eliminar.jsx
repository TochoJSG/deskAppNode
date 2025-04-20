import { useState } from 'react';
import products from '../../../backend/data/products.json';
import '../../public/aplicacion.css';

function Eliminar(){
    const[productoName,setProducto] = useState([]);

    const [id,setId] = useState([]);
    const [name,setName] = useState([]);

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
                    if(item.name === productoName){
                        setId(item.id)
                        setName(item.name)
                    }
                });
                //alert('Obvtuvimos la data?'+producto+productoName);
            })
            .catch(error=> alert('Problemas tecnicos con la peticion:'+error) );
    };

    const deleteById = () =>{
        //buscaProducto();
        const url = `http://localhost:5000/api/eliminarByName/${id}`;
        const detalles = {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json'
            }
        };
        fetch(url,detalles)
            .then(proceso => proceso.json())
            .then( res => alert('Respuesta::' + res.error + res.message) )
            .catch( error => alert('Fallo la peticion de borrado::' + error) );
    };

    return(
        <div className="container">
            <label><b>Teclea exacto el nombre de Producto que desea eliminar</b></label><br/>
            <input type="text" placeholder="Nombre" className="border p-2 m-1" onChange={ (e)=>{setProducto(e.target.value);buscaProducto} }/>
            <input type="button" value="E L I M I N A R" onClick={deleteById}/>
                <br/>
            <ul className="lista">
                {products.map( (prod)=>(
                    <li key={prod.id}> <span>{prod.name}</span> - ${prod.price} - Existencia:{prod.quantity} <button id={prod.id}>Eliminar</button></li>
                ))}
            </ul>
        </div>
    );
}

export default Eliminar;