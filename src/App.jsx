import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import FormularioProducto from './components/FormularioProducto';
import ListaProductos from './components/ListaProductos';

function App() {
//LocalStorage
  const [productos, setProductos] = useState(() => {
    const guardados = localStorage.getItem('catalogoProductos');
    return guardados ? JSON.parse(guardados) : [];
  });
  const [busqueda, setBusqueda] = useState('');

  useEffect(() => {
    localStorage.setItem('catalogoProductos', JSON.stringify(productos));
  }, [productos]);

  // agregar producto
  const agregarProducto = (producto) => {
    setProductos([...productos, producto]);
  };

  // eliminar producto
  const eliminarProducto = (id) => {
    const nuevosProductos = productos.filter(p => p.id !== id);
    setProductos(nuevosProductos);
  };

  // filtra antes de enviar al componente
  const productosFiltrados = productos.filter(producto => 
    producto.nombre.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div className="container mt-4 mb-5">
      <h1 className="text-center mb-4 text-primary"> 📦¡Catálogo de Productos!📦</h1>
      
      <div className="row">

        <div className="col-md-4 mb-4">
          <FormularioProducto agregarProducto={agregarProducto} />
        </div>
        

        <div className="col-md-8">
          <ListaProductos 
            productos={productosFiltrados} 
            eliminarProducto={eliminarProducto}
            busqueda={busqueda}
            setBusqueda={setBusqueda}
          />
        </div>
      </div>
    </div>
  );
}

export default App;