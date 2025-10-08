import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function NavegacionSecundaria({ titulo, mostrarBotonVolver = true }) {
    const navigate = useNavigate();

    return (
        <nav className="navbar navbar-dark bg-primary">
            <div className="container-fluid">
                {mostrarBotonVolver && (
                    <button className="btn btn-outline-light me-3" onClick={() => navigate('/')}>
                        <i className="bi bi-house-door me-1"></i>
                        Volver al Inicio
                    </button>
                )}
                <span className="navbar-text mx-auto h5 mb-0">
                    {titulo}
                </span>
            </div>
        </nav>
    );
}