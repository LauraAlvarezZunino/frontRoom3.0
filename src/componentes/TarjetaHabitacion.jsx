import React from 'react';

// Función auxiliar para determinar la capacidad basada en el tipo ENUM
const getCapacidad = (tipo) => {
    switch (tipo) {
        case 'simple': return 1;
        case 'doble': return 2;
        case 'familiar': return 4;
        default: return 2;
    }
}

export default function TarjetaHabitacion({ habitacion, navegar }) {
  // Usamos las claves de la DB: 'tipo', 'precio' y 'numero'
  const { id, tipo, precio, numero } = habitacion;
  // Nota: Necesitas añadir una columna 'descripcion_amigable' a tu DB o generarla en el backend

  return (
    <div className="col-12 col-sm-6 col-md-4 mb-4">
      <div className="card h-100 d-flex flex-column">
        <div className="card-body flex-grow-1">
          <h5 className="card-title text-primary">
            {tipo.charAt(0).toUpperCase() + tipo.slice(1)} (Hab. {numero})
          </h5>
          <p className="card-text text-muted mb-3">
             {/* Usa una columna 'descripcion' de tu DB si la añades */}
             {tipo === 'familiar' ? 'Amplia opción con espacios conectados.' : 'Detalle de la habitación.'}
          </p>

          <p className="card-text d-flex align-items-center mb-2">
            <i className="bi bi-people me-2"></i> Capacidad: {getCapacidad(tipo)} personas
          </p>

          <p className="card-text d-flex align-items-center">
            <i className="bi bi-cash me-2"></i> Precio: ${precio} / noche
          </p>

        </div>

        <div className="card-footer text-end">
          <button
            className="btn btn-primary btn-sm"
            onClick={() => navegar(`/habitacion/${id}`)}
          >
            Ver Detalles y Reservar
          </button>
        </div>
      </div>
    </div>
  );
}