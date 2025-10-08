import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import api from '../servicios/api';
import NavegacionSecundaria from '../componentes/NavegacionSecundaria';

export default function Autenticacion() {
  const [esRegistro, establecerEsRegistro] = useState(false);
  const [email, establecerEmail] = useState('');
  const [password, establecerPassword] = useState('');
  const [errorAuth, establecerErrorAuth] = useState('');
  const [cargando, establecerCargando] = useState(false);
  const navigate = useNavigate();

  const manejarEnvioFormulario = async (evento) => {
    evento.preventDefault();
    establecerErrorAuth('');
    establecerCargando(true);

    const endpoint = esRegistro ? '/registro' : '/login';

    try {
        const response = await api.post(endpoint, {
            email: email,
            password: password
            // Si es registro, quizá necesites enviar más datos (nombre_apellido, dni, etc.)
        });

        if (response.data.token) {
            localStorage.setItem('authToken', response.data.token);
            // Si el backend devuelve el ID del usuario, guárdalo también
            // localStorage.setItem('userId', response.data.userId);
            navigate('/');
        } else if (esRegistro) {
            alert('Registro exitoso! Por favor, inicia sesión con tu nueva cuenta.');
            establecerEsRegistro(false);
        } else {
            establecerErrorAuth('Respuesta inesperada del servidor.');
        }

    } catch (error) {
        console.error("Error de Auth:", error.response);
        const mensajeError = error.response?.data?.message || 'Error de conexión. Verifica las credenciales.';
        establecerErrorAuth(mensajeError);
    } finally {
        establecerCargando(false);
    }
  };

  return (
    <>
      <NavegacionSecundaria
          titulo={esRegistro ? 'Registrarse' : 'Iniciar Sesión'}
          mostrarBotonVolver={true}
      />

      <div className="container mt-5">
        <div className="row justify-content-center">
          <div className="col-md-6">
            <div className="card">
              <div className="card-body text-center p-4">
                <i className="bi bi-lock-fill fs-1 text-primary mb-3"></i>
                <h1 className="h5 mb-3">
                  {esRegistro ? 'Crea tu Cuenta' : 'Accede a tu Cuenta'}
                </h1>

                <form onSubmit={manejarEnvioFormulario} className="mt-3">
                  <div className="mb-3">
                    <input
                      type="email"
                      className="form-control"
                      id="email"
                      placeholder="Correo Electrónico"
                      autoComplete="email"
                      autoFocus
                      value={email}
                      onChange={(e) => establecerEmail(e.target.value)}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <input
                      type="password"
                      className="form-control"
                      id="password"
                      placeholder="Contraseña"
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => establecerPassword(e.target.value)}
                      required
                    />
                  </div>

                  {errorAuth && (
                    <div className="alert alert-danger mt-3">
                      {errorAuth}
                    </div>
                  )}
                  <button
                    type="submit"
                    className="btn btn-primary w-100 mt-3 mb-2"
                    disabled={cargando}
                  >
                    {cargando ? (
                      <div className="spinner-border spinner-border-sm" role="status">
                        <span className="visually-hidden">Loading...</span>
                      </div>
                    ) : (
                      esRegistro ? 'Registrarse' : 'Iniciar Sesión'
                    )}
                  </button>

                  <div className="text-end">
                    <a href="#" className="text-decoration-none" onClick={() => establecerEsRegistro(!esRegistro)}>
                      {esRegistro ? '¿Ya tienes una cuenta? Inicia Sesión' : '¿No tienes cuenta? Regístrate'}
                    </a>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}