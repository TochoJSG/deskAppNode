import { useState, useRef, useEffect } from 'react';
import api from '../api/inventoryAPI.js';
import productos from '../../backend/data/products.json'
import '../public/aplicacion.css';

function Ventas(){
    const inputRef = useRef(null);

    const [carrito, setCarrito] = useState([]);
    const [modoPago,setModoPago] = useState(0);
    const [total, setTotal] = useState(0);
    const [vta,setSale] = useState(null);

    const buscarProducto = (producto)=>{
        productos.map(item=>{
            if(Number(item.barcode) === Number(producto)){//Si se encuentra producto...
                alert(producto + " = " + item.barcode);//Para pruebas

                const prod = {
                    id: item.id,
                    name: item.name,
                    price: item.price,
                    quantity: 1
                };
                setCarrito(prevCarrito => {
                    const index = prevCarrito.findIndex(p => p.id === prod.id);// Ver si el producto ya existe
                    if(index !== -1){
                        const nuevoCarrito = [...prevCarrito];// Actualizar cantidad
                        nuevoCarrito[index] = {
                            ...nuevoCarrito[index],
                            quantity: nuevoCarrito[index].quantity + 1,
                            total
                        };
                    return nuevoCarrito;
                    }else{
                        return [...prevCarrito, prod];// Agregar nuevo producto
                    }
                });
                if(inputRef.current){inputRef.current.value = '';}
            }/*else{alert("producto no encontrado");}*/
        });
    };

    const disminuirCantidad = (productoId)=>{
        setCarrito(prevCarrito =>{
            return prevCarrito.map(producto =>{
              if (producto.id === productoId) {
                const nuevaCantidad = producto.quantity - 1;
                if(nuevaCantidad <= 0){// Si la cantidad llega a 0, eliminamos el producto
                  return null; // Lo eliminamos
                }
                return { ...producto, quantity:nuevaCantidad, total };
              }
              return producto;
            }).filter(Boolean); // Eliminamos los nulls
          });
    };
    const aumentarCantidad = (productoId)=>{
        setCarrito(prevCarrito => {
            return prevCarrito.map(producto => {
              if (producto.id === productoId) {
                return { ...producto, quantity: producto.quantity+1, total };
              }
              return producto;
            });
          });
    };
    useEffect(()=>{
        // Calcular el total sumando el precio de cada producto multiplicado por su cantidad
        const nuevoTotal = carrito.reduce((acc, item) => acc + (item.price * item.quantity), 0);
        setTotal(nuevoTotal);
    }, [carrito]);  // Este efecto se ejecutará cada vez que cambie el carrito
    
    const guardarVenta =()=>{
        console.log('Venta Guardada ' + carrito);
        if(!api.inventoryAPI || !api.inventoryAPI.writeSales){
            console.error("API no disponible, esta fuera de elctron por usar navegador");
            //return;
        }
        api.inventoryAPI.writeSales(carrito).then(sale=>{
            setSale(sale);//Solo para notificar estado
            alert('Venta Guardada: ' + sale)
        });
    };
    return(
        <div className="ventas">
            <label>Escanea el Codigo de Barras del Producto</label>
            <input id="enter-cb" className="enter-cb" type="number"
                placeholder="Escanea el Codigo de Barras" ref={inputRef}
                onChange={ (e)=>buscarProducto(e.target.value) }/>{/*for test 111111 222222 333666 777777 888888*/}
        <table>
            <thead>
                <tr>
                    <th scope="col">ID</th>
                    <th scope="col">Producto</th>
                    <th scope="col">Precio</th>
                    <th scope="col">Accion</th>
                    <th scope="col">Cantidad</th>
                    <th scope="col">Monto</th>
                </tr>
            </thead>
            <tbody>
                {carrito.map((item) => (
                    <tr key={item.id}>
                        <td className="idProducto">{item.id}</td>
                        <td className="nombreProducto">{item.name}</td>
                        <td className="precioProducto">{item.price}</td>
                        <td>
                            <button className="decrementaProd" onClick={() => disminuirCantidad(item.id)}>-</button>
                            <button className="aumentaProd" onClick={() => aumentarCantidad(item.id)}>+</button>
                        </td>
                        <td className="cantidadProducto">{item.quantity}</td>
                        <td className="subtotal">{(item.price * item.quantity).toFixed(2)}</td>
                    </tr>
                ))}

            </tbody>
            <tfoot>
                <tr>
                    <th scope="row" colSpan="5">Total</th>
                    <td className="total">{total.toFixed(2)}</td>
                </tr>
            </tfoot>
        </table>
        <div className="bloquecobro">
            {/*<select name="modo-pago" id="modo-pago" className="modo-pago">
                <option value="1">Efectivo</option>
                <option value="2">Tarjeta</option>
                <option value="3">Transferencia</option>
                <option vaue="6">Vales</option>
            </select>*/}
            <button className="cobrar-btn" onClick={()=>guardarVenta()}>Cobrar</button>
        </div>
        {vta && ( <pre>{JSON.stringify(vta,null,2)}</pre> )}
        </div>
    );
}

export default Ventas;