import React, { useState } from 'react';
import moment from 'moment';

export default function FormularioReserva({ habitacionId, alConfirmarReserva }) {
  const [fechaEntrada, establecerFechaEntrada] = useState('');
  const [fechaSalida, establecerFechaSalida] = useState('');
  const [errorFechas, establecerErrorFechas] = useState('');

  const manejarEnvio = (evento) => {
    evento.preventDefault();
    establecerErrorFechas('');

    // Validación de fechas
    if (!fechaEntrada || !fechaSalida) {
      establecerErrorFechas('Por favor, selecciona las fechas de entrada y salida.');
      return;
    }
    const entrada = moment(fechaEntrada);
    const salida = moment(fechaSalida);
    if (entrada.isSameOrAfter(salida, 'day')) {
      establecerErrorFechas('La fecha de salida debe ser posterior a la de entrada.');
      return;
    }

    // Llama a la función de la página y le pasa los datos con el formato que espera la DB
    alConfirmarReserva({
        habitacionId: habitacionId,
        fecha_inicio: entrada.format('YYYY-MM-DD'),
        fecha_salida: salida.format('YYYY-MM-DD')
    });
  };

  return (
    <form onSubmit={manejarEnvio}>
      <div className="row g-3">
        <div className="col-md-6">
          <label htmlFor="fechaEntrada" className="form-label">Fecha de Entrada</label>
          <input
            type="date"
            className="form-control"
            id="fechaEntrada"
            value={fechaEntrada}
            onChange={(e) => establecerFechaEntrada(e.target.value)}
            min={moment().format('YYYY-MM-DD')}
          />
        </div>
        <div className="col-md-6">
          <label htmlFor="fechaSalida" className="form-label">Fecha de Salida</label>
          <input
            type="date"
            className="form-control"
            id="fechaSalida"
            value={fechaSalida}
            onChange={(e) => establecerFechaSalida(e.target.value)}
            min={fechaEntrada ? moment(fechaEntrada).add(1, 'day').format('YYYY-MM-DD') : moment().add(1, 'day').format('YYYY-MM-DD')}
          />
        </div>
      </div>

      {errorFechas && (
        <div className="alert alert-danger mt-3">
          {errorFechas}
        </div>
      )}

      <button
        type="submit"
        className="btn btn-primary w-100 mt-3"
      >
        <i className="bi bi-calendar-event me-2"></i>
        Confirmar Reserva
      </button>
    </form>
  );
}