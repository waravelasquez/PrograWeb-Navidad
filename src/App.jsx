import { useState } from 'react';
import InicioPage from './pages/InicioPage';
import CarruselPage from './pages/CarruselPage';
import GaleriaPage from './pages/GaleriaPage';
import EstadosPage from './pages/EstadosPage';
import LibrePage from './pages/LibrePage';
import './estilo.css';

export default function App() {
  const [paginaActiva, setPaginaActiva] = useState('inicio');

  const menuItems = [
    { id: 'inicio', label: '1. Inicio' },
    { id: 'carrusel', label: '2. Carrusel' },
    { id: 'galeria', label: '3. Galería' },
    { id: 'estados', label: '4. Estados' },
    { id: 'libre', label: '5. Libre' },
  ];

  const renderContenido = () => {
    switch (paginaActiva) {
      case 'carrusel':
        return <CarruselPage />;
      case 'galeria':
        return <GaleriaPage />;
      case 'estados':
        return <EstadosPage />;
      case 'libre':
        return <LibrePage />;
      case 'inicio':
      default:
        return <InicioPage />;
    }
  };

  return (
    <div className="min-vh-100 d-flex flex-column bg-light">
      {/* Sección de títulos */}
      <header className="bg-danger text-white text-center py-3 shadow-sm">
        <h1 className="h2 mb-1">PAGINA NAVIDEÑA</h1>
        <p className="mb-0 small">Celebrando la Navidad con código y Santa Claus</p>
      </header>

      {/* Sección del menú */}
      <nav className="bg-success py-2">
        <div className="container d-flex flex-wrap justify-content-center gap-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setPaginaActiva(item.id)}
              className={`btn btn-sm ${
                paginaActiva === item.id
                  ? 'btn-light text-success fw-bold'
                  : 'btn-outline-light'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </nav>

      {/* Sección de Contenido + Sección de redes sociales */}
      <main className="container my-4 flex-grow-1">
        <div className="row g-4">
          <section className="col-lg-8">
            <div className="bg-white p-4 rounded shadow-sm h-100">
              {renderContenido()}
            </div>
          </section>

          <aside className="col-lg-4">
            <div className="bg-white p-4 rounded shadow-sm h-100">
              <h4 className="text-success mb-3">Redes Sociales</h4>
              <p className="text-muted small">
                Crea recuerdos en tus redes
              </p>
              <div className="d-grid gap-2">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline-primary btn-sm"
                >
                  Facebook Navideño
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline-danger btn-sm"
                >
                  Instagram Festivo
                </a>
                <a
                  href="https://tiktok.com"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline-dark btn-sm"
                >
                  TikTok de Fiestas
                </a>
              </div>
            </div>
          </aside>
        </div>
      </main>

      {/* Sección de Footer con tu nombre completo */}
      <footer className="bg-dark text-white text-center py-3 mt-auto">
        <div className="container">
          <p className="mb-0">
            Desarrollado por: <strong>WARA ISIS VELASQUEZ MIRANDA</strong> 
          </p>
        </div>
      </footer>
    </div>
  );
}