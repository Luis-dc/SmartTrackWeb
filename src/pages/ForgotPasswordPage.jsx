import { useState } from 'react'
import { forgotPasswordRequest } from '../services/authApi'

function ForgotPasswordPage({ onBackToLogin }) {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSuccessMessage('')

    if (!email.trim()) {
      setError('Ingrese su correo')
      return
    }

    setLoading(true)

    try {
      const data = await forgotPasswordRequest({
        email: email.trim()
      })

      setSuccessMessage(data.message || 'Revise su correo para continuar.')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app-bg">
      <div className="container py-5">
        <div className="row justify-content-center align-items-center min-vh-100">
          <div className="col-12 col-md-6 col-lg-5 col-xl-4">
            <div className="card border-0 shadow-lg rounded-4">
              <div className="card-body p-4 p-md-5">
                <div className="text-center mb-4">
                  <h1 className="h3 mb-2">SmartTrack</h1>
                  <p className="text-muted mb-0">Recuperar contraseña</p>
                </div>

                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label">Correo</label>
                    <input
                      type="email"
                      className="form-control form-control-lg"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="correo@ejemplo.com"
                      disabled={loading}
                    />
                  </div>

                  {error && (
                    <div className="alert alert-danger py-2" role="alert">
                      {error}
                    </div>
                  )}

                  {successMessage && (
                    <div className="alert alert-success py-2" role="alert">
                      {successMessage}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="btn btn-primary w-100 btn-lg mt-2"
                    disabled={loading}
                  >
                    {loading ? 'Enviando...' : 'Enviar enlace'}
                  </button>

                  <button
                    type="button"
                    className="btn btn-link w-100 mt-3 text-decoration-none"
                    onClick={onBackToLogin}
                    disabled={loading}
                  >
                    Volver al inicio de sesión
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ForgotPasswordPage