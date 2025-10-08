import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Importar las páginas desde la carpeta 'paginas'
import ListadoHabitaciones from './paginas/ListadoHabitaciones';
import DetalleHabitacion from './paginas/DetalleHabitacion';
import Autenticacion from './paginas/Autenticacion';

function App() {
  return (
    <div className="container-fluid bg-dark text-light min-vh-100">
      <Router>
        <Routes>
          {/* Rutas principales */}
          <Route path="/" element={<ListadoHabitaciones />} />
          <Route path="/habitacion/:id" element={<DetalleHabitacion />} />
          <Route path="/auth" element={<Autenticacion />} />

          {/* Se recomienda agregar una ruta de 404 aquí */}
        </Routes>
      </Router>
    </div>
  );
}

export default App;