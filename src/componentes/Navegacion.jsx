import { Link } from "react-router-dom";
import '../styles/App.css';

const Navegacion = ()=>{
    /*<div className="btn">
        <Link to="/eliminarByName">
            Eliminar
        </Link>
    </div>*/
    return(
        <div className="controles">
            <div className="btn">
                <Link to="/productos">Ver Todo</Link>
            </div>
            <div className="btn">
                <Link to="/producto">Buscar</Link>
            </div>
            <div className="btn">
                <Link to="/agregar">Agregar</Link>
            </div>
            <div className="btn">
                <Link to="/editarByName">Editar</Link>
            </div>
        </div>
    );
};

export default Navegacion;