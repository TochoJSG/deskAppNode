import { useState } from 'react';
import productos from '../../../backend/data/products.json';
import Update from './Update';
import '../../public/aplicacion.css';

function Editar(){
    const [nameProducto, setProducto] = useState(null);

    const [id,setId] = useState(null);
    const [name,setName] = useState(null);
    const [price,setPrice] = useState(null);
    const [quantity,setQuantity] = useState(null);

    const buscaProducto = () =>{
        const url = 'http://localhost:5000/api/busca';
        const parametros = {
            method:'GET',
            headers:{
                'Content-Type':'application/json'
            },
        };
        fetch(url,parametros)
            .then(response => response.json())//response.text()
            .then(data =>{
                data.map((item)=>{//Tra todos los productos
                    if(item.name === nameProducto){//Del archivo si nombre del item es igual
                        setName(item.name);//Valores actuales del producto se asignan
                        setPrice(parseFloat(item.price));
                        setQuantity(item.quantity);
                        setId(Number(item.id));
                    }
                });
            })
            .catch(error=> alert('Problemas tecnicos con la peticion:'+error) );
    };
    
    return(
        <div className="container">
            <label><b>Buscar un Producto</b></label>
            <input className="border p-2 m-1" name="nameProducto" type="text" placeholder="Nombre" onChange={(e)=>setProducto(e.target.value)}/>
            <input type='button' className="border p-2 m-1" value='Buscar' onClick={ buscaProducto } />
                <br/>
            {
                id&&name&&price&&quantity? <Update id={id} name={name} price={price} quantity={quantity}/>:<p style={{display:'none'}}></p>
            }
            {/*productos.map((prod)=>(prod.name === producto?  <Update />:<p style={{display:'none'}}></p>) )*/}
        </div>
    );
}

export default Editar;