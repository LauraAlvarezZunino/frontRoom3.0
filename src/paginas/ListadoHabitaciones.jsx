import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import api from '../servicios/api';
import TarjetaHabitacion from '../componentes/TarjetaHabitacion';

export default function ListadoHabitaciones() {
  const [habitaciones, establecerHabitaciones] = useState([]);
  const [estaCargando, establecerEstadoCarga] = useState(true);
  const [errorCarga, establecerErrorCarga] = useState(null);
  const navigate = useNavigate();

  const fetchHabitaciones = async () => {
    establecerEstadoCarga(true);
    establecerErrorCarga(null);
    try {
      const response = await api.get('/habitaciones');

      // Asume que la respuesta es un array, si tu API envuelve los datos,
      // usa: establecerHabitaciones(response.data.data);
      const dataArray = Array.isArray(response.data) ? response.data : response.data.data;
      establecerHabitaciones(dataArray || []);

    } catch (error) {
      console.error("Error al cargar habitaciones:", error);
      establecerErrorCarga("Error al cargar la lista. El servidor no responde.");
    } finally {
      establecerEstadoCarga(false);
    }
  };

  useEffect(() => {
    fetchHabitaciones();
  }, []);

  return (
    <>
      <nav className="navbar navbar-dark bg-primary">
        <div className="container-fluid">
          <span className="navbar-brand mb-0 h1">
            <i className="bi bi-house-door me-2"></i>
            Room Service
          </span>
          <button className="btn btn-outline-light" onClick={() => navigate('/auth')}>
            Iniciar Sesión / Registrarse
          </button>
        </div>
      </nav>

      <div className="container py-4">
        <h1 className="text-center mb-3">Bienvenido a Room Service</h1>
        <p className="text-center text-muted mb-4">
          Explora nuestras exclusivas habitaciones.
        </p>

        {errorCarga && (
          <div className="alert alert-danger mb-4">{errorCarga}</div>
        )}

        {estaCargando ? (
          <div className="d-flex justify-content-center align-items-center mt-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <span className="ms-2">Cargando habitaciones...</span>
          </div>
        ) : (
          <div className="row">
            {Array.isArray(habitaciones) && habitaciones.length > 0 ? (
              habitaciones.map((habitacion) => (
                <TarjetaHabitacion
                  key={habitacion.id}
                  habitacion={habitacion}
                  navegar={navigate}
                />
              ))
            ) : (
              !errorCarga && (
                <div className="col-12 text-center mt-4">
                  <h6>No se encontraron habitaciones disponibles.</h6>
                </div>
              )
            )}
          </div>
        )}
      </div>
    </>
  );
}