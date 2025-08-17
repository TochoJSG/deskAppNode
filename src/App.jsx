import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
//import { useState } from 'react';
import Header from './componentes/Header';
import Bienvenida from './componentes/Bienvenida';
import Productos from './componentes/Productos';
import Producto from './componentes/Producto';
import Nuevo from './componentes/Nuevo';
import Editar from './componentes/Editar';
import Eliminar from './componentes/Eliminar';
import About from './componentes/About';
import Navegacion from './componentes/Navegacion';
import Ventas from './componentes/Ventas';
import './styles/App.css';
import FinJornada from './componentes/FinJornada';

function App(){
  return (
      <div className="p-4">
        <FinJornada />
        <Header />
        <Ventas/>
          <br/>
        <Bienvenida />
        <Navegacion />
        {/*<div></div>       <pre>{mensaje}</pre>*/} 
        <Routes>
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