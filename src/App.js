import React, { useState } from 'react';
import './App.css';

function App() {
  // Estado para el buscador y para el producto seleccionado
  const [busqueda, setBusqueda] = useState('');
  const [productoSeleccionado, setProductoSeleccionado] = useState(null);

  const productos = [
    { id: 1, nombre: 'Laptop Gaming Pro', precio: '$25,000', categoria: 'Laptops', desc: 'Procesador de última generación, 16GB RAM, tarjeta de video RTX.', img: 'https://placehold.co/300x200/1a1a1a/00f2ff?text=Laptop+Pro' },
    { id: 2, nombre: 'Monitor 4K Ultra', precio: '$8,500', categoria: 'Monitores', desc: 'Pantalla de 32 pulgadas IPS, ideal para diseño y gaming de alta fidelidad.', img: 'https://placehold.co/300x200/1a1a1a/ff00ff?text=Monitor+4K' },
    { id: 3, nombre: 'Teclado Mecánico RGB', precio: '$1,200', categoria: 'Accesorios', desc: 'Interruptores azules, retroiluminación personalizada y respuesta rápida.', img: 'https://placehold.co/300x200/1a1a1a/00ff00?text=Teclado+RGB' }
  ];

  // Filtro dinámico de productos basado en lo que escribe el usuario
  const productosFiltrados = productos.filter(p =>
    p.nombre.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div className="technoshop-container">
      {/* Header / Menú */}
      <header className="header">
        <div className="logo">Techno<span>Shop</span></div>
        <div className="search-box">
          <input 
            type="text" 
            placeholder="Buscar componentes..." 
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
        </div>
        <nav className="nav">
          <a href="#inicio">Inicio</a>
          <a href="#guias">Guías Técnicas</a>
        </nav>
      </header>

      {/* Banner */}
      <section className="hero">
        <h1>Panel de Desarrollo: Sprint 2</h1>
        <p>Implementación de filtros en tiempo real y vista de detalles.</p>
      </section>

      {/* Contenido Principal */}
      <main className="main-content">
        <div className="store-layout">
          
          {/* Sección de Productos */}
          <section className="products-section">
            <h2 className="section-title">Catálogo Dinámico</h2>
            <div className="product-grid">
              {productosFiltrados.map(p => (
                <div key={p.id} className="product-card">
                  <img src={p.img} alt={p.nombre} />
                  <h3>{p.nombre}</h3>
                  <p className="price">{p.precio}</p>
                  <button className="btn-buy" onClick={() => setProductoSeleccionado(p)}>
                    Ver Detalles
                  </button>
                </div>
              ))}
              {productosFiltrados.length === 0 && (
                <p className="no-results">No se encontraron productos que coincidan.</p>
              )}
            </div>
          </section>

          {/* Interfaz de Detalles (Estado) */}
          <aside className="details-sidebar">
            <h2 className="section-title">Detalle de Producto</h2>
            {productoSeleccionado ? (
              <div className="details-panel">
                <h3>{productoSeleccionado.nombre}</h3>
                <p className="category">Categoría: {productoSeleccionado.categoria}</p>
                <p className="desc">{productoSeleccionado.desc}</p>
                <p className="price-total">Precio: {productoSeleccionado.precio}</p>
                <button className="btn-close" onClick={() => setProductoSeleccionado(null)}>Cerrar</button>
              </div>
            ) : (
              <p className="placeholder-text">Selecciona un producto del catálogo para interactuar con la interfaz.</p>
            )}
          </aside>
        </div>

        {/* Módulo de Guías Educativas */}
        <section id="guias" className="guias-section">
          <h2 className="section-title">Módulo Educativo: Guías de Hardware</h2>
          <div className="guias-grid">
            <div className="guia-card">
              <h3>¿Cómo elegir tu procesador?</h3>
              <p>Una guía interactiva escrita para aprender a leer las especificaciones de núcleos y frecuencias sin perderte en el intento.</p>
              <span className="badge">Próximamente (Sprint 3)</span>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>© 2026 TechnoShop - Krishna Cortes & Jan Ieshua Alonso Gutierrez</p>
      </footer>
    </div>
  );
}

export default App;