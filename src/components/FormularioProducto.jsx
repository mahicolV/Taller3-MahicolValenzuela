import React, { useState } from 'react';

const FormularioProducto = ({ agregarProducto }) => {
  const [nombre, setNombre] = useState('');
  const [precio, setPrecio] = useState('');
  const [categoria, setCategoria] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    // para que no hayan datos nulos
    if (nombre.trim() === '' || precio <= 0 || isNaN(precio) || categoria === '') {
      setError(true);
      return;
    }

    setError(false);

    const nuevoProducto = {
      id: Date.now(), 
      nombre,
      precio: parseFloat(precio),
      categoria,
      descripcion
    };

    agregarProducto(nuevoProducto);

    // limpia el formulario
    setNombre('');
    setPrecio('');
    setCategoria('');
    setDescripcion('');
  };

  return (
    <div className="card shadow-sm">
      <div className="card-header bg-info text-white">
        <h5>Registrar producto</h5>
      </div>
      <div className="card-body">
        {error && <div className="alert alert-danger p-2">Por favor verifique los campos.</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Nombre del producto </label>
            <input 
              type="text" 
              className="form-control" 
              placeholder="Ej. Audífonos"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Precio ($) </label>
            <input 
              type="number" 
              className="form-control" 
              placeholder="0"
              value={precio}
              onChange={(e) => setPrecio(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Categoria💻👕🏠 </label>
            <select 
              className="form-select" 
              value={categoria}
              onChange={(e) => setCategoria(e.target.value)}
            >
              <option value="">Seleccionar...</option>
              <option value="Tecnología💻">Tecnología</option>
              <option value="Ropa">Ropa👕</option>
              <option value="Hogar">Hogar🏠</option>
              <option value="Otros">Otros</option>
            </select>
          </div>

          <div className="mb-3">
            <label className="form-label">Descripción del producto</label>
            <textarea 
              className="form-control" 
              rows="2"
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
            ></textarea>
          </div>

          <button type="submit" className="btn btn-success w-100">Agregar</button>
        </form>
      </div>
    </div>
  );
};

export default FormularioProducto;