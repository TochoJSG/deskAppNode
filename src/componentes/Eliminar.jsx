import { useState } from 'react';
//import productos from '../../backend/data/products.json';
import Deleted from './Deleted';
import '../public/aplicacion.css';

function Eliminar(){
    const [nameProducto, setProducto] = useState(null);

    const [id,setId] = useState(null);
    const [name,setName] = useState(null);

    const buscaProducto = () =>{
        const url = 'http://localhost:5000/api/busca';
        const parametros = {
            method:'GET',
            headers:{'Content-Type':'application/json'},
        };
        fetch(url,parametros)
            .then(response => response.json())//response.text()
            .then(data =>{
                data.map((item)=>{//Tra todos los productos
                    if(item.name === nameProducto){//Del archivo si nombre del item es igual
                        setName(item.name);//Valores actuales del producto se asignan
                        setId(Number(item.id));
                    }
                });
            })
            .catch(error=> alert('Problemas tecnicos con la peticion:'+error) );
    };
    return(
        <div className="container">
            <label><b>Buscar un Producto para Eliminar</b></label>
            <input className="border p-2 m-1" name="nameProducto" type="text" placeholder="Nombre" onChange={(e)=>setProducto(e.target.value)}/>
            <input type='button' className="border p-2 m-1" value='Buscar' onClick={ buscaProducto } />
                <br/>
            {id&&name? <Deleted id={id} name={name} />:<p style={{display:'none'}}></p>}
            {/*productos.map((prod)=>(prod.name === producto?  <Update />:<p style={{display:'none'}}></p>) )*/}
        </div>
    );
}
export default Eliminar;