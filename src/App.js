import React, { useState } from 'react';
import './App.css';

function App() {
  // Lista de productos de TechnoShop
  const [productos] = useState([
    { id: 1, nombre: 'Portátil para juegos Neon', precio: 25000, categoria: 'Laptops', desc: 'Procesador de última generación, 16GB RAM, tarjeta gráfica RTX y teclado retroiluminado.' },
    { id: 2, nombre: 'Monitor Curvo de 27"', precio: 7500, categoria: 'Monitores', desc: 'Resolución QHD, 165Hz de tasa de refresco y tecnología FreeSync para gaming fluido.' },
    { id: 3, nombre: 'Teclado Mecánico RGB', precio: 1800, categoria: 'Accesorios', desc: 'Switches mecánicos azules, distribución en español y efectos de iluminación neón personalizables.' }
  ]);

  // Estados de la aplicación
  const [busqueda, setBusqueda] = useState('');
  const [productoSeleccionado, setProductoSeleccionado] = useState(null);
  const [carrito, setCarrito] = useState([]);

  // Función para agregar productos al carrito
  const agregarAlCarrito = (producto) => {
    setCarrito([...carrito, producto]);
  };

  // Función para vaciar el carrito
  const vaciarCarrito = () => {
    setCarrito([]);
  };

  // Filtrado lógico de productos para el buscador
  const productosFiltrados = productos.filter(p =>
    p.nombre.toLowerCase().includes(busqueda.toLowerCase())
  );

  // Calcular el precio total del carrito
  const totalPrecio = carrito.reduce((sum, item) => sum + item.precio, 0);

  return (
    <div className="app-container">
      {/* HEADER CON BUSCADOR */}
      <header className="header-neon">
        <h1 className="logo">TechnoShop</h1>
        <input 
          type="text" 
          placeholder="Buscar hardware..." 
          className="buscador-input"
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />
      </header>

      {/* CONTENIDO PRINCIPAL */}
      <main className="main-content">
        <section className="catalogo-section">
          <h2>Catálogo de Componentes</h2>
          <div className="productos-grid">
            {productosFiltrados.length > 0 ? (
              productosFiltrados.map(p => (
                <div key={p.id} className="producto-tarjeta">
                  <h3>{p.nombre}</h3>
                  <p className="precio">${p.precio.toLocaleString()}</p>
                  <div className="botones-container">
                    <button className="btn-detalles" onClick={() => setProductoSeleccionado(p)}>Ver Detalles</button>
                    <button className="btn-carrito" onClick={() => agregarAlCarrito(p)}>Agregar al Carrito</button>
                  </div>
                </div>
              ))
            ) : (
              <p className="no-resultados">No se encontraron productos.</p>
            )}
          </div>
        </section>

        {/* PANEL LATERAL DE DETALLES */}
        {productoSeleccionado && (
          <aside className="panel-detalles-neon">
            <div className="panel-header">
              <h3>{productoSeleccionado.nombre}</h3>
              <button className="btn-cerrar" onClick={() => setProductoSeleccionado(null)}>X</button>
            </div>
            <p className="categoria"><strong>Categoría:</strong> {productoSeleccionado.categoria}</p>
            <p className="descripcion">{productoSeleccionado.desc}</p>
            <p className="precio-detalle">Precio: ${productoSeleccionado.precio.toLocaleString()}</p>
          </aside>
        )}

        {/* SECCIÓN DEL CARRITO DE COMPRAS */}
        <section className="carrito-section-neon">
          <h2>🛒 Carrito de Compras (Sprint 3)</h2>
          {carrito.length === 0 ? (
            <p className="carrito-vacio">El carrito está vacío.</p>
          ) : (
            <div className="carrito-lista">
              <ul>
                {carrito.map((item, index) => (
                  <li key={index} className="carrito-item">
                    <span>{item.nombre}</span> - <strong>${item.precio.toLocaleString()}</strong>
                  </li>
                ))}
              </ul>
              <div className="carrito-total">
                <h3>Total a Pagar: ${totalPrecio.toLocaleString()}</h3>
                <button className="btn-vaciar" onClick={vaciarCarrito}>Vaciar Carrito</button>
              </div>
            </div>
          )}
        </section>
      </main>

      {/* SECCIÓN INFERIOR: MÓDULO EDUCATIVO PREPARADO POR JAN IESHUA */}
      <footer className="modulo-educativo-neon">
        <h2>📚 Módulo Educativo: Guías de Hardware</h2>
        <div className="guias-contenedor">
          <div className="guia-tarjeta">
            <h4>¿Cómo elegir tu Procesador?</h4>
            <p>Aprende a identificar los núcleos, hilos y frecuencias ideales para armar tu computadora de ingeniería o gaming.</p>
          </div>
          <div className="guia-tarjeta">
            <h4>Importancia de la Memoria RAM</h4>
            <p>Descubre por qué el Dual Channel y las frecuencias superiores a 3200MHz optimizan el rendimiento de React y entornos web.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;