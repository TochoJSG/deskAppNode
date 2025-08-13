import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
//import { useState } from 'react';
import Header from './componentes/Header'
import Bienvenida from './componentes/Bienvenida';
import Productos from './componentes/Productos';
import Producto from './componentes/Producto';
import Nuevo from './componentes/Nuevo';
import Editar from './componentes/Editar';
import Eliminar from './componentes/Eliminar';
import About from './componentes/About';
import Navegacion from './componentes/Navegacion';
import Ventas from './componentes/Ventas';
import './App.css';

function App(){
  {/*const [mensaje, setMensaje] = useState('');
  const handleClick = async(endpoint)=>{// Función para manejar clics y hacer peticiones a la API
    try{
      const response = await fetch(`http://localhost:5000/api/${endpoint}`);
      const data = await response.json();
      setMensaje(JSON.stringify(data, null, 2)); // Convertir JSON en texto legible
    }catch(error){
      console.error("Error al llamar la API:", error);
      setMensaje("Error en la petición");
    }
  };*/}

  return (
      <div className="p-4">
        <Header />
        <Ventas/>
          <br/>
        <Bienvenida />
        <Navegacion />
        {/*<div></div>       <pre>{mensaje}</pre>*/}
        <Routes>
          {/*<Route path="/" element={<Bienvenida />} />*/}
          <Route path="/productos" element={<Productos />} />
          <Route path="/producto" element={<Producto />} />
          <Route path="/agregar" element={<Nuevo />} />
          <Route path="/editarByName" element={<Editar />} />
          <Route path="/eliminarByName" element={<Eliminar />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </div>
      );
}

export default App;

/*
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { useState } from 'react';
import Bienvenida from './componentes/Bienvenida';
import Productos from './componentes/Productos';
import Producto from './componentes/Producto';
import Nuevo from './componentes/Nuevo';
import Editar from './componentes/Editar';
import Eliminar from './componentes/Eliminar';
import About from './componentes/About';
import './App.css';

function App(){
  const [mensaje, setMensaje] = useState('');

  const handleClick = async(endpoint)=>{// 🔹 Función para manejar clics y hacer peticiones a la API
    try{
      const response = await fetch(`http://localhost:5000/api/${endpoint}`);
      const data = await response.json();
      setMensaje(JSON.stringify(data, null, 2)); // Convertir JSON en texto legible
    }catch(error){
      console.error("Error al llamar la API:", error);
      setMensaje("Error en la petición");
    }
  };

  const [activSA,setActiveSA] = useState(false);
  const [activeS,setActiveS] = useState(false);
  const [activeI,setActiveI]= useState(false);
  const [activeU,setActiveU] = useState(false);
  const [activeD,setActiveD] = useState(false);

  const displaySA = ()=>{
    setActiveSA(!activSA);
  };
  return (

    <div className="p-4">
      <Bienvenida />
      <div className="controles">
        <button className="btn" onClick={() => handleClick('productos')}>Ver Todo</button>
        <button className="btn" onClick={() => handleClick('producto')}>Buscar Producto</button>
        <button className="btn" onClick={() => handleClick('agregar')}>Agregar Producto</button>
        <button className="btn" onClick={() => handleClick('editarByName')}>Actualizar Producto</button>
        <button className="btn" onClick={() => handleClick('eliminarByName')}>Eliminar Producto</button>
      </div>
      <div>
        <Productos />
      </div>
      <pre>{mensaje}</pre>
    </div>
  );
}

export default App;
*/