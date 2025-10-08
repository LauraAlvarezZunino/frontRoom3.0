import React from 'react';

// Este componente solo muestra los detalles estáticos de la habitación
export default function InfoHabitacion({ habitacion }) {
    return (
        <div className="card h-100">
            <div className="card-body">
                <h1 className="card-title text-primary mb-3">
                    {habitacion.nombre}
                </h1>
                <p className="card-text text-muted mb-3">
                    {habitacion.descripcion}
                </p>
                <p className="card-text d-flex align-items-center mb-2">
                    <i className="bi bi-people me-2"></i> Capacidad: {habitacion.capacidad} personas
                </p>
                <p className="card-text d-flex align-items-center">
                    <i className="bi bi-cash me-2"></i> Precio por noche: ${habitacion.precioNoche}
                </p>
            </div>
        </div>
    );
}