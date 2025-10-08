import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import moment from 'moment';

import api from '../servicios/api';
import FormularioReserva from '../componentes/FormularioReserva';
import InfoHabitacion from '../componentes/InfoHabitacion';
import NavegacionSecundaria from '../componentes/NavegacionSecundaria';

export default function DetalleHabitacion() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [habitacion, establecerHabitacion] = useState(null);
  const [estaCargando, establecerEstadoCarga] = useState(true);
  const [errorCarga, establecerErrorCarga] = useState(null);
  const [reservaExitosa, establecerReservaExitosa] = useState(false);

  // --- Lógica de la API: GET Detalle ---
  useEffect(() => {
    const fetchDetalle = async () => {
        establecerEstadoCarga(true);
        establecerErrorCarga(null);
        try {
            const response = await api.get(`/habitaciones/${id}`);
            establecerHabitacion(response.data);
        } catch (error) {
            console.error("Error al cargar detalle:", error);
            establecerErrorCarga("No se pudo cargar la habitación o no existe.");
        } finally {
            establecerEstadoCarga(false);
        }
    };
    fetchDetalle();
  }, [id]);

  // --- Lógica de la API: POST Reserva ---
  const manejarReserva = async (datosReserva) => {
    const userId = localStorage.getItem('userId') || 1; // Usar ID 1 si no hay login

    // Necesitas calcular el costo total (por simplicidad, lo haremos fijo aquí)
    const precio = habitacion.precio;
    const fechaInicio = moment(datosReserva.fecha_inicio);
    const fechaFin = moment(datosReserva.fecha_salida);
    const duracion = fechaFin.diff(fechaInicio, 'days');
    const costoTotal = precio * duracion;

    const datosFinales = {
        fecha_inicio: datosReserva.fecha_inicio,
        fecha_fin: datosReserva.fecha_salida,
        habitacion_id: datosReserva.habitacionId,
        usuario_id: userId,
        costo: costoTotal, // Enviar el costo calculado
    };

    try {
        await api.post('/reservas', datosFinales);
        establecerReservaExitosa(true);
    } catch (error) {
        console.error("Error al reservar:", error.response);
        const mensajeError = error.response?.data?.message || 'Error en la reserva. Revisa si has iniciado sesión.';
        establecerErrorCarga(mensajeError);
    }
  };

  const cerrarAlerta = () => {
    establecerReservaExitosa(false);
    navigate('/');
  };

  if (estaCargando) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <span className="ms-2 h6">Cargando detalles...</span>
      </div>
    );
  }

  return (
    <>
      <NavegacionSecundaria
          titulo={`Detalle de Habitación ${habitacion ? habitacion.numero : ''}`}
          mostrarBotonVolver={true}
      />

      <div className="container py-4">
        {errorCarga && <div className="alert alert-danger mb-3">{errorCarga}</div>}

        {habitacion ? (
            <div className="row g-4">
              <div className="col-12 col-md-6">
                <InfoHabitacion habitacion={habitacion} />
              </div>

              <div className="col-12 col-md-6">
                <div className="card">
                  <div className="card-body">
                    <h5 className="card-title text-primary mb-3">
                      Reserva esta Habitación
                    </h5>
                    <FormularioReserva
                        habitacionId={habitacion.id}
                        alConfirmarReserva={manejarReserva}
                    />
                  </div>
                </div>
              </div>
            </div>
        ) : (
             <h5 className="text-center text-danger">Habitación no encontrada o error de carga.</h5>
        )}
      </div>

      {reservaExitosa && (
        <div className="alert alert-success alert-dismissible fade show position-fixed bottom-0 end-0 m-3" role="alert">
          ¡Reserva realizada con éxito!
          <button type="button" className="btn-close" onClick={cerrarAlerta}></button>
        </div>
      )}
    </>
  );
}