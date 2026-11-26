import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Tarjeta from './components/Tarjeta';
import heroImg from './assets/hero.png';

function Inicio() {
  return (
    <section>
      <h1>Inicio</h1>
      <p>Bienvenido a la aplicación con React Router.</p>
    </section>
  );
}

function Equipo() {
  return (
    <main className="tarjetas-container">
      <Tarjeta
        nombre="Lucía Fernández"
        profesion="Diseñadora UI/UX"
        imagen={heroImg}
        descripcion="Especialista en interfaces accesibles y sistemas de diseño multiplataforma."
      />
      <Tarjeta
        nombre="Mateo Rossi"
        profesion="Desarrollador Full Stack"
        imagen="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300"
        descripcion="Apasionado por la arquitectura web, microservicios y bases de datos escalables."
      />
      <Tarjeta
        nombre="Camila Torres"
        profesion="Ingeniera de Datos"
        imagen="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300"
        descripcion="Enfocada en análisis de grandes volúmenes de datos y modelos de Machine Learning."
      />
    </main>
  );
}

function Contacto() {
  return <h1>Contacto</h1>;
}

function NoEncontrada() {
  return <h1>404 - Página no encontrada</h1>;
}

function App() {
  return (
    <BrowserRouter>
      {/* Navegación visible en todas las rutas */}
      <nav style={{ display: 'flex', gap: '1rem', padding: '1rem' }}>
        <Link to="/">Inicio</Link>
        <Link to="/equipo">Equipo</Link>
        <Link to="/contacto">Contacto</Link>
      </nav>

      {/* Área donde cambia el contenido según la URL */}
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/equipo" element={<Equipo />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="*" element={<NoEncontrada />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;