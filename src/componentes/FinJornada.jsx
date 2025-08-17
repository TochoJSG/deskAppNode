import '../styles/App.css';
import api from '../api/inventoryAPI';

const terminaJornada = ()=>{
    console.log("Fin de Jornada");
    //Procesos Electron ...
    if(!api.inventoryAPI || !api.inventoryAPI.saveSales){
        console.error("API no disponible, esta fuera de elctron por usar navegador");
        return;
    }
};
const FinJornada =()=>{
    return(
        <button className="botonCierre" onClick={terminaJornada()}>T e r m i n a r   D í a</button>
    );
};
export default FinJornada;