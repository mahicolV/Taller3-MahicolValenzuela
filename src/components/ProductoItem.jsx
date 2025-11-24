import React from 'react';
import { FaTrash } from 'react-icons/fa';

const ProductoItem = ({ producto, eliminarProducto }) => {
  return (
    <div className="col-12 col-lg-6 mb-3">
      <div className="card h-100 border-0 shadow-sm">
        <div className="card-body">
          <div className="d-flex justify-content-between align-items-start">
            <h5 className="card-title text-primary">{producto.nombre}</h5>
            <span className="badge bg-secondary">{producto.categoria}</span>
          </div>
          
          <h6 className="card-subtitle mb-2 text-success fw-bold">
            ${parseFloat(producto.precio).toFixed(2)}
          </h6>
          
          <p className="card-text text-muted small">
            {producto.descripcion ? producto.descripcion : <em>Sin descripción</em>}
          </p>
          
          <button 
            className="btn btn-outline-danger btn-sm w-100 mt-2"
            onClick={() => eliminarProducto(producto.id)}
          >
            <FaTrash className="me-2" /> Eliminar
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductoItem;