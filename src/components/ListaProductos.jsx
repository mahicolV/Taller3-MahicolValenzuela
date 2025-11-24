import React from 'react';
import ProductoItem from './ProductoItem';
import { FaSearch } from 'react-icons/fa'; // para la lupita

const ListaProductos = ({ productos, eliminarProducto, busqueda, setBusqueda }) => {
  return (
    <div className="card shadow-sm">
      <div className="card-header bg-white d-flex justify-content-between align-items-center py-3">
        <h5 className="mb-0">Explorar Catálogo</h5>
        

        <div className="input-group w-50">
          <span className="input-group-text bg-light border-end-0">
            <FaSearch className="text-muted" />
          </span>
          <input 
            type="text" 
            className="form-control border-start-0 ps-0" 
            placeholder="Buscar por nombre..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
        </div>
      </div>

      <div className="card-body bg-light">
        {productos.length === 0 ? (
          <div className="text-center py-4 text-muted">
            {busqueda ? "No existe." : "Esta vacio"}
          </div>
        ) : (
          <div className="row">
            {productos.map(producto => (
              <ProductoItem 
                key={producto.id} 
                producto={producto} 
                eliminarProducto={eliminarProducto} 
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ListaProductos;